# リリース準備：未代替保証の回復・非提供範囲・互換変更レビュー案

Version: release-guarantee-recovery-scope-review-draft-0.22 / Date: 2026-11-19。
Status: **限定リリースの公開方針だけ採用。AP01の個別保証低下・非提供範囲の詳細審査、互換変更・撤去・公開は未承認。2026-11-27に、AP04のうちED02・ED03・ED06の結果差の受容だけを承認した（§6のAP04のチェック欄の注記）。冒頭のAP01の未承認は書いた時点のことで、2026-11-29〜12-02に、AP01のうちRV06〜RV11の6つのlaneの票で、154件の処遇を決めた（§6のAP01のチェック欄の注記）。2026-12-06に、NS01§12で族4の台帳の外の8件を足した（同じ注記）。2026-12-07に、RV12の審査§4.1で族4の台帳の外の54件を足した（同じ注記）。同じ日に、RV12の審査§4.2で族4の台帳の外の466件を足した（同じ注記）。2026-12-10に、RV12の審査§4.8で族4の残りの90件を足した（同じ注記）。2026-12-16に、AP02の撤去の範囲とmainへの取り込みを承認し、取り込んだ（§6のAP02のチェック欄の注記）。同じ日に、AP01のチェックを付け、AP03・AP04・AP05のチェックを付ける条件を決めた（§6の末尾の項）。その後、AP03・AP04・AP05の条件を満たし、チェックを付けた（同じ項の追記）。2026-12-17に、候補を取り直すため、AP05のチェックを外した（同じ項の追記）。2026-12-18に、新しい候補 `12a2969` が合格し、AP05のチェックを付け直した（同じ項の追記）。同じ日に、ユーザーが1.18.0を公開し、AP06のチェックを付けた（同じ項の追記）。この前後の「公開は未承認」という文は、書いた時点のことである。公開は未承認のままである。** 旧試験・期待値、通常経路未切替、正式発行口閉鎖、C実行入口／body起動閉鎖、全体受付無効、Unknown、VM／監視／telemetry調査保留を維持する。LOAD6／LOAD7の選択も未承認。実装・試験変更・発行・claim消費・負荷採取・試験再実行・実process対照・実接続・実通信・実機操作・設定変更・コミット・公開・Pushは行わない。

draft-0.22の決裁記録：記録時のHEADは`abbf706`。2026-12-18、ユーザーが1.18.0を公開し、npmの値が検証した配布物と一致したことにより、§6のAP06のチェックを付け、注記と、§6の末尾の項の追記を足した。Statusの、`ae52327`で書いた文の後に、その文を足した。ほかのAPの欄と、ほかの節は変えていない。

draft-0.21の決裁記録：記録時のHEADは`63ba2ee`。2026-12-18、ユーザーが、候補 `12a2969` の正式のAP05候補検証を合格と判断したことにより、§6のAP05のチェックを付け直し、注記と、§6の末尾の項の追記を足した。Statusの、`0741f0a`で書いた文の後に、その文を足した。ほかのAPの欄と、ほかの節は変えていない。

draft-0.20の決裁記録：記録時のHEADは`12a2969`。2026-12-17、ユーザーが、新しい候補でAP05の検証をやり直す票を承認したことにより、§6のAP05のチェックを外し、注記と、§6の末尾の項の追記を足した。Statusの、`0f9ff31`で改めた文の後に、その文を足した。ほかのAPの欄と、ほかの節は変えていない。

draft-0.19の決裁記録：記録時のHEADは`1c38e3d`。2026-12-16、ユーザーが、正式のAP05候補検証を合格と判断したことにより、§6のAP05の欄にチェックを付け、注記と、§6の末尾の項の追記を足した。Statusの、`55db059`で書き`85d0d31`で改めた文に、AP05を足した。ほかのAPの欄と、ほかの節は変えていない。同じcommitで、[リリース1.18.0の記録](BEST_PRACTICE_RELEASE_1_18_0_RECORD.md)に§7を足した。

draft-0.18の決裁記録：記録時のHEADは`eadf4e7`。2026-12-16、ユーザーが、版の番号の判定表と、CHANGELOG・READMEの文案をおすすめ案で承認し、文をmainに入れたことにより、§6のAP04の欄にチェックを付け、注記と、§6の末尾の項の追記を足した。Statusの、`55db059`で書いたAP03の文に、AP04を足した。ほかのAPの欄と、ほかの節は変えていない。同じcommitで、[リリース1.18.0の記録](BEST_PRACTICE_RELEASE_1_18_0_RECORD.md)を作った。

draft-0.17の決裁記録：記録時のHEADは`4a42165`。2026-12-16、ユーザーが、AP03の足りない試験の票をおすすめ案で承認し、足した15件が合格したことにより、§6のAP03の欄にチェックを付け、注記、§6の末尾の項の追記、Statusの1文を足した。`3a5f270`で書いた表と注記は変えていない。ほかのAPの欄と、ほかの節も変えていない。同じcommitで、AP01詳細を変えた。

draft-0.16の決裁記録：記録時のHEADは`2676b5b`。2026-12-16、ユーザーが、AP01・AP03・AP04・AP05のチェック欄の判定表をおすすめ案で承認したことにより、§6のAP01の欄にチェックを付け、4つの欄に注記を足し、§6の末尾に「4つのチェック欄の突き合わせ（2026-12-16承認）」の項と、Statusの1文を足した。元の注記は変えていない。§1〜§5と§7は変えていない。ソース、試験、CHANGELOG、READMEも変えていない。

