# AP05：族4の台帳の外の556件・laneの割り振りの下ごしらえ

Version: release-ap05-family4-out-of-ledger-lane-prep-draft-0.10 / Date: 2026-12-03。
Status: **下ごしらえの文書。進め方は2026-12-03に承認した（§1）。§5のlaneの割り振りの案は2026-12-04に承認し、[族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)のlaneの欄に書き写した。556件の処遇（①-保留）は変わらない。[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§7には、日付のある追記を足した。** 試験は動かしていない。mainの旧試験・fixture・期待値・ソースは変えていない。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`1f1ae27`（修正時のHEADは`1f1ae27`）。直前のcommitで足した§6の論点4の括弧書きと、draft-0.9の決裁記録の(2)を、その場で直した。`native-status-diagnostic` の `it`・`it.each` は21あるが、そのうち1つは#636（旧rootの4つのexportの面）で、54件は20の組に入る。判定表でも21としていた。2か所の「21の組ごと」を「20の組ごと」に改めた。承認した進め方のほかの中身、Status、§1〜§5、§6のほかの論点、§7は変えていない。

draft-0.9の決裁記録：記録時のHEADは`11f0c5d`。2026-12-07、ユーザーが§6の論点4（`native-status-diagnostic` の54件）の判定表をおすすめ案で承認した。(1) 試験を動かさずに、54件を純粋側の試験（oracleとの照合と、ほかの試験）と読むだけで照らし合わせる。(2) 単位は20の組ごととし、純粋側のoracleにないscenario（`'unknown'`）を含む組だけ件まで下りる。(3) 結果はチャットで報告し、処遇は決めない。結果は、B-03の保証低下の審査の材料にする。(4) この文書の§6の論点4に括弧書きを足し、B-03設計§8に日付のある追記を足す。(5) 読むだけにし、試験は動かさず、importも替えない。oracleの中身は読む。族4の一覧、対応表、AP01詳細、保証回復レビューは変えない。論点4の文は`aaace43`で書いた文で、変えていない。Status、§1〜§5、§6のほかの論点、§7は変えていない。同じcommitで、B-03設計を変えた。

draft-0.8の決裁記録：記録時のHEADは`fd96059`。2026-12-06、ユーザーが§6の論点3（旧rootの文面を読む474件）の判定表をおすすめ案で承認した。(1) 処遇は、保証低下の審査（RV12のAP01の審査）で決める。B-03準備では、準備の段のコードをLM03へ移すかと、移すときの試験の形を、材料として出すだけにする。(2) 審査の単位は、ファイルごとの組とする（14件は、それぞれのファイルの文面の組として扱う）。一覧は族4の一覧の#で引く。(3) 決めるまでは今のまま（mainでは動かし、処遇は①-保留。候補のファイルも変えない）。(4) この文書の§6の論点3に括弧書きを足し、B-03設計§8に日付のある追記を足す。(5) 読むだけにし、試験は動かさない。族4の一覧、対応表、AP01詳細、保証回復レビューは変えない。論点3の文は`aaace43`で書いた文で、変えていない。Status、§1〜§5、§6のほかの論点、§7は変えていない。同じcommitで、B-03設計を変えた。

draft-0.7の決裁記録：記録時のHEADは`0077227`。2026-12-06、ユーザーがprobeの8件の1件ごとの判定表をおすすめ案で承認した。判定と一覧はNS01§12に置き、この文書には、§6の論点2の末尾に参照の括弧書きを足した。8件は、7件が条件なしの①-削除、1件（construction-recovery #7）が条件付きの①-削除で、8件ともRV12の部分は①-保留（B-03）である。Status、§1〜§5、§6のほかの論点、§7は変えていない。同じcommitで、NS01、族4の一覧、対応表§7を変えた。

draft-0.6の決裁記録：記録時のHEADは`c7f8c50`。2026-12-04、ユーザーがprobeの8件（construction-recovery #5〜7・9、facts-workflow #22〜25）の判定表をおすすめ案で承認した。(1) RV06・RV08の部分は、NS01§10と同じく、先に8件を通常経路・純粋側の試験と読むだけで照らし合わせ、結果を報告してから、1件ごとの判定表を出す。(2) ED03は「入口はED03の範囲」と注に書くだけにし、ED03（ND-30）の処遇は広げない。(3) RV04に触れるかは、(1)の照らし合わせの中で見る。(4) RV12の部分は①-保留のまま、B-03（BG02）で決める。(5) 承認した進め方はこの文書の§6の論点2と決裁記録に書き、照らし合わせの結果はチャットで報告する。1件ごとの判定と一覧の置き場所は、次の判定表で決める。(6) 読むだけにし、試験は動かさない。族4の一覧、NS01、対応表は変えない。これにより、§6の論点2の末尾に括弧書きを足した。論点2の文は`4042e97`で書いた文で、変えていない。Status、§1〜§5、§6のほかの論点、§7は変えていない。

draft-0.5のレビュー修正：レビュー修正の基準HEADは`adc7620`（修正時のHEADは`adc7620`）。Statusの書き出しの「下ごしらえの案だけ。」は、同じStatusで§5の案を承認したと書いた後も、承認していない案だけの文書と読めたので、「下ごしらえの文書。」に改めた。この書き出しは`aaace43`で書いた文である。Statusのほかの文、決裁記録、§1〜§7は変えていない。

draft-0.4の決裁記録：記録時のHEADは`7ef7714`。2026-12-04、ユーザーが§5の割り振りの案の判定表をおすすめ案で承認した。(1) 案をそのまま承認する（556件ともRV12）。(2) 族4の一覧のlaneの欄は、BGまで書く（LM02は書かない）。(3) probeの8件の欄には、RV06・RV08・ED03と重なることと、§6の論点2を書く。(4) 処遇の欄は①-保留のまま変えない。(5) 族4の一覧とこの文書に加え、対応表§7に日付のある追記を足す。AP01詳細と保証回復レビューは変えない。(6) #ごとに書き換え、組ごとに数え直す。これにより、Status、§5の見出し、§6の論点1を改めた。3つとも`aaace43`で書いた文である。§1〜§4、§5の表と箇条、§6の論点2〜4、§7は変えていない。同じcommitで、族4の一覧の556行のlaneの欄と、対応表§7を変えた。

draft-0.3のレビュー修正：レビュー修正の基準HEADは`4042e97`（修正時のHEADは`4042e97`）。(1) §7の「import名を見ただけで、深くは読んでいない」は、浅くは読んだように取れ、§3の「import名を見ただけで読んでいない」と合っていなかった。§7の文は`aaace43`で書いた文で、「深くは」を除いて§3に揃えた。(2) 直前のcommitで§5のRV02〜05などの箇条に足したRV04の引用に、出どころがなかった。その場で「保証回復レビュー§3の」を添えた。割り振りの案（全件RV12）、件数、§1〜§4、§6は変えていない。

draft-0.2のレビュー修正：レビュー修正の基準HEADは`aaace43`（修正時のHEADは`aaace43`）。直前のcommitで作ったこの文書を、その場で直した。(1) probeの8件（construction-recovery #5〜7・9、facts-workflow #22〜25）は、friendで取得したprobeを専用driverと組んで呼ぶので、ED03の非提供の範囲「旧ND friendの取得から専用driverへの経路」に当たるが、RV06・RV08との重なりしか書いておらず、RV13を「当たらない」としていた。§3の2行、§5の表の行、RV13の箇条、まとめ、§6の論点2に、ED03（RV13）との重なりを書いた。(2) 同じ8件は認証snapshotと通常の `BoundedReadSession` を通るのに、RV02〜05を「当たらない」としていた。通常の部品を通ることを書き、RV04に触れるかは§6の論点2で見るとした。(3) 承認した進め方は浅く読む対象にfixtureのモデルを含むが、モデルはimport名を見ただけだった。§3の「浅く読んだ結果」に、モデルを読んでいないことを添えた。(4) §4の「keeps strict roles, …」がtimeoutした1件だというのは、対応表§7ではなく、作業側が一覧で欠けている行から推したものだった。出どころを書き分けた。(5) RV06・RV08の箇条の「ほかは、実classのfake driverを通らない」は確かめていなかった。確かめたこと（probeを呼ぶのは `probeNativeStatusComposition` だけ）と、読んでいない入口を書いた。割り振りの案（全件RV12）、件数、§1・§2、§7は変えていない。

draft-0.1の決裁記録：記録時のHEADは`d3b5253`。2026-12-03、ユーザーが台帳の外の556件の下ごしらえの判定表をおすすめ案で承認したことにより、この文書を作った。判定表の論点4（置き場所）の案Bのとおり、案はこの文書に置き、承認されてから族4の一覧に書き写す。族4の一覧、対応表、ほかの文書は変えていない。

正式発行口閉鎖・全体受付無効・通常経路未切替・Unknown・VM／監視／telemetry調査保留を維持する。保証低下・旧試験削除／skip／期待値弱化・friend撤去・設定変更・公開は、この文書では行わない。

## 1 承認した進め方（2026-12-03）

元は対応表§7（2026-11-28承認）の論点2「案A。AP01の審査の前の下ごしらえとして、各ファイルが確かめているもの（issuer・join・status診断など）を読んで割り振りの案を作る。確かめずに決めない」である。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 読む単位 | ファイルごとに読み、確かめているものが分かれるファイルだけ、`it`・`it.each` の組まで下りる |
| 2 | 割り振り先の候補 | RV01〜RV14の全部を候補にする。RV12に当たる見込みは確かめる対象として扱う。どのRVにも当たらないものは「当たらない」と記録し、新しいlaneを作るかは別の判定表にする |
| 3 | 何を確かめているかの書き方 | 保証の言葉に加えて、「ソースの文面の照合」か「挙動の照合」かの区別を書く。処遇は決めない |
| 4 | 置き場所 | 案をこの文書に置き、承認されてから族4の一覧に書き写す |
| 5 | 進める順 | まず13ファイルを全部浅く読み（import・`it` の名前・fixtureのモデル）、割り振りが分かれるファイルだけ深く読む |
| 6 | 範囲の限り | 読むだけにする。試験は動かさない（`m1` の記録だけを使う）。処遇、B-03の承認、ファイルの変更、族4の一覧と対応表の変更は行わない。RV12の部分（ND-02〜29、UN-01〜62）と族5は扱わない |

## 2 材料

- 556件の行：[族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)のうち、台帳のIDの欄が「台帳の外」の行。下の「#」は一覧の「#」の欄の番号である。
- 試験のファイル：HEAD `d3b5253` のmainの `tests/review/` の13ファイルと、`tests/review/fixtures/` のモデル。`m1` の候補では、[旧ND root](../src/review/abort-scope-evidence-native-diagnostic.ts)（以下「旧root」）がない。
- laneの定義：[保証回復レビュー](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)§3のRV01〜RV14。RV12は「旧ND単体のissuer・consumer・同reader cleanup・故障と診断」で、方針は「D／純粋側の保証回復を先行」。
- 元の設計と実測の記録：各ファイルを名前で引いている文書（§3の「元の設計」の欄）。作業側が `docs/` の中をファイル名で探した範囲である。

## 3 ファイルごとの読み

「入口」は、作業側が試験の本文を読んで分けたものである。

- 文面：`readFileSync` で旧rootの `.ts` を読み、文面の確かめ、transpileした内部の照合、mutant、型の境界の確かめを行う。
- 挙動：旧rootのexport（`createInjectedNativeDiagnosticWorkflow`・`probeNativeStatusComposition`・`runNativeDiagnosticFaultFixture`・`runSyntheticNativeDiagnosticFixture`）を呼ぶ。

| ファイル | 件数 | # | 入口 | 確かめているもの | 元の設計 | laneの案 |
|---|---|---|---|---|---|---|
| [`native-join-scan-values`](../tests/review/native-join-scan-values.test.ts) | 181 | 383〜563 | 文面（全件） | JR-Bの固定検査台帳・有限失敗ID・scan前の値の閉じた契約。`operationalCallers:0` を確かめる | [JR-B scan](BEST_PRACTICE_NATIVE_DIAGNOSTIC_JRB_FIELD_ADMISSION_SCAN_DELTA_DESIGN.md) | RV12（B-03のBG02） |
| [`native-join-execution-seed`](../tests/review/native-join-execution-seed.test.ts) | 75 | 93〜167 | 文面（全件） | JR-Bのexecution seedの保持と、closureを呼ばない拒否 | [JR-B seed](BEST_PRACTICE_NATIVE_DIAGNOSTIC_JRB_EXECUTION_SEED_CONTRACT_DESIGN.md) | RV12（B-03のBG02） |
| [`native-join-live-state`](../tests/review/native-join-live-state.test.ts) | 68 | 245〜312 | 文面（全件） | 同じshellの未使用fieldの検査と、primitive failureの保持 | [JR-B live writer](BEST_PRACTICE_NATIVE_DIAGNOSTIC_JRB_LIVE_WRITER_TERMINAL_HANDOFF_DELTA_DESIGN.md) | RV12（B-03のBG02） |
| [`native-join-precall`](../tests/review/native-join-precall.test.ts) | 37 | 313〜349 | 文面（全件） | 呼び出し前の受け入れ・aliasの拒否と、再入の扱い | [JR-B pre-call](BEST_PRACTICE_NATIVE_DIAGNOSTIC_JRB_PRECALL_ADMISSION_ALIAS_DELTA_DESIGN.md) | RV12（B-03のBG02） |
| [`native-join-execution-values`](../tests/review/native-join-execution-values.test.ts) | 35 | 168〜202 | 文面（全件） | 役ごとの取得段階の値と、残す失敗の区別 | [JR-B seed→execution](BEST_PRACTICE_NATIVE_DIAGNOSTIC_JRB_SEED_EXECUTION_TRANSITION_DELTA_DESIGN.md) | RV12（B-03のBG02） |
| [`native-join-runtime-pin`](../tests/review/native-join-runtime-pin.test.ts) | 33 | 350〜382 | 文面（全件） | run shellとready pinの保持。仕事を作らない | [JR-B runtime pin](BEST_PRACTICE_NATIVE_DIAGNOSTIC_JRB_RUNTIME_PIN_DELTA_DESIGN.md) | RV12（B-03のBG02） |
| [`native-join-handlers`](../tests/review/native-join-handlers.test.ts) | 31 | 214〜244 | 文面（全件） | closureとtupleの準備。closureを呼ばない | [JR-B handlers](BEST_PRACTICE_NATIVE_DIAGNOSTIC_JRB_HANDLERS_POST_TERMINAL_DELTA_DESIGN.md) | RV12（B-03のBG02） |
| [`native-join-generation`](../tests/review/native-join-generation.test.ts) | 11 | 203〜213 | 文面と挙動（§4） | JR-Aの型・claim・資格の検査 | [JoinRuntime生成](BEST_PRACTICE_NATIVE_DIAGNOSTIC_JOIN_RUNTIME_GENERATION_DESIGN.md) | RV12（B-03のBG02） |
| [`native-control-preparation`](../tests/review/native-control-preparation.test.ts) | 11 | 11〜21 | 文面と挙動（§4） | 旧rootの空の制御準備（Link・duty・空JoinCell） | [CF制御](BEST_PRACTICE_NATIVE_DIAGNOSTIC_CF_CONTROL_RESOURCE_DESIGN.md) | RV12（B-03のBG02） |
| [`native-construction-recovery`](../tests/review/native-construction-recovery.test.ts) | 10 | 1〜10 | 文面と挙動（§4） | CP00〜05の構築の失敗の回収・失敗copy・disposal | [構築回収](BEST_PRACTICE_NATIVE_DIAGNOSTIC_CONSTRUCTION_JOIN_DELTA_DESIGN.md) | RV12（B-03のBG02）。RV06・RV08・ED03（RV13）と重なる4件がある（§5） |
| [`native-diagnostic-facts-workflow`](../tests/review/native-diagnostic-facts-workflow.test.ts) | 8 | 22〜29 | 挙動（§4） | 旧realmのResponseの再利用の拒否と、copyした事実を権威にしないこと（VK01・02） | [BG02境界](BEST_PRACTICE_NATIVE_DIAGNOSTIC_BG02_BOUNDARY_DESIGN.md) | RV12（B-03のBG02）。RV06・RV08・ED03（RV13）と重なる4件がある（§5） |
| [`native-status-diagnostic`](../tests/review/native-status-diagnostic.test.ts) | 55 | 602〜656 | 挙動（§4） | 合成fixtureによるstatus診断（binding・HTTP・cleanup・最初の理由・ordinal・seal） | [AU-BR-006](BEST_PRACTICE_ABORT_SCOPE_NATIVE_STATUS_DIAGNOSTIC_DESIGN.md)、[BG01の記録](E2E_BEST_PRACTICE_NATIVE_DIAGNOSTIC_PURE_BG01_2026-11-16.md) | RV12（B-03のBG01・LM02） |
| [`native-diagnostic-pure`](../tests/review/native-diagnostic-pure.test.ts) | 1 | 30 | 挙動（§4） | 旧rootの4つのexportと、純粋側との同一性 | [B-03](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)、[BG01の記録](E2E_BEST_PRACTICE_NATIVE_DIAGNOSTIC_PURE_BG01_2026-11-16.md) | RV12（B-03のBG01） |

件数の計は556件（`native-join-*` の7ファイルが460件、ほかの6ファイルが96件）で、族4の一覧と合う。

浅く読んだ結果（fixtureのモデルは、import名を見ただけで読んでいない。§7）、13ファイルはどれも、[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§8のBG01（純粋診断の抽出・旧wrapperとの共有）かBG02（無bridge注入workflowの境界）の作業で足した試験か、BG01が純粋側と共有したstatus診断の試験だった。B-03設計§1は、保証回復レビューの「RV12／14」を具体化すると書いている。

## 4 組まで下りたファイル

組まで下りたのは、入口が分かれるファイル（文面と挙動、または挙動の中で入口が分かれるもの）である。

- **`native-construction-recovery`（10件）**
  - 文面は2件（#2・3）で、構築の接頭辞の保持と、6つの誤った回収実装の拒否を確かめる。
  - `createInjectedNativeDiagnosticWorkflow` を使うのは4件（#1・4・8・10）で、失敗だけを持つownerと、失敗copyを確かめる。
  - `probeNativeStatusComposition` を使うのは4件（#5・6・7・9）で、実classのfake driverを含む合成の経路で、構築の失敗・disposal・HTTPの失敗の保持を確かめる。#9の名前には「ND-03 begin」がある。
- **`native-control-preparation`（11件）**
  - 文面は6件（#11〜14、20、21）で、`CF-PREP` の印、mutant、型の境界を確かめる。
  - `createInjectedNativeDiagnosticWorkflow` を使うのは5件（#15〜19）で、旧constructorとcloseが依存を読まないこと、呼び出し側が採る入力を足していないことを確かめる。
- **`native-join-generation`（旧版で合格した11件）**
  - 文面は6件（#203〜208）である。
  - 旧rootのexportにも触れるのは5件（#209〜213）で、呼び出し側が採るfieldを足していないことと、旧版の4つのメソッドの面が変わらないことを確かめる。
  - 旧版でtimeoutした1件は、族4の一覧に入っていない（対応表§7のとおり）。ファイルの12件のうち一覧で欠けているのは「keeps strict roles, …」の1件で、これがtimeoutした1件だと作業側は推している（対応表§7は、どの1件かを書いていない）。
- **`native-diagnostic-facts-workflow`（8件）**
  - `probeNativeStatusComposition` と単体のworkflowを並べて使うのは4件（#22〜25）で、同じResponseの再利用の拒否を確かめる。
  - `runNativeDiagnosticFaultFixture` と、[facts](../src/review/abort-scope-evidence-native-diagnostic-facts.ts)の `nativeCleanupFactsEligible` を使うのは4件（#26〜29）である。
- **`native-status-diagnostic`（55件）**
  - 54件は、`runSyntheticNativeDiagnosticFixture` を旧rootからimportして呼ぶ。
  - 旧rootはこの関数を[純粋側](../src/review/abort-scope-evidence-native-diagnostic-pure-fixture.ts)からそのまま再exportしている（旧rootの1717行）。`native-diagnostic-pure` の「keeps the old four-export wrapper on the same pure implementation」は、二つが同じ関数であること（`toBe`）を確かめる。
  - 残る1件（#636）は、旧rootの `Object.keys` が4つのexportであることも確かめる。
  - [friend試験の保証レビュー](BEST_PRACTICE_RELEASE_FRIEND_TEST_GUARANTEE_REVIEW.md)は、この試験の旧rootのimportについて、「『case本文が実classを呼ばない』だけでは撤去後に動くとは判定しない」としている。
- **`native-diagnostic-pure`（1件）**
  - #30は、上の4つのexportの一覧と同一性を確かめる1件である。
  - 同じファイルのほかの49件は、`m1` の候補で合格している（対応表§7の表の「1（50件のうち）」）。

## 5 割り振りの案（2026-12-04に承認）

| 組 | 件数 | laneの案 | 文面／挙動 | 注（作業側） |
|---|---|---|---|---|
| `native-join-*` の7ファイル | 460 | RV12（B-03のBG02） | 文面 | 撤去した旧rootの文面を読む。対応表§7の論点3（撤去したファイルを試験のために戻さない）により、そのままでは移せない。BG02の作業が旧rootの中で進めた、まだどの経路にもつながっていない準備の段の試験である（各設計のStatusは、限られた範囲だけを実装したとしている） |
| `native-join-generation`・`native-control-preparation`・`native-construction-recovery` の文面の組 | 14 | RV12（B-03のBG02） | 文面 | 同上 |
| 上の3ファイルの、`createInjectedNativeDiagnosticWorkflow`・旧rootのexportを使う組 | 14 | RV12（B-03のBG02） | 挙動 | 無bridgeの注入の単体のworkflowである。[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§3のED03の非提供の範囲は、「無bridgeの注入、B-03／UN62は含めない」としている |
| `native-construction-recovery` #5〜7・9、`native-diagnostic-facts-workflow` #22〜25 | 8 | RV12（B-03のBG02）。RV06・RV08・ED03（RV13）と重なり、通常の部品を通る | 挙動 | `probeNativeStatusComposition` は、旧rootのmodule評価時に `takeNativeStatusCompositionProbe()` で取得したprobe（旧rootの1648行）を、専用の `driver` と組んで呼ぶ（1691行）。これは、[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§3のED03の非提供の範囲「旧ND friendの取得から専用driverへの経路」に当たる。また、認証snapshot（`ReadSnapshot`）と通常の `BoundedReadSession` を通る（#9は `BoundedReadSession.prototype.stop` をspyする）。RV06（閉鎖status／native laneの同実constructor）、RV08（閉鎖native／status消費）とも重なって読める。照らし合わせが要るかは、論点にする（§6） |
| `native-diagnostic-facts-workflow` #26〜29 | 4 | RV12（B-03のBG02） | 挙動 | VK01・02の共有診断の事実である。facts側のファイルはmainに残っている |
| `native-status-diagnostic` の54件 | 54 | RV12（B-03のBG01・LM02） | 挙動 | 呼ぶ関数は純粋側と同じ。importの元を純粋側に替えれば動く見込みだが、確かめていない（試験は動かしていない） |
| `native-status-diagnostic` #636、`native-diagnostic-pure` #30 | 2 | RV12（B-03のBG01） | 挙動 | 旧rootの4つのexportの面を確かめる。旧rootの撤去（AP02）で、確かめる対象そのものがなくなる |

RV12以外の候補を見た結果（作業側の読み）：

- **RV01**：「ND-01のnative未生成時copyはこの正常factory保証と区別し」とあるので、`native-construction-recovery` の失敗copyは、通常のfactoryの保証（GT01／ET）ではなく旧ND側のものと読んだ。当たらない。
- **RV06・RV08**：上の8件が重なる。旧rootのexportのうち、`takeNativeStatusCompositionProbe` で取得したprobeを呼ぶのは `probeNativeStatusComposition` だけである（旧rootの中で `nativeCompositionProbe` が出てくるのは1648行と1691行だけ）。ほかの入口（`createInjectedNativeDiagnosticWorkflow`・`runNativeDiagnosticFaultFixture`）の内部は読んでいない。
- **RV13**：friendの取得の入口そのものを確かめる試験はなかった。旧rootのmodule評価時のfriendの取得（[AP02／03設計](BEST_PRACTICE_RELEASE_AP02_AP03_REMOVAL_COMPATIBILITY_DESIGN.md)のA23-E04）は、import段階の依存として全ファイルにかかる。ただし、これは試験が確かめている中身ではない。一方、上の8件は、friendで取得したprobeから専用driverへの経路を通り、ED03の非提供の範囲に当たる。ED03（ND-30）は族1で①-削除と決まっている（対応表§7の論点1）。ほかの548件は当たらない。
- **RV14**：`native-diagnostic-pure` の梱包の試験（配布物に純粋側を入れないこと）はRV14に近い。ただし、その件は候補で合格していて、556件に入っていない。当たらない。
- **そのほかのRV02〜05、RV07、RV09〜11**：対象の経路（通常source・ack・SP・OU・TH）の保証を確かめる試験はなかった。ただし、上の8件は通常の部品（認証snapshotと `BoundedReadSession`）を通る。RV04（保証回復レビュー§3の「認証snapshot・元起点／全deadline・単一予算…」）に触れるかは、§6の論点2で合わせて見る。ほかの548件は当たらない。

まとめると、案では556件をすべてRV12（B-03）に割り振る。うち8件には、RV06・RV08・ED03（RV13）との重なりと、通常の部品を通ること（RV04に触れるかは未確認）を記す。どのRVにも当たらない件はない。

## 6 次に決めること（論点だけ。案は次の判定表で出す）

1. §5の割り振りの案を承認するか。承認すれば、族4の一覧のlaneの欄に書き写す。（2026-12-04に承認し、書き写した。）
2. RV06・RV08・ED03と重なる8件を、RV12だけに置くか、NS01§10の票（ND-02〜29）とED03（ND-30）の処遇との照らし合わせを足すか。RV04に触れるかも、ここで見る。（2026-12-04に進め方を承認した。NS01§10と同じく、先に8件を通常経路・純粋側の試験と読むだけで照らし合わせ、結果をチャットで報告してから、1件ごとの判定表を出す。ED03は「入口はED03の範囲」と注に書くだけにし、処遇は広げない。RV04は照らし合わせの中で見る。RV12の部分は①-保留のまま、B-03で決める。）（2026-12-06に、1件ごとの処遇を[NS01](BEST_PRACTICE_RELEASE_AP01_NS01_BINDING_GUARANTEE_REVIEW.md)§12で決め、族4の一覧の処遇の欄に書き写した。）
3. `native-join-*` などの文面の試験（474件）は、旧rootを戻さない限り、そのままでは動かない。この扱いを、B-03の段（準備 → 保証低下の審査 → EF-03C・D）のどこで決めるか。（2026-12-06に承認した。保証低下の審査（RV12のAP01の審査）で、ファイルごとの組で決める。B-03準備では、準備の段のコードをLM03へ移すかと、移すときの試験の形を、材料として出すだけにする。決めるまでは今のまま（mainでは動かし、処遇は①-保留）とする。[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§8に、日付のある追記を足した。）
4. `native-status-diagnostic` の54件で、純粋側に向けたimportで動くかを確かめるか。動かすときは別の承認が要る。（2026-12-07に承認した。試験は動かさず、importも替えずに、54件を純粋側の試験（`native-diagnostic-pure` のoracleとの照合と、ほかの試験）と読むだけで照らし合わせる。単位は20の組ごととし、純粋側のoracleにないscenarioを含む組だけ件まで下りる。oracle（`fixtures/native-diagnostic-pure-oracle.mjs`）の中身も読む。結果はチャットで報告し、処遇は決めず、B-03の保証低下の審査の材料にする。[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§8に、日付のある追記を足した。）

## 7 確かめていないこと

- 試験は動かしていない。入口の分け方は、作業側が本文を読んだ結果である。
- fixtureのモデル（`fixtures/*-model.mjs`）の中身は、import名を見ただけで読んでいない。
- 元の設計の欄は、試験のファイル名で探して見つかった文書だけである。
- この案で、556件の処遇、RV12のAP01の審査、B-03の承認、実装、AP02の取り込みの時期は決まらない。
