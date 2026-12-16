import { afterEach, expect, it, vi } from 'vitest';
import { ReadableStream } from 'node:stream/web';
import * as module from '../../src/review/abort-scope-evidence-native-diagnostic-injected.js';

const { createInjectedNativeDiagnosticWorkflow: create, runNativeDiagnosticFaultFixture: runFault } = module;
afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); vi.unstubAllGlobals(); });
const window = { purpose: 'release', ordinal: 1, window_origin_ms: 60000, cleanup_floor_ms: 50000 };
function setup(clock: () => number = () => 60000) {
    vi.useFakeTimers();
    return create({ fake_io: true, deadline_ms: 60000, budget: { read: () => ({ remaining_ms: clock() }) },
        schedule(delay, wake) { const t = setTimeout(wake, delay); return () => clearTimeout(t); } });
}

// Old #636: the root exposed four names; LM03 exposes the two injected entries only.
it('exposes only the two injected entries and runs fixed-case data without network or wall clock', async () => {
    expect(Object.keys(module)).toEqual(['createInjectedNativeDiagnosticWorkflow', 'runNativeDiagnosticFaultFixture']);
    const fetch = vi.fn(() => { throw Error('PRIVATE_FETCH'); }), now = vi.spyOn(Date, 'now').mockImplementation(() => { throw Error('PRIVATE_CLOCK'); });
    vi.stubGlobal('fetch', fetch);
    const r = await runFault({ scenario: 'copy_terminal' });
    expect(r.ok).toBe(true); expect(fetch).not.toHaveBeenCalled(); expect(now).not.toHaveBeenCalled();
    expect(JSON.stringify(r)).not.toContain('PRIVATE');
    const visit = (x: unknown) => { if (x && typeof x === 'object') { expect(Object.isFrozen(x)).toBe(true); for (const v of Object.values(x)) visit(v); } };
    visit(r); expect(await runFault(r)).toMatchObject({ ok: false, code: 'invalid_input' });
});

// Old ND-18, native part: the clock value, not a timer, reaches the original floor while cleanup is running.
it('leaves cleanup unconfirmed and issues nothing when the clock reaches the original floor during cancel', async () => {
    let elapsed = 0;
    const stream = new ReadableStream({ cancel() { elapsed = 10000; } }), owner = setup(() => 60000 - elapsed);
    const r = await owner.execute(new Response(stream, { status: 403 }), window);
    expect(r.upper.primary?.code).toBe('deadline_exceeded');
    expect(r.upper.slots.release.cleanup).toMatchObject({ phase: 'unconfirmed', native: { wait_issue: 'cleanup_deadline' } });
    expect(r.counts).toEqual({ issued: 0, consume_attempts: 0, consumed: 0 });
    expect(r.operations).toMatchObject({ cancel: 1, release_lock: 1, read: 0 });
    expect(stream.locked).toBe(false); expect(vi.getTimerCount()).toBe(0);
});

// Old #23 and #25, native part: UN-20 covers the same refusal for a Response without a body.
it('refuses a Response with a body that another owner already used, before any native operation', async () => {
    const fetch = vi.spyOn(globalThis, 'fetch').mockImplementation(() => { throw Error('PRIVATE_NETWORK'); });
    const stream = new ReadableStream(), response = new Response(stream, { status: 403 });
    expect((await setup().execute(response, window)).counts.consumed).toBe(1);
    const r = await setup().execute(response, window);
    expect(r.upper.primary?.code).toBe('invalid_response'); expect(r.counts.issued).toBe(0);
    expect(r.upper.slots.release.http).toBeNull(); expect(Object.values(r.operations)).toEqual([0, 0, 0, 0, 0]);
    expect(stream.locked).toBe(false); expect(fetch).not.toHaveBeenCalled();
});
