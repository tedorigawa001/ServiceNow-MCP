# AP05：PK03／FX06の値kernel・旧実session経路・配布物検査の分離

Version: release-ap05-pk03-fx06-verification-split-draft-0.15 / Date: 2026-11-19。
Status: **試験分離の設計案。旧時刻の引渡し・取消の旧保証（U2）は非提供案で承認（2026-11-21）。通常経路との分離の説明・責務先・外部説明・将来の回復条件は[NS06](BEST_PRACTICE_RELEASE_AP01_NS06_TIME_HANDOFF_GUARANTEE_REVIEW.md)§8に方針を記入済み（2026-11-22、切り離しの説明は候補検証の結果待ち）。2026-12-10、切替の形を決めた（§6。決めたのは、形と、実装の前に揃える条件で、切替の実施ではない）。旧試験の変更・撤去・移行は未承認。** 静的基準HEADは `8b6e464`。[AP02撤去範囲基準](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)のAP02-S04、AP02-K03／04（旧K04〜06）、[B-03のFX06](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)、[AP01のNS06](BEST_PRACTICE_RELEASE_AP01_NS06_TIME_HANDOFF_GUARANTEE_REVIEW.md)を接続する。[PK01／FX05](BEST_PRACTICE_RELEASE_AP05_PK01_FX05_VERIFICATION_SPLIT_DESIGN.md)、[PK02／FX03・04](BEST_PRACTICE_RELEASE_AP05_PK02_FX03_FX04_VERIFICATION_SPLIT_DESIGN.md)、旧UN62／新LM03は変更しない。

draft-0.15のレビュー修正：レビュー修正の基準HEADは`f2bacc1`（修正時のHEADは`f2bacc1`）。直したのは、`f2bacc1`で書いた§6の2026-12-12の追記の、1文である。『PK03から外す行は、295〜298行目』と書いていたが、PK03からは、351・352・354行目も外す。旧 `stop` の直結の確かめとして外す行、と書き直した。決まった中身、ほかの文、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、旧試験切替の対応表を変えた。

draft-0.14の決裁記録：記録時のHEADは`8611dd0`。2026-12-12、ユーザーが、切替の実装の前の5つの点の判定表をおすすめ案で承認したことにより、§6の末尾に、2026-12-12の追記（名前と、295行目）を足した。§6の箇条、前の追記、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、旧試験切替の対応表、LM03の作り替えの差分設計、B-03設計を変えた。

draft-0.13の決裁記録：記録時のHEADは`17b96a1`。2026-12-11、ユーザーがB-03の隔離・終了確認の判定表をおすすめ案で承認したことにより、§6の末尾に、2026-12-11の追記（B-03の隔離・終了確認）を足した。§6の箇条、前の追記、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、B-03設計と、旧試験切替の対応表を変えた。

draft-0.12のレビュー修正：レビュー修正の基準HEADは`bf6184b`（修正時のHEADは`bf6184b`）。直したのは、`bf6184b`で書いた、§6の2026-12-11の追記（FX06の分け方）と、draft-0.11の決裁記録の、引用の2か所である。箇条の言葉を『前半と後半に分ける』と引いていたが、箇条の文は、かっこ書きを挟んでいて、この文字列は、本書にない。箇条の言葉どおりに引き直した。ほかの文、2つの表、§6の箇条、Status、ほかの節は変えていない。試験は動かしていない。ほかの文書は変えていない。

draft-0.11の決裁記録：記録時のHEADは`dbc973a`。2026-12-11、ユーザーがFX06の分け方の判定表をおすすめ案で承認したことにより、§6の末尾に、2026-12-11の追記（FX06の分け方）と、2つの表を足した。§6の箇条（`b8b9768`で書いた文）の「前半（値の確かめ）と後半（`synthetic_io`）に分ける」は変えず、分け方を追記に書いた。前の追記、Status、§1〜§5は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表を変えた。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`d482402`（修正時のHEADは`d482402`）。直したのは、`d482402`で書いた§6の2026-12-11の追記（AP04の判断）の、行の番号だけである。「298行目の根拠のU2」と書いていたが、同じ節の前の追記で、外す行は296〜298行目に改まっている。そろえた。ほかの文、§6の箇条、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表と、PK02／FX03・04の設計を変えた。

