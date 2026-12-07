# B-03準備：準備の段のコードをLM03へ移すかの材料

Version: release-b03-prep-lm03-material-draft-0.11 / Date: 2026-12-07。
Status: **B-03準備の材料の文書。進め方は2026-12-07に承認した（§1）。仕分けの区分の決め方は2026-12-07に承認した（§4）。仕分けの結果は、2026-12-07に審査の材料として承認した（§6。依存の線と区分は決めていない）。** 処遇は決めない。試験は動かしていない。mainの旧試験・fixture・期待値・ソース・buildの設定は変えていない。LM03のファイルは作っていない。

draft-0.11のレビュー修正：レビュー修正の基準HEADは`0639aaa`（修正時のHEADは`0639aaa`）。直前のcommitで足した§6.6の作業側の読みを、その場で直した。「`allocateNativeDiagnosticConstruction` の全体を、名前と印を保ったまま1つのファイルに移す場合」は足りなかった。モデルは、この関数の外のmoduleの直下にあるJR-B-BASEの区画（209〜244行。`native-join-runtime-pin` のモデルが印で切り出し、ほかのモデルも印をimportして使う）と、`data`（252行。`native-construction-recovery` のモデルが名前で探す）も引く。これらも同じファイルに移す場合と改め、moduleの直下でモデルが引く所は全部は洗い出していないと書き添えた。Status、決裁記録、§6.6のほかの箇条、§6のほかの節、§1〜§5は変えていない。同じcommitで、B-03設計§8の追記の言い方を直した。

draft-0.10の決裁記録：記録時のHEADは`62950f9`。2026-12-07、ユーザーが仕分けの結果の判定表をおすすめ案で承認した。(1) §6の結果を、§5の確かめていないことを付けたまま、審査の材料として承認する。(2) 依存の線はここでは引かず、3つの段を書いたまま審査に渡す。(3) #1〜#8（466件）は「決めきれない」のまま審査に渡し、BG02の実接続を進めるかの決定を、別の論点として残す。(4) 試験の形は、3つを条件を付けたまま渡す。(5) 審査の前に、モデルが旧rootの形に頼っている所だけを読んで足す（読むだけ）。入口と件の結び付きは足さない。(6) B-03設計§8のチェックは付けず、結果を参照する日付のある追記だけを足す。(7) 変えるのは、この文書とB-03設計§8の追記だけとする。(8) 記録の見出し「作業記録」はこのまま残し、旧rootの487行のコメントを§6.1の裏付けとして足す。これにより、Statusの「仕分けの結果の案を§6に置いた（未承認）。」、§6の見出し、§6の前置きを改めた。3つとも`bdb97b5`で書いた文である。§6.1に箇条を1つ足し、§6.6と§6.7を足した。§6.1〜§6.5の表とほかの箇条、§6.2の「区分（案）」の欄、§1〜§5は変えていない。同じcommitで、B-03設計を変えた。

draft-0.9のレビュー修正：レビュー修正の基準HEADは`bdb97b5`（修正時のHEADは`bdb97b5`）。直前のcommitで足した§6を、その場で直した。(1) §6.1のJR-B-PREPの行の「書くのはJR-Aの `rejectJoinGeneration` を通してだけ」は合っていなかった。JR-B-PREPはJR-Aの `beginRunGeneration` も呼び、これは474行で `started` に書く。行にこの道を足し、§6.2の#6の欄にも「JR-Aを通して書く」と書いた。区分（案）は変わらない。(2) §6.1の空制御準備の行の「1413行」は、列の見出しの4つの関数ではなく `initializeLegacyWorkflow` の本文の文なので、そう書き分けた。(3) §6.3に、数の数え方（名前が現れる回数。importの行も含む）と、`native-status-diagnostic`・`native-diagnostic-pure` を表に入れていない理由を足した。Status、ほかの記録、§1〜§5、§6のほかの所は変えていない。

draft-0.8の作業記録：記録時のHEADは`9edb8e8`。承認した進め方（§1）と区分の決め方（§4）に従って仕分けを行い、結果の案を§6として足した（未承認）。§6は§5の後に置いた。Statusの「仕分けはまだ行っていない。」は`ee36c67`で書いた文で、「仕分けの結果の案を§6に置いた（未承認）。」に改めた。§5の1つ目と2つ目の箇条は`d3dd148`で書いた文で、仕分けの後の状態に改め、モデルについての箇条を1つ足した。§3の#11・#12の内訳の読みは、§6.3で合わない所を書いたが、§3の表は変えていない。§1、§2、§4は変えていない。B-03設計は変えていない。

