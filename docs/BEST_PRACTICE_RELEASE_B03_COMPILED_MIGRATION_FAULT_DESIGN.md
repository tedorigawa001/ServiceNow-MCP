# B-03：compiled移行・import分離・故障条件表

Version: release-b03-compiled-migration-fault-draft-0.35 / Date: 2026-11-19。
Status: **BG01のLM01／02、BG02のVK01／02と旧rootの空制御準備だけ限定実装・検証。専用artifactは未実装。LM03と切替は、候補用のbranch `candidate/switch-ap05-stage-g` だけに実装し、2026-12-15に確かめた（mainには入れていない）。** 旧試験・期待値を維持し、AP01〜06の非提供／保証低下／互換変更は未承認のまま。通常経路未切替、正式発行口閉鎖、C実行入口／body起動閉鎖、全体受付無効、Unknown、VM／監視／telemetry調査保留、LOAD6／LOAD7選択未承認を維持する。friend撤去・build設定変更・負荷採取・実process対照・実接続・実通信・実機操作・設定変更・公開・Pushは行わない。

draft-0.35の決裁記録：記録時のHEADは`defa221`。2026-12-15、ユーザーが、族5の①-保留の10件と本書§8のチェックの判定表をおすすめ案で承認したことにより、§8の末尾に、追記（19個目）を足し、「AP01〜05と旧case／fixture切替の順序を個別承認する。」にチェックを付けた。Statusの、LM03と切替を未実装とした文（`4189d33`で書いた文）を、候補に実装した文に改めた。§4の表、§8の表、ほかの2つのチェック、前の追記、ほかの節は変えていない。同じcommitで、旧試験切替の対応表を変えた。

draft-0.34の決裁記録：記録時のHEADは`8611dd0`。2026-12-12、ユーザーが、切替の実装の前の5つの点の判定表をおすすめ案で承認したことにより、§8の末尾に、追記（18個目）を足した。§8の表とチェック、前の追記、ほかの節は変えていない。何も動かしていない。同じcommitで、旧試験切替の対応表、PK03／FX06の設計、LM03の作り替えの差分設計を変えた。

draft-0.33の決裁記録：記録時のHEADは`937c4a1`。2026-12-11、ユーザーがFX02の行き先の判定表をおすすめ案で承認したことにより、§8の末尾に、追記（17個目）を足した。§4の表、§8の表とチェック、前の追記、ほかの節は変えていない。何も動かしていない。同じcommitで、旧試験切替の対応表と、LM03の作り替えの差分設計を変えた。

draft-0.32の決裁記録：記録時のHEADは`7a6ddab`。2026-12-11、ユーザーがFX01の行き先の判定表をおすすめ案で承認したことにより、§8の末尾に、追記（16個目）を足した。§4の表、§8の表とチェック、前の追記、ほかの節は変えていない。何も動かしていない。同じcommitで、旧試験切替の対応表を変えた。

draft-0.31の決裁記録：記録時のHEADは`17b96a1`。2026-12-11、ユーザーがB-03の隔離・終了確認の判定表をおすすめ案で承認したことにより、§8の末尾に、追記（15個目）と表を足した。決めたのは、切替の後のPK01・PK03を動かすときの形で、時間枠の値の確定と、動かす許可は、決めていない。§8の表とチェック、§3、§7、ほかの節は変えていない。チェックは付けていない。何も動かしていない。同じcommitで、旧試験切替の対応表と、3つの試験分離設計を変えた。

draft-0.30の決裁記録：記録時のHEADは`a4b01c8`。2026-12-11、ユーザーがRV06・RV08とFX03・FX04の判定表をおすすめ案で承認したことにより、§8の末尾に、2026-12-11の追記（14個目）を足した。§4のFX03の行（`378d6c5`で書いた文）は、変えていない。§8の表とチェック、ほかの追記、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、対応表とPK02／FX03・04の試験分離設計を変えた。

draft-0.29の決裁記録：記録時のHEADは`78cc696`。2026-12-10、ユーザーが3つの試験分離設計の切替の判定表をおすすめ案で承認したことにより、§8の末尾に、2026-12-10の追記（13個目）を足した。§8の表とチェック、ほかの追記、§4の表、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、対応表と3つの試験分離設計を変えた。

draft-0.28のレビュー修正：レビュー修正の基準HEADは`96c1387`（修正時のHEADは`96c1387`）。`96c1387`は、U3の確定を、PK01／FX05の試験分離設計と対応表に記録したが、本書には書いていなかった。§8の追記（11個目。`00538c9`で書いた文）は、U3の確定を条件に挙げたままなので、本書だけを読むと、まだ残っているように読めた。追記（11個目）は残し、§8の末尾に、追記（12個目）を足した。§8の表とチェック、§4の表、Status、ほかの節は変えていない。試験は動かしていない。

draft-0.27の決裁記録：記録時のHEADは`3a7e1f0`。2026-12-10、ユーザーが族5の組ウの判定表をおすすめ案で承認したことにより、§8の末尾に、2026-12-10の追記（11個目）を足した。族5の8つの解く条件が対応表§8にあることと、4つのcompiledの確かめを専用buildで扱うことを書いた。§8の表とチェック、§4の表、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、対応表を変えた。

draft-0.26のレビュー修正：レビュー修正の基準HEADは`a86b235`（修正時のHEADは`a86b235`）。直したのは、`a86b235`で書いた§8の追記（10個目）の1か所だけである。付けていないチェックの数え方が、[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)§4.6の論点6（BG03・BG04に当たるチェックは付けない）と、そろっていなかった。BG03・BG04に当たる2つと、残りの1つに分け、どの2つを当たるとみるかを、作業側の読みとして書いた。チェック、§8の表、ほかの追記、ほかの節、Statusは変えていない。同じcommitで、差分設計のレビュー修正の文を直した。

draft-0.25のレビュー修正：レビュー修正の基準HEADは`8e45e51`（修正時のHEADは`8e45e51`）。直したのは、`8e45e51`で書いた§8の追記（10個目）の3か所である。(1) ファイルの名前を「§2のLM03の行の案のとおり」としていたのは、言いすぎだった。その行にあるのは「同系列の`native-diagnostic-injected.ts`」だけで、全部の名前は作業側の読みである。そう書き分けた。(2) 「そのため、ほかの3つのチェックは付けていない。」は、つながりが弱かった。専用buildのチェックと、残りの2つを分けて書いた。(3) §2の「bridge分岐の切出しは未解決の実装前gate」の文を、書いた時点の記録として変えていないことを足した。チェック、§8の表、ほかの追記、ほかの節、Statusは変えていない。同じcommitで、[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)と[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)を直した。

draft-0.24の決裁記録：記録時のHEADは`ddb0096`。2026-12-10、ユーザーが実装の承認の判定表をおすすめ案で承認したことにより、§8の2026-12-08の追記（9つ目）の後に、日付のある追記（10個目）を足し、§8のチェックを1つ付けた（「BG02のbridge分岐を新しい権限受付口なしで分離できることを確認する。」。`378d6c5`で書いた行である）。§8の表、ほかの3つのチェック、ほかの追記、ほかの節、Statusは変えていない。同じcommitで、[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)と[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)を変えた。

draft-0.23の決裁記録：記録時のHEADは`8388081`。2026-12-08、ユーザーが設計の承認の判定表をおすすめ案で承認したことにより、§8の2026-12-07の追記（8つ目）の後に、設計を承認したことの日付のある追記（9つ目）を足した。§8の表とチェック、ほかの追記、ほかの節は変えていない。同じcommitで、[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)と[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)を変えた。

draft-0.22の決裁記録：記録時のHEADは`aa86247`。2026-12-07、ユーザーが迷うものの判定表をおすすめ案で承認したことにより、§8の2026-12-07の追記（7つ目）の後に、方針を言い直す日付のある追記（8つ目）を足した。追記（5つ目）の文は、書いた時点の記録として変えていない。§8の表とチェック、ほかの節は変えていない。同じcommitで、[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)と[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)を変えた。

draft-0.21の決裁記録：記録時のHEADは`dab85b1`。2026-12-07、ユーザーが作り替えの差分の設計の判定表をおすすめ案で承認したことにより、§8の2026-12-07の追記（6つ目）の後に、設計の文書を参照する日付のある追記（7つ目）を足した。§8の表とチェック、ほかの追記、ほかの節は変えていない。同じcommitで、[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)を作り、[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)に追記を足した。