draft-0.9の決裁記録：記録時のHEADは`cfacc22`。2026-12-11、ユーザーがAP04の判断の判定表をおすすめ案で承認したことにより、§6の末尾に、2026-12-11の追記（AP04の判断）を足した。§6の箇条、前の追記、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表と、個別承認票を変えた。

draft-0.8のレビュー修正：レビュー修正の基準HEADは`6cb6d7c`（修正時のHEADは`6cb6d7c`）。直したのは、`6cb6d7c`で書いた§6の末尾の追記である。295行目を使うのが296行目だけであることと、295行目の扱いを、実装の票で決め直すことを足した。296〜297行目の説明も、classを取り出す行を含む形に改めた。Status、H・P・N・Dの各行、ほかの節は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表を変えた。

draft-0.7の決裁記録：記録時のHEADは`50a41f8`。2026-12-11、ユーザーがPK03の299〜343行目の判定表をおすすめ案で承認したことにより、§6の末尾に、2026-12-11の追記を足した。§6の箇条（`b8b9768`で書いた文）、Status、H・P・N・Dの各行、ほかの節は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表を変えた。

draft-0.6の決裁記録：記録時のHEADは`78cc696`。2026-12-10、ユーザーが3つの試験分離設計の切替の判定表をおすすめ案で承認したことにより、§6（切替の形）を足し、Statusに1文を足した。Statusの「旧試験の変更・撤去・移行は未承認」は、残した。決めたのは、切替の形と、実装の前に揃える条件で、切替の実施ではない。H・P・N・Dの各行と、ほかの節は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表を変えた。

draft-0.5のレビュー修正：レビュー修正の基準HEADは`72bad35`（修正時のHEADは`72bad35`）。Statusに、U2の4項目が「未記入」のまま残り、2026-11-22にNS06§8へ方針を記入したことと食い違っていたため改めた。H・P・Nの各検査の設計は変更していない。

draft-0.4の決裁記録：記録時のHEADは`bd176cd`。2026-11-21、ユーザーが旧時刻の引渡し・取消の旧保証（U2）を非提供案とすることを承認した（[ED06差分審査](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_AP02_PATCH_REVIEW_HANDOFF.md)§3）。Statusを更新した。H・P・Nの各検査の設計は変更していない。

draft-0.3のレビュー修正：レビュー修正の基準HEADは`9f80c10`（修正時のHEADは`9f80c10`）。AP02基準へのリンク文字列で「AP02」が重複していたため、リンクを「AP02撤去範囲基準」とし、IDをリンクの外に出した。IDの対応・各行・判定は変更していない。

draft-0.2のレビュー修正：レビュー修正の基準HEADは`e4da77f`（修正時のHEADは`3806686`）。AP02基準への参照が新ID「S04」と旧ID「K04〜06」を混在させていたため、「AP02-S04、AP02-K03／04（旧K04〜06）」とした。§5に静的確認を追加した。H／P／N／Dの各行・判定は変更していない。

先行AP03差分、正式発行口・C実行入口／body起動閉鎖、全体受付無効、通常経路未切替、Unknown・調査保留、現行期限と既定並列度を維持する。今回は静的照合とMDのみ。旧試験変更・skip、実装、撤去、build・梱包・展開、試験実行、混入操作、実接続・実通信、設定変更、公開、コミット、Pushは行わない。

## 1 H：現行PK03／FX06を変更せず保持する

[現行PK03](../tests/review/package-http-classification.mjs)は pack dry-run の一覧とリポジトリの `dist` を検査し、release比較契約・上位時刻owner・FX06のcompiled fixtureを別々のchildで実行する。FX06内ではkernelと `BoundedReadSession` の両方を同じchildの先頭でimportする。前半は値・固定依存だけでkernelを呼ぶが、**sessionなしでartifactが解決できる**ことまでは示さない。pack一覧とリポジトリdistの成功も、実展開した候補の成功ではない。child起動箇所に個別の明示timeoutはなく、別試験の60秒やfixture入力の `deadline_ms=60000` は起動の期限ではない。

