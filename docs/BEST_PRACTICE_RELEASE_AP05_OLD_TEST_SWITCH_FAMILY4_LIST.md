# AP05：旧試験切替の対応表・族4の一覧

Version: release-ap05-old-test-switch-family4-list-draft-0.2 / Date: 2026-11-28。
Status: **一覧だけ。[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§7（族4：ND旧rootの族）の付属。処遇の承認と理由は、対応表§7にある。564〜600行（ND-01〜29、NDB-01〜08）の処遇は、2026-12-02にRV06・RV08の票（[NS01](BEST_PRACTICE_RELEASE_AP01_NS01_BINDING_GUARANTEE_REVIEW.md)§10）で決めたもので、理由はNS01§10にある。** mainの旧試験・fixture・期待値は変えていない。

draft-0.2の決裁記録：記録時のHEADは`5510e52`。2026-12-02、ユーザーがRV06・RV08の書き写しの判定表をおすすめ案で承認したことにより、564〜600行（ND-01〜29、NDB-01〜08）の処遇の欄に、NS01§10で決めた処遇を書き写し、Statusに1文を足した。Statusの「処遇の承認と理由は、対応表§7にある。」は`9935a3b`で書いた文で、変えていない。書き写しの記録は、対応表§7の末尾にある。ほかの行と、表の他の欄は変えていない。

draft-0.1の決裁記録：記録時のHEADは`20bb335`。2026-11-28、ユーザーが族4の対応表の案をおすすめ案で承認したため（一覧は付属の文書に分ける：論点5の案A）、656件の一覧として作った。

旧試験の失敗の実測 `20261128-m1` の記録（`old/vitest.json`・`cand/vitest.json`・`compare/classification.json`）から作った。並び順は旧版の `vitest.json` の順。含めたのは、候補で読み込めない7ファイルの全部（184件）、`native-join-*` の7ファイルと `native-diagnostic-pure` の①（460件と1件）、`native-join-generation` の旧版で合格した11件。どれも旧版では合格している。台帳のIDは、[私的case移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)のND・NDB・UNの行と、名前（またはvariantの型）で突き合わせ、3ファイル（`native-session-composition`・`native-session-boundary`・`native-diagnostic-workflow`）の100件で1件ずつ決まった。laneは[保証回復・互換変更レビュー案](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)§4のMP04〜MP07・MP12による。

| # | ファイル | 名前（`fullName`） | 台帳のID | lane | `m1` | 処遇 |
|---|---|---|---|---|---|---|
| 1 | `native-construction-recovery` | returns a stopped failure-only owner when a retained origin cannot be frozen | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 2 | `native-construction-recovery` | retains fixed construction prefixes, refuses copy failure and never generates or dispatches a JoinCell | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 3 | `native-construction-recovery` | rejects six independently wrong recovery implementations rather than syntax failures | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 4 | `native-construction-recovery` | rejects failed failure-copy creation without retrying after the fault is removed | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 5 | `native-construction-recovery` | retains the native failure before the real-class fake driver can reserve or dispatch | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 6 | `native-construction-recovery` | disposes the same parent bytes once even when inner and outer close both reject | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 7 | `native-construction-recovery` | does not retry failed disposal or overwrite an earlier HTTP failure | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 8 | `native-construction-recovery` | routes constructor input rejection to the same sealed failure copy without inventing teardown or a second rejection | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 9 | `native-construction-recovery` | ends ND-03 begin on failed private readiness even when the stop notification itself throws | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 10 | `native-construction-recovery` | does not fall back to the normal snapshot when copy creation fails after the normal aggregate exists | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 11 | `native-control-preparation` | retains the same-owner empty control preparation before dependency inspection | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 12 | `native-control-preparation` | detects removal of each stable reference gate, mutable-holder trust, wrong kind and missing freeze | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 13 | `native-control-preparation` | retains all six partial-generation prefixes without representing them as product failure recovery | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 14 | `native-control-preparation` | does not create a Promise, timer, native operation or clock read in the extracted preparation | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 15 | `native-control-preparation` | keeps the actual legacy constructor and close free of dependency reads before execution | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 16 | `native-control-preparation` | does not add a caller adoption input for controlPreparation | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 17 | `native-control-preparation` | does not add a caller adoption input for rootControlLink | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 18 | `native-control-preparation` | does not add a caller adoption input for resourceDuty | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 19 | `native-control-preparation` | does not add a caller adoption input for joinCell | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 20 | `native-control-preparation` | keeps run/cleanup kinds, null work and empty duty narrow and readonly at the semantic type boundary | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 21 | `native-control-preparation` | rejects copied, foreign and revoked-Proxy links before input hooks while keeping both joins empty | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 22 | `native-diagnostic-facts-workflow` | retains old-realm Response reuse refusal unitFirst=true body=false | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 23 | `native-diagnostic-facts-workflow` | retains old-realm Response reuse refusal unitFirst=true body=true | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 24 | `native-diagnostic-facts-workflow` | retains old-realm Response reuse refusal unitFirst=false body=false | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 25 | `native-diagnostic-facts-workflow` | retains old-realm Response reuse refusal unitFirst=false body=true | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 26 | `native-diagnostic-facts-workflow` | keeps positive copied facts non-authoritative for copy_terminal | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 27 | `native-diagnostic-facts-workflow` | keeps positive copied facts non-authoritative for foreign_terminal | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 28 | `native-diagnostic-facts-workflow` | keeps positive copied facts non-authoritative for copy_cleanup | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 29 | `native-diagnostic-facts-workflow` | keeps positive copied facts non-authoritative for foreign_anchor | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 30 | `native-diagnostic-pure` | keeps the old four-export wrapper on the same pure implementation | 台帳の外 | MPの表になし | `Error: Cannot find module '/src/review/abort-scope-evidence-` | ①-保留 |
| 31 | `native-diagnostic-workflow` | binds diagnostics before observation and connects one same-reader terminal to the sole consumer | UN-01 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 32 | `native-diagnostic-workflow` | consumes release403 body=true with native no-body distinct from EOF | UN-02 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 33 | `native-diagnostic-workflow` | consumes release404 body=true with native no-body distinct from EOF | UN-03 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 34 | `native-diagnostic-workflow` | consumes release403 body=false with native no-body distinct from EOF | UN-04 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 35 | `native-diagnostic-workflow` | consumes release404 body=false with native no-body distinct from EOF | UN-05 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 36 | `native-diagnostic-workflow` | keeps hard401 and cleanup independently (body=true) without issuance | UN-06 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 37 | `native-diagnostic-workflow` | keeps hard401 and cleanup independently (body=false) without issuance | UN-07 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 38 | `native-diagnostic-workflow` | preserves HTTP401 before native cancel rejection and never issues | UN-08 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 39 | `native-diagnostic-workflow` | preserves HTTP403 before native cancel rejection and never issues | UN-09 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 40 | `native-diagnostic-workflow` | does not upgrade timed-out cleanup when cancellation resolves late | UN-10 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 41 | `native-diagnostic-workflow` | refuses cancellation at issue without losing native facts | UN-11 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 42 | `native-diagnostic-workflow` | refuses cancellation at pre_guard without losing native facts | UN-12 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 43 | `native-diagnostic-workflow` | refuses cancellation at post_guard without losing native facts | UN-13 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 44 | `native-diagnostic-workflow` | rejects equality at the original floor in issue | UN-14 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 45 | `native-diagnostic-workflow` | rejects equality at the original floor in pre_guard | UN-15 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 46 | `native-diagnostic-workflow` | rejects equality at the original floor in post_guard | UN-16 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 47 | `native-diagnostic-workflow` | fails closed on reentry at issue with one cleanup | UN-17 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 48 | `native-diagnostic-workflow` | fails closed on reentry at pre_guard with one cleanup | UN-18 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 49 | `native-diagnostic-workflow` | fails closed on reentry at post_guard with one cleanup | UN-19 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 50 | `native-diagnostic-workflow` | explicitly refuses owner/Response reuse after success without rewriting sealed history | UN-20 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 51 | `native-diagnostic-workflow` | observes and releases exactly the same reader without reading any payload | UN-21 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 52 | `native-diagnostic-workflow` | retains native reader failure with no issuance and no secret output | UN-22 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 53 | `native-diagnostic-workflow` | retains native closed failure with no issuance and no secret output | UN-23 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 54 | `native-diagnostic-workflow` | retains native release failure with no issuance and no secret output | UN-24 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 55 | `native-diagnostic-workflow` | retains native closed_rejected failure with no issuance and no secret output | UN-25 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 56 | `native-diagnostic-workflow` | joins cancel/close with pending native cleanup and freezes an unconfirmed terminal | UN-26 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 57 | `native-diagnostic-workflow` | does not infer non-200 semantics or issue from HTTP200 | UN-27 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 58 | `native-diagnostic-workflow` | does not infer non-200 semantics or issue from HTTP302 | UN-28 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 59 | `native-diagnostic-workflow` | does not infer non-200 semantics or issue from HTTP500 | UN-29 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 60 | `native-diagnostic-workflow` | sanitizes clock failure at issue | UN-30 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 61 | `native-diagnostic-workflow` | sanitizes clock failure at pre_guard | UN-31 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 62 | `native-diagnostic-workflow` | sanitizes clock failure at post_guard | UN-32 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 63 | `native-diagnostic-workflow` | does not reset monotonic sampling between cleanup, issue and pre/post guards | UN-33 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 64 | `native-diagnostic-workflow` | stops on schedule_throw without native retry | UN-34 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 65 | `native-diagnostic-workflow` | stops on dispose_throw without native retry | UN-35 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 66 | `native-diagnostic-workflow` | returns recursively frozen non-authoritative data without native handles or adopt/consumer ports | UN-36 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 67 | `native-diagnostic-workflow` | rejects constructor supply of session before native or clock operations | UN-37 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 68 | `native-diagnostic-workflow` | rejects constructor supply of consumer before native or clock operations | UN-38 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 69 | `native-diagnostic-workflow` | rejects constructor supply of cleanup before native or clock operations | UN-39 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 70 | `native-diagnostic-workflow` | rejects constructor supply of anchor before native or clock operations | UN-40 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 71 | `native-diagnostic-workflow` | rejects constructor supply of terminal before native or clock operations | UN-41 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 72 | `native-diagnostic-workflow` | rejects constructor supply of context before native or clock operations | UN-42 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 73 | `native-diagnostic-workflow` | rejects constructor supply of callback before native or clock operations | UN-43 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 74 | `native-diagnostic-workflow` | rejects invalid descriptor 0 before observing Response | UN-44 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 75 | `native-diagnostic-workflow` | rejects invalid descriptor 1 before observing Response | UN-45 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 76 | `native-diagnostic-workflow` | rejects invalid descriptor 2 before observing Response | UN-46 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 77 | `native-diagnostic-workflow` | rejects invalid descriptor 3 before observing Response | UN-47 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 78 | `native-diagnostic-workflow` | rejects invalid descriptor 4 before observing Response | UN-48 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 79 | `native-diagnostic-workflow` | rejects invalid descriptor 5 before observing Response | UN-49 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 80 | `native-diagnostic-workflow` | rejects invalid descriptor 6 before observing Response | UN-50 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 81 | `native-diagnostic-workflow` | rejects invalid descriptor 7 before observing Response | UN-51 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 82 | `native-diagnostic-workflow` | rejects descriptor/constructor proxies and accessors without invoking traps | UN-52 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 83 | `native-diagnostic-workflow` | rejects private provenance mismatch copy_terminal after spending its own consume claim | UN-53 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 84 | `native-diagnostic-workflow` | rejects private provenance mismatch foreign_terminal after spending its own consume claim | UN-54 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 85 | `native-diagnostic-workflow` | rejects private provenance mismatch copy_cleanup after spending its own consume claim | UN-55 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 86 | `native-diagnostic-workflow` | rejects private provenance mismatch foreign_anchor after spending its own consume claim | UN-56 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 87 | `native-diagnostic-workflow` | rejects a second private consumer invocation without erasing prior non-executable acceptance | UN-57 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 88 | `native-diagnostic-workflow` | does not accept fault controls or copied diagnostic supply at the injection-only constructor | UN-58 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 89 | `native-diagnostic-workflow` | handles a rejected Promise returned by the synchronous budget boundary | UN-59 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 90 | `native-diagnostic-workflow` | handles a rejected Promise returned by the synchronous scheduler boundary | UN-60 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 91 | `native-diagnostic-workflow` | keeps public stop fixed to cancellation rather than accepting an injected reason | UN-61 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 92 | `native-diagnostic-workflow` | keeps waiting after stop and confirms a cleanup that settles inside the original floor, without issuance | UN-62 | RV12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 93 | `native-join-execution-seed` | holds all unused execution seed fields before handler preparation and refuses execution without invoking any closure | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 94 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field constructorClaim without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 95 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field constructorState without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 96 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field executorEntryClaim without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 97 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field candidateHeld without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 98 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field candidateSafety without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 99 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field registrationWork without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 100 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field registrationReached without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 101 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field ackHeld without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 102 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field ackState without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 103 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field callbackClaim without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 104 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field callbackState without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 105 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field failureDrainClaim without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 106 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field failureDrainState without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 107 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field drainKind without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 108 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field upperRecordAttempted without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 109 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field upperRecordState without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 110 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field notifyState without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 111 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field copyHeld without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 112 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field runCopyState without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 113 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field terminalCopy without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 114 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field rejectPayloadAttempted without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 115 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field rejectPayloadState without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 116 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field rejectPayload without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 117 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field ackTerminal without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 118 | `native-join-execution-seed` | rejects changed/missing/accessor/read-only seed field retention without invoking hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 119 | `native-join-execution-seed` | rejects foreign/copy/Proxy origins without touching foreign state | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 120 | `native-join-execution-seed` | distinguishes stopped read-only cleanup and retains prior preparation diagnoses | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 121 | `native-join-execution-seed` | keeps 14 null aliases and the whole seed continuation free of operational calls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 122 | `native-join-execution-seed` | rejects seed accessors even when a descriptor inherits a hostile value getter | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 123 | `native-join-execution-seed` | records the fixed refusal without throwing or hooks when readiness/retention are read-only or accessors | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 124 | `native-join-execution-seed` | detects removal of the constructorClaim initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 125 | `native-join-execution-seed` | detects removal of the constructorState initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 126 | `native-join-execution-seed` | detects removal of the executorEntryClaim initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 127 | `native-join-execution-seed` | detects removal of the candidateHeld initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 128 | `native-join-execution-seed` | detects removal of the candidateSafety initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 129 | `native-join-execution-seed` | detects removal of the registrationWork initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 130 | `native-join-execution-seed` | detects removal of the registrationReached initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 131 | `native-join-execution-seed` | detects removal of the ackHeld initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 132 | `native-join-execution-seed` | detects removal of the ackState initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 133 | `native-join-execution-seed` | detects removal of the callbackClaim initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 134 | `native-join-execution-seed` | detects removal of the callbackState initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 135 | `native-join-execution-seed` | detects removal of the failureDrainClaim initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 136 | `native-join-execution-seed` | detects removal of the failureDrainState initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 137 | `native-join-execution-seed` | detects removal of the drainKind initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 138 | `native-join-execution-seed` | detects removal of the upperRecordAttempted initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 139 | `native-join-execution-seed` | detects removal of the upperRecordState initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 140 | `native-join-execution-seed` | detects removal of the notifyState initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 141 | `native-join-execution-seed` | detects removal of the copyHeld initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 142 | `native-join-execution-seed` | detects removal of the runCopyState initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 143 | `native-join-execution-seed` | detects removal of the terminalCopy initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 144 | `native-join-execution-seed` | detects removal of the rejectPayloadAttempted initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 145 | `native-join-execution-seed` | detects removal of the rejectPayloadState initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 146 | `native-join-execution-seed` | detects removal of the rejectPayload initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 147 | `native-join-execution-seed` | detects removal of the ackTerminal initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 148 | `native-join-execution-seed` | detects removal of the retention initial-field check | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 149 | `native-join-execution-seed` | detects seed fixed refusal mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 150 | `native-join-execution-seed` | detects seed binding diagnosis mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 151 | `native-join-execution-seed` | detects seed first fault mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 152 | `native-join-execution-seed` | detects seed failure readiness mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 153 | `native-join-execution-seed` | detects seed retention mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 154 | `native-join-execution-seed` | detects seed root stop mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 155 | `native-join-execution-seed` | detects seed captured alias mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 156 | `native-join-execution-seed` | detects seed readiness writer guard mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 157 | `native-join-execution-seed` | detects seed readiness writable guard mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 158 | `native-join-execution-seed` | detects seed retention writer guard mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 159 | `native-join-execution-seed` | detects seed retention writable guard mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 160 | `native-join-execution-seed` | detects seed retention data tag mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 161 | `native-join-execution-seed` | detects boundary pin seed check mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 162 | `native-join-execution-seed` | detects boundary handler seed check mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 163 | `native-join-execution-seed` | detects boundary data tag mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 164 | `native-join-execution-seed` | detects boundary writable mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 165 | `native-join-execution-seed` | detects boundary enumerable mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 166 | `native-join-execution-seed` | detects boundary configurable mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 167 | `native-join-execution-seed` | keeps the request and seed qualifier disconnected from legacy callers | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 168 | `native-join-execution-values` | keeps unused values distinct from a consumed constructor claim without changing the values | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 169 | `native-join-execution-values` | validates role-specific acquisition stages and retained failures without adopting or calling their references | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 170 | `native-join-execution-values` | rejects foreign raw origins first but keeps the same retained origin independent of healthy/live state | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 171 | `native-join-execution-values` | keeps falsey returned references, partial observation custody and fault sites distinct from success | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 172 | `native-join-execution-values` | has no operational writer, invocation, reflection or raw-origin field access | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 173 | `native-join-execution-values` | detects value/origin raw slot identity drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 174 | `native-join-execution-values` | detects value/origin retained pending drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 175 | `native-join-execution-values` | detects value/origin role reject boundary drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 176 | `native-join-execution-values` | detects value/origin run reject first drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 177 | `native-join-execution-values` | detects value/origin settler alias drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 178 | `native-join-execution-values` | detects value/origin candidate alias drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 179 | `native-join-execution-values` | detects value/origin work alias drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 180 | `native-join-execution-values` | detects value/origin registration alias drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 181 | `native-join-execution-values` | detects value/origin ack alias drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 182 | `native-join-execution-values` | detects value/origin ack identity drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 183 | `native-join-execution-values` | detects value/origin position drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 184 | `native-join-execution-values` | detects value/origin fault site drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 185 | `native-join-execution-values` | detects value/origin failure retention drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 186 | `native-join-execution-values` | detects value/origin unused claim drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 187 | `native-join-execution-values` | detects value/origin refused unreached drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 188 | `native-join-execution-values` | detects value/origin returned reached drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 189 | `native-join-execution-values` | detects value/origin lost after reach drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 190 | `native-join-execution-values` | detects value/origin calling before entry drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 191 | `native-join-execution-values` | detects value/origin capturing running drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 192 | `native-join-execution-values` | detects value/origin uncalled no entry drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 193 | `native-join-execution-values` | detects value/origin unsafe held candidate drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 194 | `native-join-execution-values` | detects value/origin work object drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 195 | `native-join-execution-values` | detects value/origin held ack unverified drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 196 | `native-join-execution-values` | detects value/origin unclaimed registration drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 197 | `native-join-execution-values` | detects value/origin executor origin drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 198 | `native-join-execution-values` | detects value/origin tuple origin drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 199 | `native-join-execution-values` | detects value/origin cleanup record origin drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 200 | `native-join-execution-values` | detects value/origin recovery run slot drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 201 | `native-join-execution-values` | limits origin inspection to the closed same-shell post and keeps all requests/closures closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 202 | `native-join-execution-values` | cannot turn a valid checked value projection into a live request or retained closure capability | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 203 | `native-join-generation` | keeps field-first role slots, one-shot claims, stopped run refusal and stopped cleanup qualification separate | 台帳の外 | MPの表になし | 候補で読み込めない（②のファイルの単位。旧版は合格） | ①-保留 |
| 204 | `native-join-generation` | rejects every foreign/copy/hooked/revoked-Proxy reference before supplied field reads without foreign writes | 台帳の外 | MPの表になし | 候補で読み込めない（②のファイルの単位。旧版は合格） | ①-保留 |
| 205 | `native-join-generation` | checks role-specific half captures and every phase while rejecting impossible variants without authority | 台帳の外 | MPの表になし | 候補で読み込めない（②のファイルの単位。旧版は合格） | ①-保留 |
| 206 | `native-join-generation` | detects syntactically valid owner/qualification/claim/diagnosis/phase mutations with the independent oracle | 台帳の外 | MPの表になし | 候補で読み込めない（②のファイルの単位。旧版は合格） | ①-保留 |
| 207 | `native-join-generation` | does not construct a Promise, dispatch, read a budget/clock, allocate a resource or invoke an injected operation | 台帳の外 | MPの表になし | 候補で読み込めない（②のファイルの単位。旧版は合格） | ①-保留 |
| 208 | `native-join-generation` | retains claims and generation position through a partial failure, close flags and repeated refusal | 台帳の外 | MPの表になし | 候補で読み込めない（②のファイルの単位。旧版は合格） | ①-保留 |
| 209 | `native-join-generation` | adds no caller adoption field runGeneration | 台帳の外 | MPの表になし | 候補で読み込めない（②のファイルの単位。旧版は合格） | ①-保留 |
| 210 | `native-join-generation` | adds no caller adoption field cleanupGeneration | 台帳の外 | MPの表になし | 候補で読み込めない（②のファイルの単位。旧版は合格） | ①-保留 |
| 211 | `native-join-generation` | adds no caller adoption field joinRuntime | 台帳の外 | MPの表になし | 候補で読み込めない（②のファイルの単位。旧版は合格） | ①-保留 |
| 212 | `native-join-generation` | adds no caller adoption field generationSlot | 台帳の外 | MPの表になし | 候補で読み込めない（②のファイルの単位。旧版は合格） | ①-保留 |
| 213 | `native-join-generation` | keeps JR-A calls confined to closed preparation continuations and the legacy four-method surface unchanged | 台帳の外 | MPの表になし | 候補で読み込めない（②のファイルの単位。旧版は合格） | ①-保留 |
| 214 | `native-join-handlers` | retains same-owner closures and one frozen tuple without calling closures or creating work | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 215 | `native-join-handlers` | rejects mixed identities and handler replacements without hooks and never regenerates after a duplicate attempt | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 216 | `native-join-handlers` | retains all partial hold/freeze prefixes and the first failure without reacquiring handlers | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 217 | `native-join-handlers` | uses distinct stage posts and rejects field, owner, stop, record and live-pin drift | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 218 | `native-join-handlers` | stops at each retained prefix, keeps read-only cleanup and prevents a nested finally from stealing busy custody | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 219 | `native-join-handlers` | rejects holes, extra keys, wrong order, prototype changes and accessors without invoking tuple hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 220 | `native-join-handlers` | refuses direct calls of every retained closure with a fixed primitive failure and keeps references and the first fault | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 221 | `native-join-handlers` | rejects the syntactically valid handler handler claim mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 222 | `native-join-handlers` | rejects the syntactically valid handler busy custody mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 223 | `native-join-handlers` | rejects the syntactically valid handler first detail fault mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 224 | `native-join-handlers` | rejects the syntactically valid handler shell origin mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 225 | `native-join-handlers` | rejects the syntactically valid handler identity origin mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 226 | `native-join-handlers` | rejects the syntactically valid handler pin origin mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 227 | `native-join-handlers` | rejects the syntactically valid handler main executor alias mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 228 | `native-join-handlers` | rejects the syntactically valid handler tuple order mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 229 | `native-join-handlers` | rejects the syntactically valid handler tuple freeze mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 230 | `native-join-handlers` | rejects the syntactically valid handler fulfilled origin mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 231 | `native-join-handlers` | rejects the syntactically valid handler tuple origin mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 232 | `native-join-handlers` | rejects the syntactically valid handler detail stage mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 233 | `native-join-handlers` | rejects the syntactically valid handler role liveness mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 234 | `native-join-handlers` | rejects the syntactically valid handler post pin mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 235 | `native-join-handlers` | rejects the syntactically valid handler tuple own size mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 236 | `native-join-handlers` | rejects the syntactically valid handler tuple first descriptor mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 237 | `native-join-handlers` | rejects the syntactically valid handler claim precheck mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 238 | `native-join-handlers` | rejects the syntactically valid handler closed call body mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 239 | `native-join-handlers` | rejects the syntactically valid handler closed call codes mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 240 | `native-join-handlers` | rejects the syntactically valid handler closed call fault mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 241 | `native-join-handlers` | rejects the syntactically valid handler tuple second descriptor mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 242 | `native-join-handlers` | rejects the syntactically valid handler complete position mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 243 | `native-join-handlers` | keeps preparation uncalled by legacy callers and never calls a retained closure | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 244 | `native-join-handlers` | keeps readonly tuple, finite stage/role and all future work/observation capabilities closed at the semantic boundary | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 245 | `native-join-live-state` | inspects the actual same-shell unused fields without adopting a copy or changing the shell | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 246 | `native-join-live-state` | rejects changed acquisition/registration/tail fields and expected-alias drift rather than re-pinning holders | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 247 | `native-join-live-state` | refuses each preparation, slot, failure and acquisition/observation guard drift from an otherwise accepted row | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 248 | `native-join-live-state` | keeps same-reference aliases and role pairs distinct even when another local relationship still matches | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 249 | `native-join-live-state` | does not borrow another stage label from the same shell or turn a primitive failure into normal progress | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 250 | `native-join-live-state` | keeps primitive failure custody even when optional metadata is readonly, hooked, missing, frozen or absent | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 251 | `native-join-live-state` | keeps cold metadata holds gated by the already-landed primitive failure, site, primary and revocation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 252 | `native-join-live-state` | keeps the existing request and all three retained closures fixed-refusal despite valid same-shell posts | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 253 | `native-join-live-state` | has only primitive failure writes and bounded cold reflection, without an acquisition writer or invocation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 254 | `native-join-live-state` | detects origin mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 255 | `native-join-live-state` | detects read actual slot mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 256 | `native-join-live-state` | detects resolve alias mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 257 | `native-join-live-state` | detects reject alias mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 258 | `native-join-live-state` | detects candidate alias mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 259 | `native-join-live-state` | detects work alias mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 260 | `native-join-live-state` | detects ack alias mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 261 | `native-join-live-state` | detects registration work mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 262 | `native-join-live-state` | detects run reject before resolve mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 263 | `native-join-live-state` | detects cleanup reject mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 264 | `native-join-live-state` | detects first site mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 265 | `native-join-live-state` | detects first fault mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 266 | `native-join-live-state` | detects first primary mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 267 | `native-join-live-state` | detects synchronous stop mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 268 | `native-join-live-state` | detects failed phase mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 269 | `native-join-live-state` | detects cold phase mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 270 | `native-join-live-state` | detects cold fault mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 271 | `native-join-live-state` | detects cold site mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 272 | `native-join-live-state` | detects cold revoked mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 273 | `native-join-live-state` | detects cold primary mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 274 | `native-join-live-state` | detects metadata writable mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 275 | `native-join-live-state` | detects metadata data mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 276 | `native-join-live-state` | detects readiness hold mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 277 | `native-join-live-state` | detects retention hold mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 278 | `native-join-live-state` | detects tail dispatch mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 279 | `native-join-live-state` | detects tail entry mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 280 | `native-join-live-state` | detects tail callback mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 281 | `native-join-live-state` | detects tail drain mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 282 | `native-join-live-state` | detects tail copy mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 283 | `native-join-live-state` | detects tail settle mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 284 | `native-join-live-state` | detects slot claimed mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 285 | `native-join-live-state` | detects ready readiness mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 286 | `native-join-live-state` | detects held retention mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 287 | `native-join-live-state` | detects ready pin mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 288 | `native-join-live-state` | detects pin fault mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 289 | `native-join-live-state` | detects handlers claim mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 290 | `native-join-live-state` | detects handlers busy mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 291 | `native-join-live-state` | detects handlers state mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 292 | `native-join-live-state` | detects handlers detail mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 293 | `native-join-live-state` | detects handlers fault mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 294 | `native-join-live-state` | detects slot fault mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 295 | `native-join-live-state` | detects slot site mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 296 | `native-join-live-state` | detects building phase mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 297 | `native-join-live-state` | detects failure revoked mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 298 | `native-join-live-state` | detects failure primary mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 299 | `native-join-live-state` | detects failure site mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 300 | `native-join-live-state` | detects failure phase mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 301 | `native-join-live-state` | detects retained readiness mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 302 | `native-join-live-state` | detects retained retention mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 303 | `native-join-live-state` | detects resolve function mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 304 | `native-join-live-state` | detects reject function mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 305 | `native-join-live-state` | detects unsafe candidate mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 306 | `native-join-live-state` | detects ack reach mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 307 | `native-join-live-state` | detects unsafe ack return mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 308 | `native-join-live-state` | detects normal exit pair mutation with independent same-field controls | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 309 | `native-join-live-state` | rejects mixed/copied/Proxy origins without foreign reads or diagnostic mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 310 | `native-join-live-state` | checks real slot/shell acquisition and intermediate ack fields without a projection or operation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 311 | `native-join-live-state` | records the first primitive failure before optional unconfirmed metadata and preserves real references/diagnoses | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 312 | `native-join-live-state` | has no operational caller and only shares primitive read predicates inside the closed field post | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 313 | `native-join-precall` | retains prior one-shot refusal diagnostics before safe same-owner slot and cold metadata failure writes | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 314 | `native-join-precall` | never retries reflection or changes another role after a refused attempt, even if conditions recover | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 315 | `native-join-precall` | retains lexical refusal and canonical references without unsafe writes when slot data is malformed or reflection throws | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 316 | `native-join-precall` | compares raw references without foreign hooks and never borrows another owner or same-value copy | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 317 | `native-join-precall` | keeps only the outer frame busy and preserves the first refusal through reentry at every reflection boundary | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 318 | `native-join-precall` | keeps optional metadata failures separate from the primitive slot fault without hooks or replacement custody | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 319 | `native-join-precall` | has eight prior primitive scalars, three minimal descriptor probes, no operational writer and no entry caller | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 320 | `native-join-precall` | preserves prior faults and sealed upper custody while all field acquisition and operational claims remain disconnected | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 321 | `native-join-precall` | reflects the refusal from every accepted slot phase and prior fault, and keeps a null held shell an owner mismatch | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 322 | `native-join-precall` | detects attempt not retained mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 323 | `native-join-precall` | detects cleanup attempt not retained mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 324 | `native-join-precall` | detects first diagnostic overwritten mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 325 | `native-join-precall` | detects first code overwritten mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 326 | `native-join-precall` | detects cleanup first diagnostic overwritten mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 327 | `native-join-precall` | detects primary overwritten mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 328 | `native-join-precall` | detects revocation omitted mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 329 | `native-join-precall` | detects retry admitted mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 330 | `native-join-precall` | detects inner frame enters mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 331 | `native-join-precall` | detects no owner check mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 332 | `native-join-precall` | detects slot data tag omitted mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 333 | `native-join-precall` | detects slot writable guards omitted mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 334 | `native-join-precall` | detects invalid site accepted mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 335 | `native-join-precall` | detects invalid fault accepted mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 336 | `native-join-precall` | detects invalid phase accepted mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 337 | `native-join-precall` | detects wrong role reflection mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 338 | `native-join-precall` | detects skip primitive custody mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 339 | `native-join-precall` | detects skip metadata custody mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 340 | `native-join-precall` | detects descriptor borrow not retired mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 341 | `native-join-precall` | detects busy not released mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 342 | `native-join-precall` | detects false acceptance mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 343 | `native-join-precall` | detects claimed phase refused mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 344 | `native-join-precall` | detects checked phase refused mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 345 | `native-join-precall` | detects failed phase refused mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 346 | `native-join-precall` | detects prior invalid fault refused mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 347 | `native-join-precall` | detects prior mismatch fault refused mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 348 | `native-join-precall` | detects prior internal fault refused mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 349 | `native-join-precall` | detects null held shell accepted mutation without enabling constructor or alias supply | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 350 | `native-join-runtime-pin` | retains one same-owner run shell and ready pin without generating work or starting observation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 351 | `native-join-runtime-pin` | keeps preparation free of constructors, observation, dispatch and other operational capabilities | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 352 | `native-join-runtime-pin` | rejects the syntactically valid species mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 353 | `native-join-runtime-pin` | rejects the syntactically valid constructor mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 354 | `native-join-runtime-pin` | rejects the syntactically valid then mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 355 | `native-join-runtime-pin` | rejects the syntactically valid constructor parent mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 356 | `native-join-runtime-pin` | rejects the syntactically valid prototype parent mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 357 | `native-join-runtime-pin` | rejects the syntactically valid first failure mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 358 | `native-join-runtime-pin` | rejects the syntactically valid main pending mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 359 | `native-join-runtime-pin` | rejects the syntactically valid failure readiness mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 360 | `native-join-runtime-pin` | rejects the syntactically valid shell identity mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 361 | `native-join-runtime-pin` | rejects the syntactically valid identity origin mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 362 | `native-join-runtime-pin` | rejects the syntactically valid pin origin mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 363 | `native-join-runtime-pin` | rejects the syntactically valid closed dispatch mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 364 | `native-join-runtime-pin` | rejects the syntactically valid closed observation mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 365 | `native-join-runtime-pin` | rejects the syntactically valid writable flags mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 366 | `native-join-runtime-pin` | rejects the syntactically valid enumerable flags mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 367 | `native-join-runtime-pin` | rejects the syntactically valid configurable flags mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 368 | `native-join-runtime-pin` | rejects the syntactically valid post pin drift mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 369 | `native-join-runtime-pin` | rejects the syntactically valid post sealed mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 370 | `native-join-runtime-pin` | rejects the syntactically valid post cleanup record mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 371 | `native-join-runtime-pin` | rejects the syntactically valid baseline ready mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 372 | `native-join-runtime-pin` | rejects the syntactically valid baseline constructor mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 373 | `native-join-runtime-pin` | rejects the syntactically valid pin fault position mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 374 | `native-join-runtime-pin` | rejects the syntactically valid intermediate stops mutation | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 375 | `native-join-runtime-pin` | keeps both roles and all execution/observation fields closed, including cleanup under an earlier HTTP stop | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 376 | `native-join-runtime-pin` | rejects entry and post-binding copies/foreign owners/revoked Proxies without hooks or foreign writes | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 377 | `native-join-runtime-pin` | retains every allocation/freeze prefix, first failure and the stopped run/cleanup distinction | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 378 | `native-join-runtime-pin` | rejects all live descriptor/prototype changes without invoking getter hooks or re-pinning | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 379 | `native-join-runtime-pin` | rejects later sealing, stop, record replacement and pin drift at the post without hooks, keeping stopped cleanup read-only | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 380 | `native-join-runtime-pin` | stops at the pin when the module baseline was captured from an already altered realm | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 381 | `native-join-runtime-pin` | stops at the retained identity on synchronous cancellation without allocating the pin or losing the prefix | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 382 | `native-join-runtime-pin` | retains the original shell and revokes its preparation on a duplicate request without regeneration | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 383 | `native-join-scan-values` | retains only six initial scan scalars in the same creator and never lets the old refusal start a scan | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 384 | `native-join-scan-values` | rejects each changed initial scalar and recovery reference without restoring or rewriting it | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 385 | `native-join-scan-values` | keeps counter ranges role-specific and completed prefixes no greater than attempted effects | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 386 | `native-join-scan-values` | maps only the nine fixed control reasons and does not infer a field failure cause from its ID | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 387 | `native-join-scan-values` | inspects the same creator scalars and entry facts without claim, interruption, counter or diagnostic writes | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 388 | `native-join-scan-values` | returns the fixed 19-node schema and 131 ordered keys without looking at an owner object or executing a scan | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 389 | `native-join-scan-values` | matches the role-specific reservation arithmetic without charging or claiming actual probe execution | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 390 | `native-join-scan-values` | accepts only the 192 fixed failure IDs and refuses malformed slots, variants and raw hooks | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 391 | `native-join-scan-values` | never coerces raw references or numeric boxes and does not expose a schema read as owner qualification | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 392 | `native-join-scan-values` | has only fixed primitive selectors and readonly guards without native operations, state writers or operational callers | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 393 | `native-join-scan-values` | detects field mapping drift at N01/1 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 394 | `native-join-scan-values` | detects field mapping drift at N01/2 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 395 | `native-join-scan-values` | detects field mapping drift at N01/3 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 396 | `native-join-scan-values` | detects field mapping drift at N01/4 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 397 | `native-join-scan-values` | detects field mapping drift at N01/5 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 398 | `native-join-scan-values` | detects field mapping drift at N01/6 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 399 | `native-join-scan-values` | detects field mapping drift at N01/7 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 400 | `native-join-scan-values` | detects field mapping drift at N01/8 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 401 | `native-join-scan-values` | detects field mapping drift at N01/9 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 402 | `native-join-scan-values` | detects field mapping drift at N01/10 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 403 | `native-join-scan-values` | detects field mapping drift at N01/11 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 404 | `native-join-scan-values` | detects field mapping drift at N01/12 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 405 | `native-join-scan-values` | detects field mapping drift at N01/13 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 406 | `native-join-scan-values` | detects field mapping drift at N01/14 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 407 | `native-join-scan-values` | detects field mapping drift at N01/15 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 408 | `native-join-scan-values` | detects field mapping drift at N01/16 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 409 | `native-join-scan-values` | detects field mapping drift at N01/17 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 410 | `native-join-scan-values` | detects field mapping drift at N01/18 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 411 | `native-join-scan-values` | detects field mapping drift at N01/19 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 412 | `native-join-scan-values` | detects field mapping drift at N01/20 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 413 | `native-join-scan-values` | detects field mapping drift at N01/21 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 414 | `native-join-scan-values` | detects field mapping drift at N01/22 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 415 | `native-join-scan-values` | detects field mapping drift at N01/23 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 416 | `native-join-scan-values` | detects field mapping drift at N01/24 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 417 | `native-join-scan-values` | detects field mapping drift at N01/25 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 418 | `native-join-scan-values` | detects field mapping drift at N01/26 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 419 | `native-join-scan-values` | detects field mapping drift at N01/27 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 420 | `native-join-scan-values` | detects field mapping drift at N01/28 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 421 | `native-join-scan-values` | detects field mapping drift at N01/29 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 422 | `native-join-scan-values` | detects field mapping drift at N01/30 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 423 | `native-join-scan-values` | detects field mapping drift at N01/31 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 424 | `native-join-scan-values` | detects field mapping drift at N01/32 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 425 | `native-join-scan-values` | detects field mapping drift at N01/33 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 426 | `native-join-scan-values` | detects field mapping drift at N01/34 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 427 | `native-join-scan-values` | detects field mapping drift at N01/35 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 428 | `native-join-scan-values` | detects field mapping drift at N01/36 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 429 | `native-join-scan-values` | detects field mapping drift at N01/37 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 430 | `native-join-scan-values` | detects field mapping drift at N01/38 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 431 | `native-join-scan-values` | detects field mapping drift at N01/39 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 432 | `native-join-scan-values` | detects field mapping drift at N01/40 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 433 | `native-join-scan-values` | detects field mapping drift at N01/41 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 434 | `native-join-scan-values` | detects field mapping drift at N01/42 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 435 | `native-join-scan-values` | detects field mapping drift at N01/43 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 436 | `native-join-scan-values` | detects field mapping drift at N01/44 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 437 | `native-join-scan-values` | detects field mapping drift at N01/45 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 438 | `native-join-scan-values` | detects field mapping drift at N01/46 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 439 | `native-join-scan-values` | detects field mapping drift at N01/47 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 440 | `native-join-scan-values` | detects field mapping drift at N01/48 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 441 | `native-join-scan-values` | detects field mapping drift at N01/49 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 442 | `native-join-scan-values` | detects field mapping drift at N01/50 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 443 | `native-join-scan-values` | detects field mapping drift at N01/51 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 444 | `native-join-scan-values` | detects field mapping drift at N01/52 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 445 | `native-join-scan-values` | detects field mapping drift at N01/53 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 446 | `native-join-scan-values` | detects field mapping drift at N01/54 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 447 | `native-join-scan-values` | detects field mapping drift at N01/55 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 448 | `native-join-scan-values` | detects field mapping drift at N01/56 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 449 | `native-join-scan-values` | detects field mapping drift at N01/57 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 450 | `native-join-scan-values` | detects field mapping drift at N01/58 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 451 | `native-join-scan-values` | detects field mapping drift at N01/59 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 452 | `native-join-scan-values` | detects field mapping drift at N01/60 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 453 | `native-join-scan-values` | detects field mapping drift at N01/61 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 454 | `native-join-scan-values` | detects field mapping drift at N01/62 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 455 | `native-join-scan-values` | detects field mapping drift at N01/63 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 456 | `native-join-scan-values` | detects field mapping drift at N01/64 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 457 | `native-join-scan-values` | detects field mapping drift at N01/65 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 458 | `native-join-scan-values` | detects field mapping drift at N02/1 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 459 | `native-join-scan-values` | detects field mapping drift at N02/2 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 460 | `native-join-scan-values` | detects field mapping drift at N02/3 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 461 | `native-join-scan-values` | detects field mapping drift at N02/4 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 462 | `native-join-scan-values` | detects field mapping drift at N02/5 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 463 | `native-join-scan-values` | detects field mapping drift at N02/6 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 464 | `native-join-scan-values` | detects field mapping drift at N02/7 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 465 | `native-join-scan-values` | detects field mapping drift at N02/8 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 466 | `native-join-scan-values` | detects field mapping drift at N03/1 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 467 | `native-join-scan-values` | detects field mapping drift at N03/2 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 468 | `native-join-scan-values` | detects field mapping drift at N03/3 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 469 | `native-join-scan-values` | detects field mapping drift at N03/4 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 470 | `native-join-scan-values` | detects field mapping drift at N03/5 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 471 | `native-join-scan-values` | detects field mapping drift at N04/1 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 472 | `native-join-scan-values` | detects field mapping drift at N04/2 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 473 | `native-join-scan-values` | detects field mapping drift at N04/3 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 474 | `native-join-scan-values` | detects field mapping drift at N04/4 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 475 | `native-join-scan-values` | detects field mapping drift at N04/5 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 476 | `native-join-scan-values` | detects field mapping drift at N04/6 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 477 | `native-join-scan-values` | detects field mapping drift at N05/1 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 478 | `native-join-scan-values` | detects field mapping drift at N05/2 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 479 | `native-join-scan-values` | detects field mapping drift at N05/3 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 480 | `native-join-scan-values` | detects field mapping drift at N05/4 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 481 | `native-join-scan-values` | detects field mapping drift at N06/1 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 482 | `native-join-scan-values` | detects field mapping drift at N06/2 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 483 | `native-join-scan-values` | detects field mapping drift at N06/3 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 484 | `native-join-scan-values` | detects field mapping drift at N06/4 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 485 | `native-join-scan-values` | detects field mapping drift at N06/5 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 486 | `native-join-scan-values` | detects field mapping drift at N06/6 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 487 | `native-join-scan-values` | detects field mapping drift at N07/1 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 488 | `native-join-scan-values` | detects field mapping drift at N07/2 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 489 | `native-join-scan-values` | detects field mapping drift at N07/3 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 490 | `native-join-scan-values` | detects field mapping drift at N07/4 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 491 | `native-join-scan-values` | detects field mapping drift at N07/5 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 492 | `native-join-scan-values` | detects field mapping drift at N07/6 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 493 | `native-join-scan-values` | detects field mapping drift at N07/7 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 494 | `native-join-scan-values` | detects field mapping drift at N08/1 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 495 | `native-join-scan-values` | detects field mapping drift at N08/2 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 496 | `native-join-scan-values` | detects field mapping drift at N08/3 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 497 | `native-join-scan-values` | detects field mapping drift at N08/4 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 498 | `native-join-scan-values` | detects field mapping drift at N08/5 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 499 | `native-join-scan-values` | detects field mapping drift at N08/6 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 500 | `native-join-scan-values` | detects field mapping drift at N08/7 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 501 | `native-join-scan-values` | detects field mapping drift at N09/1 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 502 | `native-join-scan-values` | detects field mapping drift at N09/2 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 503 | `native-join-scan-values` | detects field mapping drift at N09/3 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 504 | `native-join-scan-values` | detects field mapping drift at N09/4 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 505 | `native-join-scan-values` | detects field mapping drift at N09/5 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 506 | `native-join-scan-values` | detects field mapping drift at N09/6 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 507 | `native-join-scan-values` | detects field mapping drift at N09/7 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 508 | `native-join-scan-values` | detects field mapping drift at N10/1 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 509 | `native-join-scan-values` | detects field mapping drift at N10/2 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 510 | `native-join-scan-values` | detects field mapping drift at N10/3 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 511 | `native-join-scan-values` | detects field mapping drift at N10/4 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 512 | `native-join-scan-values` | detects field mapping drift at N10/5 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 513 | `native-join-scan-values` | detects field mapping drift at N11/1 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 514 | `native-join-scan-values` | detects field mapping drift at N11/2 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 515 | `native-join-scan-values` | detects field mapping drift at N11/3 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 516 | `native-join-scan-values` | detects field mapping drift at N12/1 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 517 | `native-join-scan-values` | detects field mapping drift at N12/2 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 518 | `native-join-scan-values` | detects field mapping drift at N13/1 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 519 | `native-join-scan-values` | detects field mapping drift at N13/2 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 520 | `native-join-scan-values` | detects field mapping drift at N14/1 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 521 | `native-join-scan-values` | detects field mapping drift at N15/1 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 522 | `native-join-scan-values` | detects field mapping drift at N15/2 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 523 | `native-join-scan-values` | detects field mapping drift at N15/3 | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 524 | `native-join-scan-values` | detects initial rawRoot === controlRoot mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 525 | `native-join-scan-values` | detects initial recovery === joinRecovery mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 526 | `native-join-scan-values` | detects initial joinScanOwner === none mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 527 | `native-join-scan-values` | detects initial joinScanInterrupted === false mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 528 | `native-join-scan-values` | detects initial runScanEffectAttempts === 0 mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 529 | `native-join-scan-values` | detects initial runScanLastCompleted === 0 mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 530 | `native-join-scan-values` | detects initial cleanupScanEffectAttempts === 0 mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 531 | `native-join-scan-values` | detects initial cleanupScanLastCompleted === 0 mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 532 | `native-join-scan-values` | detects guard origin mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 533 | `native-join-scan-values` | detects guard recovery mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 534 | `native-join-scan-values` | detects owner mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 535 | `native-join-scan-values` | detects interruption mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 536 | `native-join-scan-values` | detects run attempted mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 537 | `native-join-scan-values` | detects run busy mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 538 | `native-join-scan-values` | detects run check mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 539 | `native-join-scan-values` | detects run code mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 540 | `native-join-scan-values` | detects cleanup attempted mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 541 | `native-join-scan-values` | detects cleanup busy mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 542 | `native-join-scan-values` | detects cleanup check mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 543 | `native-join-scan-values` | detects cleanup code mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 544 | `native-join-scan-values` | detects started baseline mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 545 | `native-join-scan-values` | detects primary baseline mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 546 | `native-join-scan-values` | detects revoked baseline mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 547 | `native-join-scan-values` | detects sealed baseline mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 548 | `native-join-scan-values` | detects current baseline mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 549 | `native-join-scan-values` | detects run cap mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 550 | `native-join-scan-values` | detects cleanup cap mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 551 | `native-join-scan-values` | detects prefix cap mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 552 | `native-join-scan-values` | detects effects type mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 553 | `native-join-scan-values` | detects completed type mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 554 | `native-join-scan-values` | detects field ordinal type mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 555 | `native-join-scan-values` | detects busy omitted mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 556 | `native-join-scan-values` | detects N01.D65 omitted mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 557 | `native-join-scan-values` | detects N19.proxy omitted mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 558 | `native-join-scan-values` | detects N12.keys omitted mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 559 | `native-join-scan-values` | detects N14.frozen omitted mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 560 | `native-join-scan-values` | detects N16.proto omitted mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 561 | `native-join-scan-values` | detects A07 omitted mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 562 | `native-join-scan-values` | detects scan_counter omitted mutation while scan remains closed | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 563 | `native-join-scan-values` | keeps field positions, role literals and the initial readonly projection finite at the semantic boundary | 台帳の外 | MPの表になし | `Error: ENOENT: no such file or directory, open '/work/src/re` | ①-保留 |
| 564 | `native-session-boundary` | rejects a terminal from a different closed source/core without changing its diagnostic history | NDB-01 | RV06／08 | ファイルが読み込めない（`Cannot find module '/src/review/abort-scope-evidence-native-`） | ①-削除（RV06・RV08、NS01§10） |
| 565 | `native-session-boundary` | rejects copy at the actual source boundary and retains both diagnostic layers | NDB-02 | RV06／08 | ファイルが読み込めない（`Cannot find module '/src/review/abort-scope-evidence-native-`） | ①-削除（RV06・RV08、NS01§10） |
| 566 | `native-session-boundary` | rejects duplicate at the actual source boundary and retains both diagnostic layers | NDB-03 | RV06／08 | ファイルが読み込めない（`Cannot find module '/src/review/abort-scope-evidence-native-`） | ①-削除（RV06・RV08、NS01§10） |
| 567 | `native-session-boundary` | discards unpublished drafts at cancel_pre and preserves cancellation | NDB-04 | RV06／08 | ファイルが読み込めない（`Cannot find module '/src/review/abort-scope-evidence-native-`） | ①-削除（RV06・RV08、NS01§10） |
| 568 | `native-session-boundary` | discards unpublished drafts at cancel_post and preserves cancellation | NDB-05 | RV06／08 | ファイルが読み込めない（`Cannot find module '/src/review/abort-scope-evidence-native-`） | ①-削除（RV06・RV08、NS01§10） |
| 569 | `native-session-boundary` | discards unpublished drafts at cancel_gap and preserves cancellation | NDB-06 | RV06／08 | ファイルが読み込めない（`Cannot find module '/src/review/abort-scope-evidence-native-`） | ①-削除（RV06・RV08、NS01§10） |
| 570 | `native-session-boundary` | rejects all source consumers after close and does not return source/core identity handles | NDB-07 | RV06／08 | ファイルが読み込めない（`Cannot find module '/src/review/abort-scope-evidence-native-`） | ①-削除（RV06・RV08、NS01§10） |
| 571 | `native-session-boundary` | does not trust a successful-looking ready callback without the same registered generation | NDB-08 | RV06／08 | ファイルが読み込めない（`Cannot find module '/src/review/abort-scope-evidence-native-`） | ①-削除（RV06・RV08、NS01§10） |
| 572 | `native-session-composition` | retains the sealed construction failure before the native owner is created | ND-01 | RV01／RV06 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（条件付き。RV06・RV08、NS01§10） |
| 573 | `native-session-composition` | connects native cleanup and the sole consumer to a fresh real-class session/source before close | ND-02 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 574 | `native-session-composition` | accepts 403/body=true once, with no public release decision | ND-03 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（条件付き。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 575 | `native-session-composition` | accepts 404/body=true once, with no public release decision | ND-04 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（条件付き。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 576 | `native-session-composition` | accepts 403/body=false once, with no public release decision | ND-05 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（条件付き。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 577 | `native-session-composition` | accepts 404/body=false once, with no public release decision | ND-06 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（条件付き。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 578 | `native-session-composition` | preserves HTTP 401 and rejected cleanup through actual session closure | ND-07 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（条件付き。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 579 | `native-session-composition` | preserves HTTP 403 and rejected cleanup through actual session closure | ND-08 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（条件付き。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 580 | `native-session-composition` | keeps canonical responseBytes cap and diagnostics before native acquisition | ND-09 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（条件付き。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 581 | `native-session-composition` | keeps canonical totalBytes cap and diagnostics before native acquisition | ND-10 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（条件付き。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 582 | `native-session-composition` | keeps four final slots at request cap 4 | ND-11 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（条件付き。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 583 | `native-session-composition` | keeps four final slots at request cap 5 | ND-12 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（条件付き。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 584 | `native-session-composition` | retains invalid parent rejection before native acquisition 0 | ND-13 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-移行（SA-06と同じ試験。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 585 | `native-session-composition` | retains invalid parent rejection before native acquisition 1 | ND-14 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（条件付き。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 586 | `native-session-composition` | retains invalid parent rejection before native acquisition 2 | ND-15 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（条件付き。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 587 | `native-session-composition` | synchronously revokes on external cancel, joins the same cleanup until the original boundary and retains late facts | ND-16 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（条件付き。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 588 | `native-session-composition` | stops an already cancelled run before readiness or native creation and frees admission | ND-17 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-移行（SA-18と同じ試験。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 589 | `native-session-composition` | uses the canonical clock and does not create a fresh cleanup deadline | ND-18 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 590 | `native-session-composition` | keeps deadline_exceeded only when the canonical run deadline itself is reached | ND-19 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（条件付き。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 591 | `native-session-composition` | rejects reuse of the injected Response across fresh actual-class runs | ND-20 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 592 | `native-session-composition` | rejects caller session supply | ND-21 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 593 | `native-session-composition` | rejects caller consumer supply | ND-22 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 594 | `native-session-composition` | rejects caller driver supply | ND-23 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 595 | `native-session-composition` | rejects caller cleanup supply | ND-24 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 596 | `native-session-composition` | rejects caller binding supply | ND-25 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 597 | `native-session-composition` | rejects caller fetch supply | ND-26 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 598 | `native-session-composition` | returns frozen diagnostic copies with no live session/source/budget/consumer capabilities | ND-27 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 599 | `native-session-composition` | copies parent bytes with native accessors and never invokes shadow getters | ND-28 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 600 | `native-session-composition` | rejects proxy/accessor input and shared parent storage without exposing exception text | ND-29 | RV06／08／12 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03） |
| 601 | `native-session-composition` | keeps the entry out of the runtime class and consumes the fresh-fake friend only once | ND-30 | RV13 | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-削除（族1、ED03） |
| 602 | `native-status-diagnostic` | allocates three unobserved slots before binding and seals a non-authoritative copy | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 603 | `native-status-diagnostic` | spends binding on duplicate_binding and refuses observations after failure | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 604 | `native-status-diagnostic` | spends binding on foreign_binding and refuses observations after failure | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 605 | `native-status-diagnostic` | spends binding on binding_retry and refuses observations after failure | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 606 | `native-status-diagnostic` | spends binding on before_binding and refuses observations after failure | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 607 | `native-status-diagnostic` | retains hard HTTP and cleanup failure independently without replacing the first reason | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 608 | `native-status-diagnostic` | records release_403 without inventing a stop or executable permission | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 609 | `native-status-diagnostic` | records release_404 without inventing a stop or executable permission | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 610 | `native-status-diagnostic` | records no_body without inventing a stop or executable permission | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 611 | `native-status-diagnostic` | keeps the first cancel_then_header reason while retaining subsequent HTTP and cleanup | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 612 | `native-status-diagnostic` | keeps the first deadline_then_header reason while retaining subsequent HTTP and cleanup | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 613 | `native-status-diagnostic` | keeps parent404 local and other purpose slots unobserved | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 614 | `native-status-diagnostic` | retains the hard auth_403 code ahead of teardown failure | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 615 | `native-status-diagnostic` | retains the hard parent_403 code ahead of teardown failure | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 616 | `native-status-diagnostic` | fails closed on duplicate_header with immutable foreign diagnostics | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 617 | `native-status-diagnostic` | fails closed on duplicate_cleanup with immutable foreign diagnostics | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 618 | `native-status-diagnostic` | fails closed on cleanup_before_header with immutable foreign diagnostics | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 619 | `native-status-diagnostic` | fails closed on confirmed_without_pending with immutable foreign diagnostics | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 620 | `native-status-diagnostic` | fails closed on duplicate_consume with immutable foreign diagnostics | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 621 | `native-status-diagnostic` | fails closed on accept_without_cleanup with immutable foreign diagnostics | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 622 | `native-status-diagnostic` | fails closed on wrong_purpose with immutable foreign diagnostics | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 623 | `native-status-diagnostic` | fails closed on foreign_attempt with immutable foreign diagnostics | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 624 | `native-status-diagnostic` | fails closed on copy_attempt with immutable foreign diagnostics | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 625 | `native-status-diagnostic` | fails closed on foreign_window with immutable foreign diagnostics | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 626 | `native-status-diagnostic` | fails closed on retry_after_refusal with immutable foreign diagnostics | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 627 | `native-status-diagnostic` | fails closed on duplicate_teardown with immutable foreign diagnostics | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 628 | `native-status-diagnostic` | never upgrades pending_seal cleanup after termination | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 629 | `native-status-diagnostic` | never upgrades pending_late_success cleanup after termination | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 630 | `native-status-diagnostic` | never upgrades unconfirmed_late_success cleanup after termination | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 631 | `native-status-diagnostic` | ignores every writer and a second seal after sealing without altering the retained copy | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 632 | `native-status-diagnostic` | preserves ordinal1 while later503/200 observations are counted separately | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 633 | `native-status-diagnostic` | rejects duplicate_later without rewriting ordinal1 | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 634 | `native-status-diagnostic` | rejects ordinal_gap without rewriting ordinal1 | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 635 | `native-status-diagnostic` | rejects ordinal_limit without rewriting ordinal1 | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 636 | `native-status-diagnostic` | has no I/O, clock, native or registration capability and exposes only fixed-case data | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 637 | `native-status-diagnostic` | rejects external supply 0 | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 638 | `native-status-diagnostic` | rejects external supply 1 | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 639 | `native-status-diagnostic` | rejects external supply 2 | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 640 | `native-status-diagnostic` | rejects external supply 3 | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 641 | `native-status-diagnostic` | rejects external supply 4 | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 642 | `native-status-diagnostic` | rejects external supply 5 | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 643 | `native-status-diagnostic` | rejects external supply 6 | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 644 | `native-status-diagnostic` | rejects external supply 7 | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 645 | `native-status-diagnostic` | rejects external supply 8 | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 646 | `native-status-diagnostic` | rejects external supply 9 | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 647 | `native-status-diagnostic` | rejects accessors and proxies before invoking any trap | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 648 | `native-status-diagnostic` | rejects inconsistent cleanup_body_mismatch without upgrading cleanup | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 649 | `native-status-diagnostic` | rejects inconsistent cleanup_reason_mismatch without upgrading cleanup | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 650 | `native-status-diagnostic` | rejects inconsistent cleanup_kind_mismatch without upgrading cleanup | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 651 | `native-status-diagnostic` | rejects inconsistent pending_with_kind without upgrading cleanup | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 652 | `native-status-diagnostic` | retains later-attempt cleanup failure and stops without altering ordinal1 facts | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 653 | `native-status-diagnostic` | refuses to replace an attempt whose cleanup is still pending | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 654 | `native-status-diagnostic` | records a later non-retryable status as invalid_response, matching the contract | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 655 | `native-status-diagnostic` | lets a no-response attempt end and be retried without a header or cleanup claim | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
| 656 | `native-status-diagnostic` | refuses a header after the same attempt ended without a response | 台帳の外 | MPの表になし | ファイルが読み込めない（`Cannot find module '../../src/review/abort-scope-evidence-na`） | ①-保留 |