draft-0.7のレビュー修正：レビュー修正の基準HEADは`8001be2`（修正時のHEADは`8001be2`）。直前のcommitで足したdraft-0.6の記録の(2)を、その場で直した。「準備の段でない型（`NativeInput`、`Anchor`・`Record` など）」は、本文の「どの型が準備の段に当たるかは、仕分けで決める」より先に決めているように読めたので、「準備の段に当たらないかもしれない型（作業側の読み。…）」に改めた。本文、Status、ほかの記録、§1〜§5は変えていない。

draft-0.6のレビュー修正：レビュー修正の基準HEADは`ce3cc2d`（修正時のHEADは`ce3cc2d`）。直前のcommitで直した§4の材料の最初の箇条の型の文を、その場で直した。(1) 関数の中の型は328〜332行と394〜415行にしかないので、「など」を除いた。関数の外の型には261行（`NativeFault`）もあるので足した。(2) 2つの範囲には準備の段に当たらないかもしれない型（作業側の読み。`NativeInput`、`Anchor`・`Record` など）も入るのに、範囲がそのまま「準備の段の型」の範囲と読めたので、主語を「型は」とし、準備の段の型は例として書き、どの型が当たるかは仕分けで決めると書き添えた。draft-0.5の記録の「型は、関数の外（14〜207行）だけでなく、関数の中（328〜332行・394〜415行など）にもある」は、その時点の記録なので変えていない。Status、決裁記録、§4の表とほかの箇条、§1〜§3、§5は変えていない。

draft-0.5のレビュー修正：レビュー修正の基準HEADは`ee36c67`（修正時のHEADは`ee36c67`）。直前のcommitで足した§4の材料の最初の箇条を、その場で直した。「準備の段のコードを含むほぼ全部が、…の中の閉じた関数である」は、何の「ほぼ全部」かの主語がなく、263〜1637行は1717行の約8割なので「ほぼ全部」は強く、§4の論点1の範囲（関数・型）のうち型がこの関数の外にもあることが読み取れなかった。主語を「旧rootの1717行のうち、準備の段の関数は」とし、型の置き場所を足した。型は、関数の外（14〜207行）だけでなく、関数の中（328〜332行・394〜415行など）にもあるので、両方を書いた。Status、決裁記録、§4の表とほかの箇条、§1〜§3、§5は変えていない。

draft-0.4の決裁記録：記録時のHEADは`17cc0a9`。2026-12-07、ユーザーが仕分けの区分の判定表をおすすめ案で承認した。(1) 準備の段のコードの範囲は、474件の試験が文面で引く名前から始めて、呼ぶ関数をたどる。(2) bridge分岐への依存は、直接・呼び出し・閉じた変数の共有の3つの段とし、段ごとに分けて書く。(3) 「移す要がない」は、B-03設計§2のLM03の責務に当たらないものとし、どの責務に当たらないかを1つずつ書く。(4) 4つ目の欄「決めきれない」を足す。(5) 試験の形は、組ごとに当てはまる形を件数とともに挙げ、1つには絞らない。(6) 2つの入口は、入口からbridgeなしで通る道で仕分ける。(7) 区分の決め方は§4に書き、結果は新しい節に案として書き、チャットで報告する。これにより、Statusの「仕分けはまだ行っていない。仕分けの区分の決め方は、次の判定表で出す（§4）。」と、§4の見出しと本文を改めた。どちらも`d3dd148`で書いた文である。§4には、判定表の材料として旧rootを読んだ範囲も書いた。Statusのほかの文、ほかの記録、§1〜§3、§5は変えていない。B-03設計は変えていない。

draft-0.3のレビュー修正：レビュー修正の基準HEADは`324dad5`（修正時のHEADは`324dad5`）。直前のcommitで直した§3の10行目と、draft-0.2のレビュー修正の記録の(1)を、その場で直した。probeの8件のRV12の部分は、どの記録も「B-03」までしか書いておらず（[下ごしらえ](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_OUT_OF_LEDGER_LANE_PREP.md)§6の論点2の「RV12の部分は①-保留のまま、B-03で決める」、[NS01](BEST_PRACTICE_RELEASE_AP01_NS01_BINDING_GUARANTEE_REVIEW.md)§12、族4の一覧の処遇の欄）、B-03のどの段で扱うかは決まっていないのに、2か所とも「保証低下の審査で扱う」と狭めていた。2か所とも、下ごしらえ§6の論点2の言い方に揃え、§3の10行目には出どころを書き添えた。Status、決裁記録、§1、§2、§3のほかの行、§4、§5は変えていない。