| ID／旧検査 | 直接assertion・注入位置 | 保証しないもの／保持条件 |
|---|---|---|
| PKF3-H01／PK03 | `release-family`、`release-comparison`、`release-observation`、`release-comparison-receipt`、`release-time-owner`、`release-time-handoff` のJS・宣言・両map同梱と値moduleの依存境界。session宣言の旧時刻私有名非公開と、旧 `stop` から `#clearReleaseComparison` への直接呼出しを静的に確認 | 公開宣言からの不在はsession内の実行辺の不在ではない。旧stopの直結は旧Hの正対照として残し、候補Pの通常stopと一つの期待値にしない |
| PKF3-H02／FX06前半 [time handoff](../tests/review/fixtures/compiled-release-time-handoff.mjs) | 固定S／全deadline／O、同projection・ackとプレースホルダーのrun／budget／origin、空配列を `issue→compare→accept→handoff→sourceClosed` に渡す。`sourceGone=true` 後のinspectで上位 `observed_at=O` と比較slot=null、discard後の時刻=null、再handoffは `internal_review_error` を含むthrow | 空配列は値入力であり、空HTTP 200の取得・clock採取ではない。`sourceGone` はguardの合成対照であり、実session停止・実source closeの確認ではない。guardの呼出し数や各private slotの解放はassertしない |
| PKF3-H03／FX06後半 [同fixture](../tests/review/fixtures/compiled-release-time-handoff.mjs) | 実 `BoundedReadSession.prepareNewReviewComposition` に合成per-user・固定5列の親JSON bytes・非空Australiaのrelease JSON bytesを渡す。`prepared_only`、`cleanup=closed`、`reserved=0`、`evidence_issuance=disabled`、C=2／G=両bodyの合計bytes／P=0と、公開JSONの `/PRIVATE\|upper\|handoff\|Time\|projection\|comparison/` 非一致を確認 | 旧実classがsynthetic I/Oを受けて終了する経路の正対照。上位Oの実値や採取回数、各private参照の失効・実discard回数、timer/fetchの呼出し数、実worker送信を直接assertしない。空200のclass caseでもない |
| PKF3-H04／関連する旧対照 | [上位ownerのcompiled fixture](../tests/review/fixtures/compiled-release-time-owner.mjs)、[純粋handoff試験](../tests/review/release-time-handoff.test.ts)、[旧実classのTH01〜06](../tests/review/release-time-handoff-session.test.ts)を別々に維持 | owner単体の重複拒否、実classの空200／非空、post-O取消・cleanup確認はH02／03の直接assertionに加算しない。TH行の部分対応／未対応はNS06の判定を維持する |

Hは旧fixtureと元assertionを同revisionの旧buildで維持する。H03のsummary一致やconsoleの成功表示だけでH02・H04を合格にしない。将来の候補が旧synthetic入口を拒否することはHの故障ではなくPの別契約であり、Hを候補展開物に向けて期待値を反転しない。

## 2 P：候補配布物に残す値kernelと通常経路を別々に検査する

将来のPはAP02／AP03の確定内容を同じ候補revisionにpinし、空buildから作る配布物の隔離展開rootだけを使う。リポジトリdist・隣のbuild・開発loaderへのfallbackは不可。下記は合成入力での受入条件で、正式発行や実transportを開くものではない。

| ID | 正対照（未実施） | 読み替えない保証 |
|---|---|---|
| PKF3-P01／純粋kernel | H01の6 moduleとJS・宣言・両mapを維持し、固定の別compiled entryから同じ展開rootの値kernelだけを解決する。session・friend・Dに依存せず、固定S／O・同ackのH02相当の移譲、source guardの退役後もOを保持、比較slot消去、discard・再移譲拒否と、既存比較／上位ownerの値対照を確認 | moduleを残すことは新public exportの追加でも、通常sessionからhandoffを実行できることでもない |
| PKF3-P02／通常準備 | 通常importが成功し、options省略時の同期summary、2引数source、同sourceへの初期bind／`claimStatusBinding` と同coreの単一会計を確認。C/G/P=0・予約返却・固定close、dispatch不可・正式発行無効を維持 | 旧 `synthetic_io` の成功・時刻draft受理・比較候補とは別。summaryの値だけでprivate binding成功を推定しない |
| PKF3-P03／通常実行と停止 | 既存の通常session/sourceで、同じ `startedAt`・全 `deadlineMs`・pin済みpolicy、実release観測日時・従来判定とmatched時の通常Permit bindingを維持する。通常経路の `retrieved_at`／`reviewed_at`／`ended_at` は既存の生成元のまま。停止時は一次理由、run owner失効、signal・予約・固定closeを独立に確認する | 旧 `#clearReleaseComparison` を通らないことと通常停止自体の欠落を区別する。既存の時刻・worker出力は旧upper Oや `T_i`／`E` の正式bindingの証拠ではない |
| PKF3-P04／禁止入力と通常成功 | 同じ展開rootの通常成功を先に確認し、別入力でAP03の禁止own `synthetic_io` が同期 `invalid_input`、旧fake処理未到達となることを確認。C07-Bの通常2引数sourceも保持する | 入力拒否だけでは、到達不能に見える私有本体・登録や古い同梱物の不在を示さない |