draft-0.20の決裁記録：記録時のHEADは`4ac4d8c`。2026-12-07、ユーザーが方針の承認を生かすかの判定表をおすすめ案で承認したことにより、§2の「resource／private継続が未確定の間は新LM03入口を作らず…」の段落の後に日付のある追記を、§8の2026-12-07の追記（5つ目）の後に日付のある追記（6つ目）を足した。§2の元の段落、§8の表とチェック、ほかの追記、ほかの節は変えていない。同じcommitで、[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)と[BG02境界設計](BEST_PRACTICE_NATIVE_DIAGNOSTIC_BG02_BOUNDARY_DESIGN.md)を変えた。

draft-0.19のレビュー修正：レビュー修正の基準HEADは`4035865`（修正時のHEADは`4035865`）。直前のcommitで足した§8の2026-12-07の追記（5つ目）に、文を足した。この方針は、§2の「新LM03入口を作らず」の条件と、BG02境界設計の3つの条件を改める案でもあるのに、判定表の材料にそれらが入っていなかった。そのことと、承認を生かすかは改めて判断を受けることを書いた。§2の本文、§8の表とチェック、ほかの追記、ほかの節は変えていない。同じcommitで、RV12の審査を直した。

draft-0.18の決裁記録：記録時のHEADは`dfb9281`。2026-12-07、ユーザーがLM03を作るかの判定表をおすすめ案で承認したことにより、§8の2026-12-07の追記（4つ目）の後に、日付のある追記の段落を足した。§2の本文と§8のチェックは変えていない。Status、§8の表とチェック、ほかの追記、ほかの節は変えていない。同じcommitで、[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)を変えた。

draft-0.17の決裁記録：記録時のHEADは`c789a5a`。2026-12-07、ユーザーがBG02の実接続を進めるかの判定表をおすすめ案で承認したことにより、§8の2026-12-07の追記（3つ目）の後に、日付のある追記の段落を足した。§8のチェックは付けていない。Status、§8の表とチェック、ほかの追記、ほかの節は変えていない。同じcommitで、[B-03準備の材料](BEST_PRACTICE_RELEASE_B03_PREP_LM03_MATERIAL.md)と[BG02境界設計](BEST_PRACTICE_NATIVE_DIAGNOSTIC_BG02_BOUNDARY_DESIGN.md)を変えた。

draft-0.16のレビュー修正：レビュー修正の基準HEADは`0639aaa`（修正時のHEADは`0639aaa`）。直前のcommitで足した§8の2026-12-07の追記（3つ目）の「JRの区画（405〜1404行）」は、B-03準備の材料の文書での呼び方で、本書には説明がなかった。「旧rootのJR-AからJR-B-SCAN-VALUESまでの区画（405〜1404行）」に改めた。追記のほかの文、Status、§8の表とチェック、ほかの節は変えていない。同じcommitで、B-03準備の材料を直した。

draft-0.15の決裁記録：記録時のHEADは`62950f9`。2026-12-07、ユーザーがB-03準備の仕分けの結果の判定表をおすすめ案で承認したことにより、§8の2026-12-07の追記（2つ目）の後に、日付のある追記の段落を足した。§8のチェックは付けていない。Status、§8の表とチェック、ほかの追記、ほかの節は変えていない。同じcommitで、[B-03準備の材料](BEST_PRACTICE_RELEASE_B03_PREP_LM03_MATERIAL.md)を変えた。

draft-0.14の決裁記録：記録時のHEADは`71ef210`。2026-12-07、ユーザーがB-03準備の判定表をおすすめ案で承認したことにより、[B-03準備の材料](BEST_PRACTICE_RELEASE_B03_PREP_LM03_MATERIAL.md)を作り、§8の2026-12-07の追記の後に、日付のある追記の段落を足した。Status、§8の表とチェック、ほかの追記、ほかの節は変えていない。

draft-0.13の決裁記録：記録時のHEADは`11f0c5d`。2026-12-07、ユーザーが[下ごしらえ](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_OUT_OF_LEDGER_LANE_PREP.md)の§6の論点4（`native-status-diagnostic` の54件）の判定表をおすすめ案で承認したことにより、§8の2026-12-06の追記の後に、日付のある追記の段落を足した。Status、§8の表とチェック、ほかの追記、ほかの節は変えていない。同じcommitで、下ごしらえの文書を変えた。

draft-0.12のレビュー修正：レビュー修正の基準HEADは`06c6b8f`（修正時のHEADは`06c6b8f`）。直前のcommitで足した2026-12-07の追記を、その場で直した。AP05の項目が「切替の実装・測定は行っていない」だけで、AP05はまだ何も決まっていないように読めたので、その前に、族1〜5の対応表と族1〜4のうち決まった件の処遇を承認したこと（族4の610件と族5は①-保留）を、対応表のStatusを出どころとして足した。対応表へのリンクは足した文に移した。追記のほかの項目、Status、決裁記録、§1〜§10は変えていない。

draft-0.11のレビュー修正：レビュー修正の基準HEADは`5145763`（修正時のHEADは`5145763`）。Statusの「AP01〜06の非提供／保証低下／互換変更は未承認のまま」は`378d6c5`で書いた文で、直前のcommitで足した2026-12-06の決定と並べると、AP01の全部が未承認のように読めた。Statusは変えず、決裁記録の後（§1の前）に、日付のある追記の段落を足した。決裁記録、§1〜§10は変えていない。

draft-0.10の決裁記録：記録時のHEADは`fd96059`。2026-12-06、ユーザーが台帳の外の556件の下ごしらえ（[下ごしらえ](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_OUT_OF_LEDGER_LANE_PREP.md)）の§6の論点3（旧rootの文面を読む474件）の判定表をおすすめ案で承認したことにより、§8の末尾の段落の後に、日付のある追記の段落を足した。Status、§8の表とチェック、ほかの節は変えていない。同じcommitで、下ごしらえの文書を変えた。

