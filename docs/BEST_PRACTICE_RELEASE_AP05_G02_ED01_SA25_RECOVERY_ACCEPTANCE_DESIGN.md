# AP05 G02：ED01／SA-25の回復先行案・受入条件

Version: release-ap05-g02-ed01-sa25-recovery-acceptance-draft-0.10 / Date: 2026-11-20。

Status: **設計のみ。ED01の処遇は本書の回復先行案で承認済み（2026-11-21）。2026-11-26の個別再審査で、正式のAP05候補検証とAP05の方針案Aの文言の承認を条件に処遇を確定した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§8。回復の認定ではない）。G02は2026-11-27に充足し（G02§5）、同日に正式のAP05候補検証の系列 `f1` を動かした（照会は合格）。候補は `9ad7d6d`（G03§21）、tarballのSHA-256は `4d2b3e5d…`（G03§26）。数値・観測手段・保全方式・保全先はG04§26〜§31で承認した。** 静的照合基準 `05a0abf` は文書・現行source／旧testの読取り用で、製品候補ではない。 PΔの変異artifactの実行の条件は、2026-11-26に方針案Aの文言へ改めた（[候補の入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)§7。正式のAP05候補検証から適用）。 2026-11-27、正式のAP05候補検証の系列 `f1`（照会は合格）で、[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)のED01の確定の条件を満たし、処遇を確定した（個別承認票§9）。回復の認定ではない。 同日、回復は候補では成り立たないと判定した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§11。旧の位置の保証は保証低下として受け入れ、合格の行を別の保証として認定。処遇は回復先行案のまま）。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`67b48a9`（修正時のHEADは`67b48a9`）。Statusに足した回復の判定の文が、2026-11-26の個別再審査の文より前に入り、日付の順になっていなかったため、2026-11-27の確定の文の後に移した。§4の太字の「ED01の回復は未確認（回復先行案の承認のみ）、G02は未充足、SL01は起動0」が今の状態と食い違っていたため、§4の末尾に2026-11-27の追記を足した（本文は変えていない）。

draft-0.9の決裁記録：記録時のHEADは`99901ad`。2026-11-27、個別承認票§11の回復の判定を、Statusの「回復は未確認」に書いた。過去の決裁記録と本文は変えていない。

draft-0.8のレビュー修正：レビュー修正の基準HEADは`5f55ee0`（修正時のHEADは`5f55ee0`）。Statusの「G02は未充足、SL01は起動0。候補revision・digestは未確定。数値・観測手段・保全方式・保全先は未承認」が、同じStatusの2026-11-27の確定の文と食い違っていたため、今の状態（G02の充足、`f1`、候補とtarballのSHA-256、G04§26〜§31の承認）に直した。過去の決裁記録と本文は変えていない。

draft-0.7の決裁記録：記録時のHEADは`676b2e3`。2026-11-27、ED01の処遇を、正式のAP05候補検証の系列 `f1` で確定の条件を満たしたとして確定したため（個別承認票§9）、Statusに記録した。本文は変えていない。

draft-0.6の決裁記録：記録時のHEADは`9baa889`。2026-11-26、ユーザーがAP05の方針案Aの文言（おすすめ案。論点1〜4とも案A）を承認したため、末尾に追記し、Statusを改めた。受入条件と停止条件の本文は変更していない。

draft-0.5の決裁記録：記録時のHEADは`0773f3b`。2026-11-26、ユーザーがED01の再審査票を承認した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§8）ため、Statusを改め、§4の末尾に追記した。受入条件・固定境界・受渡し欄と、§2〜§4の条件と停止条件の文言は変更していない。

draft-0.4のレビュー修正：レビュー修正の基準HEADは`ef3906b`（修正時のHEADは`ef3906b`）。末尾の追記が、後の承認で受入れの条件が変わったように読めた（承認されたのは事前実行で動かすことまで）ため、2026-11-25のユーザーの承認により、追記の文を改めた。受入れの条件の本文（§1〜§4）は変更していない。

draft-0.3の決裁記録：記録時のHEADは`3005e44`。2026-11-25、ユーザーの承認により、PΔの「変異したartifactを実行しない」が後の承認で変わったことを、末尾に追記した。受入れの条件の本文（§1〜§4）は変更していない。

