# AP05 G02：ED05／ACK-35の回復先行案・受入条件

Version: release-ap05-g02-ed05-ack35-recovery-acceptance-draft-0.11 / Date: 2026-11-20。

Status: **設計のみ。ED05の処遇は本書の回復先行案で承認済み（2026-11-21）。2026-11-26の個別再審査で、正式のAP05候補検証とAP05の方針案Aの文言の承認を条件に処遇を確定した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§8。回復の認定ではない）。G02は2026-11-27に充足し（G02§5）、同日に正式のAP05候補検証の系列 `f1` を動かした（照会は合格）。候補は `9ad7d6d`（G03§21）、tarballのSHA-256は `4d2b3e5d…`（G03§26）。数値・観測手段・保全方式・保全先はG04§26〜§31で承認した。** 静的照合基準 `8c1d7ca` は文書・現行source／旧testの読取り用で、製品候補ではない。 PΔの変異artifactの実行の条件は、2026-11-26に方針案Aの文言へ改めた（[候補の入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)§7。正式のAP05候補検証から適用）。 2026-11-27、正式のAP05候補検証の系列 `f1`（照会は合格）で、[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)のED05の確定の条件を満たし、処遇を確定した（個別承認票§9）。回復の認定ではない。 同日、回復は候補では成り立たないと判定した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§11。旧の位置の保証は保証低下として受け入れ、合格の行を別の保証として認定。処遇は回復先行案のまま）。

draft-0.11のレビュー修正：レビュー修正の基準HEADは`67b48a9`（修正時のHEADは`67b48a9`）。Statusに足した回復の判定の文が、2026-11-26の個別再審査の文より前に入り、日付の順になっていなかったため、2026-11-27の確定の文の後に移した。§4の太字の「ED05の回復は未確認（回復先行案の承認のみ）、G02は未充足、SL01は起動0」が今の状態と食い違っていたため、§4の末尾に2026-11-27の追記を足した（本文は変えていない）。

draft-0.10の決裁記録：記録時のHEADは`99901ad`。2026-11-27、個別承認票§11の回復の判定を、Statusの「回復は未確認」に書いた。過去の決裁記録と本文は変えていない。

draft-0.9のレビュー修正：レビュー修正の基準HEADは`5f55ee0`（修正時のHEADは`5f55ee0`）。Statusの「G02は未充足、SL01は起動0。候補revision・digestは未確定。数値・観測手段・保全方式・保全先は未承認」が、同じStatusの2026-11-27の確定の文と食い違っていたため、今の状態（G02の充足、`f1`、候補とtarballのSHA-256、G04§26〜§31の承認）に直した。過去の決裁記録と本文は変えていない。

draft-0.8の決裁記録：記録時のHEADは`676b2e3`。2026-11-27、ED05の処遇を、正式のAP05候補検証の系列 `f1` で確定の条件を満たしたとして確定したため（個別承認票§9）、Statusに記録した。本文は変えていない。

draft-0.7の決裁記録：記録時のHEADは`9baa889`。2026-11-26、ユーザーがAP05の方針案Aの文言（おすすめ案。論点1〜4とも案A）を承認したため、末尾に追記し、Statusを改めた。受入条件と停止条件の本文は変更していない。

draft-0.6のレビュー修正：レビュー修正の基準HEADは`116a4a7`（修正時のHEADは`116a4a7`）。§4の末尾の追記で、vも§4の文言に当たるとしていたが、vは、Hの区分（注入位置と同期拒否／capture）が `32a24ae-20261121-r2` の合格でそろっていて、§4の「3区分のいずれかが欠ける」には当たらず、§2のHの行の「設置・close・除去の確認は別欄」に当たるため、直した。判断と、§2〜§4の文言は変えていない。

draft-0.5の決裁記録：記録時のHEADは`8cf276c`。2026-11-26、ユーザーがED05の再審査票を承認した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§8）ため、Statusを改め、§4の末尾に追記した。受入条件・固定境界・受渡し欄と、§2〜§4の条件と停止条件の文言は変更していない。