draft-0.15の決裁記録：記録時のHEADは`fe8039b`。2026-12-16、ユーザーが、AP02のmainへの取り込みを承認し、取り込みが終わったことにより、§6のAP02の欄にチェックを付け、注記と、Statusの1文を足した。元の注記は変えていない。ほかのAPの欄と、ほかの節は変えていない。同じcommitで、旧試験切替の対応表と、AP02の範囲基準を変えた。

draft-0.14の決裁記録：記録時のHEADは`8d31286`。2026-12-10、ユーザーが処遇の書き写しの判定表をおすすめ案で承認したことにより、[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.8の票（族4の残りの90件と、36件のRV12の部分）を、Statusと§6のAP01・AP05のチェック欄の注記に入れた。元の文は変えず、それぞれの2026-12-07の文の後に足した。チェックは付けていない。ほかの節は変えていない。同じcommitで、族4の一覧、対応表、NS01、AP01詳細、RV12の審査、LM03の作り替えの差分設計を変えた。

draft-0.13の決裁記録：記録時のHEADは`cf2edc1`。2026-12-07、ユーザーが組イの判定表をおすすめ案で承認したことにより、[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.2の票（族4の台帳の外の466件）を、Statusと§6のAP01・AP05のチェック欄の注記に入れた。元の文は変えず、それぞれの2026-12-07の文の後に足した。チェックは付けていない。ほかの節は変えていない。同じcommitで、RV12の審査、族4の一覧、AP01詳細、対応表を変えた。

draft-0.12の決裁記録：記録時のHEADは`2e040db`。2026-12-07、ユーザーが組アの判定表をおすすめ案で承認したことにより、[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.1の票（族4の台帳の外の54件）を、Statusと§6のAP01・AP05のチェック欄の注記に入れた。どの文も日付のある記録なので元の文は変えず、それぞれの後に2026-12-07の文を足した。チェックは付けていない。ほかの節は変えていない。同じcommitで、RV12の審査、族4の一覧、AP01詳細、対応表を変えた。

draft-0.11のレビュー修正：レビュー修正の基準HEADは`1d1f1bb`（修正時のHEADは`1d1f1bb`）。2026-12-06のNS01§12の票（族4の台帳の外の8件）が、Statusと§6のAP01・AP05のチェック欄の注記に入っていなかった。どの文も日付（2026-11-29〜12-02）のある記録なので元の文は変えず、それぞれの後に2026-12-06の文を足した。Statusの文と§6のAP01の注記の文は`972416f`で、§6のAP05の注記の文は`c7b0799`で書いた文である。チェックは付けていない。ほかの節は変えていない。同じcommitで、AP01詳細、対応表、NS01を直した。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`6e4359c`（修正時のHEADは`6e4359c`）。§6のAP03のチェック欄の注記の「採用は入力の受付方針に限り」を、「採用は記載の互換方針に限り（C05-B＋C07-Bは入力の受付方針）」に改めた。この文は`c7b0799`で書いた文で、直前のcommitで足した文ではない。「入力の受付方針に限る」はC05／C07の採用記録のStatusがC05-B＋C07-Bについて書いたもので、C06はAP02／03設計の表のA23-C06のとおりTypeScript import・overload・返値型、JS／deep import・namespace参照の互換方針であり、入力の受付ではない。AP02／03設計のStatusの「採用は記載の互換方針に限り」に合わせた。判定表の案の文言にあった誤りである。注記のほかの文、ほかの欄、Status、§1〜§5、§7と、前置きは変えていない。

draft-0.9のレビュー修正：レビュー修正の基準HEADは`c7b0799`（修正時のHEADは`c7b0799`）。直前のcommitで§6に足した注記と、draft-0.8の決裁記録の文を、その場で直した。(1) AP03の注記の「2026-11-20」は、C05-B＋C07-Bについては採用の日ではなかった。C05／C07の採用記録§5は「採用記録（2026-11-19）」で、2026-11-20は`53eff59`のcommitの日付である。C02〜04の案P・C06には、日付を書いた記録が見当たらない。C05-B＋C07-Bは2026-11-19、C02〜04の案P・C06は`53eff59`（2026-11-20のcommit）で採用を記録、と分けて書き、決裁記録の文も合わせて直した。(2) AP05の注記の「2026-11-28〜12-02」の範囲に、族1の処遇が入らなかった（個別承認票のStatusでは、2026-11-21〜23に選び、2026-11-27に確定）。対応表の承認（2026-11-28）、族1の処遇の確定（2026-11-27）、族2〜4の処遇（2026-11-29〜12-02）に分けて書いた。(3) AP02の注記の「ED02・ED03の非提供は、AP02の段（S01・S06）を条件とする」は、AP02の段を条件とするのはRemovedの文案の行で、非提供の処遇そのものではなかったので、「ED02・ED03のRemovedの文案（取得口をexportしなくなる行）は」と直した（作業側の読み）。AP01の注記、チェック、Status、§1〜§5、§7と、前置きは変えていない。

draft-0.8の決裁記録：記録時のHEADは`c49302e`。2026-12-03、ユーザーが保証回復レビュー§6のAP02・AP03・AP05の欄の判定表をおすすめ案で承認したことにより、§6のAP02・AP03・AP05のチェック欄に注記を足し、AP01のチェック欄の注記の日付を「2026-12-02：」から「2026-11-29〜12-02：」に改めた。チェックはどれも付けていない。AP01の注記は`972416f`で足し、`c686555`で直した文である。AP03の注記の日付は、C05-B＋C07-BがC05／C07の採用記録§5の日付、C02〜04の案P・C06が採用を記録した`53eff59`のcommitの日付である。Status、§1〜§5、§6のほかの欄、§7と、前置きは変えていない。ほかの文書は変えていない。

draft-0.7のレビュー修正：レビュー修正の基準HEADは`972416f`（修正時のHEADは`972416f`）。直前のcommitで§6のAP01のチェック欄に足した注記を、その場で直した。「RV13はAP02／03で扱う」は、RV13をまだ決まっていないものと読めたが、ED01〜07の処遇は[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§7〜§11で決まっている（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§4）。処遇は決まり、実装が族1・AP02の段に残る、と直した。注記の日付、件数、チェックを付けないこと、Statusは変えていない。

draft-0.6の決裁記録：記録時のHEADは`891058b`。2026-12-03、ユーザーがNS02§7とAP01詳細のStatusの判定表をおすすめ案で承認したことにより、Statusの太字の部分に1文を足し、§6のAP01のチェック欄に注記を足した。チェックは付けていない。Statusの冒頭の「AP01の個別保証低下・非提供範囲の詳細審査…は未承認。」は`00319b1`で書いた文で、変えていない。§1〜§5、§6のほかの欄、§7と、前置きは変えていない。

draft-0.5のレビュー修正：レビュー修正の基準HEADは`5a3e81d`（修正時のHEADは`5a3e81d`）。AP04のチェック欄は§6にあるのに、Statusとdraft-0.4の決裁記録で「§5のAP04のチェック欄」と書いていたため、§6に直した（決裁記録は直前のコミットで足したもの）。チェック欄と§5の表は変えていない。

draft-0.4の決裁記録：記録時のHEADは`27a7361`。2026-11-27、ユーザーがAP04の判定表をおすすめ案で承認したため、§6のAP04のチェック欄に、ED02・ED03・ED06の結果差の受容の注記を足し、Statusに書き添えた。チェックは付けていない。AP04の定め（§5の表）と、ほかのチェック欄は変えていない。

## 1 今回の判断対象と推奨

基準HEADは`bcc932d01695dc077e819d6ff605fb8443010cec`。[case別台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)の176旧行・52入力variantと、[保証整理](BEST_PRACTICE_RELEASE_FRIEND_TEST_GUARANTEE_REVIEW.md)RG02の間を具体化する。caseの分類・件数・実行結果は変更しない。

**既存の通常本番経路の保証を維持し、閉鎖中のfake専用laneの機能・実class連続保証は将来対応として分離する限定公開案**を、2026-11-18のユーザー指示で公開方針として採用した。[AP01詳細draft-0.1](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)に非提供範囲・未代替保証・将来回復条件を整理する。採用は公開方針だけで、保証低下・旧試験削除・friend撤去・設定変更・公開は未承認。friendを配布に残してよいという案でも、新機能を有効化する案でもない。通常本番経路の退行がないこと、試験保証低下の個別承認、配布物からの閉包撤去と負の対照、候補commitの最終検証がすべて必要である。

「非提供」は動作・入口の範囲であり、「未確認」は保証の状態である。両者を置き換えない。配布sourceに入口が残っている現在を、文書だけで非提供・撤去済みと扱わない。深いimportを含む外部利用者の有無も今回の静的読取りでは確定しない。

## 2 通常経路との境界を再確認した証拠

| ID | 現行source／試験 | 読み取れる事実と限界 |
|---|---|---|
| EV01 | [client](../src/servicenow/client.ts)、[adapter](../src/review/update-set-adapter.ts) | clientがsnapshotからsessionを生成し、adapterは通常constructorのsource→readParent→resolveReleaseを使う。`prepareNewReviewComposition`経由ではない。この読取りだけで配布物の全推移依存・動的入口不在を証明しない |
| EV02 | [session](../src/servicenow/bounded-read.ts) | compositionの省略時経路は生成・初期source結合・予約返却・closeまででdispatch不可。`synthetic_io`経路、status／native friendは別branchだが、`#openComposition`等の共通部分を持つため一括削除は不可 |
| EV03 | [source](../src/review/bounded-source.ts)、[source binding試験](../tests/review/source-release-binding.test.ts) | 通常sourceのReleasePermit・不変release snapshot・同session bindingと取消／close後拒否は既に別の試験に存在する。新しい正式証拠発行口が閉じていることと、この既存Permitの存在を混同しない |
| EV04 | [operator fallback試験](../tests/review/operator-release-fallback.test.ts)、[release gate試験](../tests/review/release-gate.test.ts) | 既存C方式は有効な設定・binding・寿命等の条件で観測不能時にassertionを扱う。設定なし／認証失敗／不正行等は別条件。新status用fallbackの有効化とは別で、fake transcriptの200限定guardを通常source全体へ誤適用しない |
| EV05 | [canonical session試験](../tests/review/canonical-session-migration.test.ts)、[adapter試験](../tests/review/update-set-adapter.test.ts) | 通常C/G/P、retry、final予約、停止・出力・cleanupの試験がある。試験の存在を今回の成功・全経路網羅としない。旧fake private連続試験の削除許可にもならない |

## 3 保証ごとの処遇案

「維持必須」は本案の公開前条件。「限定公開では延期候補」はそのlaneを提供せず、実class保証が失われることを別途承認する場合に限る。「回復」は新friend追加ではなく、既存通常I/O境界の正対照、固定kernel／開発root分離、または将来の固定本番経路の設計で行う。実通信を行わないfake試験でも確認できる範囲と、実認証・実発行の未確認範囲を分ける。

| ID | 保証／対象 | 推奨する処遇案 | 公開・移行前の確認／未代替部分 |
|---|---|---|---|
| RV01 | factory・最初のshell・部分rollback・失敗copy・first reason／run診断分離 | 維持必須 | GT01／ETの実classとcompiled保証を残す。ND-01のnative未生成時copyはこの正常factory保証と区別し、friend撤去を理由にfactoryの故障試験を消さない |
| RV02 | 省略時compositionの初期source／claim・同lease・C=0・close | 維持必須 | GT02／KEEPを残す。fake branchと共有する`#openComposition`・source生成を切る際も、transport claim／予約返却・固定summaryを維持し、dispatchへ接続しない |
| RV03 | 通常sourceの同session／ReleasePermit／不変snapshot・混入拒否 | 維持必須 | EV03・通常release gateで正／負対照を維持。別source・同値copy・別session・再binding・close後の拒否を残す。PC-03全体が未代替という表現で、既存Permit保証まで欠落扱いしない |
| RV04 | 認証snapshot・元起点／全deadline・単一予算・final予約・admission | 維持必須 | 通常client／session・EV05の実class回帰を維持。per-user／cached／exchangeの実snapshot分岐とDのauth指定を同一視しない。第二の予算・clock・予約・枠を導入しない |
| RV05 | 通常source／worker／0.2・0.3出力・legacy release／C方式・取消と終了 | 維持必須 | SP25・EV01／04／05の通常経路を残す。source／worker実装や結果schemaは今回差し替えない。既存unknown／mismatchedの出力と、fake preparedの拒否は別契約 |
| RV06 | PC-01／02のうち閉鎖status／native laneの同実constructor・ready世代・同core／source | 限定公開では延期候補 | Dの別brand成功では回復しない。このlaneを本番提供するなら、固定本番生成・同一性・偽ready／bind hook拒否の回復を先行必須とする。限定案では未確認・非提供候補を明示し、旧実class連続保証低下を個別承認する |
| RV07 | PC-03のうちfake200 private ack→legacy判断→preparedの連続性 | 限定公開では延期候補 | 会計・値比較をDで補完し、実source準備・Permit連結の代替にはしない。RV03／05の通常Permit・C方式は維持。既存の実class fake laneを廃止する互換変更とcoverage低下が未承認 |
| RV08 | PC-04の閉鎖native／status消費・draft後失効・return→外側close・上位診断 | 限定公開では延期候補 | 正常cleanupとrun失効、HTTP／cleanup／上位理由を混ぜない。Dのwithheldで旧caller rejectを代替しない。通常RV01／04／05の同期停止・解放は延期不可。将来このlaneを提供する前に同位置の回復が必要 |
| RV09 | SP01〜24の実field・元pin・全L projection照合 | fake専用連続性は延期候補、通常clock契約は維持 | getter・startedAt・policyを通常adapterでも使うため、一括削除しない。通常のprovider pin／全L／期限はRV04／05で維持。Dのcontext検査は元実fieldの照合の代替でない |
| RV10 | OU／CRの同bytes・guard後UTC・空200のO・receipt／候補受理 | fake専用連続性は延期候補、純粋契約は補完 | Dへobserved_atを事前供給する試験では採取位置・clock回数・元source receiptを回復しない。通常sourceのUTC採取挙動は差し替えず、新しい空200採取を本番へ一般化しない |
| RV11 | THの同accepted→上位時刻移譲・sourceClosed／discard・全post-O故障sweep | 限定公開では延期候補 | 上位時刻owner／worker jobへの本番接続を提供しない案。Dの最終cleanup後withheldと旧THのrejectは非同等。将来の本番提供前に同run／source／budgetとT_i／E整合を回復する。sweepを単一faultで代替しない |
| RV12 | 旧ND単体のissuer・consumer・同reader cleanup・故障と診断 | D／純粋側の保証回復を先行 | 旧実装とST cleanupは非共有。issue／pre／postの取消・等号・再入・clock、timer異常、provenanceとseal等の未対応を、同位置の移行または明示した差分としてレビューする。import時friend取得を切ってからでも純粋／注入試験が動くことをB-03で確認。単体保証まで一括放棄しない |
| RV13 | friend取得・synthetic overload・constructor callback／推測key境界 | 意図的な入口削除案、個別承認必須 | 初回からexport／登録本体が存在しないこと、synthetic入力の副作用前拒否へ変更。無効secret・隠しsymbol・環境変数・互換shimで残さない。元の入力拒否case成功と不在化を同じ実績に数えない |
| RV14 | 本番／開発compiled・依存閉包・梱包正／負対照 | 回復・追加が必須 | PK01〜03の旧friend fixture・fake I/O同梱期待を分離。JS／宣言／map／dynamic edgeと空build／実tarballを確認する計画とし、runtime依存欠落による失敗を不在成功にしない。現行pack成功から撤去済みと推定しない |

## 4 case台帳との対応（228行の責務先）

以下は責務の振分けであり、caseの同等性判定を更新しない。範囲は両端を含み、旧176＋後続52の各行を一度ずつ主分類する。複数RVへの結合は責務の共有で、同じcaseの成功数を増やさない。旧表のKEEP／US／EK／ETの148行とFR6行は別の維持／入口仕様変更責務として残る。

| ID | 台帳の行範囲 | 主な責務先 |
|---|---|---|
| MP01 | [SA-01〜24](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-sa-01) | RV06／08、通常の会計・入力制約はRV04を維持 |
| MP02 | [SA-25〜26](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-sa-25) | RV13 |
| MP03 | [SAB-01〜11](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-sab-01) | RV06／08 |
| MP04 | [ND-01](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-nd-01) | RV01のfactory維持とRV06のnative未生成連続性を分離 |
| MP05 | [ND-02〜29](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-nd-02) | RV06／08／12、通常予算はRV04を維持 |
| MP06 | [ND-30](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-nd-30) | RV13 |
| MP07 | [NDB-01〜08](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ndb-01) | RV06／08 |
| MP08 | [ACK-01〜33](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-01) | RV07、通常source／Permit／authはRV03〜05を維持 |
| MP09 | [ACK-34〜36](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-34) | RV13、通常source同一性はRV03を維持 |
| MP10 | [ACK-37](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-37) | RV07、通常の期限／費目はRV04を維持 |
| MP11 | [ACKB-01〜02](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ackb-01) | RV07、通常のHTTP判断・C方式はRV05を維持 |
| MP12 | [UN-01〜62](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-un-01) | RV12 |
| MP13 | [SP01〜24](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp01) | RV09、通常のpin／clockはRV04を維持 |
| MP14 | [SP25](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp25) | RV05（元本番caseの維持） |
| MP15 | [OU01〜16](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#ou01) | RV10 |
| MP16 | [CR01〜03とCR05](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#cr01) | RV10、通常の停止／解放はRV04を維持 |
| MP17 | [CR04](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#cr04) | RV13 |
| MP18 | [TH01〜06](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#th01) | RV11 |

## 5 互換性・旧試験の処遇の承認項目

| ID | 変更候補 | 維持すべきもの／承認前に行わないこと |
|---|---|---|
| AP01 | RV06〜11の限定非提供案と失う実class保証 | 対象lane・未代替case・将来回復条件・release notesの制限を個別に承認する。非提供にしたので安全／移行完了と主張しない |
| AP02 | RV13の2つのfriend取得関数・登録slot・fake orchestration撤去 | 全閉包とsource callback／claim helperのfake用途を確認し、別名・shim・動的復元を残さない。通常のsource生成・Permit・fetch注入は維持する |
| AP03 | `synthetic_io` overload削除・入力拒否・返却契約変更 | 現在はPromiseのprepared summaryへ入るが、削除後は副作用前の固定invalid_inputとする既存EF-03案。同期throw／Promise拒否の差、型・deep import利用者への影響を明記し、今回仕様確定しない |
| AP04 | 元callerのrejectとDのunknown／withheld | 値draftのok=trueをreview開始・Permit・実証拠へ昇格しない。通常adapterのunknown／mismatched結果は既存契約のまま。旧試験の期待値を緩めない |
| AP05 | 旧case／fixtureを新artifactへ移す時期・残す故障条件 | 元ID・revision・fault位置・assertion・残差・新artifact・実行結果を記録するまで削除／skipしない。入口不在検査への仕様変更とDへの試験移行は別集計 |
| AP06 | package公開版・互換性の扱い・最終検証／公開審査 | 既存versionや公開済みAPIの利用実態だけで破壊的変更の許否を決めない。今回npm registry・利用者調査・CIの実行状態は確認しておらず、SemVer区分・次版番号・公開可否は未決定 |

本書のAPは承認依頼の材料であり、チェック済み決定ではない。AIの推奨だけでcoverage低下・公開範囲・互換変更を承認しない。通常経路のRV01〜05と配布のRV14を保留したまま「既存機能だけなら公開可」と判定しない。

[AP02／AP03の撤去範囲・通常経路維持と入力／返却互換性draft-0.1](BEST_PRACTICE_RELEASE_AP02_AP03_REMOVAL_COMPATIBILITY_DESIGN.md)に、2取得口とslot／登録／callback／synthetic branchの候補閉包、維持する省略時summaryと通常Permit、own keyの拒否・同期throw／Promise拒否・型／deep importの差を具体化した。継承／Proxy optionsとJS source第3引数の扱いは未選択で、AP01の残差審査・AP04／05・B-03を代替しない。AP01〜06のチェック欄は未承認のまま、撤去・互換変更・旧試験切替・設定変更・公開は開始しない。

## 6 次の着手順と停止条件

1. **B-03のcompiled移行・故障条件表を具体化**する。まずRV12の純粋診断／注入cleanupとimport時friend依存、次にPK01〜03のfixtureを、本番正対照／本番不在対照／開発連続試験へ分ける。AP承認前は設計・旧試験併存の準備範囲を超えない。
2. **AP01〜05を個別レビュー・承認**する。通常sourceの維持条件と閉鎖laneの非提供条件を対にし、未確認を消さず責務先へ引き渡す。AP未承認・移行保証不足なら旧試験／friendをそのまま保持して実装前レビューへ戻る。ただし現状の配布境界を完成としない。
3. 別承認後にEF-03C／Dの閉包撤去・空build／tarball・負の対照へ進む。保証不足を埋めるために新friendやfixture台帳共有を導入しない。
4. 対象commit固定後に通常並列・compiled・隔離梱包を含む最終検証、版と公開審査を行う計画とする。通常並列3件の原因・恒久解消は未確定のままで、対象3件の元5秒期限・既定並列度は変更しない。旧compiled対照の60秒とは別件。負荷profile・process／保管操作の承認も別に残す。

- [x] 限定リリース案の公開方針だけを採用（2026-11-18。AP01〜06の一括承認ではない）。
- [x] AP01：限定非提供範囲・実class保証低下と将来回復条件の個別承認。（2026-12-16：求めている個別の承認がそろったので、チェックを付けた。release notesの制限の文をCHANGELOGに載せることは、AP06に残る。旧い保証が回復したことや、公開の承認ではない。本節の末尾の項。この後の文は、書いた時点のことである。2026-11-29〜12-02：RV06〜RV11の6つのlaneの票で、154件の処遇を決めた（①-削除122件、うち条件付き51件。①-移行32件）。2026-12-06：NS01§12で、族4の台帳の外の8件の処遇を決めた（①-削除8件、うち条件付き1件）。計は162件（①-削除130件、うち条件付き52件。①-移行32件）。2026-12-07：[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.1で、族4の台帳の外の54件（`native-status-diagnostic`）の処遇を決めた（①-削除54件、どれも条件付き）。計は216件（①-削除184件、うち条件付き106件。①-移行32件）。同じ日：RV12の審査§4.2で、族4の台帳の外の466件（`native-join-*` の8ファイル）の処遇を決めた（①-削除466件、どれも条件付き）。計は682件（①-削除650件、うち条件付き572件。①-移行32件）。2026-12-10：RV12の審査§4.8で、族4の残りの90件の処遇を決めた（①-移行89件、①-削除1件）。計は772件（①-削除651件、うち条件付き572件。①-移行121件）。同じ承認で、36件のRV12の部分の処遇も決めた（①-削除（条件付き）14件、①-削除19件、①-移行3件。この36件は、RV06・RV08の票で数えてあるので、計に足していない。この後の「RV12の部分はB-03で扱う」は、書いた時点の文である）。[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§15。条件付きの確認と①-移行の試験は実装の段、RV12の部分はB-03で扱う。RV13の処遇は個別承認票で決まり、実装は族1・AP02の段で行う。AP01全体の承認ではないため、チェックは付けない）
- [x] AP02：friend／callback／claim helperの撤去範囲と通常生成の維持。（2026-12-16：撤去の範囲とmainへの取り込みを承認し、`fe8039b` で取り込んだ。[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§9の「AP02のmainへの取り込みの票」の項。公開の承認ではない。この後の文は、書いた時点のことである。AP02の撤去の範囲とmainへの取り込みは未承認。ED02・ED03のRemovedの文案（取得口をexportしなくなる行）は、AP02の段（S01・S06）を条件とする（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5）。チェックは付けない）
- [x] AP03：synthetic overload削除・固定拒否・同期／非同期の互換影響。（2026-12-16（2つ目）：足した試験15件が合格したので、チェックを付けた。公開の承認ではない。本節の末尾の項の追記。この後の文は、書いた時点のことである。2026-12-16：撤去と入力の拒否は、mainに入った。採用時に挙げた入力の一部に試験がないので、足した試験が合格した時にチェックを付ける。本節の末尾の項。この後の文は、書いた時点のことである。C05-B＋C07-Bは2026-11-19（[C05／C07の採用記録](BEST_PRACTICE_RELEASE_AP03_C05_C07_COMPATIBILITY_DECISION_DESIGN.md)§5）、C02〜04の案P・C06の互換方針は`53eff59`（2026-11-20のcommit）で採用を記録（[AP02／03設計](BEST_PRACTICE_RELEASE_AP02_AP03_REMOVAL_COMPATIBILITY_DESIGN.md)のStatus）。採用は記載の互換方針に限り（C05-B＋C07-Bは入力の受付方針）、撤去・実装は未承認。AP03全体の承認ではないため、チェックは付けない）
- [x] AP04：reject／unknown／withheldの非同等性と公開制限。（2026-12-16（2つ目）：結果差の文が、CHANGELOGとREADMEの両方に入ったので、チェックを付けた。公開の承認ではない。本節の末尾の項の追記。この後の文は、書いた時点のことである。2026-12-16：結果差の文が、CHANGELOGとREADMEの両方に入った時にチェックを付ける。本節の末尾の項。この後の文は、書いた時点のことである。2026-11-27：ED02・ED03・ED06の結果差は受容。一般の定めは維持。[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§10。AP04全体の承認ではないため、チェックは付けない）
- [x] AP05：case・fault・compiled fixtureの移行保証と旧試験の処遇。（2026-12-18：公開する版（1.18.0）の新しい候補 `12a2969` で、正式のAP05候補検証に合格したので、チェックを付け直した。公開の承認ではない。本節の末尾の項の追記。この後の文は、書いた時点のことである。2026-12-17：Brazil対応を足して候補を取り直すので、チェックを外した。新しい候補が正式のAP05候補検証に合格したら、付け直す。本節の末尾の項の追記。この後の文は、書いた時点のことである。2026-12-16（2つ目）：公開する版（1.18.0）の候補 `709031a` で、正式のAP05候補検証に合格したので、チェックを付けた。公開の承認ではない。本節の末尾の項の追記。この後の文は、書いた時点のことである。2026-12-16：処遇、切替、mainへの取り込みは済んだ。公開する版での正式のAP05候補検証に合格した時にチェックを付ける。本節の末尾の項。この後の文は、書いた時点のことである。2026-11-28：[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)の族1〜5の対応表を承認。族1の処遇は[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)で2026-11-27に確定。2026-11-29〜12-02：族2の82件、族3の35件、族4のうち37件の処遇を決めた。族4の618件と族5は①-保留（B-03）。2026-12-06：族4の台帳の外の8件のRV06・RV08の処遇を決めた（NS01§12。RV12の部分は①-保留）。族4で全部が①-保留のものは610件になった。2026-12-07：族4の台帳の外の54件の処遇を決めた（RV12の審査§4.1）。族4で全部が①-保留のものは556件になった。同じ日：族4の台帳の外の466件の処遇を決めた（RV12の審査§4.2）。族4で全部が①-保留のものは90件になった。2026-12-10：族4の残りの90件と、36件のRV12の部分の処遇を決めた（RV12の審査§4.8）。族4に①-保留のものは、なくなった。族5は①-保留のままである。切替の実装・測定とbuild変更は行っていない。AP05全体の承認ではないため、チェックは付けない）
- [x] AP06：公開版・最終検証・品質／公開審査。（2026-12-18：ユーザーが1.18.0をnpmに公開し、npmの値が検証した配布物と一致したので、チェックを付けた。本節の末尾の項の追記）

### 4つのチェック欄の突き合わせ（2026-12-16承認）

2026-12-16、ユーザーが、AP01・AP03・AP04・AP05のチェック欄の判定表をおすすめ案で承認した。材料は、読むだけの突き合わせである（HEAD `2676b5b`）。[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§9の「取り込みの前に決めること」の論点8は、4つの欄を空のまま残し、AP06で見るとしていた。この承認で、AP01だけを前倒しにし、ほかの3つは、チェックを付ける時を決めた。

| 欄 | 済んだこと | 足りないこと |
|---|---|---|
| AP01 | 772件の処遇。条件付きの削除と、移行の証拠の確かめ（`mu3`、`sm1`、`sp2`。対応表§9）。将来の回復条件と、RV06〜RV11の制限の文 | 制限の文をCHANGELOGに載せること（AP06） |
| AP03 | C02〜C07の方針の採用と、mainへの実装。SL10とSL17は `sp2` で合格 | 下の表の入力の試験 |
| AP04 | ED02・ED03・ED06の結果差の受容と、3つの定めの確かめ（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§10） | 受容の条件のうち、READMEに結果差を書くこと。CHANGELOGの文は、公開の時に見直す |
| AP05 | 全部の処遇、切替、確かめ1・確かめ2、223件のMacでの確かめ（`ha1`）、mainへの取り込み | 公開する版での、正式のAP05候補検証 |

AP03で、試験が見つからなかった入力（`tests/review/` の `private-composition` と `private-composition-ack`、検査器のSL10・SL17を読んだ範囲）：

| 入力 | 採用した仕様 |
|---|---|
| prototypeがnullのoptions | 受け付ける |
| 同じ名前の値を、自分とprototypeの両方に持つoptions | 自分の値だけを使う |
| 自分のsymbolキー | 拒否 |
| accessorとして置いた `synthetic_io` | 読まずに拒否 |
| 無効化したProxyと、触ると例外を投げるProxy | 触る前に拒否 |
| `synthetic_io` と、ほかの不正の組み合わせ（中止済みのsignal、不正なsnapshotや入力） | `invalid_input` を優先して拒否 |

mainのソースを読む限り、どれも仕様どおりに動く見込みである（作業側の読み）。動かした証拠はない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | AP01 | 案A。今チェックを付け、残りはAP06と注記する |
| 2 | AP03の足りない試験 | 案A。上の表の入力の試験を足す。`src` は変えない |
| 3 | AP03のチェック | 案A。足した試験が合格した時に付ける |
| 4 | AP04 | 案A。CHANGELOGとREADMEの文が入った時に付ける |
| 5 | AP05 | 案A。正式のAP05候補検証に合格した時に付ける |
| 6 | Linuxでの223件の結果 | 案A。AP05の条件に入れず、公開の前の条件（AP06）にする |
| 7 | 専用build（BG03・BG04） | 案A。4つの欄の条件にしない |

- チェックを付けても、旧い保証が回復したとは言わない。受け入れた保証低下と、記録した残差は、そのまま残る。外部利用はUnknownのままである。
- RV12の審査には、release notesの制限の文が見つからなかった。要るかどうかは、AP06で文をまとめる時に決める。
- この承認で、足す試験の中身と実施、CHANGELOGとREADMEの文、版の番号、正式のAP05候補検証の実施、公開、pushは、決まらない。

2026-12-16の追記（AP03の足りない試験と、チェック）：2026-12-16、ユーザーが、AP03の足りない試験の票をおすすめ案で承認した。[新しいファイル](../tests/review/private-composition-options.test.ts)に15件を書き（`4a42165`）、上の表の入力を確かめた。`src` と、元の試験は変えていない。

| 入力 | 件数 | 確かめたこと |
|---|---|---|
| prototypeがnullのoptions | 2 | 正常に終わる。自分の `signal` と、下げた期限が効く |
| 同じ名前の値を、自分とprototypeの両方に持つoptions | 1 | 自分の値が効き、prototypeのgetterは0回 |
| 自分のsymbolキー（列挙できるもの、できないもの） | 2 | `invalid_input` |
| accessorの `synthetic_io`（列挙できるgetter、できないgetter、setterだけ） | 3 | `invalid_input`。getterとsetterは0回 |
| 外側のProxy（素通し、無効化済み、触ると例外を投げるもの） | 3 | `invalid_input`。例外を投げるもののtrapは0回 |
| `synthetic_io` と、ほかの不正の組み合わせ（中止済みのsignal、例外を投げるprovider、使えない認証方式のsnapshot、読まれた回数を数えるinput） | 4 | 単独の時の結果が、`synthetic_io` があると `invalid_input` に変わる。providerとinputは0回 |

- 拒否は、どれも同期の `BoundedReadError` で、timerは残らず、続く正常な呼び出しが通った。
- Mac（Node 24.18.0）で1回ずつ動かした。新しいファイルは合格、lintはerrorが0（警告は、前と同じ374件）。試験の全体は360ファイル・18,686件の全部が合格し、元の18,671件の名前は `im1` と一致した。この確かめの記録は、HDDには置いていない。
- 限界：変異での確かめは、行っていない。組み合わせの4件のほかは、壊したソースで落ちることまでは示さない。形が不正なsnapshotは、単独でも `invalid_input` で、どちらが先に拒否したかを結果から見分けられないので、認証方式の例で代えた。
- `synthetic_io` を受け付けなくなったことの外部への影響は、Unknownのままである。告知の文は、AP06で見直す。
- この追記で、AP04・AP05・AP06、公開、pushは、決まらない。

2026-12-16の追記（AP04のチェック）：2026-12-16、ユーザーが、次の版を1.18.0とし、CHANGELOGとREADMEの文案を承認した。文は、`eadf4e7` でmainに入れた。ED02・ED03・ED06の結果差は、両方に書いてある。上の論点4の条件を満たしたので、AP04のチェックを付けた。中身は、[リリース1.18.0の記録](BEST_PRACTICE_RELEASE_1_18_0_RECORD.md)にある。

- 守る3つの定め（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§10）は、そのまま残る。外部利用は、Unknownのままである。
- この追記で、AP05・AP06、公開、pushは、決まらない。

2026-12-16の追記（AP05のチェック）：2026-12-16、候補 `709031a`（1.18.0）で、正式のAP05候補検証を1回動かした。ユーザーが、結果を見て合格と判断した。上の論点5の条件を満たしたので、AP05のチェックを付けた。中身は、[リリース1.18.0の記録](BEST_PRACTICE_RELEASE_1_18_0_RECORD.md)§7にある。

- Linuxでの223件の結果は、上の論点6のとおり、公開の前の条件（AP06）に残る。
- 配布物に入るファイルを変えたら、検証をやり直す。旧い保証が回復したという意味ではない。
- この追記で、AP06、公開、pushは、決まらない。

2026-12-17の追記（AP05のチェックを外した）：チェックの条件は、公開する版での合格である。`709031a` は、Brazil対応を足すため公開しないので、条件を満たさなくなった。`709031a` の検証の結果と記録は、そのまま残る。新しい候補での検証の票は、[リリース1.18.0の記録](BEST_PRACTICE_RELEASE_1_18_0_RECORD.md)§14にある。この追記で、新しい候補の合否、AP06、公開、pushは、決まらない。

2026-12-18の追記（AP05のチェックを付け直した）：2026-12-18、候補 `12a2969`（1.18.0、Brazil対応を含む）で、正式のAP05候補検証を1回動かした。ユーザーが、結果を見て合格と判断した。チェックの条件を満たしたので、付け直した。中身は、[リリース1.18.0の記録](BEST_PRACTICE_RELEASE_1_18_0_RECORD.md)§15の追記にある。配布物に入るファイルを変えたら、検証をやり直す。この追記で、AP06、公開、pushは、決まらない。

2026-12-18の追記（AP06のチェック）：2026-12-18、ユーザーが、検証した配布物をnpmに1.18.0として公開した。npmの `latest`、ファイルの数、ハッシュは、検証した配布物と一致した。チェックの条件（[リリース1.18.0の記録](BEST_PRACTICE_RELEASE_1_18_0_RECORD.md)§16の論点9）を満たしたので、チェックを付けた。中身は、同じ記録の§16の2つ目の追記にある。Linuxでの223件（上の論点6）は、公開の前のCIで、試験の全体（18,710件）が3つのjobとも合格した中に含まれる。この回は、223件だけを数え直してはいない。旧い保証が回復したという意味ではなく、外部利用は、Unknownのままである。

## 7 今回の検証範囲

### 限定公開方針の採用とAP01文書化（2026-11-18）

[AP01詳細draft-0.1](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)でRV06〜11を非提供の6群へ対応付け、元case・未代替assertionと将来回復条件、維持する通常経路、AP01〜06の未承認権限を分けた。今回の決定は公開方針だけである。保証低下・旧試験の処遇・撤去・設定変更・公開は承認せず、過去の静的分類・実行結果は更新しない。MDのみの変更で、試験再実行・build／pack・実接続・Pushは行わない。以下の2026-11-16の「未承認」は当時の記録として残す。

### B-03の詳細化（2026-11-16）

[compiled移行・import分離・故障条件表draft-0.1](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)へ、RV12／14のpure／injected／bridge分離、P/U/D/I/Hのartifact、旧UN62条件の24群とfixture切替条件を分離した。同一processの非干渉を別process成功で代替せず、bridge分岐・専用build・child終了枠は未解決／未承認のgateとして保持する。AP01〜06の承認、実装・旧試験置換・撤去・試験再実行・公開は行っていない。

同日後続の[BG01限定実装](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md#10-bg01限定実装併存検証2026-11-16)で、friendを取得しない純粋state／43scenario入口を併存追加した。[検証記録](E2E_BEST_PRACTICE_NATIVE_DIAGNOSTIC_PURE_BG01_2026-11-16.md)は合成105件・新旧純粋compiled・梱包dry-runを扱う。RV12全体・RV14の専用artifact・Pのprivate保証を回復済みとはせず、AP01〜06と旧入口／試験を保持する。

### 先行レビューの静的確認（5348e38時点）

現HEADの通常client／adapter／source生成、composition省略時とfake branch、通常Permit・C方式・canonical会計の試験本文を読み、台帳の責務先を静的に振り分けた。source名検索はsrc／binの直接参照確認で、配布物全閉包・外部利用者・実行到達性の完全証明ではない。3文書のローカルリンク511件・表24個、本書43行ID（EV5／RV14／MP18／AP6）、元台帳228行への範囲分割が重複・欠落0、未承認6項目・差分空白を確認した。通常adapter／wrapperのsource構築が第3引数なしで、adapterがcomposition入口を呼ばないことも静的構文／参照で照合した。製品codeの実行・試験再実行・build・梱包・依存導入・通信は行わない。実行同等性・成功件数・回復完了・撤去済みという新たな実績は追加しない。