draft-0.2の決裁記録：記録時のHEADは`1358b0e`。2026-11-21、ユーザーがED01の処遇を本書の回復先行案とすることを承認した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§3）。Statusと§4末尾の停止条件の表現を更新した。受入条件・固定境界・受渡し欄と、再審査の条件は変更していない。

[ED01〜07個別処遇案・承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)のED01だけを対象とする。[G02旧assertion・回復条件](BEST_PRACTICE_RELEASE_AP05_G02_OLD_ASSERTION_RECOVERY_DESIGN.md)と[AP01残差台帳 A1-X01](BEST_PRACTICE_RELEASE_AP01_INDIVIDUAL_APPROVAL_RESIDUAL_LEDGER.md)の元保証を保持し、[G01のED01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)と[AP02範囲基準](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)のS02・通常K04／K02に結ぶ。`53eff59` の[C07-B採用記録](BEST_PRACTICE_RELEASE_AP03_C05_C07_COMPATIBILITY_DECISION_DESIGN.md)と[C06採用記録](BEST_PRACTICE_RELEASE_AP03_C02_C04_C06_COMPATIBILITY_REVIEW.md)は仕様根拠で、撤去・個別処遇・実行の許可ではない。旧caseの正規分類は未対応のまま。

通常経路・旧試験／fixture・期待値・故障位置を維持する。通常経路未切替、正式発行口・C実行入口／body起動閉鎖、全体受付無効、Unknown・VM／監視／telemetry調査保留、元期限・既定並列度を維持する。今回は本MDのみ。実装・実測・試験実行・build／梱包／展開・実接続・実通信・設定変更・公開・コミット・Pushは行わない。

## 1 旧SA-25：同じ既存sessionでの四つの直接assertion

[元SA-25](../tests/review/source-status-binding.test.ts)の `cannot attach a private status consumer to an existing session with a guessed key` は、通常の `new BoundedReadSession(snapshot())` で作った実session `s` を次の2呼出しに使う。直接claimに渡す空objectのkeyと、constructorのcreation内の空objectのkeyは別リテラル。同一の正規keyを再利用する試験ではない。

| 観測 | 元の注入位置と期待値 | 観測の限界 |
|---|---|---|
| 旧claim拒否 | `claimPrivateCompositionSource(s, {}, {} as never)` を直接呼び、戻り値が厳密に `false` | import失敗、名前不在、別rootでの入力拒否ではない。第3引数の空objectは直接呼出し用のsource代用品 |
| 同期拒否 | 同じ `s`・正規にparseした入力・推測 `key` 付きの旧creationを `new BoundedUpdateSetSource` に渡し、その呼出し自体が同期に `invalid_input` を含むerrorをthrow | 元は `.toThrow('invalid_input')`。`code` fieldの厳密比較やPromise拒否を検査したものではない |
| capture未呼出し | 同じcreationの `capture` はspyで、throw後に未呼出しを確認 | `check`／`take`／`takeStatus` の回数は直接assertしない。`403`／`cancelled` は `takeStatus` の合成戻り値で、受信・cleanup確認の証拠ではない |
| requests=0 | 同じ `s` の `s.stats().requests` が `0` | 観測はsession会計のrequest数。別途の通信spy、受信／payload費目、全状態不変・無割当て、`finally` の `s.close()` の完了は直接assertしていない |

静的な停止位置も分ける。[session](../src/servicenow/bounded-read.ts)の `sourceConstructionClaim` は通常生成した `s` にprivate composition keyがないため、`#compositionSource` 代入前に `false`。[source constructor](../src/review/bounded-source.ts)は `#session` 代入後、truthyなcreationの `key` を使った旧claimで拒否し、callback採用・captureへ進まない。これはソース上の順序で、四つの直接assertionを増やすものではない。ED04のcreation内key variantと拒否後会計、ED05の成功static設置、ED06の後段bindをSA-25に混ぜない。

## 2 旧保証・候補の拒否／不在・通常の正対照を分離する（未実施）