draft-0.4のレビュー修正：レビュー修正の基準HEADは`ef3906b`（修正時のHEADは`ef3906b`）。末尾の追記が、後の承認で受入れの条件が変わったように読めた（承認されたのは事前実行で動かすことまで）ため、2026-11-25のユーザーの承認により、追記の文を改めた。受入れの条件の本文（§1〜§4）は変更していない。

draft-0.3の決裁記録：記録時のHEADは`3005e44`。2026-11-25、ユーザーの承認により、PΔの「変異したartifactを実行しない」が後の承認で変わったことを、末尾に追記した。受入れの条件の本文（§1〜§4）は変更していない。

draft-0.2の決裁記録：記録時のHEADは`1358b0e`。2026-11-21、ユーザーがED05の処遇を本書の回復先行案とすることを承認した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§3）。Statusと§4末尾の停止条件の表現を更新した。受入条件・固定境界・受渡し欄と、再審査の条件は変更していない。

[ED01〜07個別処遇案・承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)のED05／ACK-35だけを対象とする。[G02旧assertion・回復条件](BEST_PRACTICE_RELEASE_AP05_G02_OLD_ASSERTION_RECOVERY_DESIGN.md)と[NS02 N2-X08](BEST_PRACTICE_RELEASE_AP01_NS02_ACK_RELEASE_GUARANTEE_REVIEW.md)の元保証を保持し、[G01のED05](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)と[AP02範囲基準](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)のS02・通常K02／04に結ぶ。`53eff59` の[C07-B採用記録](BEST_PRACTICE_RELEASE_AP03_C05_C07_COMPATIBILITY_DECISION_DESIGN.md)と[C06採用記録](BEST_PRACTICE_RELEASE_AP03_C02_C04_C06_COMPATIBILITY_REVIEW.md)は入口仕様の根拠で、撤去・個別処遇・実行の許可ではない。正規旧case分類は未対応のまま。

通常経路・旧試験／fixture・期待値・故障位置を維持する。通常経路未切替、正式発行口・C実行入口／body起動閉鎖、全体受付無効、Unknown・VM／監視／telemetry調査保留、元期限・既定並列度を維持する。今回は本MDのみ。実装・実測・試験実行・build／梱包／展開・実接続・実通信・設定変更・公開・コミット・Pushは行わない。

## 1 旧ACK-35と、候補で別に確認する境界

[元ACK-35](../tests/review/private-composition-ack.test.ts)は `BoundedReadSession` のclass staticに常に `true` を返す `claimCompositionSource` を**試験から設置**し、通常生成したsessionに旧creation objectを渡す。直接観測は、source生成が同期に `invalid_input` を含むerrorをthrowすることと、captureが呼ばれないこと。設置した関数の呼出し回数、その戻り値を利用したかの内部観測、他callback・全状態の不変、cleanup完了は直接assertしていない。元testは `finally` でsessionをcloseし、設置名を削除するが、後始末を別に証明したわけではない。

`claimCompositionSource` はこのtestが置く名前で、現行製品のverifier APIとは数えない。[現行source](../src/review/bounded-source.ts)はtruthyなcreationの`key`を読み、別名の実関数 `claimPrivateCompositionSource` を[現行session](../src/servicenow/bounded-read.ts)から呼び、falseならcaptureより前に止まる。これは静的な実行経路の説明。元testの2点だけから任意のstatic／prototypeの非介在や候補での不在を証明しない。ED04の3 key variant／後続会計と、ED06の後段bindのno-op／Promise拒否も、ED05の観測へ加えない。

## 2 三つの独立した対照（未実施）

