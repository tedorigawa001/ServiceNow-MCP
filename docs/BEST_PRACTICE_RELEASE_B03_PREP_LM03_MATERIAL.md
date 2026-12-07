# B-03準備：準備の段のコードをLM03へ移すかの材料

Version: release-b03-prep-lm03-material-draft-0.1 / Date: 2026-12-07。
Status: **B-03準備の材料の文書。進め方は2026-12-07に承認した（§1）。仕分けはまだ行っていない。仕分けの区分の決め方は、次の判定表で出す（§4）。** 処遇は決めない。試験は動かしていない。mainの旧試験・fixture・期待値・ソース・buildの設定は変えていない。LM03のファイルは作っていない。

draft-0.1の決裁記録：記録時のHEADは`71ef210`。2026-12-07、ユーザーがB-03準備の判定表をおすすめ案で承認したことにより、この文書を作った。(1) 範囲は、474件の材料に加え、LM03の入口を使う件（注入の組14件、facts-workflow #26〜29、UN-01〜62）の材料も出す。(2) 読むだけで、旧rootの準備の段のコードと2つの入口を、bridge分岐への依存で仕分ける（移せる／bridgeと分けられない／移す要がない）。(3) 仕分けの単位は、474件と同じファイルごとの組に、2つの入口を足したものとする。関数ごとの結果は、各組の中に書く。(4) 材料はこの文書に置き、[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§8から日付のある追記で参照する。(5) 読むだけにする。ソース・試験・期待値・buildの設定は変えない。試験は動かさない。LM03のファイルは作らない。処遇は決めない。(6) この文書の案を先に作り、判定表を出してから仕分けに入る。判定表では、ファイルごとの組を「9ファイル」としていたが、数え直すと10ファイルだった（§3）。同じcommitで、B-03設計を変えた。

正式発行口閉鎖・全体受付無効・通常経路未切替・Unknown・VM／監視／telemetry調査保留を維持する。保証低下・旧試験削除／skip／期待値弱化・friend撤去・BG02の実装・専用build・child実行・設定変更・公開は、この文書では行わない。

## 1 承認した進め方（2026-12-07）

元は[台帳の外の556件の下ごしらえ](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_OUT_OF_LEDGER_LANE_PREP.md)§6の論点3（2026-12-06承認）の「B-03準備では、準備の段のコードをLM03へ移すかと、移すときの試験の形を、材料として出すだけにする」と、[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§8の2026-12-06の追記である。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | B-03準備の範囲 | 474件の材料（準備の段のコードをLM03へ移すかと、試験の形）に加え、LM03の入口を使う件（注入の組14件、facts-workflow #26〜29、UN-01〜62）の材料も出す |
| 2 | 材料の作り方 | 読むだけで、旧rootの準備の段のコードと2つの入口を、bridge分岐への依存で仕分ける（移せる／bridgeと分けられない／移す要がない） |
| 3 | 仕分けの単位 | 474件と同じファイルごとの組に、2つの入口を足す。関数ごとの結果は、各組の中に書く |
| 4 | 置き場所 | 新しい文書（この文書）に置き、B-03設計§8から日付のある追記で参照する |
| 5 | 範囲の限り | 読むだけにする。ソース・試験・期待値・buildの設定は変えない。試験は動かさない。LM03のファイルは作らない。処遇は決めない |
| 6 | 進める順 | この文書の案を先に作り、判定表を出してから仕分けに入る |

## 2 材料

- 旧root：[旧ND root](../src/review/abort-scope-evidence-native-diagnostic.ts)。2つの入口は `createInjectedNativeDiagnosticWorkflow`（1644行）と `runNativeDiagnosticFaultFixture`（1707行）である。
- LM03の案：B-03設計§2のLM03（`native-diagnostic-injected.ts`。bridgeなしの注入workflowと固定fault runner）。B-03設計§2は「**bridge分岐の切出しは未解決の実装前gate**である」とし、LM03へそのままoptional bridge引数をexportする案を不可としている。
- BG02の設計：[BG02境界設計](BEST_PRACTICE_NATIVE_DIAGNOSTIC_BG02_BOUNDARY_DESIGN.md)と、そこから分かれたJR-A・JR-B・CF・構築回収の各設計。
- 件の行：[族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)のうち、台帳のIDの欄が「台帳の外」で、laneの欄が「RV12（B-03のBG02）」の行。下の「#」は一覧の「#」の欄の番号である。
- UN-01〜62：B-03設計§5の故障matrix。

## 3 仕分けの単位

474件のファイルごとの組（10ファイル）と、2つの入口である。件数は族4の一覧の行を数えたものである。

| # | 単位 | 件数 | 内訳 |
|---|---|---|---|
| 1 | `native-join-execution-seed` | 75 | 文面の試験 |
| 2 | `native-join-execution-values` | 35 | 文面の試験 |
| 3 | `native-join-handlers` | 31 | 文面の試験 |
| 4 | `native-join-live-state` | 68 | 文面の試験 |
| 5 | `native-join-precall` | 37 | 文面の試験 |
| 6 | `native-join-runtime-pin` | 33 | 文面の試験 |
| 7 | `native-join-scan-values` | 181 | 文面の試験 |
| 8 | `native-join-generation` | 6 | 文面の組（#203〜208）。同じファイルの注入の組5件は#11の入口で扱う |
| 9 | `native-control-preparation` | 6 | 文面の組（#11〜14・20・21）。同じファイルの注入の組5件は#11の入口で扱う |
| 10 | `native-construction-recovery` | 2 | 文面の組（#2・3）。同じファイルの注入の組4件は#11の入口で扱い、probeの4件（#5〜7・9）はRV12の部分だけを扱う |
| 11 | 入口 `createInjectedNativeDiagnosticWorkflow` | — | 作業側の読みでは、注入の組14件（construction-recovery 4件、control-preparation 5件、generation 5件）とfacts-workflow #26〜29が使う |
| 12 | 入口 `runNativeDiagnosticFaultFixture` | — | 作業側の読みでは、UN-01〜62（B-03設計§5）が使う |

1〜10の計は474件（`native-join-*` の7ファイルの460件と、文面の組の14件）である。11・12の件と入口の結び付きは作業側の読みで、仕分けの中で確かめる。

## 4 仕分けの区分（次の判定表で出す）

区分の名前は、承認した進め方の「移せる／bridgeと分けられない／移す要がない」である。それぞれをどう決めるか（どの関数を準備の段とみるか、何をbridge分岐への依存とみるか、試験の形をどこまで書くか）は、まだ決めていない。次の判定表で出す。

## 5 確かめていないこと

- 試験は動かしていない。旧rootの準備の段のコードは、まだ仕分けのために読んでいない。
- 11・12の入口と件の結び付きは、作業側の読みである。
- この文書で、474件などの処遇、RV12のAP01の審査、BG02の実装前gate、B-03の承認、LM03の実装、AP02の取り込みの時期は決まらない。