draft-0.2のレビュー修正：レビュー修正の基準HEADは`d3dd148`（修正時のHEADは`d3dd148`）。直前のcommitで作ったこの文書を、その場で直した。(1) §3の10行目の「probeの4件（#5〜7・9）はRV12の部分だけを扱う」は、承認した範囲（§1の論点1。probeの部分は入っていない）を越え、§2の件の行（laneの欄が「RV12（B-03のBG02）」の行）とも食い違っていた。この文書の範囲の外とし、RV12の部分は①-保留のまま、B-03で決めると改めた。(2) §2の「そこから分かれたJR-A・JR-B・CF・構築回収の各設計」は、BG02境界設計から分かれたかを確かめていなかった。「BG02の作業の各設計（JR-A・JR-B・CF・構築回収）」に改めた。(3) §3の11行目の件数の欄を「—」から18（注入の組14件と#26〜29の4件）に改めた。12行目は、62が故障matrixの条件で一覧の行ではないので「—」のままとし、その理由を内訳の欄に書いた。Status、決裁記録、§1、§4、§5、B-03設計は変えていない。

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
- BG02の設計：[BG02境界設計](BEST_PRACTICE_NATIVE_DIAGNOSTIC_BG02_BOUNDARY_DESIGN.md)と、BG02の作業の各設計（JR-A・JR-B・CF・構築回収）。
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
| 10 | `native-construction-recovery` | 2 | 文面の組（#2・3）。同じファイルの注入の組4件は#11の入口で扱う。probeの4件（#5〜7・9）は、この文書の範囲の外（RV12の部分は①-保留のまま、B-03で決める。下ごしらえ§6の論点2） |
| 11 | 入口 `createInjectedNativeDiagnosticWorkflow` | 18 | 作業側の読みでは、注入の組14件（construction-recovery 4件、control-preparation 5件、generation 5件）とfacts-workflow #26〜29が使う |
| 12 | 入口 `runNativeDiagnosticFaultFixture` | — | 作業側の読みでは、UN-01〜62（B-03設計§5）が使う。62は故障matrixの条件で、族4の一覧の行ではないので、件数の欄には書かない |

1〜10の計は474件（`native-join-*` の7ファイルの460件と、文面の組の14件）である。11・12の件と入口の結び付きは作業側の読みで、仕分けの中で確かめる。

## 4 仕分けの区分（2026-12-07に承認）

区分の名前は、承認した進め方の「移せる／bridgeと分けられない／移す要がない」である。それぞれの決め方は、次の表のとおり2026-12-07に承認した。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 「準備の段のコード」の範囲 | 474件の試験が文面で引く名前（関数・型）から始めて、それが呼ぶ関数をたどる |
| 2 | 「bridge分岐への依存」 | `bridge` を直接読むもの、呼び出しでbridgeに届くもの（`notifyStop` を経る道）、bridge分岐のある関数と閉じた変数を読み書きで共有するもの。段ごとに分けて書く（直接／呼び出し／変数の共有） |
| 3 | 「移す要がない」 | B-03設計§2のLM03の責務に当たらないもの（旧rootだけの検査のための形など）。どの責務に当たらないかを1つずつ書く。当てはめは作業側の読みとして書く |
| 4 | 読みきれないもの | 4つ目の欄「決めきれない」を足し、何が足りないかを書く |
| 5 | 試験の形 | 組ごとに、当てはまる形（新しいファイルの文面を読む／挙動の試験に替える／移さない）を件数とともに挙げ、1つには絞らない |
| 6 | 2つの入口（§3の#11・#12） | 入口からbridgeなしで通る道（届く関数の集まり）で仕分ける |
| 7 | 結果の置き場所と出し方 | 区分の決め方はこの節に書き、結果は新しい節に案として書き、チャットで報告する |

判定表の材料として作業側が旧rootを読んだ範囲（HEAD `17cc0a9`）は、次のとおりである。仕分けの結果ではない。