| 対照 | 対象・固定点 | 将来の受入条件 | 代用不可・停止条件 |
|---|---|---|---|
| H／成功staticを置いた旧creation拒否 | 元revision・元実classのACK-35。classに成功関数を設置し、元creationと同じ既存sessionを使う。候補Pとは実行元・fixture・結果を分ける | 元の注入位置に結び、同期 `invalid_input` を含むthrowとcapture未呼出しを確認する。外部の成功値でsourceが採用されないことをこの範囲で記録し、設置・close・除去の確認は別欄 | 入口が存在しないP、型エラー、直接throwする試験stub、正常preparedの[FX05](../tests/review/fixtures/compiled-private-composition-ack.mjs)では代用しない。verifier呼出し0を元assertionとして追加しない |
| P+／通常の同owner実照合 | 未変更の同候補配布物、固定の通常entry・合成入力。K04の省略時の初期結合と、K02の通常matched後のPermit結合を**別run**で確認する。Hのstatic設置を持ち込まない | K04は同session／snapshot／core／lease／ownerとそのsourceへの初期結合・会計接続を保ち、通常同期summary、予約返却・固定close。K02は通常2引数sourceから同source／Permit／port・owner／readyの照合、実際に同Permitで正規の後続操作。K04はdispatch unavailableを維持し、K02の正規の取得を止めない。どちらも正式発行・本文非露出の既存境界を弱めない | 成功値、summary上の `bound`、同値copy、別rootでの結合成功だけでは不可。通常の観測範囲で実参照の結合が確認できなければUnknown。確認のため新friend／公開getterを足さない |
| P0とPΔ／旧入口の再露出検査 | P0はP+と同じ未変更の展開payload。PΔはP+／P0成立後にだけ、固定manifestが承認された一変異ごとの別copyで検査器の感度を確認する案 | 通常moduleの正常loadと通常経路を正対照に、S02の外部採用辺、別名・再export、専用宣言・stale出力がないことを判定。再露出対照は構造で指定箇所・判定・理由の一致を確認し、変異artifactを実行しない | Hの試験用staticの設置を製品の再露出に数えない。名前検索のみ、依存欠落、一般起動不能・別理由では不在や検出成功としない。未解決の動的辺はUnknown |

## 3 通常経路と再露出の受入境界

1. **初期結合と後段bindを混ぜない。** 現行の省略経路は `#openComposition` で作ったsourceを、同じhandle／snapshot／leaseの `bindInitialSource` → `claimStatusBinding` → 同core会計の接続へ渡す。[lifecycle](../src/servicenow/review-evidence-lifecycle.ts)は同sourceと初期stateを照合し、後段の `bindSource` は通常matchedで作られた実Permit／portとreadyを別に照合する。候補の通常内部呼出しはC07-Bどおり2引数へ揃える条件で、現行の共有呼出しで第3に変数を渡す事実を実施済みに読み替えない。省略時はready前・C/G/P=0の観測で、後段Permitが既にあるとは扱わない。[現行compiled通常準備](../tests/review/fixtures/compiled-canonical-session.mjs)と[通常source結合試験](../tests/review/source-release-binding.test.ts)は各境界の静的な参照のみ。
2. **再露出は定義・登録・到達を分ける。** 観測対象は、テストが設置する `claimCompositionSource` の文字列そのものではなく、候補で外部の成功値が採用に使われる経路。class static／prototype・moduleの旧named／namespace・残留する `claimPrivateCompositionSource`／`sourceConstructionClaim` とその登録・旧creation／capture側の呼出しをそれぞれ照合する。別名、shim、再export、解決済み動的辺、JS／宣言／両mapは別欄とし、試験時添付と配布payloadを混ぜない。廃止対象が確定した専用moduleのdeep解決は、残る通常moduleの旧名不在とは別である。
3. **検査器の感度と元保証の再現を分ける。** [固定slot／変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)のSL08／09の通常正対照とSL17等の入口確認は参照先。ED05固有の旧claim／verifier再露出を検出する変異行・指定判定・期待理由はまだ固定しておらず、既存MTで検査済みとはしない。別審査に回す場合は対象・許可差分・判定／理由・独立終端を一変異ごとに固定し、所定位置で検出する構造対照に限る。これはHの成功static注入をPで再現する許可ではない。