| 対照 | 固定する対象 | 将来の受入条件と代用不可 |
|---|---|---|
| H：旧SA-25を保持 | 元実class・旧入口を含む基準と元test。通常生成の同じ `s`、各推測key、元の注入位置を固定し、候補配布物の結果と分ける | 四つの直接assertionすべてを元位置で確認する。旧claimが既にないP、型検査だけ、試験stubによる拒否、[DR-20](BEST_PRACTICE_ABORT_SCOPE_OLD_CASE_CROSSWALK_B02_DESIGN.md#n-dr-20)の別root拒否で代用しない。[FX03／04の試験分離設計](BEST_PRACTICE_RELEASE_AP05_PK02_FX03_FX04_VERIFICATION_SPLIT_DESIGN.md)の旧compiled対照もSA-25の四点を収録していない |
| P0：候補JSで旧creationを拒否 | 正常にloadできる候補の通常module・実class。同じ候補由来の通常生成sessionと正規入力に、第3引数として旧creationを渡す（SL17） | C07-Bどおり、creationの中身を読む前に同期 `BoundedReadError`（`code=invalid_input`）。想定した拒否位置、capture未呼出し、同session `requests=0` を別々に確かめる。引数評価・class field初期化・割当てが0とはしない。候補の拒否理由一致を旧claimの `false` と同一視しない |
| P0：候補から外部採用辺を除く | S02の旧claim／登録、creationとcallbackへの到達、C06の宣言・JSの公開境界。P+と同じ未変更候補 | 通常moduleのloadを正対照とし、旧named／namespace、別名・再export・deep import／転送から到達しないことを確認する。専用宣言・出力JS／両map・残留登録も別欄。廃止対象module自体の解決失敗と、残すmoduleの旧名不在を分ける。名前検索だけ・依存欠落・未解決の動的辺は不在成功にしない |
| P+：K04／同owner初期結合 | 省略時の `prepareNewReviewComposition` から通常2引数で作るsource。SL08のpre-I/O対照 | 同session／snapshot／core／lease／owner・同じsourceの初期結合と会計接続を確認。通常同期 `constructor_bound`／`initial_source: bound`、auth=false／ready世代0、C/G/P=0、予約返却・固定close、dispatch unavailable・正式発行無効を維持。後段Permitの正対照ではない |
| P+：K02／通常matchedのPermit | K04とは独立の通常2引数sourceと同session。通常経路に合成応答だけを供給し、SL09で観測する案 | 通常 `readParent` → `resolveRelease` → legacy判定でmatched → 同sourceのPermit／snapshot／portを正規 `bindReviewReleaseSource` で同session／ownerの現readyへ結合。同じPermitで通常の後続metadataを通す。summary・同値copy・no-op bindは不可。K04のrequests=0を合成取得を伴うこの対照には求めない。正式発行口の許可ではない |

## 3 通常経路の同一性と候補の判定境界

- **初期結合の順序。** `#openComposition` の通常sourceから、同handle／snapshot／leaseで transport claim → `bindInitialSource` → `claimStatusBinding` → 同coreの `takeBootstrapAccounting`／`connectAccounting` → constructionの `bindSource` を通す。[lifecycleの前段](../src/servicenow/review-evidence-lifecycle.ts)は同source・未ready・空の予算状態を検査する。[現行compiled通常準備](../tests/review/fixtures/compiled-canonical-session.mjs)のsummaryは正対照の一部で、単独では参照同一性を証明しない。現行コードは `new BoundedUpdateSetSource(this,input,creation)` と書くため、省略laneでも将来は内部呼出しを2引数にすることを確認する。変更済みとはしない。
- **後段の通常Permit。** matchedで作られる同sourceのprivate Permitと固定release snapshot／portを `releasePortFor` で照合し、lifecycleは同snapshot／leaseと現在のreadyを使って受理する。[通常source結合試験](../tests/review/source-release-binding.test.ts)は既存の合成入力で `prepared_only` と同Permitのmetadata継続を確認する静的参照。K04で残す `claimStatusBinding` は初期結合・会計用で、外部status consumerの旧claimにも、通常Permitの発行にも当たらない。
- **C07の互換対照は別入力。** [固定slot／変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)のSL10では、宣言上の通常2引数とJSだけで許容する「第3引数そのものが明示 `undefined`」を別に確認する。`{key: undefined}` やSA-25の `{key: {}}` を同じ扱いにしない。第3の他値と4引数以上はSL17内でも別入力。PΔを追加する場合は別承認後、固定した一変異と検査理由の構造対照とし、変異artifactを実行しない。本MDでslot・変異・観測手段は追加確定しない。

## 4 再審査に渡す証拠・責務と停止条件

- Hの四観測と停止位置、P0の同期理由・未呼出し・会計と外部採用辺の照合、P+のK04／K02をそれぞれ独立に記録する。残す通常moduleとartifactの由来、段階別pinを[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)へ、slot／attempt別の終了四軸・未確認時の保全責務を[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)へ結ぶ。実参照を照合した結果を保持し、参照の生値、Permit・lease・認証情報を記録へ出さない。照合のための新friend・公開getter・代替旧入口は作らない。
- source／session ownerはS02の旧claim拒否境界と通常K02、登録owner・会計ownerはK04の初期参照と同core、配布審査側はC06と未解決到達辺、旧試験担当はHの四観測と注入位置を引き受ける。人の担当・期限は未割当。ED01の処遇、保証低下の受容、AP02実装／friend撤去、候補検証、旧試験切替、公開は個別の承認事項。本MDはどれも承認しない。
- Hの四点、P+の同一性、P0の拒否／不在、または対応する終了・pin・承認が欠ければ、未確認はUnknownとして審査保留。候補PがC07-B・C06を満たしても、撤去後に同じ旧claimを呼んで `false` を観測する保証は候補に移っていない。この残差を不在で埋めず、同位置の保証が必要なら回復先を示すまで保留する。**ED01の回復は未確認（回復先行案の承認のみ）、G02は未充足、SL01は起動0**とする。

追記（2026-11-25、ユーザーの承認。条件の本文は書き換えない）：PΔで変異したartifactを実行しないという条件について、後の承認（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§8・§12・§13）により、**事前実行では**、通信のない隔離コンテナの中で、この条件と違う形（SL23の行は変異したmoduleのload（関数は呼ばない）、SL12・SL17の行は変異したコードの実行）で動かした（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6のu）。受入れの条件と、AP05候補検証での扱いを変える承認ではない（AP05候補検証での扱いは[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6の「変異したartifactの実行とAP05の条件」）。

追記（2026-11-26、ユーザーの承認。条件の本文は書き換えない）：ED01の個別再審査（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§8）では、§4の「Hの四点、P+の同一性、P0の拒否／不在、または対応する終了・pin・承認が欠ければ、未確認はUnknownとして審査保留」に当たる部分的な点（s：K04の参照の同一性はsourceの照合だけ、x：K04の `auth=false` はSL08のsummaryでは見ていない、af：K02のportとownerの照合はsourceの照合だけ、t：別名・再export・動的な辺、y：named・deep import）を、個別承認票§8の論点3により部分的な点として受け入れた。tは§2の「名前検索だけ・依存欠落・未解決の動的辺は不在成功にしない」にも近いが、SL23は名前による到達のほかに、namespace、pathでのload、行き先の分からない動的import 0件まで見ていて、名前検索だけではない。§4の「この残差を不在で埋めず、同位置の保証が必要なら回復先を示すまで保留する」については、旧claimが `false` を返す保証を不在で埋めたとせず、回復していない点として、同じ位置の保証は要らないと判断して保証低下として受け入れた（推測keyで既存のsessionにconsumerを付ける経路も、claimの呼出し元も、候補にない）。そのうえで、正式のAP05候補検証とAP05の方針案Aの文言の承認を条件に処遇を確定した。§2〜§4の文言は変えていない。正式のAP05候補検証も同じ検査器を使い、同じ限界を持ち越す。

追記（2026-11-26、ユーザーの承認。条件の本文は書き換えない）：AP05の方針案Aの文言を承認し、[候補の入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)§7に定めた。AP05候補検証では、この文書の「変異artifactを実行しない」は、その節の条件（通信のない隔離コンテナの中に限り、変異artifactをload・実行してよい。結果は検査器の感度の証拠にだけ使う）の中で動かすことに読み替える。2026-11-25の追記のとおり、これまでの事前実行は、これまでの承認のまま記録に残す。

追記（2026-11-27）：上の「ED01の回復は未確認（回復先行案の承認のみ）、G02は未充足、SL01は起動0」は、その時点の記述である。G02は2026-11-27に充足し（G02§5）、同日に正式のAP05候補検証の系列 `f1` を動かした（照会は合格）。ED01の処遇は同日に確定し（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§9）、回復は候補では成り立たないと判定した（個別承認票§11）。