## 3 P：sessionからの不在と混入検査を分ける

正常候補ではP正対照・不在の両方を要求する。混入対照はその候補から分けた隔離コピーで一件ずつ行う将来条件であり、この設計では実施しない。

FX06はSA／NDのような `take*Probe` を使わず、通常classの静的入口のsynthetic分岐を使う。したがって不在対象はclassや通常入口そのものではなく、そこから旧合成経路へ入る分岐・私有の結合と生成物である。SA／NDの旧named export不在はPK02の独立検査に残す。

| ID | 正常候補の不在・保持条件 | 検出すべき混入／欠落 |
|---|---|---|
| PKF3-N01／S04実行辺 | sessionから `createReleaseObservation`／`createReleaseTimeHandoff` へ入る旧合成専用辺、`ReleaseInputOrigin`／`ReleaseInputProjection`、`#releaseInput*`・比較／時刻診断の旧runner、constructor／stop／rollback／prepareからの旧呼出しを残さない。値module内部と許可済みの値依存は保持する | 直接呼出しの復活、別名・再export・解決した動的辺、未exportだが登録／呼出しが残る本体を別々に検出。module名の一律禁止にはせず、未解決辺はUnknown |
| PKF3-N02／配布層 | 展開物のJS・宣言・JS map・宣言map（埋め込みsourceを含む）に旧session接続・fake型／登録・開発rootの残留がない。候補の型／export拒否は通常moduleが解決できたときに限り判定する | stale JS・宣言・各mapの混入を別コピーで検出する。宣言だけの不在やmodule全体のimport不能を合格にしない |
| PKF3-N03／保持側の欠落 | 6 moduleの同梱、通常sessionの停止・資源解放、通常の時刻・policyの生成元を維持する | 必須module／mapの欠落、通常stop／closeの削除、時刻を旧upperの値で代用する変更をP正対照の失敗として区別する。不在検査が通っても相殺しない |

## 4 D：開発側の補完と未代替保証

| ID／対象 | 別build・別brandで補完できるもの | 旧Hに残る保証・回復条件 |
|---|---|---|
| PKF3-D01／時刻・release比較 | [開発release採用試験](../tests/review/development-release-adoption.test.ts)のtest-only条件によるS／O、同開発sourceのreceipt・非実行比較summary、空／非空とholdbackをcompiled候補にする | DのO事前入力は、旧実sessionが同200の同bytesを課金／解析し、取得後guardの後にclockを一度採る保証を代替しない。空200のO保持と、設定なし空200の旧 `release_not_admitted` をDのUnknownに換算しない。回復には同session／projection・同source／ack・同S／全deadline／policy、採取位置と回数の観測が要る |
| PKF3-D02／上位時刻への移譲と取消 | Dで同receiptの一度限り受理、混入拒否と対照側ownerの非干渉を検査候補にする。cleanup後のcancel／deadline／時計throw・逆行は `release_comparison_withheld` にのみ反映し、完了したrunの `ok`／`code`／`run_primary` を書き換えない | Dのwithheldは旧実classの同accepted→heldへの移譲、`sourceClosed` 前後のguard切替、固定finallyのdiscard、TH04／05の同期／予約後取消とTH06のpost-O sweepを代替しない。回復時は停止位置・前後のO・保持slot・一次診断を照合し、一次cleanupの未実行が後続rollbackで隠れる場合も区別する。worker jobへの `T_i`／`E` の正式結合は依然未接続 |

