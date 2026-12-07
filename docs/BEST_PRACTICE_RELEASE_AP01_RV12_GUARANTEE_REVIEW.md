# AP01：RV12の保証低下の審査

Version: release-ap01-rv12-guarantee-review-draft-0.13 / Date: 2026-12-07。
Status: **RV12の保証低下の審査の文書。進め方は2026-12-07に承認した（§1）。組アの54件と組イの466件の処遇を2026-12-07に決めた（§4.1・§4.2。どちらも①-削除（条件付き））。組ウの26件は、2026-12-07に、①-保留のまま組エと一緒に決めることにした（§4.3）。組エの98の部分も、2026-12-07に、①-保留のままにすることにした（§4.4）。LM03は、2026-12-07に、作る方針に決めた（§4.5。方針だけで、処遇はまだ書き換えていない）。ただし、この方針は既存の設計の条件を改める案で、その点は判定表の材料に入っていなかった。承認を生かすかは、改めて判断を受ける（§4.5の末尾の追記）。** 試験は動かしていない。mainの旧試験・fixture・期待値・ソース・buildの設定は変えていない。LM03のファイルは作っていない。

draft-0.13のレビュー修正：レビュー修正の基準HEADは`4035865`（修正時のHEADは`4035865`）。直前のcommitで足した§4.5に、レビューで分かったことの追記を足した。LM03を作るかの判定表の材料に、この方針とぶつかる既存の記述（B-03設計§2の1つと、BG02境界設計の3つ）が入っていなかった。§4.5の末尾に、4つの記述と、この方針との関係の表を足し、承認を生かすかは改めて判断を受けると書いた。Statusにも、そのことを足した。§4.5の「確かめていないこと」の「LM03が `BoundedReadError` を `bounded-read` からimportしてよいか」は、BG02境界設計のAT06が不可としているので、誤りだったと書き添えた。§4.5の表（承認した8つの論点）、処遇、数、§1〜§3、§4.1〜§4.4、§5は変えていない。同じcommitで、B-03設計§8の追記（5つ目）に、文を足した。

draft-0.12の決裁記録：記録時のHEADは`dfb9281`。2026-12-07、ユーザーがLM03を作るかの判定表をおすすめ案で承認した。(1) LM03を作る。(2) 候補で、旧rootを撤去する代わりに、bridgeの道を削ってLM03に作り替える。(3) 依存の線は「直接」に引く。(4) UNと組ウの注入の組・facts-workflowはimportの先を替え、文面の組は読む先を替える。(5) JRの区画は作り替えの時に落とし、466件を外す。(6) LM03のexportは2つの入口だけにし、#636は面の試験に移し、#30は①-削除にする。(7) NDとprobeのRV12の部分は、36件を読んで1件ごとの判定表を出す。(8) この票で決めるのは方針だけとし、次に作り替えの差分の設計を作る。ソースの変更、専用build、独立したoracle、処遇の書き換えは、別々に承認を受ける。これにより、§4.5を足した。Statusの「残りは、LM03を作るかの決定に掛かっている。」は`65faf82`で書いた文で、決めた後の状態に改めた。§1〜§3、§4.1〜§4.4、§5は変えていない。処遇と数は変えていない。同じcommitで、B-03設計§8に日付のある追記を足した。

draft-0.11のレビュー修正：レビュー修正の基準HEADは`65faf82`（修正時のHEADは`65faf82`）。直前のcommitで足した§4.4のprobeの8件の段落を、その場で直した。「NS01§12の根拠の欄は、どれも『閉じたlaneだけ』『注入は閉じたlaneだけ』である」は、元の欄と合っていなかった。そのとおりなのは#9と#22〜25だけで、#6は「閉じたlaneの入力だけ」、#5と#7はほかの文も含む。行ごとに書き分けた。処遇、表、ほかの段落、Status、決裁記録、§1〜§3、§4.1〜§4.3、§5は変えていない。

draft-0.10の決裁記録：記録時のHEADは`ab55b50`。2026-12-07、ユーザーが組エの判定表をおすすめ案で承認した。(1) 98の部分は、どれも①-保留のままにする。(2) 解く条件は組ウと同じ3つとし、ND・probeのRV12の部分、組ウの26件、#636・#30は、UNと同じ時に決める。(3) §4.4に、FA01〜24ごとの表、NDと近いUNの範囲の対応、probeの8件の説明を置く。(4) NDとprobeのRV12の部分は「UNに寄せて扱う」を作業側の読みとして記録する。(5) 依存の線、試験の形、exportの面は、LM03を作るかの判定表の中で決める。(6) LM03を作るかは、次に別の判定表として出す。(7) UNの62件を1件ずつ値と比べることは、今はしない。(8) 変えるのはこの文書だけとする。これにより、§4.4を足し、§2に日付のある追記（4つ目）を足した。Statusの「組エは、まだ決めていない。」と、§5の「エの全部…は、まだ照らし合わせていない。…」は、どちらも`03ab0dd`で書いた文で、照らし合わせた後の状態に改めた。§1、§2の表、§3、§4.1〜§4.3は変えていない。ほかの文書は変えていない。

draft-0.9のレビュー修正：レビュー修正の基準HEADは`03ab0dd`（修正時のHEADは`03ab0dd`）。直前のcommitで足した§4.3の照らし合わせの表の1行目を、その場で直した。「発行も予算の読みも起きない」は、`native-join-generation` の4件（209〜212）には強すぎた。この4件は発行の数を確かめておらず、確かめているのは `invalid_input`、native操作の数が全部0であること、予算とschedulerを読まないことである。「native操作も予算の読みも起きない（16〜19は、発行が0であることも確かめる）」に改めた。近いUNと重なりの欄、ほかの行、処遇、Status、決裁記録、§1〜§3、§4.1、§4.2、§5は変えていない。

draft-0.8の決裁記録：記録時のHEADは`89e77f7`。2026-12-07、ユーザーが組ウの判定表をおすすめ案で承認した。(1) 26件とも①-保留のままにする。(2) 解く条件は、LM03を作るか、専用build、UN-01〜62の処遇の3つが決まることとし、26件はUNと同じ時に決める。(3) §4.3に7つのまとまりの表を材料として置く。(4) #213は1件を割らず、①-保留のままにする。(5) 進め方の論点8を改め、依存の線と試験の形は組エと一緒に決める。(6) #636と#30は①-保留のままにし、組エで決める。(7) 変えるのはこの文書だけとする。これにより、§4.3を足し、§1に日付のある追記を、§2に日付のある追記（3つ目）を足した。Statusの「ほかは、まだ決めていない。」は`a86572f`で書いた文で、組ウと組エのことに書き分けた。§5の「ウの注入の組14件と#26〜29、エの全部は、まだ読んでいない。」は`9040116`で書いた文で、読んだ後の状態に改めた。§1の表、§2の表、§3、§4.1、§4.2は変えていない。ほかの文書は変えていない。