- 旧rootの1717行のうち、準備の段の関数は、`allocateNativeDiagnosticConstruction`（263〜1637行）の中の閉じた関数である。`bridge` はこの関数の引数である。型は、この関数の外（14〜207行・261行）と中（328〜332行・394〜415行）の両方で宣言されている（準備の段の型の例は、外の `JoinRuntimeShell`、中の `JoinRuntime`）。どの型が準備の段に当たるかは、仕分けで決める。
- `bridge` を直接読む所は、`notifyStop`（269〜271行）、`guard`（1489行）、`consume`（1504〜1505行）、`execute`（1555行）の4か所である。`failConstruction`（279行）と `stop`（1405行）は `notifyStop` を呼ぶ。
- 368〜1404行の関数（`sameControlOwner` から `joinScanGuardPost` まで）は、`bridge` を直接読まず、`stop`・`fail`・`failConstruction`・`notifyStop` も直接は呼ばない（grepで見た範囲）。閉じた変数の共有は確かめていない。
- 2つの入口は、どちらも `bridge` を渡さずに `constructInjectedNativeDiagnosticWorkflow`（1638行）を呼ぶ。`bridge` を渡すのは、`probeNativeStatusComposition` の中で `allocateNativeDiagnosticConstruction` を直接呼ぶ1674行である。
- 範囲の外のprobeの4件と1674行のbridgeありの道は、仕分けしないが、bridge分岐を見るために読む。

## 5 確かめていないこと

- 試験は動かしていない。仕分け（§6）は、旧rootと、試験・モデルの文面を、名前の照合（正規表現）で読んだ結果で、構文木での解析ではない。
- 11・12の入口と件の結び付きは、ファイルごとにしか見ていない（§6.3）。件ごとには確かめていない。
- モデル（`fixtures/*-model.mjs`）は、区画の切り出し方と名前の並びを見ただけで、全部は読んでいない。
- この文書で、474件などの処遇、RV12のAP01の審査、BG02の実装前gate、B-03の承認、LM03の実装、AP02の取り込みの時期は決まらない。

## 6 仕分けの結果（2026-12-07に審査の材料として承認）

HEAD `9edb8e8` の旧rootと、10ファイルの試験とそのモデル（`tests/review/fixtures/*-model.mjs`）を読んだ結果である。処遇は決めていない。行番号は旧rootのものである。2026-12-07に、§5の確かめていないことを付けたまま、保証低下の審査（RV12のAP01の審査）の材料として承認した。依存の線は引いておらず、§6.2の区分は案のまま審査に渡す（§6.7）。

### 6.1 旧rootの区画と、bridge分岐への依存

旧rootには、区画の始めと終わりを示すコメント（`// JR-A-BEGIN` など）がある。印のない所は、作業側が名前を付けた（「構築回収」「空制御準備」「workflowの本体」）。

| 区画 | 行 | 直接（`bridge` を読む） | 呼び出し（bridgeに届く関数を呼ぶ） | 変数の共有（bridge分岐のある4つの関数と） |
|---|---|---|---|---|
| JR-B-BASE | 209〜244 | なし | なし | なし（`allocateNativeDiagnosticConstruction` の外にある） |
| 構築回収 | 263〜313、1603〜1637 | あり（`notifyStop` の269〜271行） | あり（`failConstruction`・`initialize` が `notifyStop` に届く） | あり |
| JR-B-SCAN-SCALARS、JR-B-PRECALL-SCALARS | 315〜318、319〜324 | なし | なし | 変数の宣言だけ。4つの関数は読まない |
| 空制御準備（印なし） | 325〜404 | なし | なし | あり（`execute` が `sameControlOwner` と `controlRoot` などを読む。4つの関数のほかに、`initializeLegacyWorkflow` の本文の1413行の文も `controlOwnerMatched` を読む） |
| JR-A | 405〜489 | なし | なし | あり（`primary`・`revoked`・`started` に書く。`sealed`・`current`・`binding` を読む） |
| JR-B-PREP | 490〜633 | なし | なし | あり（`primary`・`revoked`・`sealed`・`current`・`started` などを読む。書くのは、JR-Aの `rejectJoinGeneration`（`primary`・`revoked`）と `beginRunGeneration`（`started`）を通してだけ） |
| JR-B-HANDLERS | 634〜735 | なし | なし | あり（`current` を読む。書くのは `failPreparedJoin` から `rejectJoinGeneration` を通してだけ） |
| JR-B-SEED | 736〜769 | なし | なし | 自分では読み書きしない。`rejectJoinGeneration` を通して書く |
| JR-B-VALUES | 770〜862 | なし | なし | あり（`recovery` と `controlRoot` などを読むだけ） |
| JR-B-LIVE | 863〜972 | なし | なし | あり（`primary`・`revoked` に書く） |
| JR-B-PRECALL | 973〜1027 | なし | なし | あり（`primary`・`revoked` に書く） |
| JR-B-SCAN-VALUES | 1028〜1404 | なし | なし | あり（`primary`・`revoked`・`sealed`・`current`・`started` を読むだけ） |
| workflowの本体（印なし） | 1405〜1602 | あり（`guard` 1489行、`consume` 1504〜1505行、`execute` 1555行） | あり（`stop`・`fail`・`sample`・`wait`・`clean`・`issue`・`close` が `notifyStop` などに届く） | あり |