Dは旧friendを取得せず、Pのsession／Permit／私有受領物を流用しない。H／P／Dは対象revision・成果物・旧assertionとの差・失敗理由・子process終了を別記録にする。AP01／AP04で未代替保証の処遇、AP05で展開・混入対照と切替、B-03で隔離・終了確認をそれぞれ判定するまでは、旧試験と現行梱包条件を維持し、配布物の不在を根拠に旧試験を削除しない。

## 5 静的確認

基準`e4da77f`で、PK03（package-http-classification）のpack dry-run一覧とリポジトリ`dist`の検査、release系6moduleのJS・宣言・両map同梱と依存許可・時計／I/O／timer禁止、session宣言の私有名9件の非公開と`stop`から`#clearReleaseComparison`への直接呼出し、release比較契約・上位owner・FX06の別child起動と明示timeoutの不在（H01）、FX06 fixtureの先頭import・前半の移譲／discard／再handoff拒否と後半の`prepareNewReviewComposition`の各assertion（H02／03）、H04の参照3ファイルとNS06のTH01〜06、N01の旧接続名と`synthetic_io`分岐、AP02-K04の通常準備経路（P02）を静的に照合した。本書のID13行（H4／P4／N3／D2）、表4・ローカル参照12・明示anchor0、参照先・表列数・末尾改行・差分空白を確認した。製品・試験・設定の差分はなく、製品module import・試験再実行・build／pack・実展開は行っていない。

## 6 切替の形（2026-12-10承認）

2026-12-10、ユーザーが3つの試験分離設計の切替の判定表をおすすめ案で承認した（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の「3つの試験分離設計の切替の形」の項）。本書の対象について決まったのは、次のとおりである。

- PK03は、直して残す。298行目（`stop` から `#clearReleaseComparison` への直結の確かめ）を外す。根拠は、U2の確定（NS06§10）である。不在は、候補の検査器（SL20）が外から見る。
- 299〜343行目は、残す。実装の前に、候補で通るかを、読むだけで1行ずつ照らし合わせる。
- FX06は、前半（値の確かめ）と後半（`synthetic_io`）に分ける。前半を残し、後半を外す。分けるときは、もとのassertionとの対応を書く。
- D（§4）は、切替の条件にしない。残差として書き、専用buildの票で扱う。
- 子processの終了確認と時間枠は、この切替では足さない。B-03の票で判定し、その判定を、実装の条件に入れる（§4の、B-03で隔離・終了確認を判定することに当たる）。
- 実装の前に、AP04の判断を、読むだけで照らし合わせる。
- 切替の実施、候補の木の変更、処遇の決め直し、Dの行き先、専用buildと独立した正解（B-03設計§8のBG03・BG04）は、決まっていない。ソース、試験、fixture、期待値は、変えていない。

2026-12-11の追記：上の299〜343行目の箇条の、読むだけの照らし合わせを行い、ユーザーが、その判定表をおすすめ案で承認した（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の、2026-12-11の追記（PK03の299〜343行目）。行ごとの表は、そこにある）。読んだ範囲では、299〜343行目は、どれも、候補で通る見込みである。見たのはソースで、buildした `dist` ではない。動かしての確かめは、実装の段に残る。そのときは、`dist` を消してからbuildし、その `dist` でPK03を動かす。§1のPKF3-H01の確かめのうち、候補で外すのは、旧 `stop` の直結だけで、296〜297行目（classと、`stop` の本体を取り出す行）も、298行目と一緒に外す。295行目（sessionの構文の木を読む行）を使うのは、296行目だけである。承認した案は、295行目を残すとしているが、一緒に外すかどうかは、PK03を直す実装の票で、決め直す（残しても、PK03は落ちない）。宣言に旧い私有の名前が出ないこと（299〜300行目）と、値kernelの同梱と依存の境界（301〜320行目）は、変えずに残す。上の箇条の「298行目」は、この追記で、「296〜298行目」に改まる。§1のPKF3-H01の行は、変えていない。

2026-12-11の追記（AP04の判断）：上の箇条の、AP04の判断の照らし合わせを行い、ユーザーが、その判定表をおすすめ案で承認した（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の、2026-12-11の追記（AP04の判断）。表は、そこにある）。切替の形は、AP04の3つの定め（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§10）と、ぶつかっていない。FX06の後半を外すことは、受け入れた結果差（ED06）の中である。296〜298行目の根拠のU2は、§10の表に名前がないが、§10の条件が指す文案（個別承認票§5）に入っている。「旧試験の期待値を緩めない」は、切替の後は、固定版の経路 `32a24ae` で旧試験が変わっていないことで確かめる。承認した処遇に基づく切替は、緩めることには数えない（今回の承認）。AP04全体の承認ではない。切替の実施は、決まっていない。上の箇条の「照らし合わせる」は、書いた時点のことである。