draft-0.7のレビュー修正：レビュー修正の基準HEADは`ae71319`（修正時のHEADは`ae71319`）。直前のcommitで足した§4.2を、その場で直した。(1) 末尾の箇条の「JRの設計の文書（BG02境界設計と、そこで引くJR-A・JR-B・CF・構築回収の各設計）」は合っていなかった。BG02境界設計がリンクしているのはCF制御設計と構築回収・Join公開設計だけで、JR-AとJR-Bの設計は引いていない。「BG02の作業の各設計の文書（…）」に改めた。(2) 8つのファイルの表の8行目で、括弧書きの「（文面の組だけ）」がコードの書式の中に入っていたので、外に出した。(3) 材料の文の区画の並びに、変数の宣言だけの315〜324行（JR-B-SCAN-SCALARSとJR-B-PRECALL-SCALARS）を足した。処遇、条件、差分、件数、Status、決裁記録、§1〜§3、§4.1、§5は変えていない。ほかの文書は変えていない。

draft-0.6の決裁記録：記録時のHEADは`cf2edc1`。2026-12-07、ユーザーが組イの判定表をおすすめ案で承認した。(1) 466件は①-削除（条件付き）。根拠は基準(b)。(2) 条件は、旧rootの撤去と同時に外すこと、BG02を再開するときは見直すこと、旧rootがmainにある間は動かすこと。(3) 差分は、JoinRuntimeの準備のコードについての確かめの全部を失うことと書く。(4) §4.2に8つのファイルごとの表を置き、族4の一覧に行ごとに書く。(5) `native-join-generation` は文面の組の6行だけを決め、注入の組の5行は組ウで決める。(6) モデルとfixtureは族5で決める。(7) JRの設計の文書は変えない。(8) 計を216件から682件に、族4で全部が①-保留のものを556件から90件に改める。(9) 族4の一覧、AP01詳細§15、保証回復レビュー§6、対応表に書き写す。B-03準備の材料は変えない。これにより、Statusの組アの文を改め（`a86572f`で書いた文）、§2に日付のある追記（2つ目）を足し、§4.2を足した。§1、§2の表、§3、§4.1、§5は変えていない。同じcommitで、4つの文書に書き写した。

draft-0.5のレビュー修正：レビュー修正の基準HEADは`e26860c`（修正時のHEADは`e26860c`）。直前のcommitで足したdraft-0.4の記録の「前置きは`2e040db`で…書いた文」を、その場で直した。引いた「今の処遇は①-保留である」は`9040116`で初めて書いた言い方で、`2e040db`は前置きの前半を改めただけだった。そのとおりに書き分けた。§2の追記、Status、決裁記録、§1〜§5は変えていない。

draft-0.4のレビュー修正：レビュー修正の基準HEADは`a86572f`（修正時のHEADは`a86572f`）。§2の前置きの「今の処遇は①-保留である」と、表の組アの行の「結果はチャットで報告しただけで、文書にはまだ書いていない」が、§4.1で54件の処遇を決めた後も、決める前のままだった。前置きは`9040116`で書き、`2e040db`で前半を改めた文で、表は`9040116`で書いた文なので書き換えず、§2の末尾に日付のある追記の段落を足した。Status、決裁記録、§1、§3〜§5は変えていない。

draft-0.3の決裁記録：記録時のHEADは`2e040db`。2026-12-07、ユーザーが組アの判定表をおすすめ案で承認した。(1) 54件は①-削除（条件付き）。根拠は基準(a)、条件は、実装の段で純粋側の試験が候補で合格することを確かめること。(2) 差分は、旧rootの再exportを通して呼ぶ道の確かめを失うことと書く。(3) #636と#30は①-保留のままにし、exportの面はウ・エの組で決める。(4) §4に20の組ごとの表を置き、族4の一覧に行ごとに書く。(5) 族4の一覧、AP01詳細§15、保証回復レビュー§6、対応表に書き写す。(6) 計を162件から216件に、族4で全部が①-保留のものを610件から556件に改める。これにより、Statusの「処遇は、まだ1件も決めていない。」、§4の見出しと本文、§5の箇条の1つを改めた。3つとも`9040116`で書いた文である。§1〜§3は変えていない。同じcommitで、4つの文書に書き写した。

draft-0.2のレビュー修正：レビュー修正の基準HEADは`9040116`（修正時のHEADは`9040116`）。直前のcommitで作ったこの文書の§2の前置きを、その場で直した。「どれもlaneはRV12で」は、族4の一覧のND-02〜29の行（laneの欄は「RV06／08／12」）には当たらなかった。「どれもRV12に当たる部分で」に改め、ND-02〜29とprobeの8件のlaneの欄の書き方と、RV06・RV08の処遇が決まっていることを書き分けた。Status、決裁記録、§1、§2の表、§3〜§5は変えていない。

draft-0.1の決裁記録：記録時のHEADは`2ca21b8`。2026-12-07、ユーザーが保証低下の審査の進め方の判定表をおすすめ案で承認したことにより、この文書を作った。(1) ア→イ→ウ→エの4つの組に分け、組ごとに判定表を出す。組の中は、ファイルごとの組（必要な所だけ1件ごと）とする。(2) 処遇の区分は対応表§2の3つをそのまま使い、①-削除には「明示した差分」の欄を足す。(3) ①-削除を認めるのは、(a) 同じ保証を純粋側か通常経路の試験が確かめているもの、(b) 確かめる対象のコードが、提供しないものか、workflowにつながっていない準備のコードで、旧rootと一緒になくなるもの、のどちらかだけとし、どちらも差分を書く。(4) イの466件を①-削除にするなら条件付きとする。(5) エの組は、読むだけの照らし合わせまで行い、処遇はLM03・専用buildを決めるまで①-保留のままにする。(6) 先に読むだけで照らし合わせ、チャットで報告し、判定表を出す。アとイは、すぐ判定表を出す。(7) この文書に置き、決まった処遇は、族4の一覧、AP01詳細§15、保証回復レビュー§6、対応表に書き写す。(8) 依存の線と試験の形は、ウの組の判定表の中で決める。ほかの文書は変えていない。