確かめたことは次のとおりである。

- `bridge` を読むのは `notifyStop`・`guard`・`consume`・`execute` の4つの関数だけで、[BG02境界設計](BEST_PRACTICE_NATIVE_DIAGNOSTIC_BG02_BOUNDARY_DESIGN.md)の「bridge呼出しは上記4か所」と合う。bridgeだけのための変数は `bridge` と `notifying` で、`notifying` は `notifyStop` の中でしか読み書きされない。
- JR-AからJR-B-SCAN-VALUESまでの区画（405〜1404行）には、区画の直下に定義された関数が45個ある。どれも、workflowの本体と構築回収からは呼ばれない。区画の入口に当たる関数（`prepareRunShell`・`prepareCleanupShell`・`prepareJoinHandlers`・`requestJoinExecution`・`requestJoinPrecall`・`joinScanGuardPost` など）は、定義のほかには `void prepareRunShell;` の形の文（488〜1403行に11行）でしか現れない。
- これらの区画が共有する変数（`primary`・`revoked`・`sealed`・`started`・`current` など）は、bridgeだけのための変数ではなく、workflowの本体の状態である。4つの関数のうち `guard` は `primary`・`revoked`・`current` を読み、`execute` は `revoked`・`sealed`・`started`・`current` を読み書きし、`notifyStop` は `primary` を読む。
- 旧rootの487行（JR-Aの区画の中）には「Keep these private continuations uncalled by legacy execute/clean; scratch-only probes exercise the same code.」というコメントがあり、上の「workflowの本体からは呼ばれない」と合う（2026-12-07の追記）。
- 空制御準備は、関数ではなく、`initializeLegacyWorkflow`（314行から）の本文に並んだ文である。そこで作った `controlRoot` などは、`execute`（1533行）と1597行の検査が `sameControlOwner` で読む。

### 6.2 単位ごとの仕分け

「引く区画」は、モデルが区画の印で切り出している区画である。#9・#10のモデルは印を使わず、関数の名前（`initializeLegacyWorkflow`、`failConstruction` など）で切り出す。#8〜#10は、文面の組と注入の組を分けずに、ファイルの全体で名前を見た。

| # | 単位 | 件数 | 引く区画 | 直接 | 呼び出し | 変数の共有 | 区分（案） |
|---|---|---|---|---|---|---|---|
| 1 | `native-join-execution-seed` | 75 | JR-B-SEED | なし | なし | 間接にあり | bridgeの面では移せる（変数の共有まで線を引くなら、bridgeと分けられない）。移す要があるかは、決めきれない（表の下の3つ目の箇条） |
| 2 | `native-join-execution-values` | 35 | JR-B-VALUES | なし | なし | 読むだけ | 同上 |
| 3 | `native-join-handlers` | 31 | JR-B-HANDLERS | なし | なし | あり | 同上 |
| 4 | `native-join-live-state` | 68 | JR-B-LIVE | なし | なし | あり（書く） | 同上 |
| 5 | `native-join-precall` | 37 | JR-B-PRECALL、JR-B-PRECALL-SCALARS | なし | なし | あり（書く） | 同上 |
| 6 | `native-join-runtime-pin` | 33 | JR-B-BASE、JR-B-PREP | なし | なし | あり（JR-Aを通して書く） | 同上 |
| 7 | `native-join-scan-values` | 181 | JR-B-SCAN-SCALARS、JR-B-SCAN-VALUES | なし | なし | 読むだけ | 同上 |
| 8 | `native-join-generation` | 6 | JR-A | なし | なし | あり（書く） | 同上 |
| 9 | `native-control-preparation` | 6 | 空制御準備 | なし | なし | あり | bridgeの面では移せる（変数の共有まで線を引くなら、bridgeと分けられない）。移す要はある。ただし、関数ではなく `initializeLegacyWorkflow` の本文なので、workflowの本体と一緒にしか動かせない |
| 10 | `native-construction-recovery` | 2 | 構築回収 | あり | あり | あり | bridgeと分けられない（`failConstruction` が `notifyStop` を呼び、`notifyStop` が `bridge.stop` を呼ぶ） |
| 11 | 入口 `createInjectedNativeDiagnosticWorkflow` | 18 | bridgeなしで通る道の全部 | あり | あり | あり | bridgeと分けられない |
| 12 | 入口 `runNativeDiagnosticFaultFixture` | — | 同上 | あり | あり | あり | bridgeと分けられない |