2026-12-11の追記（FX06の分け方）：上のFX06の箇条の、もとのassertionとの対応を照らし合わせ、ユーザーが、FX06の分け方の判定表をおすすめ案で承認した。これで、[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の条件(4)は、満たしたとする。決めたのは、分け方と、対応の書き方である。新しいファイルを作ることと、PK03を直すことの実施は、決めていない。材料は、読むだけの照らし合わせである（HEAD `dbc973a`。FX06の全文（17行）、本書の§1〜§4、SL11とSL08の検査器の該当の本文、[NS06](BEST_PRACTICE_RELEASE_AP01_NS06_TIME_HANDOFF_GUARANTEE_REVIEW.md)§10、[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§4）。変数の使われ方と、確かめの数は、スクリプトで数えた。試験、build、スクリプトは、動かしていない。§1〜§5、上の箇条、検査器、変異の一覧は、変えていない。

FX06の行と、§1のHの行：

| 行 | 中身 | 属する側 |
|---|---|---|
| 1 | `assert` のimport | 両方 |
| 2 | 値kernel（`release-time-handoff.js`）のimport | 前半 |
| 3 | `BoundedReadSession` のimport | 後半 |
| 4〜6 | 固定の時刻、projection、ack、`sourceGone` | 前半 |
| 7〜8 | handoffを作り、`issue→compare→accept→handoff→sourceClosed` を流す | 前半 |
| 9〜10 | 確かめ4つ | 前半（PKF3-H02） |
| 11〜13 | `id`、`encode`、合成の応答、bytesの合計 | 後半 |
| 14 | `prepareNewReviewComposition` に `synthetic_io` を渡す | 後半 |
| 15〜16 | 確かめ6つ | 後半（PKF3-H03） |
| 17 | 成功の表示（前半と後半の両方を言う1文） | 両方 |

前半の変数（`S`、`p`、`ack`、`sourceGone`、`bridge`）は、11行目より後ろで使われていない。後半の変数（`id`、`encode`、`io`、`expected`、`result`）は、10行目より前で使われていない。`O` は17行目にも出るが、表示の文の中の文字である。ほかに、7行目のguardの中に、`assert` が1つある（前半）。

もとの確かめ10個と、候補の側：

| # | 側 | もとの確かめ（行） | 候補の側 | 差 |
|---|---|---|---|---|
| 1 | 前半 | 上位の `observed_at` がO（9） | SL11の `pure_handoff` に、同じ確かめ | — |
| 2 | 前半 | 比較のslotが `null`（9） | 同上 | — |
| 3 | 前半 | discardの後、時刻が `null`（10） | 同上 | — |
| 4 | 前半 | もう一度のhandoffは、`internal_review_error` を含むthrow（10） | 同上 | — |
| 5 | 後半 | `state` が `prepared_only`（15） | SL08は `constructor_bound` | 別の値。省略時の用意の契約である |
| 6 | 後半 | `cleanup` が `closed`（15） | SL08に、同じ値の確かめ | 別の契約 |
| 7 | 後半 | `reserved` が0（15） | 同上 | 別の契約 |
| 8 | 後半 | `evidence_issuance` が `disabled`（15） | 同上 | 別の契約 |
| 9 | 後半 | 会計が、要求2・受信bytesの合計・payload 0（16） | SL08は、どれも0 | 合成の2つの応答を数える確かめは、候補にない。行き先のない残差 |
| 10 | 後半 | 公開のJSONに、`PRIVATE`、`upper`、`handoff`、`Time`、`projection`、`comparison` が出ない（16） | SL08は、`PRIVATE` が出ないことだけ | 残りの5つの語の確かめは、SL08にない。行き先のない残差 |

- 分け方（論点2・3）：前半だけの新しいファイルを作り、PK03の361行目の行き先を変える。もとのFX06は、そのまま置く。新しいファイルは、もとの1〜2行目と4〜10行目を、そのまま写す。確かめは、足さず、変えない。FX03・FX04・FX05を「本体は、そのまま」とした形（対応表§8）と、そろえた。上の箇条の「前半（値の確かめ）と後半（`synthetic_io`）に分ける」は、もとのFX06を2つに切ることではなく、前半を写した新しいファイルを動かすことである。
- 名前と表示（論点4）：新しいファイルの名前と、表示の文は、実装の票で決める。17行目の表示は、確かめではない。新しいファイルでは、前半だけを言う文に変わる。
- 前半を残す意味（論点5）：FX06の4〜10行目と、SL11の `pure_handoff` の本文は、空白を除いて、同じ文字列である。前半は、リポジトリの `dist` での確かめとして、PK03に残す。SL11は、展開した候補での同じ確かめで、sessionを読み込まないことも確かめる（`pure_kernel_loads_session`）。どちらかを、もう一方の代わりにはしない。SL11は、`f1` で合格している（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§26の「18本とも `pass`・理由なし」）。
- 前半の差（論点6）：新しいファイルは、`BoundedReadSession` をimportしない。§1は、もとの前半について、「sessionなしでartifactが解決できる」ことまでは示さない、としている。新しいファイルは、これを示すようになる（作業側の読み）。もとより、確かめが広がる側の差である。§1の文は、変えていない。
- 後半（論点7・8・9）：候補では、14行目が、入口で同期の `invalid_input` になる（ED06）。後半は、候補では動かない。5〜8の行のSL08は、`synthetic_io` を省いたときの用意の確かめで、同じ保証ではない（§2のPKF3-P02）。9と10の行は、行き先のない残差として書く。旧い合成の経路そのものがなくなるためで、根拠は、U2の確定（NS06§10）である。同じことをソースの試験で確かめるTH01・TH02は、①-削除と決まっていて、理由は「固定のfakeの出力・会計・ISOの回数・非公開の名前は、fakeの経路だけにある」である。後半は、361行目の行き先を変えるときに、同時に外れる。別の条件は、付けない。
- 候補での確かめ（論点10）：値kernelのソースは、候補 `9ad7d6d` と `32a24ae` で同じで、直接のimportは、同じ場所の2つのmodule（`release-comparison-receipt`、`release-time-owner`）だけである。前半は、候補でも通る見込みである（ソースの読みによる）。動かしての確かめは、実装の段で、PK03を、`dist` を消してbuildした上で動かすときに、一緒に行う。
- B-03設計§4のFX06の行（論点11）：「class側はD補完＋本番未確認として記録」は、変えていない。Dは、切替の条件にしない（上の箇条）。
- この承認で、新しいファイルを作ること、PK03を直すことの実施、名前と表示の文、FX06の処遇（①-保留のまま）、もとのFX06の行き先、検査器と変異の一覧の変更、ほかの条件は、決まらない。§1のH04の旧対照の本文と、SL11の `time_scope`、SL12の本文は、読んでいない。後半の5つの語が、候補の用意の結果に出るかどうかは、確かめていない。

2026-12-11の追記（B-03の隔離・終了確認）：上の箇条の、B-03の票での判定が済んだ（[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§8の、追記（15個目）。2026-12-11承認）。切替の後のPK01・PK03は、スクリプトの外側の契約（旧版の正式の再実行r2と同じ方式）で動かし、スクリプトにtimeoutは足さない。時間枠の値の確定と、動かす許可は、決まっていない。

2026-12-12の追記（名前と、295行目）：ユーザーが、切替の実装の前の5つの点の判定表をおすすめ案で承認した（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の、2026-12-12の追記。表は、そこにある）。本書の対象について決まったのは、次のとおりである。FX06の前半を写す新しいファイルの名前は、`compiled-release-time-handoff-kernel.mjs` とする。表示の文は、`TB-B compiled fixed handoff: normal cleanup/discard PASS` とする（もとの文から、後半を言う部分を除いたもの）。PK03の295行目は、296〜298行目と一緒に外す。上の2026-12-11の追記が、PK03を直す実装の票で決め直すとしていた点を、この票で決めた。旧 `stop` の直結の確かめとして外す行は、295〜298行目になる。294行目は、300行目が使うので、残す。PK03の9行目の一覧に、LM03の名前は、足さない。ファイルは、作っていない。PK03は、直していない。
