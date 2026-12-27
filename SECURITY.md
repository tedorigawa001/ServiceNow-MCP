# Security Policy

## Reporting a vulnerability

**Please do not post it in a public issue.**

If you find a security problem, report it privately through a **GitHub Security Advisory**: [https://github.com/tedorigawa001/ServiceNow-MCP/security/advisories/new](https://github.com/tedorigawa001/ServiceNow-MCP/security/advisories/new)

Please include:
- A description of the vulnerability and its impact
- Steps to reproduce (a PoC if possible)
- The affected version
- A suggested fix (optional)

We aim to reply **within 5 business days** of receiving a report and to release a fix **within 90 days**.

---

## Security design

### Least privilege by default

```
WRITE_ENABLED=false          # default: all write operations are disabled
CMDB_WRITE_ENABLED=false     # CMDB updates are disabled too
SCRIPTING_ENABLED=false      # so is running scripts
NOW_ASSIST_ENABLED=false     # so are AI / Now Assist features
ATF_ENABLED=false            # so is running ATF tests
```

Write features must be **enabled explicitly** with environment variables. By default only reads work.

---

### Input validation

#### Table names (`validateTableName`)
A table name is checked against a regular expression before it is placed in a URL path:

```
Pattern: /^[a-zA-Z][a-zA-Z0-9_]*$/
Examples: "incident" ✅  "incident;drop--" ❌  "../etc/passwd" ❌
```

#### Query injection (`validateQuery`)
`javascript:` expressions embedded in ServiceNow encoded queries are restricted with an **allowlist**:

```
Allowed:  javascript:gs.beginningOfToday()  ✅
Allowed:  javascript:gs.daysAgo(7)          ✅
Rejected: javascript:new GlideRecord(...)   ❌
Rejected: javascript:gs.sleep(...)          ❌
Maximum length: 4096 characters
```

#### orderBy fields (`validateOrderByField`)
Sort fields are checked so that no operators or injected clauses get in:

```
Pattern: /^[a-zA-Z][a-zA-Z0-9_.]*$/
Examples: "opened_at" ✅  "priority^ORDERBY" ❌
```

#### LIKE values (`sanitizeLikeValue`)
Before free text, for example from a natural-language search, goes into a LIKE query, the encoded-query separator is removed:

```typescript
value.replace(/[\^]/g, '').replace(/\0/g, '')
// "keyword^ORmalicious" → "keywordORmalicious"
```

---

### Authentication

| Method | Use it for | Setting |
|------|---------|------|
| OAuth 2.0 | Production, service accounts | `SERVICENOW_OAUTH_CLIENT_ID` / `SERVICENOW_OAUTH_CLIENT_SECRET` |
| Per-user | Environments that apply each user's ACLs | `SERVICENOW_AUTH_MODE=per-user` |

- No credentials are written in the code
- The server keeps the OAuth access tokens it obtains only in memory and gets a new one after 90% of the lifetime
- The setup wizard and `auth login` save credentials and tokens in plain text under `~/.config/servicenow-mcp/`, in files that only the owner can read or write (mode 0600)
- Basic Auth is not supported

---

### Mass assignment

Write tools such as `create_incident` do not pass every argument they receive on to the API. They filter by an **explicit list of allowed fields**:

```typescript
const ALLOWED_FIELDS = new Set([
  'short_description', 'description', 'urgency', 'impact', 'priority',
  'category', 'subcategory', 'assignment_group', 'caller_id',
  'cmdb_ci', 'location', 'contact_type', 'watch_list',
]);
const safeData = Object.fromEntries(
  Object.entries(args).filter(([key]) => ALLOWED_FIELDS.has(key))
);
```

---

### API paths

`callNowAssist()` and `callApiGet()` require the endpoint path to start with `/api/`, which prevents requests to arbitrary host URLs. `callApiGet()` also rejects paths that contain `.` or `..` segments.

---

## Production checklist

```
[ ] If you set WRITE_ENABLED=true, limit what it is used for and use a least-privilege service account
[ ] Set SCRIPTING_ENABLED=true only in development; as a rule keep it false in production
[ ] Rotate the OAuth client secret regularly
[ ] Use MCP_TOOL_PACKAGE so that unneeded tools are not exposed
[ ] Do not store plain-text passwords in instances.json (use a secret manager)
[ ] Restrict who can read the server's log (stderr); see Known limitations
[ ] Run npm audit regularly to check dependencies for vulnerabilities
```

---

## Known limitations

| Limitation | Details |
|------|------|
| Running scripts | With `SCRIPTING_ENABLED=true` and a suitable ServiceNow role, server-side scripts can be run. Disable it in production |
| Accuracy of AI decisions | An LLM does not interpret natural language with 100% accuracy. Check important operations before they run |
| Table ACLs | ServiceNow ACLs are not bypassed, but a service account with too many rights widens what can be accessed |
| Logs | The server logs to stderr, and there is no setting for the log level. It does not log the body of successful API responses, but it does log query conditions, search text, user identifiers, attachment file names and error messages, which may contain personal or confidential data |

---

## Dependencies

Run `npm audit` regularly. The main dependencies are:

| Package | Version | Notes |
|-----------|-----------|------|
| `@modelcontextprotocol/sdk` | ^1.32.0 | MCP protocol implementation |
| `zod` | ^4.6.5 | Input schema validation |
| `vitest` | ^5.0.3 | Development only |

---

## History

| Date | Change |
|------|------|
| 2025-06 | Fixed table name injection, query injection and mass assignment |
| 2025-06 | Updated vitest to 4.1.8 (fixes GHSA-5xrq-8626-4rwp) |
| 2025-06 | Added `callApiGet()` and fixed GET/POST misuse in the PA widget API |