- #1〜#8の各モデルは、切り出した区画のほかに、ほかの区画の名前（JR-A・JR-B-PREP・JR-B-HANDLERSなど）も引く。区画は互いに呼び合うので（たとえばJR-B-SEEDはJR-AとJR-B-HANDLERSの関数を呼ぶ）、1つの区画だけを移すことはできず、JR-Aから先の区画をまとめて移すことになる。
- #11・#12の2つの入口は、どちらも `bridge` を渡さずに同じ道を通る。その道は、構築回収、空制御準備、workflowの本体の全部で、`bridge` を読む4つの関数を必ず通る。`bridge` が渡されないので分岐には入らないが、関数は同じである。これは、B-03設計§2が実装前gateとしている形そのものである。
- **「移す要がない」に当たるか（作業側の読み）**：#1〜#8が引くJR-A〜JR-B-SCAN-VALUESの関数は、今はworkflowの本体から呼ばれず、B-03設計§2のLM03の責務（「同reader・元window／floor、issue／consume・cleanup／sealを所有」）のどれも、今は担っていない。この点では「移す要がない」に当たる。一方、BG02の設計は、これらを後でworkflowにつなぐ準備として作っている（B-03設計§8のBG02は「resource／制御継続の実接続はgate維持」）。つなぐなら、LM03に要る。**どちらになるかは、BG02の実接続を進めるかで決まるので、#1〜#8は「決めきれない」とする。** 足りないのは、BG02の実接続を進めるかの決定である。
- #9（空制御準備）と#10（構築回収）は、今のworkflowが使っている（`execute` が `sameControlOwner` を呼び、`initialize` が `failConstruction` を呼ぶ）。「移す要がない」には当たらない。

### 6.3 入口と件の結び付き

§3の#11・#12の結び付きは作業側の読みだった。試験のファイルごとに入口の名前を数えると、次のとおりで、§3の読みとは合わない所がある。数は、ファイルの中に名前が現れる回数で、importの行も含む。件ごとには確かめていない。

| 試験のファイル | `createInjectedNativeDiagnosticWorkflow` | `runNativeDiagnosticFaultFixture` | `probeNativeStatusComposition` |
|---|---|---|---|
| `native-diagnostic-workflow`（UN-01〜62） | 10 | 4 | 0 |
| `native-diagnostic-facts-workflow` | 1 | 2 | 1 |
| `native-join-generation` | 3 | 0 | 0 |
| `native-control-preparation` | 1 | 0 | 0 |
| `native-construction-recovery` | 1 | 0 | 6 |

`native-status-diagnostic` と `native-diagnostic-pure` も入口の名前を1回ずつ引くが、この文書の範囲の外（BG01の行）なので、表に入れていない。

- UN-01〜62のファイルは、2つの入口の両方を引く。§3の#12の「UN-01〜62が使う」は、`runNativeDiagnosticFaultFixture` だけを使うという意味なら合わない。
- facts-workflowのファイルも両方を引く。#26〜29がどちらを使うかは、件ごとに確かめていない。
- 2つの入口は同じ道を通るので、§6.2の区分は、この結び付きによって変わらない。

### 6.4 試験の形

10ファイルの試験は、旧rootの `.ts` を読み、`typescript` で変換し、モデルに渡す。モデルは、区画を印（または関数の名前）で切り出し、切り出したコードを動かして確かめる（#1〜#7のモデルは `node:vm`、#8〜#10のモデルは `Function(` を使う）。`native-join-precall`・`native-join-runtime-pin`・`native-join-generation` のモデルには、`bridge`・`notifyStop` を含む名前の並びがある（作業側の読みでは、区画に現れてはならない名前の並びである。全部のモデルでは確かめていない）。