正式発行口閉鎖・全体受付無効・通常経路未切替・Unknown・VM／監視／telemetry調査保留を維持する。旧試験削除／skip／期待値弱化・friend撤去・BG02の実装・専用build・child実行・設定変更・公開は、この文書では行わない。処遇を決めても、削除や移行の実施は、実装の段（AP05の切替）まで行わない。AP02（旧rootの撤去）の承認には触れない。

## 1 承認した進め方（2026-12-07）

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 審査の単位と順 | ア→イ→ウ→エの4つの組に分け、組ごとに判定表を出す。組の中は、ファイルごとの組（必要な所だけ1件ごと） |
| 2 | 処遇の区分 | [対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§2の3つの区分（①-移行、①-削除、①-保留）をそのまま使う。①-削除には「明示した差分」（失う保証と、失ってよい理由）の欄を足す |
| 3 | ①-削除を認める基準 | 次のどちらかを満たすものだけ。(a) 同じ保証を、純粋側か通常経路の試験が確かめている（照らし合わせで示す）。(b) 確かめる対象のコードが、提供しないもの（ED02・ED03の範囲）か、workflowにつながっていない準備のコードで、旧rootと一緒になくなる。どちらも差分を書く |
| 4 | イの466件に付ける条件 | ①-削除にするなら「条件付き」とする。条件は、旧rootを撤去する時に一緒に行うことと、BG02を再開するときは区分を見直すこと |
| 5 | エの組の扱い | 読むだけの照らし合わせまで行う（UN・NDのどれを、純粋側と今あるcompiled fixtureが確かめているか）。処遇は、LM03・専用build（BG03・BG04）を決めるまで①-保留のままにし、解く条件を書く |
| 6 | 組ごとの進め方 | [NS01](BEST_PRACTICE_RELEASE_AP01_NS01_BINDING_GUARANTEE_REVIEW.md)§8と同じ。先に読むだけで照らし合わせ、チャットで報告し、判定表を出す。アとイは、照らし合わせが済んでいるので、すぐ判定表を出す |
| 7 | 置き場所 | この文書に置く。決まった処遇は、[族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)、[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§15、[保証回復レビュー](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)§6、対応表に書き写す |
| 8 | 依存の線と試験の形 | [B-03準備の材料](BEST_PRACTICE_RELEASE_B03_PREP_LM03_MATERIAL.md)§6.7に残した2つの論点は、ウの組の判定表の中で決める |

2026-12-07の追記：上の表の論点8（依存の線と試験の形は、ウの組の判定表の中で決める）は、組ウの判定表の承認（§4.3の論点5）で改めた。依存の線と試験の形は、組エと一緒に決める。上の表の論点8の行は、改める前の記録である。

## 2 審査の対象

どれもRV12に当たる部分で、今の処遇は①-保留である。エのND-02〜29（laneの欄は「RV06／08／12」）とprobeの8件（laneの欄はRV12で、RV06・RV08・ED03と重なる）は、RV06・RV08の処遇が決まっており、RV12の部分だけが①-保留である。件数は族4の一覧の行による。

| 組 | 中身 | 件数 | 今ある材料 |
|---|---|---|---|
| ア | `native-status-diagnostic` の54件と、4つのexportの面の2件（`native-status-diagnostic` の1件、`native-diagnostic-pure` の1件）。B-03のBG01 | 56 | 54件は、純粋側の試験との照らし合わせが済んでいる（[下ごしらえ](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_OUT_OF_LEDGER_LANE_PREP.md)§6の論点4、B-03設計§8の2026-12-07の追記）。結果はチャットで報告しただけで、文書にはまだ書いていない |
| イ | `native-join-*` の8ファイルのうち、JRの区画を読む件（B-03準備の材料§3の#1〜#8） | 466 | 「移す要がない」の候補（B-03準備の材料§6.8） |
| ウ | 空制御準備・構築回収の文面の組8件（同#9・#10）、注入の組14件、`native-diagnostic-facts-workflow` の4件（一覧の#26〜29） | 26 | bridge分岐への依存の仕分けは済んでいる（B-03準備の材料§6.2）。注入の組と#26〜29が何を確かめているかは、まだ読んでいない |
| エ | ND-02〜29のRV12の部分（28件）、UN-01〜62（62件）、probeの8件のRV12の部分 | 28・62・8 | [B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§5に故障matrixの案がある。LM03と専用buildは未実装・未承認である |

アからウと、エのprobeの8件を足すと、族4の台帳の外の556件になる（56＋466＋26＋8）。

2026-12-07の追記：組アの54件は、§4.1で処遇を決めた（①-削除（条件付き））。照らし合わせの結果も§4.1に書いた。上の前置きと表の組アの行は、決める前の記録である。#636と#30は①-保留のままである。

2026-12-07の追記（2つ目）：組イの466件は、§4.2で処遇を決めた（①-削除（条件付き））。上の表の組イの行は、決める前の記録である。

2026-12-07の追記（3つ目）：組ウの26件は、照らし合わせを行い（§4.3）、①-保留のまま組エと一緒に決めることにした。上の表の組ウの行の「まだ読んでいない」は、読む前の記録である。

2026-12-07の追記（4つ目）：組エは、照らし合わせを行い（§4.4）、98の部分とも①-保留のままにすることにした。

## 3 審査の前提

- RV12の方針：保証回復レビュー§3のRV12の行は「D／純粋側の保証回復を先行」とし、未対応のものを「同位置の移行または明示した差分としてレビューする」「単体保証まで一括放棄しない」としている。AP01詳細§3も、RV12とUN62は「NS01〜06を非提供にしただけで放棄しない」としている。
- 474件（イの466件と、ウの文面の組8件）は、ファイルごとの組で決める（下ごしらえ§6の論点3。2026-12-06承認）。
- BG02の実接続は、今は進めない（B-03準備の材料§6.8。2026-12-07承認）。旧rootのJR-AからJR-B-SCAN-VALUESまでの区画がworkflowにつながっていないことを前提にする。再開には別の承認が要り、再開するときは466件の区分を見直す。
- B-03設計§8のチェック（bridge分岐の分離の確認、専用build、childの上限、切替の順序）は、どれも付いていない。

## 4 組ごとの判定

### 4.1 組ア：`native-status-diagnostic` の54件と、4つのexportの面の2件（2026-12-07承認）

材料は、読むだけの照らし合わせである（HEAD `2e040db`）。54件は、旧rootから `runSyntheticNativeDiagnosticFixture` の再exportをimportして呼ぶ。旧rootの1717行は、純粋側（`abort-scope-evidence-native-diagnostic-pure-fixture`）の同じ関数をそのまま再exportしている。純粋側の試験は `tests/review/native-diagnostic-pure.test.ts` で、oracle（`tests/review/fixtures/native-diagnostic-pure-oracle.mjs`）の43のscenarioを `checkCase` で確かめる。`checkCase` は、結果の全部の形と値を `deepEqual` で確かめ、結果が凍結されていること、`PRIVATE`・`credential` などが漏れていないこと、結果をもう一度渡すと拒むことも確かめる。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 54件の処遇 | ①-削除（条件付き）。根拠は§1の論点3の基準(a)。条件は、実装の段で、純粋側の試験が候補で合格することを確かめること |
| 2 | 54件の明示した差分 | 旧rootの再exportを通して呼ぶ道の確かめを失う。呼ばれる関数は純粋側と同じもので、純粋側の試験が同じ保証を確かめる |
| 3 | #636と#30の処遇 | 2件とも①-保留のままにする。#636の一部が純粋側にあることは材料として書き、exportの面は、ウ・エの組で入口の行き先と一緒に決める |
| 4 | 根拠の書き方 | この節に、20の組ごとの表を置く。族4の一覧には、行ごとに処遇と出どころを書く |
| 5 | 書き写す先 | 族4の一覧（54行の処遇の欄）、AP01詳細§15、保証回復レビュー§6、対応表（Statusと§3の族4の行） |
| 6 | 数の改め方 | AP01詳細§15の計を162件から216件に改める（①-削除は130件から184件、うち条件付きは52件から106件。①-移行は32件のまま）。族4で全部が①-保留のものを610件から556件に改める |

54件の一覧（20の組）。「一覧の#」は族4の一覧の#である。旧側の試験が使うscenarioは、不正な入力の `'unknown'` を除いて43個で、oracleの43個と同じである。

| # | 旧側の組（`it`・`it.each` の名前） | 一覧の# | 件数 | 純粋側で同じことを確かめている所 | 処遇 |
|---|---|---|---|---|---|
| 1 | `allocates three unobserved slots before binding and seals a non-authoritative copy` | 602 | 1 | oracleの `unobserved` | ①-削除（条件付き） |
| 2 | `spends binding on %s and refuses observations after failure` | 603〜606 | 4 | oracleの `duplicate_binding`・`foreign_binding`・`binding_retry`・`before_binding` | ①-削除（条件付き） |
| 3 | `retains hard HTTP and cleanup failure independently without replacing the first reason` | 607 | 1 | oracleの `hard_cleanup` | ①-削除（条件付き） |
| 4 | `records %s without inventing a stop or executable permission` | 608〜610 | 3 | oracleの `release_403`・`release_404`・`no_body` | ①-削除（条件付き） |
| 5 | `keeps the first %s reason while retaining subsequent HTTP and cleanup` | 611〜612 | 2 | oracleの `cancel_then_header`・`deadline_then_header` | ①-削除（条件付き） |
| 6 | `keeps parent404 local and other purpose slots unobserved` | 613 | 1 | oracleの `parent_404` | ①-削除（条件付き） |
| 7 | `retains the hard %s code ahead of teardown failure` | 614〜615 | 2 | oracleの `auth_403`・`parent_403` | ①-削除（条件付き） |
| 8 | `fails closed on %s with immutable foreign diagnostics` | 616〜627 | 12 | oracleの `duplicate_header`・`duplicate_cleanup`・`cleanup_before_header`・`confirmed_without_pending`・`duplicate_consume`・`accept_without_cleanup`・`wrong_purpose`・`foreign_attempt`・`copy_attempt`・`foreign_window`・`retry_after_refusal`・`duplicate_teardown` | ①-削除（条件付き） |
| 9 | `never upgrades %s cleanup after termination` | 628〜630 | 3 | oracleの `pending_seal`・`pending_late_success`・`unconfirmed_late_success` | ①-削除（条件付き） |
| 10 | `ignores every writer and a second seal after sealing without altering the retained copy` | 631 | 1 | oracleの `sealed_writes` | ①-削除（条件付き） |
| 11 | `preserves ordinal1 while later503/200 observations are counted separately` | 632 | 1 | oracleの `later_attempts` | ①-削除（条件付き） |
| 12 | `rejects %s without rewriting ordinal1` | 633〜635 | 3 | oracleの `duplicate_later`・`ordinal_gap`・`ordinal_limit` | ①-削除（条件付き） |
| 13 | `rejects external supply %#` | 637〜646 | 10 | `rejects external identities, accessors and proxies without invoking supplied hooks`（同じ10の入力と、ほかの3つ） | ①-削除（条件付き） |
| 14 | `rejects accessors and proxies before invoking any trap` | 647 | 1 | 同上（accessor・Proxy・取り消したProxy。`code:'invalid_input'` と、hookを呼ばないことまで確かめる） | ①-削除（条件付き） |
| 15 | `rejects inconsistent %s without upgrading cleanup` | 648〜651 | 4 | oracleの `cleanup_body_mismatch`・`cleanup_reason_mismatch`・`cleanup_kind_mismatch`・`pending_with_kind` | ①-削除（条件付き） |
| 16 | `retains later-attempt cleanup failure and stops without altering ordinal1 facts` | 652 | 1 | oracleの `later_cleanup_failure` | ①-削除（条件付き） |
| 17 | `refuses to replace an attempt whose cleanup is still pending` | 653 | 1 | oracleの `advance_pending_attempt` | ①-削除（条件付き） |
| 18 | `records a later non-retryable status as invalid_response, matching the contract` | 654 | 1 | oracleの `later_redirect` | ①-削除（条件付き） |
| 19 | `lets a no-response attempt end and be retried without a header or cleanup claim` | 655 | 1 | oracleの `no_response_retry` | ①-削除（条件付き） |
| 20 | `refuses a header after the same attempt ended without a response` | 656 | 1 | oracleの `no_response_then_header` | ①-削除（条件付き） |

計54件。どの組も、根拠は基準(a)で、差分は上の表の2のとおりである。

4つのexportの面の2件（①-保留のまま）。

| 一覧の# | ファイル | 名前 | 確かめていること | 純粋側との関係 | 処遇 |
|---|---|---|---|---|---|
| 636 | `native-status-diagnostic` | `has no I/O, clock, native or registration capability and exposes only fixed-case data` | (i) 旧rootのexportが決まった4つだけであること。(ii) `sealed_writes` を、fetchと時計なしで動かせること。(iii) 結果に漏れがないこと。(iv) 結果が凍結されていること。(v) 結果をもう一度渡すと拒むこと | (ii)〜(v)は、純粋側が43の全部で確かめている。(i)は旧rootだけの確かめ | ①-保留（exportの面は、ウ・エの組で決める） |
| 30 | `native-diagnostic-pure` | `keeps the old four-export wrapper on the same pure implementation` | 旧rootのexportが4つだけであること。旧rootの再exportが、純粋側の関数と同じものであること | 全部が旧rootだけの確かめ | ①-保留（同上） |

4つのexportは、`createInjectedNativeDiagnosticWorkflow`・`probeNativeStatusComposition`・`runNativeDiagnosticFaultFixture`・`runSyntheticNativeDiagnosticFixture` である。exportの面の確かめは、§1の論点3の基準(a)にも(b)にも、そのままでは当たらない。

処遇を決めても、54件を外すのは実装の段（AP05の切替）である。mainでは、旧rootがある間、これまでどおり動かす。

### 4.2 組イ：`native-join-*` の8ファイルの466件（2026-12-07承認）

材料は、[B-03準備の材料](BEST_PRACTICE_RELEASE_B03_PREP_LM03_MATERIAL.md)§6である（HEAD `cf2edc1`）。466件は、旧rootの文面からJRの区画を切り出し、切り出したコードを動かして確かめる。JRの区画（旧rootの405〜1404行、JR-B-BASEの209〜244行、変数の宣言だけの315〜324行）の関数は、workflowの本体から呼ばれない。8つのファイルは、どれもBG02の作業（2026-11-17〜18）で足したものである。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 466件の処遇 | ①-削除（条件付き）。根拠は§1の論点3の基準(b)（確かめる対象のコードが、workflowにつながっていない準備のコードで、旧rootと一緒になくなる） |
| 2 | 条件 | (i) 外すのは、旧rootを撤去する時と同時にする。(ii) BG02を再開するときは、この処遇を見直し、コードと試験を履歴から戻すかを決める。(iii) 旧rootがmainにある間は、これまでどおり動かす |
| 3 | 明示した差分 | 失う保証：JoinRuntimeの準備のコード（JR-AからJR-B-SCAN-VALUESまで）についての確かめの全部。区画ごとの閉じた値と失敗の保持の確かめと、区画にbridge・`notifyStop`・Promise・timerなどが現れないことの確かめ。失ってよい理由：コードがworkflowから呼ばれず、提供する機能の挙動に効かない。コード自体が旧rootと一緒になくなる |
| 4 | 単位と根拠の書き方 | この節に、8つのファイルごとの表を置く。族4の一覧には、466行の処遇の欄に処遇と出どころを書く |
| 5 | `native-join-generation` の扱い | 文面の組の6行（203〜208行）だけを、この票で決める。注入の組の5行（209〜213行）は、組ウで決める |
| 6 | モデルとfixture（16個）の扱い | この票では決めない。466件と一緒に要らなくなる見込みだと、材料として書く。処遇は族5で決める |
| 7 | JRの設計の文書の扱い | 変えない。BG02を再開するときの材料として残す |
| 8 | 数の改め方 | AP01詳細§15の計を216件から682件に改める（①-削除は184件から650件、うち条件付きは106件から572件。①-移行は32件のまま）。族4で全部が①-保留のものを556件から90件に改める |
| 9 | 書き写す先 | 族4の一覧（466行）、AP01詳細§15、保証回復レビュー§6、対応表（Status、§3の族4の行、§7の末尾の記録）。B-03準備の材料は変えない |

466件の一覧（8つのファイルごと）。「一覧の#」は族4の一覧の#である。どの行も、根拠は基準(b)で、条件と差分は上の表の2・3のとおりである。

| # | ファイル | 一覧の# | 件数 | 読む区画 | 処遇 |
|---|---|---|---|---|---|
| 1 | `native-join-execution-seed` | 93〜167 | 75 | JR-B-SEED | ①-削除（条件付き） |
| 2 | `native-join-execution-values` | 168〜202 | 35 | JR-B-VALUES | ①-削除（条件付き） |
| 3 | `native-join-handlers` | 214〜244 | 31 | JR-B-HANDLERS | ①-削除（条件付き） |
| 4 | `native-join-live-state` | 245〜312 | 68 | JR-B-LIVE | ①-削除（条件付き） |
| 5 | `native-join-precall` | 313〜349 | 37 | JR-B-PRECALL、JR-B-PRECALL-SCALARS | ①-削除（条件付き） |
| 6 | `native-join-runtime-pin` | 350〜382 | 33 | JR-B-BASE、JR-B-PREP | ①-削除（条件付き） |
| 7 | `native-join-scan-values` | 383〜563 | 181 | JR-B-SCAN-SCALARS、JR-B-SCAN-VALUES | ①-削除（条件付き） |
| 8 | `native-join-generation`（文面の組だけ） | 203〜208 | 6 | JR-A | ①-削除（条件付き） |

計466件。

- モデルとfixture：`tests/review/fixtures/` の `native-join-*-model.mjs` の8つと `compiled-native-join-*.mjs` の8つは、466件と一緒に要らなくなる見込みである。処遇は族5で決める。
- BG02の作業の各設計の文書（BG02境界設計と、JR-A・JR-B・CF・構築回収の各設計）は変えていない。
- 処遇を決めても、466件を外すのは、旧rootを撤去する時（実装の段）である。AP02（旧rootの撤去）の承認には触れていない。

### 4.3 組ウ：注入の組・facts-workflow・文面の組の26件（2026-12-07承認）

材料は、読むだけの照らし合わせである（HEAD `89e77f7`）。26件の試験の本文と、UN-01〜62の試験（`tests/review/native-diagnostic-workflow.test.ts`）のうち比べる相手になる所を読んだ。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 26件の処遇 | 26件とも①-保留のままにする。解く条件を書く |
| 2 | 解く条件 | 次の3つが決まること。(i) LM03を作るか（bridge分岐の実装前gateを含む）。(ii) 専用build（BG03・BG04）。(iii) UN-01〜62の処遇。26件は、UNと同じ時に決める |
| 3 | 重なりの記録 | この節に、7つのまとまりの表を、材料として置く |
| 4 | #213の扱い | 1件を割らず、①-保留のままにする。JR-Aの部分が組イと同じ種類であることは、材料として書く |
| 5 | 依存の線と試験の形 | §1の論点8を改め、組エと一緒に決める。§1に日付のある追記を足す |
| 6 | #636と#30（exportの面） | ①-保留のままにし、組エで、入口の行き先と一緒に決める |
| 7 | どこを変えるか | この文書だけ。族4の一覧、AP01詳細、保証回復レビュー、対応表は変えない |

26件の照らし合わせ（7つのまとまり）。「一覧の#」は族4の一覧の#である。「近いUN」は、試験の名前と本文を探した範囲で、UN-01〜62の62件を1件ずつ照らし合わせたものではない。

| # | まとまり | ファイル | 一覧の# | 件数 | 確かめていること | 近いUN | 重なり |
|---|---|---|---|---|---|---|---|
| 1 | 入口が余分なkeyを拒む | `native-control-preparation`、`native-join-generation` | 16〜19、209〜212 | 8 | 入口（`createInjectedNativeDiagnosticWorkflow`）に余分なkey（`controlPreparation`・`runGeneration` など）を渡すと `invalid_input` になり、native操作も予算の読みも起きない（16〜19は、発行が0であることも確かめる） | UN-37〜43、UN-58 | 同じ規則（入口は決まったkeyだけを受ける）の、別のkeyの例 |
| 2 | 4つのメソッドと、読まずに閉じること | `native-control-preparation`、`native-join-generation` | 15、213 | 2 | 入口の返す物のメソッドが `execute`・`stop`・`close`・`diagnostics` の4つだけであること。作るときと閉じるときに、予算もschedulerも読まないこと。#213は、JR-Aの関数を呼ぶのが `prepareRunShell`・`prepareCleanupShell` だけであること（文面の確かめ）も含む | UN-36 | 4つのメソッドだけであることが重なる。#213のJR-Aの部分は、組イと同じ種類（つながっていない準備のコードの確かめ） |
| 3 | 入口が入力を拒んだときの、同じ失敗の写し | `native-construction-recovery` | 8 | 1 | 入口が入力を拒んだとき、封じた同じ失敗の写しを返し続けること。teardownを作らないこと | UN-37〜43 | UNは `invalid_input` までで、同じ写しを返し続けることは確かめていない |
| 4 | 組み立ての途中の失敗 | `native-construction-recovery` | 1・4・10 | 3 | 組み立ての途中で `Object.freeze` を失敗させたとき、失敗だけを返す物になること。写しを作れないときは、やり直さずに拒むこと。普通のsnapshotに戻らないこと | 見つからない | なし |
| 5 | fault runnerの4つの故障と、値の判定 | `native-diagnostic-facts-workflow` | 26〜29 | 4 | `runNativeDiagnosticFaultFixture` の4つの故障（`copy_terminal`・`foreign_terminal`・`copy_cleanup`・`foreign_anchor`）で、発行1・消費0・拒否 `evidence_binding_mismatch` になること。そのときのcleanupの事実が、値の判定（`nativeCleanupFactsEligible`）では適格でも、権限にならないこと | UN-53〜56 | 同じ4つの故障で、同じ数と拒否を確かめる。足しているのは、値の判定とのつながり |
| 6 | 空制御準備の文面 | `native-control-preparation` | 11〜14・20・21 | 6 | `initializeLegacyWorkflow` の初めから `// CF-PREP:` の印までの確かめ。印があること、9つの変異を見つけること、6つの途中の状態を保つこと、Promiseやtimerを作らないこと、型の境界、写しや他人のLinkを27通り拒むこと | 見つからない | なし |
| 7 | 構築回収の文面 | `native-construction-recovery` | 2・3 | 2 | `failConstruction` などの確かめ。24のscenarioと、6つの誤った実装を見つけること | 見つからない | なし |

計26件。

- 26件は、どれも旧注入workflow（`createInjectedNativeDiagnosticWorkflow`・`runNativeDiagnosticFaultFixture`）とその中のコードの確かめで、確かめる相手は、組エのUN-01〜62と同じである。
- §1の論点3の基準(a)には当たらない。近い確かめはUNの試験にあるが、UNも旧rootをimportする試験で、今は①-保留である。純粋側と通常経路には、同じ確かめが見つからなかった。値の判定の関数（`nativeCleanupFactsEligible`）そのものには別の試験（`tests/review/native-diagnostic-facts.test.ts`）があり、族4の一覧にはない。
- 基準(b)にも、そのままでは当たらない。空制御準備と構築回収は、workflowが使っているコードである（[B-03準備の材料](BEST_PRACTICE_RELEASE_B03_PREP_LM03_MATERIAL.md)§6.2）。旧NDの単体の保証は、§3のとおり、放棄しないものである。
- compiledのfixture（`tests/review/fixtures/compiled-native-control-preparation.mjs` など）は、`dist` の旧rootを読むので、旧rootと一緒に動かなくなる。別の経路の確かめにはならない。
- 26件の行き先は、LM03（bridgeなしの注入workflow）を作るかで決まる。作るなら、UNと一緒に移す候補になる。作らずに旧rootを撤去するなら、UNと一緒に、失う保証として審査する。

### 4.4 組エ：UN-01〜62と、ND-02〜29・probeの8件のRV12の部分（2026-12-07承認）

材料は、読むだけの照らし合わせである（HEAD `ab55b50`）。UN-01〜62の試験（`tests/review/native-diagnostic-workflow.test.ts`）の冒頭と族4の一覧の62行の名前、[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§5の故障matrix（FA01〜24）と§3、純粋側のoracleの43のscenarioの名前、[NS01](BEST_PRACTICE_RELEASE_AP01_NS01_BINDING_GUARANTEE_REVIEW.md)§10・§12の一覧を読んだ。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 98の部分の処遇 | どれも①-保留のままにする |
| 2 | 解く条件 | 組ウと同じ3つにする。(i) LM03を作るか（bridge分岐の実装前gateを含む）。(ii) 専用build（BG03・BG04）。(iii) (i)と(ii)に基づく、UN-01〜62の処遇。ND・probeのRV12の部分と、組ウの26件、#636・#30は、UNと同じ時に決める |
| 3 | 照らし合わせの記録 | この節に、FA01〜24ごとの表、NDと近いUNの範囲の対応、probeの8件の説明を、材料として置く。名前で見ただけの所は、そう書く |
| 4 | NDの28件とprobeの8件のRV12の部分 | 「UNに寄せて扱う」を、作業側の読みとして記録する。処遇は、UNと同じ時に決める。1件ずつの読みは、LM03を作るかが決まってから、要る範囲だけ行う |
| 5 | 依存の線、試験の形、exportの面（#636・#30） | この票では決めない。LM03を作るかの判定表の中で、まとめて決める |
| 6 | 「LM03を作るか」の決め方 | 次に、別の判定表として出す。案は、LM03を作る／作らずに旧rootを撤去する／旧rootを試験のために残す、の3つを軸にする |
| 7 | UNの62件を、1件ずつ値と比べるか | 今はしない。LM03を作ると決めたときに、FA01〜24の独立したoracleを設計する中で行う |
| 8 | どこを変えるか | この文書だけ。族4の一覧、AP01詳細、保証回復レビュー、対応表は変えない |

**UN-01〜62（62件）**：入口（`createInjectedNativeDiagnosticWorkflow`・`runNativeDiagnosticFaultFixture`。bridgeなし）に、本物の `Response` と `ReadableStream` と偽の時計を渡して、workflowを最後まで動かす試験である。B-03設計§5は、62件をFA01〜24に一度ずつ分類している。下の表の「純粋側にある近い確かめ」は、oracleのscenarioの名前で対応を見ただけで、1件ずつ値を比べたものではない。

| 範囲 | UN | 件数 | 確かめていること | 純粋側にある近い確かめ |
|---|---|---|---|---|
| FA01 | UN-01〜05 | 5 | 403・404と本文の有無。readerの操作が各1回で、読みは0。発行1・消費1 | 状態の値だけ（oracleの `release_403`・`release_404`・`no_body`） |
| FA02 | UN-06〜09 | 4 | 401と、cancelの拒否。HTTPの理由とcleanupの未確認を別に保つ。発行0 | 状態の値だけ（`hard_cleanup` など） |
| FA03 | UN-10 | 1 | cancelが遅れて終わっても、確認済みに上げない | 状態の値だけ（`pending_late_success`・`unconfirmed_late_success`） |
| FA04〜06 | UN-11〜19 | 9 | 発行・消費の前後の3つの段での、取消、元の時間枠との等号、再入 | 見つからない |
| FA07 | UN-20 | 1 | ownerと `Response` の再利用の拒否 | 見つからない |
| FA08〜10 | UN-21〜26 | 6 | 同じreaderの操作の順。readerの4つの故障。止める・閉じると、進行中のcleanupの合流 | 見つからない |
| FA11 | UN-27〜29 | 3 | 200・302・500を、403・404の候補と誤らない | 見つからない |
| FA12〜14 | UN-30〜35 | 6 | 時計の故障。時計を段ごとに巻き戻さない。schedulerと解放の故障 | 見つからない |
| FA15 | UN-36 | 1 | 結果が全部凍結されている。nativeの口やconsumerの口がない | 見つからない（純粋側は、純粋側の結果についてだけ確かめる） |
| FA16〜18 | UN-37〜52 | 16 | 入口が、余分なkey、不正な時間枠、Proxyやaccessorを拒む | 見つからない |
| FA19〜20 | UN-53〜57 | 5 | 写しや他人のterminal・anchorを拒む。2度目の消費を拒む | 状態の値だけ（`copy_attempt`・`foreign_attempt`・`foreign_window`・`duplicate_consume`） |
| FA21〜24 | UN-58〜62 | 5 | fault制御の外からの注入を拒む。予算とschedulerが、拒否されたPromiseを返す場合。止める理由の固定。止めた後も、元の時間枠の中で待つ | 見つからない |

計62件。純粋側に近いscenarioがあるのは、FA01〜03とFA19〜20の15件である。

- 62件のどれも、§1の論点3の基準(a)には当たらない。純粋側が確かめているのは、状態と理由の値（UNの結果の `upper` の部分）で、workflowそのものの確かめ（reader、時間枠、発行と消費、入口、止め方）は、純粋側にも通常経路にも見つからなかった。
- B-03設計§5は「D/STに似たcaseがあってもUの代替に数えない」としている。
- compiledのfixture（`tests/review/fixtures/compiled-native-diagnostic-workflow.mjs`）は、`dist` の旧rootをimportするので、別の経路の確かめにはならない。
- 基準(b)にも当たらない。旧NDの単体の保証は、§3のとおり、放棄しないものである。

**ND-02〜29のRV12の部分（28件）**：28件は `tests/review/native-session-composition.test.ts` の試験で、入口は `probeNativeStatusComposition`（bridgeを渡す道。旧rootの1674行）だけである。NS01§10は、28件のどれにも「入口はED03の範囲」と「RV12の部分あり」を書いているが（ND-18は、あいだに、floorをED02のrunnerと共有することも書いている）、RV12の部分が何かは1件ごとには書いていない。下の対応は、試験の名前を見ただけの作業側の読みで、試験の本文は読んでいない。

| ND | 名前から見た中身 | 近いUNの範囲 |
|---|---|---|
| 02〜06 | native cleanupとconsumerをつなぐ。403・404を1回だけ受理する | FA01 |
| 07・08 | 401・403と、cleanupの拒否 | FA02 |
| 16・18 | 外からの取消と同じcleanup。時計と時間枠 | FA04・FA05・FA10・FA13 |
| 20 | 注入した `Response` の再利用の拒否 | FA07 |
| 21〜26 | 呼ぶ側からの供給の拒否 | FA16（probeの入口での、同じ規則） |
| 27〜29 | 凍結した写し。Proxyやaccessorの入力 | FA15・FA18 |
| 09〜15・17・19 | 上限、親の拒否、取消済み、期限 | 通常経路の側の確かめが主。nativeを取る前に止まることが、RV12に掛かる |

**probeの8件のRV12の部分**：#5〜7・9（`native-construction-recovery`）は、probeの道での、組み立ての失敗の保持と破棄で、組ウの構築回収（#1・4・8・10）と同じ仕組みを、bridgeありの道で確かめる。#22〜25（`native-diagnostic-facts-workflow`）は、単体の入口とprobeの入口のあいだでの `Response` の再利用の拒否で、FA07（UN-20）に近い。NS01§12の根拠の欄は、#9が「閉じたlaneだけ」、#22〜25が「注入は閉じたlaneだけ」、#6が「閉じたlaneの入力だけ」である。#5と#7は、閉じたlaneだけの部分に加えて、probeの結果の形や通常経路の試験にある部分も書いている。

- 作業側の読み：bridgeありの道は、入口がED03（提供しない範囲）である。この道がなくなると、36件のRV12の部分を通す入口もなくなる。残る中身は、UNがbridgeなしで確かめるのと同じ内側の関数なので（[B-03準備の材料](BEST_PRACTICE_RELEASE_B03_PREP_LM03_MATERIAL.md)§6.1）、UNに寄せて扱う。1件ずつは確かめていない。

**審査の今の状態（2026-12-07）**

| 状態 | 件数 |
|---|---|
| 処遇を決めた（組アの54件、組イの466件。どちらも①-削除（条件付き）） | 520 |
| ①-保留のまま（全部）：組ウの26件、#636・#30の2件、UN-01〜62の62件 | 90 |
| ①-保留のまま（RV12の部分だけ）：ND-02〜29の28件、probeの8件 | 36 |

残りは、どれも、旧注入workflowをLM03として残すかの決定に掛かっている。依存の線、試験の形、exportの面も、その判定表の中で決める。

### 4.5 LM03を作るかの決定（2026-12-07承認。方針だけ）

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | LM03を作るか | 作る。旧注入workflowを、bridgeなしのLM03として残す |
| 2 | LM03の作り方 | 候補で、旧rootを撤去する代わりに、bridgeの道（`probeNativeStatusComposition`、friendの取得、`bridge` の引数、4つの分岐）を削って、LM03に作り替える。mainでの併存と、optional bridge引数は採らない |
| 3 | 依存の線 | 「直接」に引く。削るのは、`bridge` を読む4か所とprobeの道だけにする。呼び出しと変数の共有では分けず、workflowの本体はまとめて移す |
| 4 | 試験の形 | UN-01〜62と、組ウの注入の組・facts-workflow（計80件）は、importの先を替える（挙動の試験のまま）。組ウの文面の組8件は、読む先を替える（名前と印を保つ） |
| 5 | JRの区画と466件（組イ） | §4.2で決めたとおり、作り替えの時にJRの区画を落とし、466件を外す |
| 6 | exportの面（#636・#30） | LM03のexportは、2つの入口だけにする。#636は、LM03の面を確かめる試験に移す。#30は、旧wrapperがなくなるので、①-削除にする |
| 7 | ND-02〜29とprobeの8件のRV12の部分 | 36件の試験の本文を読み、1件ごとの判定表を出す。見込みは「入口（ED03）がなくなる。中身は、LM03の上でUNが確かめる」 |
| 8 | 進める順と、承認の範囲 | この票で決めるのは、方針だけにする。次に、作り替えの差分の設計を文書として作り、レビューを受ける。ソースの変更、専用build、独立したoracle、処遇の書き換えは、その後で、別々に承認を受ける |

- この決定で変わったのは、方針だけである。処遇と数（§4.4の「審査の今の状態」の520・90・36）は変わっていない。論点6の#636と#30、論点4の88件の①-移行も、まだ候補である。
- 作らずに旧rootを撤去する案は、旧NDの単体の保証（同じreaderのcleanup、発行と消費、時間枠、provenanceなど）を失い、§3のRV12の方針を改める承認が要るので、採らなかった。旧rootを試験のためだけに残す案は、読み込むだけでfriendを取るrootが残り（旧rootの1648行）、ED03を提供しない決定と合わないので、採らなかった。
- 論点2は、[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§2の実装前gate（bridge分岐の切出し）を、切り出すのではなく、候補でbridge側を削ることで解く、という方針である。gateそのものは、差分の設計のレビューと実装の承認まで、解けていない。
- 論点2は、AP02の「旧rootを撤去する」を「作り替える」に変える案でもある。AP02の承認には触れていない。
- 確かめていないこと：bridgeの4つの分岐を削っても、bridgeなしの道の挙動が変わらないこと（4か所とも `if (bridge)` の中にある、という所までしか見ていない）。LM03が `BoundedReadError` を `bounded-read` からimportしてよいか（これは誤りだった。下の追記のとおり、BG02境界設計のAT06が不可としている）。UNと組ウの試験が、importの先を替えるだけで動くか。どれも、差分の設計の中で確かめる。

2026-12-07の追記（レビューで分かったこと）：上の判定表の材料には、この方針とぶつかる既存の記述が入っていなかった。

| 文書 | 記述 | この方針との関係 |
|---|---|---|
| [B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§2 | 「resource／private継続が未確定の間は新LM03入口を作らず、BG02完了扱いもしない。」 | resource／制御継続は、今は進めないと決めた（未確定のまま）。この記述に従えば、LM03の入口は作れない |
| [BG02境界設計](BEST_PRACTICE_NATIVE_DIAGNOSTIC_BG02_BOUNDARY_DESIGN.md)の前置き | 「bridgeを含むworkflow全体の移動、任意policyの注入、旧workflowの複製は採用しない。resource／制御境界の未解決条件を満たすまで新LM03入口を実装しない。」 | この方針は、bridgeを削ったうえで、workflowの本体をまとめて移す。「bridgeを含む」移動ではないが、後半の条件とはぶつかる |
| BG02境界設計§6のAT06 | 「将来の新LM03が旧root／bounded-read／bridge型・friendへ到達しない。」 | 旧rootは、`BoundedReadError` を `bounded-read` からimportしている。そのまま移すと、この条件に反する |
| BG02境界設計§7 | 「新しい権限口なし・workflow二重実装なしで新LM03を構成できることを確定する。確定できない場合は値抽出までで停止し、bridge受付口や状態機械copyを黙って追加しない。」 | この方針は、CF01〜05の再レビューを通らない道である |

- この方針は、B-03設計§2の実装前gateの解き方を決めるだけでなく、上の「新LM03入口を作らない条件」を改める案でもある。承認は、そのことを材料に入れないまま受けた。
- 作業側の読み：これらの条件が書かれたのは、ED03の受容（2026-11-27）の前で、bridge側を残す前提だった。bridge側を候補に残さないなら、「二重実装」と「権限口」の心配は形が変わる。ただし、これは承認を受けた内容ではない。
- AT06により、LM03から `bounded-read` への到達は不可である。差分の設計では、`BoundedReadError` への依存を外す要がある。
- **この方針の承認を生かすかは、上の4つの条件を改めてよいかを論点にした判定表で、改めて判断を受ける。それまで、差分の設計には入らない。**

## 5 確かめていないこと

- 試験は動かしていない。
- 純粋側の試験が候補で合格することは、確かめていない（§4.1の条件として、実装の段で確かめる）。
- 組エの照らし合わせ（§4.4）は、UNは名前と試験の冒頭の数件、NDとprobeはNS01の一覧と名前で見たものである。UNの62件を1件ずつ純粋側の値と比べてはおらず、NDの28件とprobeの8件の試験の本文は読んでいない。
- 組ウの文面の組が使うモデルは、名前と数を見ただけで、全部は読んでいない。
- この文書で、AP02の取り込みの時期、LM03の実装、BG02の再開、専用buildの承認は決まらない。