2026-12-07の追記：Statusの「AP01〜06の非提供／保証低下／互換変更は未承認のまま」は、書いた時点のことである。その後、AP01のうちRV06〜RV11のlaneの票で処遇を決めた（[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§15。RV12の部分は本書で扱い、まだ決まっていない）。AP03の互換方針（C05-B＋C07-B、C02〜04の案P、C06）を採用した（[AP02／03設計](BEST_PRACTICE_RELEASE_AP02_AP03_REMOVAL_COMPATIBILITY_DESIGN.md)のStatus）。AP04のうち、ED02・ED03・ED06の結果差を受け入れた（2026-11-27。[保証回復レビュー](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)§6のAP04のチェック欄の注記）。AP02の撤去は未承認である（AP02／03設計のStatus）。AP05の族1〜5の対応表を承認し、族1〜4のうち決まった件の処遇を承認した（族4の610件と族5は①-保留。[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)のStatus）。AP05の切替の実装・測定は行っていない（対応表のStatus）。AP06の版・公開は未承認である（保証回復レビューのStatusと§6のAP06のチェック欄）。

## 1 基準・目的・現行の不足

基準HEADは`5348e38e6ba646106d13d107155577d1373525ef`。[保証回復レビュー](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)RV12／14と[EF-03B計画](BEST_PRACTICE_ABORT_SCOPE_DEVELOPMENT_ROOT_EF03B_DESIGN.md)§5〜6を具体化する。[case別台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)の分類は変更しない。

| ID | 現行artifact／接続 | 静的確認した不足 |
|---|---|---|
| CE01 | [旧ND module](../src/review/abort-scope-evidence-native-diagnostic.ts) | BG01で純粋診断を分離したが、注入workflow・fault runnerと実classのfriend取得・bridgeは同じ旧module。旧moduleをimportすると評価時にfriendを取得する |
| CE02 | [compiled ND-01](../tests/review/fixtures/compiled-native-status-diagnostic.mjs) | 旧moduleの4export一致と固定8scenario等を検査する。sourceの43受理scenarioすべてをcompiledで確認するfixtureではない |
| CE03 | [compiled ND-02](../tests/review/fixtures/compiled-native-diagnostic-workflow.mjs) | 403／404×body有無、4つのprovenance fault、401＋cancel拒否等。旧UN62行のissue／pre／post・scheduler等の全条件は未収録。`consume_twice`はsourceの受理faultだが本fixtureの4fault列挙には入っていない |
| CE04 | [HTTP pack](../tests/review/package-http-classification.mjs) | 非同梱moduleもリポジトリのdistから実行する。これをtarball内の本番class保証や新開発assemblyのcompiled保証と同一視しない |
| CE05 | [canonical pack](../tests/review/package-canonical-budget.mjs) | fake I/O moduleの同梱を要求し、旧classのsynthetic ack fixtureを実行する。撤去時に期待を分離しないと検査自体が旧入口を要求し続ける |
| CE06 | [tsconfig](../tsconfig.json) | rootDir=src、outDir=dist、tests除外。開発rootをそのままsrcからimportすると本番入力やrootDir境界へ混入し得る。専用build未作成 |

単体・開発assemblyのcompiled化は、正式binding・実認証・実通信の証拠ではない。旧fixtureを先に消して成功件数を維持する方式は禁止する。

## 2 importと所有権の分離境界（配置案）

下表は最小抽出の責務であり、全workflowを新本番kernelへ昇格する案ではない。LM01／02は§10で作成したが、LM03以降の新規名・artifactは引き続き案である。`abort-scope-evidence*`の現行非同梱方針を維持し、本番rootが以下の試験専用層をimportしないことを別途検査する。

| ID | 配置／責務の案 | 固定する境界 |
|---|---|---|
| LM01 | `src/review/abort-scope-evidence-native-diagnostic-state.ts`：固定3purposeの状態、理由、attempt、copy／seal | session・friend・Response／Streams・clock・timer・I/O importなし。creatorごとに新規binding／writerを保持し、公開診断から復元しない。210 ordinalは既存状態上限で、新しい可変traceを足さない |
| LM02 | 同系列の`native-diagnostic-pure-fixture.ts`：固定43scenarioのdata-only runner | scenario名だけを受け、元のstrict拒否・trap非実行・固定診断を維持。writer／binding／callback／sessionを引数や結果へ出さない。LM01と同じ実装関数を使い、旧返値をoracleとしてコピーしない |
| LM03 | 同系列の`native-diagnostic-injected.ts`：bridgeなしの注入workflow・固定fault runner | 同reader・元window／floor、issue／consume・cleanup／sealを所有。既存NativeInput相当のfake budget／schedule以外に、実session／consumer／scope／bridge／登録callbackの受付を追加しない。旧NDとSTを混ぜず、provenance台帳は各realmの私有物にする |
| LM04 | 元ND module：移行中だけの旧compat root／実class bridge | LM01／02の共通部分を利用して旧入口を保つ。実class bridgeはこの旧rootだけに残し、LM01〜03へ後付け登録するinstaller・singletonを作らない。EF-03Cの別承認までは旧取得・旧試験を維持 |
| LM05 | `tests/support/review/ef03/`：既存assemblyと試験用固定driver | 自分のfresh rootだけを作る。LM03のunit realmと既存ST cleanup realmも別台帳として扱う。Dの値summaryを旧ND終端やPの証拠として採用しない |

**bridge分岐の切出しは未解決の実装前gate**である。現行`constructInjectedNativeDiagnosticWorkflow`はbridgeなし／ありで同じprivate関数を使い、停止・guard・acceptにbridge分岐がある。LM03へそのままoptional bridge引数をexportする案は不可。無bridge部分の抽出で旧bridge側の同じ状態機械を丸ごと複製する必要が生じた場合も、copyで進めず最小共通部分を再レビューする。まずLM01／02を先行できるが、これだけでLM03／B-03が完了したとは扱わない。

BG01後の[BG02共有境界draft-0.1](BEST_PRACTICE_NATIVE_DIAGNOSTIC_BG02_BOUNDARY_DESIGN.md)で、4か所のbridge呼出し、旧ND-02／ND-03の共有realm、cleanup／sample／joinの結合を具体化した。先行候補は理由優先順・native factsの値判定だけで、同一性・権限・制御frameを旧rootに残す。resource／private継続が未確定の間は新LM03入口を作らず、BG02完了扱いもしない。

2026-12-07の追記：上の段落の「resource／private継続が未確定の間は新LM03入口を作らず」は、bridge側を残す前提で、二重実装と権限の入口を避けるための条件だった。ED03の受容（2026-11-27）の後、候補にbridge側を残さない作り替えの方針をとることにしたので、この時期の条件は改めた（[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.6。2026-12-07承認）。上の段落の文は、書いた時点の記録として変えていない。optional bridge引数を不可とすること、複製で進めないことは、そのまま守る。

後続の[同draft-0.2 §9](BEST_PRACTICE_NATIVE_DIAGNOSTIC_BG02_BOUNDARY_DESIGN.md)でVK01／02だけを限定実装した。理由5,760・eligibility752通りの独立oracle、旧試験併存の計211件、compiled値／旧ND検査を確認した。bridge・private claim・制御frame・resource台帳は旧rootに保持し、新LM03とBG02全体の完了判定は保留する。

[CF01〜05の制御継続・resource所有詳細設計draft-0.2](BEST_PRACTICE_NATIVE_DIAGNOSTIC_CF_CONTROL_RESOURCE_DESIGN.md)に、同owner Linkと未確認duty、元floor・同sample履歴、run／cleanup join公開点、固定継続・失敗prefix・終端後の保持を整理した。現行のnative queueによるcallback前保持と、将来のenqueue前JoinCell公開案を区別する。後続で旧root内の空Link／duty／JoinCellと同owner検査だけを実装し、[検証記録](E2E_BEST_PRACTICE_NATIVE_CONTROL_PREPARATION_2026-11-16.md)に222件・compiled計6本の限定結果を残した。active join dispatch、実resource結合と製品failure copy回収は未接続であり、新LM03・外側custody・専用build・friend撤去のgateは開かない。

intrinsicの捕捉位置も移行条件に含む。純粋LM01／02ではnative prototypeに触れない。LM03は固定resource層がResponse／stream／readerの操作を捕捉し、実行中にinstance methodやprototypeを引き直さない。旧試験の「prototype故障を注入してからmoduleをfresh import」と同じ捕捉順を維持する。捕捉をownerごとへ移すなどの挙動変更は別レビューで、単なる配置変更と呼ばない。

Response／streamの再利用拒否は同じtest realmの複数owner／runをまたいで必要であり、各ownerごとにWeakSetをリセットして通してはならない。一方でPのruntime台帳・旧fixture台帳・新unit realm・既存D/ST realm間で共有しない。共有できるのは固定関数／readonly intrinsic参照で、live token・reader所有・writer・claimではない。

## 3 artifactと実行区分

| ID | 空出力先・入力の案 | 保証・禁止 |
|---|---|---|
| AR01 | P：本番build＋tarball展開先 | 通常class・source／Permit・既存C方式・worker／0.2／0.3・解放の正対照。tests・LM試験層を本番へ混ぜない。compiled outputがimport不能なだけではfriend不在成功にしない |
| AR02 | U：`.test-build/ef03-unit/`、LM01〜03と固定fixtureの閉包 | 旧ND単体の値・注入resource保証。実class bridgeなし。旧UNの同位置・同入力を保持した保証だけを報告する |
| AR03 | D：`.test-build/ef03-development/`、既存開発root＋固定fixtureの閉包 | 同core会計・source受理・同reader cleanup・比較summary。別brandであり、Uの旧ND形状やPのprivate結合保証と別集計 |
| AR04 | I：固定の非干渉fixture。PとD/Uの承認済みentryだけを同一processでimport | Pの2枠・principal・construction／run理由・会計を保持したままD/Uを実行し不変を確認。Pのsession／lease／sourceはD/Uへ渡さない。別process成功だけでこの非干渉を代替しない |
| AR05 | H：移行前の旧fixtureを旧rootで実行する履歴／併存対照 | B-03準備中は維持。EF-03C後の本番artifactへ旧friendを復元しない。Hの過去成功を新P保証に足さない |

P／U／D／I／Hは生成・実行結果を別記録する。P/U/Dを原則別childとし、Iだけは明示した同一process比較である。fresh ESMのURL変更だけでnative台帳やcaptured intrinsicが初期化されたと推定しない。module realmの範囲を固定し、同realm内の再利用拒否と別realm間のauthority不混入を別々に確認する。

専用buildはrootDirをリポジトリ共通祖先にした明示input閉包とし、src／testsの相対位置を出力内で維持する案。実際のtsconfig名・入力manifest・出力名は実装前レビューで固定する。現行tsconfigのtests除外を外して全testをdistへ出す案は不可。U/D fixtureは自分のbuild内の固定`.js`だけをimportし、ソース・tsx・隣のdist・NODE_PATH・外部loaderへfallbackしない。Pのpack検査はtarball内の実体を使い、リポジトリdistの成功と区別する。

## 4 現行fixtureの移行先・正／負対照

| ID | 現行fixture | 移行先案と未代替部分 |
|---|---|---|
| FX01 | [ND-01 pure](../tests/review/fixtures/compiled-native-status-diagnostic.mjs) | UのLM02へ追加併存。43受理scenarioとstrict拒否を固定oracleで確認。元moduleの4export一致はHに維持し、UではLM02の固定data-only export surfaceを別に検査する |
| FX02 | [ND-02 workflow](../tests/review/fixtures/compiled-native-diagnostic-workflow.mjs) | UのLM03へ追加併存。下記FA01〜24をcompiledで確認。旧4faultだけでUN62全条件の移行完了としない |
| FX03 | [ND-03 real composition](../tests/review/fixtures/compiled-native-session-composition.mjs) | Dのnative連続試験＋Pの入口不在対照に分割する候補。旧same_core／same_source／外側closeの実class保証はRV06／08・AP01に未承認の残差として保持 |
| FX04 | [SA-02 real binding](../tests/review/fixtures/compiled-source-status-binding.mjs) | Dのsource消費・失効とPの入口不在対照へ分ける候補。旧登録ready世代／同constructor／close前受理をDの成功で代替しない |
| FX05 | [CM-04-03 ack](../tests/review/fixtures/compiled-private-composition-ack.mjs) | Dの固定200 bytes会計・ack・比較の別fixtureへ。Pは省略時summary正対照とsynthetic入力拒否を分ける。Dのunknown／mismatched draftと旧prepared拒否は非同等 |
| FX06 | [TB-B handoff](../tests/review/fixtures/compiled-release-time-handoff.mjs) | 同fixtureの純粋TimeHandoff部分と実class synthetic部分を分離する。純粋kernelは固定値・一度移譲／discardを継続し、class側はD補完＋本番未確認として記録。Dの時刻事前入力を空200採取の回復としない |
| FX07 | [EF-02 transaction](../tests/review/fixtures/compiled-construction-transaction.mjs)、[EF-03A kernel](../tests/review/fixtures/compiled-construction-kernel.mjs) | P側の実class正対照として維持。U/Dへ置換しない。factory失敗copy・枠返却・run／construction分離を守る |
| FX08 | [標準worker pack](../tests/review/package-worker.mjs)と通常source／release gate | P側で維持。通常import・Permit／C方式・worker正対照を伴わせ、必要なruntime依存欠落とfriend不在を区別する。実通信を許可する手順ではない |

FX03〜06はAP01〜05の承認後に最終切替する。B-03準備のために旧fixtureをskip／削除する、新しいD結果を旧Pの期待値へ強制変換する、失ったassertionを成功数から省略することは禁止する。

[AP05 PK01／FX05の試験分離設計 draft-0.6](BEST_PRACTICE_RELEASE_AP05_PK01_FX05_VERIFICATION_SPLIT_DESIGN.md)で、FX05が直接assertする旧prepared／会計・非露出をHのまま保持し、Pの通常経路と不在・混入検査、Dの補完に分けた。実展開・専用build・終了確認・切替は未実施で、FX03／04／06・UN62の状態は変更しない。

[AP05 PK02／FX03・04の試験分離設計 draft-0.3](BEST_PRACTICE_RELEASE_AP05_PK02_FX03_FX04_VERIFICATION_SPLIT_DESIGN.md)で、FX03の4正常variant／401異常、FX04の通常受理／unconfirmed拒否、2取得口の旧assertionをHで保持する。Pの通常経路とfriend不在／混入、Dの別brand補完は別実績とし、正常404／bodyあり・旧実session結合などの残差を明示した。専用build・実展開・終了確認・切替は未実施、FX06・UN62／LM03は対象外。

[AP05 PK03／FX06の試験分離設計 draft-0.5](BEST_PRACTICE_RELEASE_AP05_PK03_FX06_VERIFICATION_SPLIT_DESIGN.md)で、同childの純粋handoffと実class syntheticの直接assertionをHとして分けた。Pは隔離展開物で値moduleのみのcompiled正対照と通常sessionの維持、旧session接続の不在／混入を別に確認する。Dは事前Oと比較保留の補完に限り、旧実classの採取・移譲／discardとpost-O取消は未代替。旧試験と既存梱包期待は維持し、候補build・展開・実行・切替は未実施。

## 5 U：旧UN62条件のcompiled故障matrix

以下のFA範囲は[台帳UN](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-un-01)の全62行を一度ずつ主分類する。これは62件の実行完了ではない。同じreader・window・issuerの故障位置を保つ。D/STに似たcaseがあってもUの代替に数えない。expectedは旧runnerの出力copyではなく、固定入力・操作・phase・元floorと下表の関係から独立に作る。

| ID | 旧UN範囲 | 固定入力／故障位置と独立oracleの受入条件 |
|---|---|---|
| FA01 | UN-01〜05 | 診断owner先行、403／404×body有無。body時reader／closed／cancel／release各1・read0、no_bodyは全操作0。一度発行・一度消費、未観測purposeは未観測のまま |
| FA02 | UN-06〜09 | hard401のbody有無、401／403＋cancel拒否。HTTP先行理由とcleanup未確認を別軸、発行0。cleanup都合で認証失敗を上書きしない |
| FA03 | UN-10 | cancel未完了→元floor→late settle。release試行とtimer終了、seal済みcopy不変、遅延完了でconfirmedへ昇格しない |
| FA04 | UN-11〜13 | issue／pre_guard／post_guardの各取消。phaseに応じissued0または1、consumed0、token保持0、native facts保持 |
| FA05 | UN-14〜16 | 同3phaseで元floor等号。別の10秒／60秒を作らず、消費0・固定期限理由、cleanup確認済み事実を消さない |
| FA06 | UN-17〜19 | 同3phaseでexecute再入。内側invalid_state、外側も拒否・cleanupは一度、first refusalを保持 |
| FA07 | UN-20 | owner／Response再利用。再execute拒否・seal済み履歴不変。別ownerでも同Responseの再利用を拒否 |
| FA08 | UN-21 | 同reader実参照をclosed／cancel／releaseで照合し、操作順reader→closed→cancel→release、read0を独立spyで確認 |
| FA09 | UN-22〜25 | getReader／closed取得／release／closed Promise拒否を個別注入。故障前後の所有を区別し発行0・秘密非出力・元失敗理由。試験側回収を製品cleanup成功へ加算しない |
| FA10 | UN-26 | cancel中stop＋closeの同join。元floorまで同Promiseを待ち、cancel／release一度、未確認copy不変、late結果で書換えない |
| FA11 | UN-27〜29 | 200／302／500。status事実・read0・cleanupを保持し、403／404候補と誤認しない。新しい一般HTTP意味論へ変更しない |
| FA12 | UN-30〜32 | issue／pre／postでclock throw。固定内部理由・消費0・例外本文非出力。cleanup待機のthrowだけで代替しない |
| FA13 | UN-33 | cleanup→issue→pre／postを跨ぐ残時間増加。元lastを保持しinvalid_observation_time、token0。phaseごとにclockをリセットしない |
| FA14 | UN-34〜35 | scheduler throw／disposer throw。元の理由・未確認・再試行0、他の解放試行を省略しない |
| FA15 | UN-36 | 全階層freeze、native handle／writer／consumer／adopt口なし、診断再投入で権限回復0。JSON文字列一致だけで合格しない |
| FA16 | UN-37〜43 | session／consumer／cleanup／anchor／terminal／context／callback供給をconstructor前段で拒否。native／clock未実行、field名だけ変えて受け付けない |
| FA17 | UN-44〜51 | 8つの不正descriptor入力を原条件のまま列挙。purpose／ordinal／window／floor／有限数／区間幅を検査しResponse観測0 |
| FA18 | UN-52 | descriptor／constructorのproxy・accessor、trap呼出し0、固定理由。別delivery profileのgetter拒否で代替しない |
| FA19 | UN-53〜56 | copy_terminal／foreign_terminal／copy_cleanup／foreign_anchor。自claimを先に消費、foreign台帳不変、evidence_binding_mismatch・consumed0 |
| FA20 | UN-57 | consume_twice。二度目invalid_state、先行accepted履歴とconsumed1を保持。元compiled4faultへ黙って集約しない |
| FA21 | UN-58 | fault制御や診断copyの外部注入を通常の注入constructorで拒否。fault runnerは固定scenario専用で、外部のlive tokenを受けない |
| FA22 | UN-59〜60 | 同期budget／schedulerがrejected Promiseを返す。値として受理せずrejectionを観測、発行0・秘密なし・保留を残さない |
| FA23 | UN-61 | public stopへ任意理由を渡しても取消に固定。first reasonとsecret非出力を確認 |
| FA24 | UN-62 | stop後、元floor内でcancel／closedが完了。cleanup確認と非発行を両立し、stopで待機を即切断しない |

## 6 純粋診断・artifact境界の対照

| ID | 固定対照 | 受入条件 |
|---|---|---|
| NC01 | LM02の受理43scenarioとstrict不正入力 | 正規sourceの43名を列挙し、元のprimary／local／refusal／teardown／3purpose、ordinal1とlater数、no_response、freeze・late_ignoredを独立検査。未知・余剰・copy診断・proxy／accessorを拒否。製品診断を受理authorityへ昇格しない |
| NC02 | 純粋entryを、clock／fetch／runtime取得口が使えない条件でimportして実行 | LM01／02からruntime friend・native操作へ到達しない。元module4exportとの一致はHの履歴試験として残し、新entryにprobeを再exportしない |
| NC03 | PからU/Dへのstatic／reexport／dynamic／型／map edgeを1つずつ混入 | 依存閉包・export／構文検査で拒否。禁止名のgrepだけをoracleにしない。EF3-N01／02／04へ対応 |
| NC04 | stale fake JS／宣言／map、synthetic受付・登録本体を1つずつ復活 | 空build／tarball／副作用前拒否検査が各変異で失敗。通常import・省略時summaryは成功。EF3-N03／05／06 |
| NC05 | 必要runtime kernelを1つ欠落 | Pの正対照が失敗。friend不在の負対照の成功と区別。EF3-N07 |
| NC06 | U/Dのtoken／copy／summaryをPの既存入力へ再提出 | private採用口を増設せず拒否。他Pの枠・primary・会計不変。U内部のforeign tokenも自claimだけ消費。EF3-N08／09 |
| NC07 | Iの本番2枠保持中にD/Uの正常・取消・拒否を実行 | Pの状態・枠・principal keyと元理由を前後比較し不変。D/UがPの枠を返さず、Pの3件目busyは維持。最後に各creatorの所有物だけ回収 |
| NC08 | source／tsx／隣distへのfallbackを故障として追加 | import閉包／固定entry検査が失敗。ソースが置いてある環境でたまたま通った成功をcompiled保証にしない |

NC03〜06のP入口不在は撤去後artifact用であり、現HEADで成功を期待する検査ではない。旧取得口がまだある準備中に、検査を弱めて合格させない。正常対照と各変異の非0終了を個別記録し、単なる起動失敗／必要依存欠落と区別する。

## 7 停止・終了・結果記録

fake budget／schedulerでphaseを進め、未解決cancel／closed・late settleを外部の実10秒待機に依存させない。元window／cleanup floorと同期pre/postの故障位置を固定し、新しい製品deadlineを作らない。global／prototypeのspyを戻すのはownerのclose／joinと試験所有resourceの回収を確認した後。hidden reader等の試験側回収は製品のconfirmed creditにしない。未知所有・未完了はunconfirmedのまま保持する。

将来のcompiled child実行には、child上限・親の終了観測／stdio close・cleanup予約を固定する実行契約が必要。現行pack内の当該execFileSyncには明示timeoutがない箇所があり、無条件に既存60秒上限があるとは記録しない。新しいchild上限や外側時間枠は未承認で、起点・根拠・終了確認が固定されるまで実行gateを満たさない。通常並列の対象3件の5秒・既定並列度、別系統の旧比較child60秒、製品の全体60秒を混同・延長しない。

記録はrevision／入力manifest／build・fixtureの識別、区分P/U/D/I/H、元case／variant・fault位置、期待とactual、終了code／理由、終了・cleanupの確認状態、失われる保証と承認IDへ分ける。stdout／stderrは固定summaryと固定理由だけを有限保持し、snapshot／token／URL／body／例外本文を出さない。summaryの一致をidentity証明としない。新しい記録schema・容量・child実行契約は実装前レビュー対象で、既存の採取器／保管先の未承認事項を流用承認しない。

## 8 分割実装案と未解決gate

| ID | 次工程の案 | 完了条件と禁止 |
|---|---|---|
| BG01 | LM01／02の純粋診断抽出・旧wrapperとの共有 | 旧固定scenario・理由・freeze／sealと旧試験を維持し、friendを取らない新entryを追加併存。resource層・bridge・build切替はまだ触らない |
| BG02 | LM03の無bridge注入workflow境界 | [共有境界設計](BEST_PRACTICE_NATIVE_DIAGNOSTIC_BG02_BOUNDARY_DESIGN.md)のVK01／02値kernelと旧rootの空制御準備だけ限定実装。resource／制御継続の実接続はgate維持。optional bridgeの新export・旧workflow丸ごとcopy・fixture台帳共有は不可。BG01・値抽出・空準備の成功で新LM03へ進めない |
| BG03 | UのFA01〜24／NC01〜02とDの固定driverを併存 | 独立oracle・元条件を固定し、旧Uと新U、UとDの保証を別記録。Pのprivate連続性を回復したとは扱わない |
| BG04 | 専用build／固定fixture entry／I非干渉 | rootDir・入力／出力閉包・source fallbackなし、親child終端契約を先に確定。設定変更・child実行には別承認 |
| BG05 | AP01〜05承認後の旧入口／fixture切替とEF-03C／D | 旧ID→新artifact→残差→承認を一つずつ確認。P正対照・NC03〜08、実tarballを満たすまで撤去完了・公開可としない |

- [x] BG01の最小純粋抽出範囲・固定export surfaceを限定実装し、旧試験併存で検証する（§10）。
- [x] BG02のbridge分岐を新しい権限受付口なしで分離できることを確認する。
- [ ] U/D/Iの専用build・入力manifest・固定entryを承認する。
- [ ] child上限・外側時間枠・stdio／終了確認・記録の有限保持を承認する。
- [x] AP01〜05と旧case／fixture切替の順序を個別承認する。（2026-12-15。追記（19個目））

BG01の成功はBG02以降の実装指示・承認ではない。bridge共通化の未解決gate、保証低下・公開範囲の未承認、通常並列timeoutの未確定を保持する。

2026-12-06の追記：族4の台帳の外のうち、旧rootの文面を読む474件（`native-join-*` の7ファイルの460件と、`native-join-generation`・`native-control-preparation`・`native-construction-recovery` の文面の組の14件）は、BG02の作業で足した試験で、旧rootの `.ts` を `readFileSync` で読む。処遇は、保証低下の審査（RV12のAP01の審査）で、ファイルごとの組で決める（[台帳の外の556件の下ごしらえ](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_OUT_OF_LEDGER_LANE_PREP.md)§6の論点3。2026-12-06承認）。B-03準備では、準備の段のコードをLM03へ移すかと、移すときの試験の形を、その審査の材料として出すだけにする。[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§7の論点3のとおり、撤去した旧rootを試験のために戻さない。決めるまでは、mainで動かし、処遇は①-保留のままとする。この追記は、BG02の完了条件、上の表とチェックを変えない。

2026-12-07の追記：族4の台帳の外のうち、`native-status-diagnostic` の54件（旧rootから、純粋側の `runSyntheticNativeDiagnosticFixture` の再exportをimportして呼ぶ件）は、試験を動かさず、importも替えずに、純粋側の試験と読むだけで照らし合わせる（[台帳の外の556件の下ごしらえ](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_OUT_OF_LEDGER_LANE_PREP.md)§6の論点4。2026-12-07承認）。結果は、処遇を決めずに、保証低下の審査（RV12のAP01の審査）の材料にする。この追記も、BG01・BG02の完了条件、上の表とチェックを変えない。

2026-12-07の追記（2つ目）：B-03準備の進め方を承認した（[B-03準備の材料](BEST_PRACTICE_RELEASE_B03_PREP_LM03_MATERIAL.md)§1。2026-12-07承認）。読むだけで、旧rootの準備の段のコードと2つの入口（`createInjectedNativeDiagnosticWorkflow`・`runNativeDiagnosticFaultFixture`）を、bridge分岐への依存で仕分ける（移せる／bridgeと分けられない／移す要がない）。範囲は474件に加え、LM03の入口を使う件（注入の組14件、facts-workflow #26〜29、UN-01〜62）とする。材料はその文書に置き、処遇は決めない。LM03のファイルは作らず、§2の実装前gateも、この追記では解かない。この追記も、上の表とチェックを変えない。

2026-12-07の追記（3つ目）：B-03準備の仕分けの結果を、保証低下の審査（RV12のAP01の審査）の材料として承認した（[B-03準備の材料](BEST_PRACTICE_RELEASE_B03_PREP_LM03_MATERIAL.md)§6。2026-12-07承認）。`bridge` を読むのは `notifyStop`・`guard`・`consume`・`execute` の4つの関数だけで、旧rootのJR-AからJR-B-SCAN-VALUESまでの区画（405〜1404行）は `bridge` を読まず、bridgeに届く関数も呼ばないが、workflowの本体と変数を共有する。2つの入口は、bridgeなしでも4つの関数を必ず通る。依存の線、処遇、BG02の実接続を進めるかは決めていない。この結果は、どこを分ける要があるかの材料であり、上の「BG02のbridge分岐を新しい権限受付口なしで分離できることを確認する。」のチェックは付けない。この追記も、上の表とチェックを変えない。

2026-12-07の追記（4つ目）：BG02の実接続（resource／制御継続の実接続）は、今は進めないと決めた（[B-03準備の材料](BEST_PRACTICE_RELEASE_B03_PREP_LM03_MATERIAL.md)§6.8。2026-12-07承認）。上の表のBG02の行の「resource／制御継続の実接続はgate維持」のままとし、旧rootのJR-AからJR-B-SCAN-VALUESまでの区画がworkflowにつながっていないことを前提に、保証低下の審査を行う。これらの区画を読む466件は、「移す要がない」の候補として審査にかける。処遇は審査で決める。再開には別の承認が要り、再開するときは466件の区分を見直す。旧rootのコードと試験は変えていない。この追記も、上の表とチェックを変えない。

2026-12-07の追記（5つ目）：LM03を作る方針を決めた（[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.5。2026-12-07承認。方針だけ）。§2の実装前gate（bridge分岐の切出し）は、切り出すのではなく、候補で、旧rootを撤去する代わりに、bridgeの道（`probeNativeStatusComposition`、friendの取得、`bridge` の引数、4つの分岐）を削ってLM03に作り替えることで解く方針とした。§2が不可とするoptional bridge引数と、進めないとする複製（mainでの併存）は採らない。旧rootのJR-AからJR-B-SCAN-VALUESまでの区画は、作り替えの時に落とす。LM03のexportは、2つの入口だけにする。次に、作り替えの差分の設計を文書として作り、レビューを受ける。ソースの変更、専用build（BG03・BG04）、FA01〜24の独立したoracle、処遇の書き換えは、その後で、別々に承認を受ける。gateは、まだ解けていない。なお、この方針は、§2の「resource／private継続が未確定の間は新LM03入口を作らず、BG02完了扱いもしない。」と、[BG02境界設計](BEST_PRACTICE_NATIVE_DIAGNOSTIC_BG02_BOUNDARY_DESIGN.md)の「新LM03入口を実装しない」条件・AT06・§7の進め方を改める案でもあるが、判定表の材料にそれらが入っていなかった（[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.5の末尾の追記）。承認を生かすかは、改めて判断を受ける。それまで、差分の設計には入らない。この追記も、上の表とチェックを変えない。

2026-12-07の追記（6つ目）：追記（5つ目）の方針を、条件を1つずつ扱う形で生かすことを、改めて承認した（[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.6。2026-12-07承認）。§2の「新LM03入口を作らず」の時期の条件は改めた（§2の2026-12-07の追記）。[BG02境界設計](BEST_PRACTICE_NATIVE_DIAGNOSTIC_BG02_BOUNDARY_DESIGN.md)のAT06（LM03は `bounded-read` などに到達しない）は改めず、差分の設計で `BoundedReadError` への依存を外す。CF01〜05の再レビューは、差分の設計のレビューで置き換え、新しい権限の入口がないこと、候補に二重実装がないこと、CF01〜05が挙げる処理の結び付きと順を変えないこと、捕捉の順を変えないことを確かめる。条件を1つでも満たせないと分かったら、実装には進まず、方針の判定表に戻る。追記（5つ目）の「それまで、差分の設計には入らない」は解けた。gateは、まだ解けていない。この追記も、上の表とチェックを変えない。

2026-12-07の追記（7つ目）：作り替えの差分の設計は、[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)に置く（進め方は2026-12-07承認）。範囲は作り替えの差分だけで、専用build（BG03・BG04）とFA01〜24の独立したoracleは扱わない。今は、条件の一覧の案までである。gateは、まだ解けていない。この追記も、上の表とチェックを変えない。

2026-12-07の追記（8つ目）：追記（5つ目）の「候補で、旧rootを撤去する代わりに、…LM03に作り替える」は、誤りだった。候補では、旧rootは、2026-11-23の承認（[AP02の対象範囲の設計基準](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)§5）のとおり撤去済みである。方針を、次のように言い直した（[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)§3.4。2026-12-07承認）。「候補では、旧rootは2026-11-23の承認のとおり撤去済みで、AP02の撤去は変えない。B-03の引き継ぎとして、mainの旧rootからbridgeの道（`probeNativeStatusComposition`、friendの取得、`bridge` の引数、4つの分岐）とJRの区画を除いたものを、LM03という新しいファイルとして、候補に足す。」方針の中身と、追記（6つ目）の条件の扱いは変わらない。gateは、まだ解けていない。この追記も、上の表とチェックを変えない。

2026-12-08の追記（9つ目）：作り替えの差分の設計を、設計として承認した（[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)§4.5。2026-12-08承認）。承認は、3つの読みが残っている条件付きである。決まったのは設計だけで、ソースの変更、LM03の入口を開くこと、候補への入れ方、専用build（BG03・BG04）、FA01〜24の独立したoracle、処遇の書き換えは、実装の承認の判定表で、別に決める。gateは、まだ解けていない。この追記も、上の表とチェックを変えない。

2026-12-10の追記（10個目）：実装の範囲と処遇を承認した（[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)§4.6。2026-12-10承認）。LM03の入口は、開く。候補だけに置き、exportは2つの入口だけにし、mainには足さない。ファイルの名前は、`src/review/abort-scope-evidence-native-diagnostic-injected.ts` とする。§2のLM03の行の案「同系列の`native-diagnostic-injected.ts`」を、LM01の名前に倣って読んだものである（作業側の読み。差分設計§4.3の条件15）。候補へは、旧試験の切替の実装と同じ新しい段階に入れる。ソースの変更は、族1の実装と同じ時で、まだ行っていない。上のチェックのうち、「BG02のbridge分岐を新しい権限受付口なしで分離できることを確認する。」は、この承認で解けたとして、チェックを付けた。根拠は、読んで確かめた範囲で（同設計§4.3の1・3と、§4.5の追記の(i)）、試験では確かめていない。§2の「bridge分岐の切出しは未解決の実装前gate」の文は、書いた時点の記録として変えていない。専用build（BG03・BG04）と、FA01〜24の独立したoracleは、UNの処遇の条件にせず、後の作業で別に決める。そのため、BG03・BG04に当たる2つのチェック（「U/D/Iの専用build・入力manifest・固定entryを承認する。」と「child上限・外側時間枠・stdio／終了確認・記録の有限保持を承認する。」）は付けていない。この2つがBG03・BG04に当たるとみるのは、作業側の読みである（チェックに、BGの番号は付いていない）。残りの1つ（「AP01〜05と旧case／fixture切替の順序を個別承認する。」）も、この承認では決めておらず、付けていない。UNの期待は、今の試験のままで、§5の「expectedは旧runnerの出力copyではなく、…独立に作る。」は、まだ満たしていない。処遇は、[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.8に書いた。この追記は、上の表と、ほかの3つのチェックを変えない。

2026-12-10の追記（11個目）：族5（PK01・PK03とfixture）の進め方と、3つの組の扱いを承認した（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の末尾の4つの項。2026-12-10承認）。§4のFX01〜06と、PK01・PK03の8つは、①-保留のままで、対象ごとの解く条件を、同§8の「組ウ」の項の表に書いた。条件は、§4の順番（「FX03〜06はAP01〜05の承認後に最終切替する」）、3つの試験分離設計の切替の承認、U3の確定、LM03の実装、上の表のBG03・BG04である。新しい条件は、作っていない。ほかに、compiledの確かめの4つ（`compiled-native-control-preparation.mjs`・`compiled-native-construction-recovery.mjs`・`compiled-native-diagnostic-facts.mjs`・`compiled-native-diagnostic-pure.mjs`）は、どこからも呼ばれておらず、動かす入口を、専用build（上の表のBG04）を決めるときに決める（同§8の「組ア」の論点6・7と、「組イ」の論点4・5）。この追記は、上の表とチェックを変えない。§4の表も変えていない。fixtureは、動かしていない。

2026-12-10の追記（12個目）：追記（11個目）が条件に挙げたU3の確定は、同じ日に済んだ（[PK01／FX05の試験分離設計](BEST_PRACTICE_RELEASE_AP05_PK01_FX05_VERIFICATION_SPLIT_DESIGN.md)§7。2026-12-10承認。非提供として確定）。追記（11個目）の「U3の確定」は、書いた時点のことである。確定したのは、旧保証を提供しないことで、試験の切替ではない。PK01とFX05は、①-保留のままで、ほかの条件は残っている（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の「組ウ」の項と、その末尾の追記）。この追記は、上の表とチェックを変えない。

2026-12-10の追記（13個目）：3つの試験分離設計の切替の形を承認した（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の「3つの試験分離設計の切替の形」の項。2026-12-10承認）。決まったのは、形と、実装の前に揃える条件で、切替の実施ではない。PK01とPK03は、直して残す。FX03・FX04・FX05と、FX06の後半は、スクリプトから動かさない形にする。FX01・FX02の実行の行は、LM03の実装と、専用buildの入口ができる段で外す。子processの終了確認と時間枠は、その切替では足さず、本書の票で判定して、実装の条件に入れる。Dは、切替の条件にせず、専用buildの票で扱う。8つの処遇は、①-保留のままである。§4の順番、上の表とチェックは、変えていない。

2026-12-11の追記（14個目）：§4のFX03の行の「旧same_core／same_source／外側closeの実class保証はRV06／08・AP01に未承認の残差として保持」は、書いた時点のことである。RV06・RV08の票は、2026-12-02に決まった（[NS01](BEST_PRACTICE_RELEASE_AP01_NS01_BINDING_GUARANTEE_REVIEW.md)§9・§10）。FX03・FX04が見る動きは、どれも、その票と、ED02・ED03の確定と、RV12の審査§4.8で、処遇の決まった旧caseに当たる（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の、2026-12-11の追記。2026-12-11承認）。票の対象は、sourceの試験で、buildした `dist` で確かめる層は、入っていない。閉じたlaneだけの部分は、同じ受け入れで外せるとし、失う確かめを、明示した差分として同§8に書いた。`dist` での404と401の通常の動きの確かめは、行き先のない残差で、行き先の候補を、専用buildの票（上の表のBG04）に載せる。2つのfixtureは、①-保留のままで、skipも削除もしていない。失う確かめは、部分ごとの表にして残した。§4の表、上の表とチェックは、変えていない。

2026-12-11の追記（15個目）：切替の後のPK01・PK03を動かすときの、隔離と終了確認の形を承認した（2026-12-11、ユーザーがB-03の隔離・終了確認の判定表をおすすめ案で承認）。追記（13個目）の「本書の票で判定して、実装の条件に入れる」に当たる判定で、[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の条件(1)は、満たしたとする。決めたのは、形である。時間枠の値の確定、動かす許可、切替の実施は、決めていない。材料は、読むだけである（HEAD `17b96a1`。本書の§3・§7・§8、[旧PK01の隔離実行の承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_LEGACY_PK01_ISOLATED_REPRO_APPROVAL.md)§2・§4、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§26・§27、[G02](BEST_PRACTICE_RELEASE_AP05_G02_OLD_ASSERTION_RECOVERY_DESIGN.md)§6、PK01・PK03の子の起動の行）。何も動かしていない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | この票で決める範囲 | 案A。切替の後のPK01・PK03を動かすときの、隔離と終了確認の形だけを決める。専用buildの子（U・D・I）は、扱わない |
| 2 | 終了確認と時間枠を、どこで持つか | 案A。スクリプトの外側で持つ（H02〜H05の形）。PK01・PK03に、timeoutは足さない |
| 3 | 隔離の方式 | 案A。旧版の正式の再実行r2と同じ方式（Docker、通信なし、読取り専用のroot、専用のPID名前空間、外側のobserver） |
| 4 | 時間枠の値 | 案A。PK01は2分、PK03は5分、cleanupの予約は5分を、出発点とする。値の確定は、動かす前の固定物の票で行う |
| 5 | 既存の5秒・60秒の扱い | 案A。流用しない。枠の根拠は、r2の実測とする |
| 6 | 同じprocessの中の非干渉（I） | 案A。切替の条件にしない。専用buildの票に残す |
| 7 | 記録の保持 | 案A。r2と同じ（HDD、SHA-256付き、段ごとのlog。削除は、ユーザーの指示があるときだけ）。置き場所の名前は、固定物の票で決める |
| 8 | 止める条件 | 案A。期待と違う、枠を超える、後片付けで残るものがある、のどれかで止めて報告する。同じ系列の中で、やり直さない |
| 9 | 上のチェック | 案A。付けない。この追記で、切替の分の形が決まったことを書く |
| 10 | 条件(1) | 案A。満たしたとする。値の確定と、動かす許可は、実装の段の票に回す |
| 11 | PK01・PK03を、`test` やCIから呼ぶようにするか | 案A。しない。今のまま、契約の下で、別に動かす |
| 12 | 置き場所 | 案A。この追記。対応表§8に短い追記を置き、3つの試験分離設計に、1文ずつ足す |

- PK01・PK03の今：子の起動は、PK01が5回（`npm pack` が1回と、fixtureが4つ）、PK03が26回（`npm pack` が1回と、fixtureが25個）である。fixtureは、1つずつ、別の子で動く。どの起動にも、明示のtimeoutはない。切替の形（追記（13個目））では、fixtureは、PK01が3つ、PK03が23個になる（FX01・FX02を外す段では、21個）。FX06は、前半を写した新しいファイルに替わる。
- 先例：r2は、PK01とPK03を、スクリプトを変えずに、外側のH02〜H05で動かした（[旧PK01の隔離実行の承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_LEGACY_PK01_ISOLATED_REPRO_APPROVAL.md)§4。2026-11-21承認）。枠は、PK01が2分、PK03が5分、cleanupの予約が5分で、実測は、PK01が2.1秒、PK03が125.6秒だった。候補での実測の票（[G02](BEST_PRACTICE_RELEASE_AP05_G02_OLD_ASSERTION_RECOVERY_DESIGN.md)§6。2026-11-28承認）も、r2と同じ方式で、PK01を2分、PK03を5分としている。出発点の値は、これと同じで、子の数は減る。枠を緩める形ではない。
- §7との関係：§7は、新しい子の上限と外側の時間枠を、起点・根拠・終了確認が固定されるまで未承認としている。今回決めたのは、PK01・PK03の分の、方式と出発点である。起点と値は、固定物の票で固定する。§7の、5秒・既定の並列度、60秒、製品の全体60秒を混同・延長しない、という定めは、そのまま守る。
- I（§3のAR04）：同じprocessの中の非干渉は、専用buildの固定のfixtureで確かめるもので、別のprocessでの成功で代えない。PK01・PK03の子の実行は、これを示さない。切替の条件にはせず、専用buildの票（上の表のBG04）に残す。
- 上のチェック「child上限・外側時間枠・stdio／終了確認・記録の有限保持を承認する。」は、付けていない。専用buildの子を含む承認とみるためである（作業側の読み。追記（10個目））。上の表と、ほかのチェックも、変えていない。
- 確かめていないこと：r2の方式が、今の手元で、そのまま動くか（Dockerの状態、イメージの有無）。切替の後のPK03の所要時間（125.6秒は、切替の前の、旧版での値である）。実測の票の系列が、どこまで動いたか（承認の文だけを読んだ）。observerは、50msより短い子を見落としうる（r2の記録にある限界で、そのまま残る）。
- この承認で、時間枠の値の確定、スクリプト、置き場所の名前、動かす許可、依存の取得の許可、専用buildの子の契約とI（BG03・BG04）、切替の実施、候補の木の変更は、決まらない。ソース、試験、fixture、期待値は、変えていない。

2026-12-11の追記（16個目）：FX01の行き先を承認した（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の、2026-12-11の追記（FX01の行き先）。2026-12-11承認。表は、そこにある）。行き先は、§4のFX01の行のとおり、LM02である。FX01の4〜20行目は、LM02の関数の確かめで、同じか、より厳しい確かめが、正解（`native-diagnostic-pure-oracle.mjs`）にある。3行目の4つの名前は、LM02に1つ、LM03に2つ、ED03でなくなるものが1つである。PK03の352行目は、FX02と切り離して、351・354行目と同じ段で外す。追記（13個目）の「FX01・FX02の実行の行は、LM03の実装と、専用buildの入口ができる段で外す」は、FX01の分だけ、改まる。`compiled-native-diagnostic-pure.mjs` の入口は、追記（11個目）のとおり、専用build（上の表のBG04）を決めるときに決める。それまで、`dist` の段でLM02を確かめる所はなく、明示した差分として、対応表に書いた。FX01は、①-保留のままで、skipも削除もしていない。FX02は、この承認では、決めていない。§4の表、上の表とチェックは、変えていない。

2026-12-11の追記（17個目）：FX02の行き先を承認した（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の、2026-12-11の追記（FX02の行き先）。2026-12-11承認。表は、そこにある）。行き先は、§4のFX02の行のとおり、LM03である。FX02が使うのは、LM03の2つの入口だけである。PK03の353行目は、切替の段で、importの先をLM03に替えた新しいファイルを動かす形にする。新しいファイルは、もとのFX02を写したもので、確かめは、足さず、変えない。追記（13個目）の「FX01・FX02の実行の行は、LM03の実装と、専用buildの入口ができる段で外す」は、FX02の分も、改まる（外すのではなく、行き先を替える）。新しいファイルは、§3のU（専用build）でも、§5の独立した正解でもない。§4のFX02の行の「UのLM03へ追加併存」と、FA01〜24は、専用buildの票（上の表のBG03・BG04）に残る。もとのFX02は、①-保留のままで、skipも削除もしていない。§4の表、上の表とチェックは、変えていない。

2026-12-12の追記（18個目）：切替の実装の前の、名前などを承認した（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の、2026-12-12の追記。2026-12-12承認。表は、そこにある）。候補用のbranchの名前は、`candidate/switch-ap05-stage-g` とする。FX06の前半を写すファイルは `compiled-release-time-handoff-kernel.mjs`、FX02の写しは `compiled-native-diagnostic-injected-workflow.mjs`、LM03のerrorのclassは `NativeDiagnosticRefusal` とする。追記（15個目）の、固定物の票（時間枠の値の確定、スクリプト、置き場所の名前）は、切替の実装の中身が固まってから作る。branchの作成、pin、動かす許可は、決めていない。§4の表、上の表とチェックは、変えていない。

2026-12-15の追記（19個目）：族5の①-保留の10件の処遇を決めた（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の、2026-12-15の追記。2026-12-15承認。表は、そこにある）。§4のFX01〜06と、PK01・PK03、compiledの確かめ2つ（`compiled-native-control-preparation.mjs`・`compiled-native-construction-recovery.mjs`）は、①-保留ではなくなった。上のチェックの扱いも、同じ票で決めた。

- 「AP01〜05と旧case／fixture切替の順序を個別承認する。」：チェックを付けた。切替は、進め方、処遇、形、条件、実装の段、確かめ1・2の順に、個別に承認を受けて、候補で行った。§4の「FX03〜06はAP01〜05の承認後に最終切替する」は、必要な個別の承認の後、と読む（この票の承認）。AP01〜AP05のチェック欄は、空のままである。
- 「U/D/Iの専用build・入力manifest・固定entryを承認する。」と「child上限・外側時間枠・stdio／終了確認・記録の有限保持を承認する。」：AP02の取り込みの条件にしない。チェックは付けていない。専用build（上の表のBG03・BG04）の作業として残す。後の方のうち、PK01・PK03の分は、追記（15個目）で形が決まり、`sm1` で動かした。
- `dist` の段で失う確かめ（LM02、LM03の `.js` と `.d.ts`、401・404など）は、残差として、対応表に書いた。専用buildを再開する時に、見直す。`compiled-native-diagnostic-facts.mjs` と `compiled-native-diagnostic-pure.mjs` の扱いは、変えていない。
- この追記で、専用buildの再開、Uとしての移行（FA01〜24）、AP02のmainへの取り込み、公開は、決まらない。

## 9 今回の静的確認

旧ND sourceと6つの主要compiled fixture、pack scriptの直接呼出しと本番tsconfigを読み、43scenario・5faultのsource列挙とfixtureの部分範囲を区別した。3文書のローカルリンク74件・表14個、本書61行ID、FAによるUN62行の重複／欠落0、未承認5項目・差分空白を静的確認した。sourceの43scenario・5faultは構文解析だけで照合し、packのfixture直接参照と現行rootDir／出力／除外も確認した。製品moduleのimport／実行、build、試験再実行、pack、依存導入、child起動、実通信、設定変更・コミット・Pushは未実施。移行済み件数・compiled成功・終了確認済みという新実績は追加しない。

## 10 BG01限定実装・併存検証（2026-11-16）

§9はdraft-0.1作成時の静的確認であり、以下の後続実績と区別する。[state](../src/review/abort-scope-evidence-native-diagnostic-state.ts)は固定3purposeの既存状態機械を移し、引数なしの`createNativeDiagnosticState`でbindingとownerを毎回新規生成する。内部exportは同creatorとreadonlyの`permissions`だけ（型exportは別）。外部binding・既存session・公開診断を採用する口や登録台帳は追加しない。

[pure fixture](../src/review/abort-scope-evidence-native-diagnostic-pure-fixture.ts)のruntime exportは`runSyntheticNativeDiagnosticFixture`だけで、43scenarioのstrict入力・イベント順・返値を維持する。[旧root](../src/review/abort-scope-evidence-native-diagnostic.ts)は同関数を再exportし、元の4exportを維持。旧注入workflowも同じstate creatorを使うが、resource／bridge本文は生成元を置換した1行以外不変である。prototype捕捉位置、Response／Streamsの台帳、旧friendの取得、停止・cleanup・発行／消費分岐には手を入れない。

[独立oracle](../tests/review/fixtures/native-diagnostic-pure-oracle.mjs)は旧runnerの出力から生成せず、43scenarioのprimary／local／refusal・purpose slot・cleanup・acceptance・later数を固定する。[合成試験](../tests/review/native-diagnostic-pure.test.ts)はruntime取得口を拒否するmockとclock／native constructorを使えない条件で新入口を実行し、strict拒否・trap非実行・同値診断の再投入拒否・fresh owner・封印copyとoracleの負の対照を確認する。旧ND純粋試験55件は変更せず併存する。

[新compiled fixture](../tests/review/fixtures/compiled-native-diagnostic-pure.mjs)は現行buildの固定dist `.js`を直接importし、同じ43件の独立値oracle・fresh identity・依存／能力漏出の変異を検査する。TS／source fallbackはない。旧compiled ND-01も変更せず実行した。これは専用U artifactの完成・新child supervisorの実装・旧UN62の移行完了ではない。

型検査・対象lint・build、合成105件、新旧の純粋compiled fixtureが成功。既存除外を維持したoffline梱包dry-runは441file中436のruntime artifactも走査し、新2層の混入0を確認した。`package-http-classification.mjs`へ新2層の除外監査名を追記しただけで、同script全体／全回帰は未実行。詳細と初回試験側誤検出は[検証記録](E2E_BEST_PRACTICE_NATIVE_DIAGNOSTIC_PURE_BG01_2026-11-16.md)へ分離する。

BG02の無bridge resource境界レビュー、UN62の注入故障matrix、専用build・実行／終了契約、P/U/D/I/Hの保証分離、AP01〜06とfriend撤去は残る。通常並列timeoutの解消、正式binding・実認証・実通信・本番の保証回復を今回の結果から主張しない。