| 形 | 当てはまる単位と件数 | 条件・確かめていないこと |
|---|---|---|
| 新しいファイルの文面を読む | #1〜#10の474件 | 区画の印と関数の名前を保ったままLM03へ移せば、試験の側で変わるのは読む先（各ファイルに1か所以上の `readFileSync`）である。モデルが旧rootの形（`initializeLegacyWorkflow` の名前、区画の並びなど）にどこまで頼っているかは、全部は読んでいない |
| 挙動の試験に替える | #9の6件と#10の2件は、できるかもしれない。#1〜#8の466件は、今はできない | #1〜#8が引く関数は、workflowから呼ばれず、exportもないので、入口からの挙動として確かめる道がない。#9・#10は、workflowが使うので道はあるが、同じファイルの注入の組（5件・4件）が何を確かめているかとの重なりは見ていない |
| 移さない | #1〜#10の474件 | 旧rootを撤去すると、読む先がなくなる。下ごしらえ§6の論点3の「旧rootを戻さない限り、そのままでは動かない」のとおりである |

### 6.5 範囲の外

probeの4件（#5〜7・9）と、`bridge` を渡す道（`probeNativeStatusComposition` の1674行）は、仕分けていない。bridge分岐を見るために、`notifyStop`・`guard`・`consume`・`execute` の中の分岐だけを読んだ。

### 6.6 モデルが旧rootの形に頼っている所（2026-12-07の追記）

承認した進め方（draft-0.10の決裁記録の(5)）に従い、モデルが旧rootの形に頼っている所だけを読んだ。読んだのは、区画の切り出しと名前の照合の所で、モデルの全部ではない。

- 8つの `native-join-*` のモデルは、どれも `native-join-generation` のモデルの `generationParts` を呼ぶ。`generationParts` は、`native-control-preparation` のモデルの `preparationPrefix` を呼ぶ。
- `preparationPrefix` は、変換した文面の中から `initializeLegacyWorkflow` という名前の関数宣言を探し、その本文の始めから `// CF-PREP:` の印（旧rootの386行）までを切り出す。印は1回だけ現れることを確かめる。
- `generationParts` は、文面の全体で、`recovery` という名前への代入が1つだけであることを確かめる（旧rootでは構築回収の1603行）。
- 区画の印（`// JR-A-BEGIN` など）は、それぞれ1回だけ現れることを確かめる。
- `native-construction-recovery` のモデルは、`allocateNativeDiagnosticConstruction`・`failConstruction` などを名前で探す。
- `native-join-generation` のモデルには、JR-Aの区画に現れてはならない名前の集まり（`forbidden`）があり、`bridge`・`notifyStop`・`failConstruction` が入っている。§6.4で作業側の読みとした点は、このモデルについては確かめた。

作業側の読み：「新しいファイルの文面を読む」形は、JRの区画だけを別のファイルへ移すと、モデルを変えない限り成り立たない。8つのモデルが、`initializeLegacyWorkflow`、`// CF-PREP:` の印、`recovery` への代入が同じ文面にあることを前提にしており、これらはworkflowの本体と構築回収の側にあるからである。モデルを変えずに読む先だけを替えられるのは、`allocateNativeDiagnosticConstruction` の全体に加えて、モデルが引くmoduleの直下の所（JR-B-BASEの区画、`data` など）も、名前と印を保ったまま同じ1つのファイルに移す場合である。moduleの直下でモデルが引く所は、全部は洗い出していない。

### 6.7 審査に残す論点（2026-12-07）

- **依存の線**：直接・呼び出し・変数の共有のどこに線を引くかは、ここでは決めていない。3つの段を書いたまま、審査に渡す。
- **#1〜#8（466件）の「決めきれない」**：足りないのは、BG02の実接続を進めるかの決定である。これは、この準備の範囲の外で、別に承認が要る。
- **試験の形**：§6.4の3つの形を、条件を付けたまま渡す。1つには絞っていない。
- **B-03設計§8のチェック**：「BG02のbridge分岐を新しい権限受付口なしで分離できることを確認する」には、チェックを付けていない。この結果は、分離できることの確認ではなく、どこを分ける要があるかの材料である。
