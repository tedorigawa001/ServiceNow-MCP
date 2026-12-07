# AP01：RV12の保証低下の審査

Version: release-ap01-rv12-guarantee-review-draft-0.7 / Date: 2026-12-07。
Status: **RV12の保証低下の審査の文書。進め方は2026-12-07に承認した（§1）。組アの54件と組イの466件の処遇を2026-12-07に決めた（§4.1・§4.2。どちらも①-削除（条件付き））。ほかは、まだ決めていない。** 試験は動かしていない。mainの旧試験・fixture・期待値・ソース・buildの設定は変えていない。LM03のファイルは作っていない。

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

## 5 確かめていないこと

- 試験は動かしていない。
- 純粋側の試験が候補で合格することは、確かめていない（§4.1の条件として、実装の段で確かめる）。
- ウの注入の組14件と#26〜29、エの全部は、まだ読んでいない。
- この文書で、AP02の取り込みの時期、LM03の実装、BG02の再開、専用buildの承認は決まらない。