## 4 再審査に渡す証拠と停止条件

- **証拠を3区分で保持する。** Hの注入位置と同期拒否／capture、Pの同owner初期結合／通常Permitの正対照、Pの旧入口不在／構造対照を別記録にする。各artifact・entry・依存と期間を[G03の段階別pin](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)へ、停止・post-pin・終了四軸と未確認責務を[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)へ結ぶ。保証回復はPの不在やDの結果で代用しない。
- **責務先と許可を分ける。** source／session・登録ownerは通常Kと外部成功値の非採用、配布審査側はS02／C06の出力と再露出検査、AP05旧試験担当は元注入と期待値の保持。人の担当・期限は未割当。ED05の個別処遇、AP02実装、候補検証、旧試験切替は別の承認記録とし、候補revision・digest、観測手段／数値／保全方式・保全先をここでは決めない。
- 3区分のいずれかが欠ける、通常Kと共有責務が分離できない、または実施方法が未承認なら、元保証を回復済みにせず審査保留。**ED05の回復は未確認（回復先行案の承認のみ）、G02は未充足、SL01は起動0**のままとする。

追記（2026-11-25、ユーザーの承認。条件の本文は書き換えない）：PΔで変異したartifactを実行しないという条件について、後の承認（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§8・§12・§13）により、**事前実行では**、通信のない隔離コンテナの中で、この条件と違う形（SL23の行は変異したmoduleのload（関数は呼ばない）、SL12・SL17の行は変異したコードの実行）で動かした（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6のu）。受入れの条件と、AP05候補検証での扱いを変える承認ではない（AP05候補検証での扱いは[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6の「変異したartifactの実行とAP05の条件」）。

追記（2026-11-26、ユーザーの承認。条件の本文は書き換えない）：ED05の個別再審査（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§8）では、§2の「通常の観測範囲で実参照の結合が確認できなければUnknown」に当たるs（K04の参照の同一性はsourceの照合だけ）とaf（K02のportとownerの照合はsourceの照合だけ）と、§4の「3区分のいずれかが欠ける、…なら、元保証を回復済みにせず審査保留」に当たる部分的な点（s、af、t：別名・再export・動的な辺、y：named・deep import）と、§2のHの行の「設置・close・除去の確認は別欄」に当たるv（Hの設置・close・除去は確かめていない。Hの区分そのものは `32a24ae-20261121-r2` の合格でそろっている）を、個別承認票§8の論点3により部分的な点として受け入れ、正式のAP05候補検証とAP05の方針案Aの文言の承認を条件に処遇を確定した。§2〜§4の文言は変えていない。正式のAP05候補検証も同じ検査器を使い、同じ限界を持ち越す。§3の3の「ED05固有の旧claim／verifier再露出を検出する変異行・指定判定・期待理由はまだ固定しておらず」は本書の記入の時点の状態で、SL23の行は後に[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12・§13で固定し、承認した。

追記（2026-11-26、ユーザーの承認。条件の本文は書き換えない）：AP05の方針案Aの文言を承認し、[候補の入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)§7に定めた。AP05候補検証では、この文書の「変異artifactを実行しない」は、その節の条件（通信のない隔離コンテナの中に限り、変異artifactをload・実行してよい。結果は検査器の感度の証拠にだけ使う）の中で動かすことに読み替える。2026-11-25の追記のとおり、これまでの事前実行は、これまでの承認のまま記録に残す。

追記（2026-11-27）：上の「ED05の回復は未確認（回復先行案の承認のみ）、G02は未充足、SL01は起動0」は、その時点の記述である。G02は2026-11-27に充足し（G02§5）、同日に正式のAP05候補検証の系列 `f1` を動かした（照会は合格）。ED05の処遇は同日に確定し（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§9）、回復は候補では成り立たないと判定した（個別承認票§11）。
