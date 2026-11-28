# AP05 G02：ED01〜07の旧assertion・未代替保証・回復条件

Version: release-ap05-g02-old-assertion-recovery-draft-0.24 / Date: 2026-11-20。
Status: **静的整理と充足の記録。G02は2026-11-27に充足とした（§5。入場と実行は別の承認）。段階AではSL01〜SL04を事前固定として実行済み（2026-11-21、ユーザーの指示。G01・G02は未充足のまま）。P+とP0（15本）とPΔの37行を2026-11-22に事前実行として動かし、P+とP0はすべて合格、PΔはすべてで意図した失敗を検出した（SL12を直した検査器`35356d7`での系列p4・pd3・pd4。G03§9）。SL22は、2026-11-27に正式のAP05候補検証の系列 `f1` の最後で動かした（G03§26）。候補の指定は段階Aの`7ea1102`（今の候補は段階 `full` の `9ad7d6d`。G03§21）、tarballのSHA-256は固定済み（G03§6）。G03・G04の段階Aの値は承認済み。** 読取り基準 `ef6be90` は文書・旧test照合用で、製品候補ではない。 2026-11-27、7件の処遇を、正式のAP05候補検証の系列 `f1` で確定の条件を満たしたとして確定した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§9）。

draft-0.24の決裁記録：記録時のHEADは`dac1938`。2026-11-28、ユーザーがファイルの単位の分け方の判定表をおすすめ案で承認したため、§6の末尾に分け方と、レビューを終えた実行スクリプト・数えるスクリプトのSHA-256を記録した。§6の論点1〜8と固定物の論点1〜10、過去の記録は変えていない。

draft-0.23のレビュー修正：レビュー修正の基準HEADは`4673ea0`（修正時のHEADは`4673ea0`）。§6の「固定物」の「258ファイル・12,437件で約35〜44秒」は、258ファイルの回（約35.5秒）と、同日の257ファイルの回（約35.8〜44.3秒）を混ぜていたため、分けて書いた。論点8の記録先は日付まで固定していたため、G03§23の形にそろえて `<実行日>-m<番号>`（1回目は `m1`）とした。論点4に、全体の通常の枠55分の内訳を書き添えた。どれも直前のコミットで足したもので、承認した値は変えていない。

draft-0.22の決裁記録：記録時のHEADは`4122a81`。2026-11-28、ユーザーが旧試験の失敗の実測の固定物の票をおすすめ案で承認したため、§6の末尾に「固定物」を加えた。§6の論点1〜8と、過去の記録は変えていない。

draft-0.21のレビュー修正：レビュー修正の基準HEADは`e259338`（修正時のHEADは`e259338`）。§6の静的な確かめの「49ファイル（試験のファイル27、fixture 20、PK01・PK03の2つ）」は、候補にも残っている通常のAPIの `prepareNewReviewComposition` を、撤去した名前として探した数だった。撤去した10の名前だけで探し直して47ファイル（26・19・2）に直し、探した名前を書いた。あわせて、「試験の全体を動かした記録はない」は確かめた範囲を超えていたため、旧試験の経路の記録（`32a24ae-20261121`・`-r2`）に限った。承認した論点と、ほかの記録は変えていない。

draft-0.20の決裁記録：記録時のHEADは`2c5bb42`。2026-11-28、ユーザーが旧試験の失敗の実測の判定表をおすすめ案で承認したため、§5の論点7の例外としての測定の承認を§6に記録した。§5の論点7と、過去の記録は変えていない。

draft-0.19のレビュー修正：レビュー修正の基準HEADは`066a700`（修正時のHEADは`066a700`）。Statusの「候補の指定は段階Aの`7ea1102`」は、段階Aの指定の記録としては正しいが、今の候補（段階 `full` の `9ad7d6d`）を書いていなかったため、今の候補を書き添えた。あわせて、同じStatusの「SL22は起動0」が、G02の充足と `f1` の後の今の状態と食い違っていたため、`f1` で動かしたことに直した。過去の記録は変えていない。

draft-0.18のレビュー修正：レビュー修正の基準HEADは`67b48a9`（修正時のHEADは`67b48a9`）。冒頭の「保証低下の受容は未承認」が、同じ文の前の回復の判定と、§3の「旧の位置の保証は保証低下として受け入れている」と食い違っていたため、7件とも個別承認票§7・§8の再審査で受け入れたことに直した。あわせて、§3の回復の判定の項に、回復先行案の4件に「旧経路を非提供にする場合」の定めを当てる理由（候補が旧の経路を提供しないこと）を書き添えた。過去の記録は変えていない。

draft-0.17の決裁記録：記録時のHEADは`99901ad`。2026-11-27、ユーザーが回復の認定の判定表をおすすめ案で承認したため、ED01・04・05・07の回復の判定を§3に記録し、冒頭と§2の「回復と、ED02・ED03・ED06の分離は未確認」（2か所）を今の状態に直した。過去の記録は変えていない。

draft-0.16の決裁記録：記録時のHEADは`27a7361`。2026-11-27、AP04のうちED02・ED03・ED06の結果差の受容（個別承認票§10）を、§5の末尾に記録した。§5の論点8と、過去の記録は変えていない。

draft-0.15の決裁記録：記録時のHEADは`676b2e3`。2026-11-27、7件の処遇の確定（個別承認票§9）を、§5の末尾、冒頭と§2の処遇の記述（「7件とも条件付きで確定」の2か所）、Statusに記録した。

draft-0.14のレビュー修正：レビュー修正の基準HEADは`aefaebe`（修正時のHEADは`aefaebe`）。§5の許可範囲の禁止の「npmのレジストリ以外への通信」について、名前の解決（DNS）をレジストリへの通信に付随するものとして数えない読み方がG04§28にだけあったため、§5の禁止の欄からG04§28を参照するようにした。禁止の範囲は変えていない。

draft-0.13の決裁記録：記録時のHEADは`9ac7fca`。2026-11-27、ユーザーがG01・G02の充足の票をおすすめ案で承認したため、処遇・AP05候補検証の許可範囲・旧試験・AP04・承認者とG02の充足を§5に記録し、§3とStatusを更新した。あわせて、冒頭と§2の処遇の記述を、ED03の変更（2026-11-23）を含む今の処遇に改めた（論点10）。

draft-0.12の決裁記録：記録時のHEADは`35356d7`。2026-11-22、ユーザーの承認でSL12を直した検査器（`35356d7`）により、P+とP0、PΔの37行を事前実行として動かし直し、すべて合格・検出したため、今の状態を書いた箇所の「P+とP0……PΔも先の33行……残りの4行とSL22は起動0」を改めた。その他の記述は変更していない。

draft-0.11の決裁記録：記録時のHEADは`fbaed8a`。2026-11-22、ユーザーの指示でPΔの先の33行を段階Aの事前実行として動かし、33行すべてで意図した失敗を検出したため、今の状態を書いた箇所の「PΔ以降は起動0」を改めた。その他の記述は変更していない。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`d2cff27`（修正時のHEADは`d2cff27`）。Statusと本文の今の状態を書いた箇所に「P+以降は起動0」が残っていたため、2026-11-22のP+とP0の事前実行の結果（15本すべて合格。G01・G02は未充足のままで、AP05の候補検証の入場ではない）に改めた。その他の記述は変更していない。

draft-0.9の決裁記録：記録時のHEADは`0b584df`。2026-11-22、ユーザーがED06の処遇を回復先行案から非提供案へ変更することを承認した。候補で負対照（登録結合だけの欠失）を作る適格な方式が見つからず、[対照がない場合の処遇審査](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_NO_CONTROL_DISPOSITION_REVIEW_DESIGN.md)の案③（個別の非提供）を選んだ。冒頭の段落と§2の処遇の記載を更新した。各EDの旧assertion・未代替保証・回復条件は変更していない。

draft-0.8のレビュー修正：レビュー修正の基準HEADは`64e72b0`（修正時のHEADは`64e72b0`）。draft-0.7の決裁記録は「SL01は起動0」を改めたことだけを書いていたが、実際にはStatusの「候補revision・digestは未確定。数値・観測手段・保全方式・保全先は未承認」も、候補の指定（段階Aの`7ea1102`）・tarballのSHA-256の固定・G03・G04の段階Aの値の承認に合わせて改めていたため、そのことをここに記録する。本文は変更していない。

draft-0.7の決裁記録：記録時のHEADは`4d7ba89`。2026-11-21、ユーザーの指示で段階AのSL01〜SL04を実行した。G03§2ではSL01の入口に「G01／G02の審査と許可」を求めているが、G01・G02は未充足のままで、実行はユーザーの指示による事前固定として承認された（AP05の候補検証の入場ではない）。今の状態を書いた箇所の「SL01は起動0」を、この事実に合わせて改めた。他の記載は変更していない。

draft-0.6の決裁記録：記録時のHEADは`1358b0e`。2026-11-21、ユーザーがED01・ED03・ED04・ED05・ED07の処遇を回復先行案、ED02の処遇を非提供案とすることを承認した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§3）。冒頭の段落と§2の本文・末尾の処遇の記載を更新した。各EDの旧assertion・未代替保証・回復条件は変更していない。

draft-0.5のレビュー修正：レビュー修正の基準HEADは`1a2e1d0`（修正時のHEADは`1a2e1d0`）。draft-0.4で§2末尾だけを改め、冒頭の段落と§2本文に「個別処遇は未選択」が残っていたため、ED06の承認を反映した。3つの承認の分離と各行の回復条件は変更していない。

draft-0.4のレビュー修正：レビュー修正の基準HEADは`7eadf37`（修正時のHEADは`7eadf37`）。`7eadf37`でED06の処遇を回復先行案として承認した記録に合わせ、§2末尾の「いずれも処遇は未選択・未承認」を現状に改めた。3つの承認の分離と各行の回復条件は変更していない。

draft-0.3のレビュー修正：レビュー修正の基準HEADは`781c9b6`（修正時のHEADは`32a24ae`）。`99066f7`〜`781c9b6`で追加されたED01〜07の個別処遇案・承認票と横断審査表へ、本書を含むコミット済みのAP05文書から到達できなかったため、§2末尾に両文書への参照を加えた。冒頭の「先行AP03の未コミット差分5ファイル」は `53eff59` でコミットされたため、その旨に改めた。これに伴い§4のローカル参照数を22とし、数の時点を更新した。各ED行・判定は変更していない。

draft-0.2のレビュー修正：レビュー修正の基準HEADは`7162f0c`（修正時のHEADは`7162f0c`）。AP01残差台帳への参照がA1-P01〜09で、§2の承認分離に対応する「A1-P10 他AP」（AP02撤去・AP03互換・AP04結果差・AP05旧試験・AP06公開への影響は別承認）を落としていたため、A1-P01〜10とした。§4に静的確認を追加し、候補入場設計draft-0.3から本書への参照を加えた。各ED行・判定は変更していない。

[AP05候補入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)のAP5-G02を、[G01の仕様根拠・到達辺照合](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)と[AP01残差台帳](BEST_PRACTICE_RELEASE_AP01_INDIVIDUAL_APPROVAL_RESIDUAL_LEDGER.md)のA1-I02、A1-X01〜03、A1-R02／05、A1-P01〜10に結ぶ。ED01〜07は既存の入口7件。正規分類は全件未対応。個別処遇はED02・ED03・ED06が非提供案、他の4件が回復先行案で承認済み（ED06は2026-11-22、ED03は2026-11-23に回復先行案から変更。7件とも条件付きで確定し、2026-11-27に正式のAP05候補検証で確定。ED02・ED03・ED06の分離は未確認。ED01・04・05・07の回復は、2026-11-27に候補では成り立たないと判定（§3））。保証低下の受容は、7件とも個別承認票の再審査で行った（ED02・ED03・ED06は§7、ED01・04・05・07は§8）。現行の旧試験・期待値・故障位置の維持は既定の扱いであって、将来の処遇やfriend撤去の承認ではない。

`53eff59` でコミットされた先行AP03の採用記録（本書では変更しない）、通常経路未切替、正式発行口・C実行入口／body起動閉鎖、全体受付無効、Unknown・VM／監視／telemetry調査保留、元期限・既定並列度を維持する。今回は本MDのみ。実装・実測・試験実行・build／梱包／展開・実接続・実通信・設定変更・公開・コミット・Pushは行わない。

## 1 ED01〜07：元の観測、残差、引受先、回復条件

責務先は実装上の役割と審査上の引渡し先。人の担当・承認者・期日は未割当。旧source試験・既存compiled fixtureを含むH（旧根拠）、P（候補配布物）、D（開発側の補完）は分ける。同型の結果・同じエラー文字列・候補Pでの不在は、元の位置・同一性で拒否した保証を代替しない。

| ED／旧caseとAP01根拠 | Hで残す旧assertion（直接観測） | 未代替保証・読み替えないもの | 責務先 | 将来の回復条件・Pで別に必要な証拠（未実施） |
|---|---|---|---|---|
| ED01／SA-25・A1-X01 | [元SA](../tests/review/source-status-binding.test.ts)：通常生成した実sessionに推測object keyでclaim=false。第3引数付きsource生成が同期 `invalid_input` を含むthrow、capture未呼出し、requests=0 | 実sessionの既存状態で外部status consumerを採用しない保証。DR-20は別rootでの持込み拒否。元caseは `takeStatus` 未呼出し、無割当て、全状態不変、close完了を直接assertしていない | source constructor／session所有者。AP02のS02と通常K02／04、AP03のJS／宣言境界、AP05のH保持 | 回復は同じ実class結合・推測key・元拒否位置で4点を保持し、正規の初期source結合と通常Permitの正対照を別に揃える。PではC07-Bの通常2引数とJS明示undefined、旧creation拒否・callback非採用・通常会計を別確認。不在だけでは回復しない |
| ED02／SA-26・A1-X02 | [元SA](../tests/review/source-status-binding.test.ts)：SA wrapperの先行import後、class own `probeNewStatusAcceptance` 不在と `takeStatusAcceptanceProbe()` の同期 `internal_review_error` を含むthrow。最初の取得をcase内で直接assertしない | SA固有slotの先行消費後の再取得拒否とclass非露出の対。同じslotの取得口が存在した上での拒否で、Pのnamed link失敗・namespace不在・deep解決失敗とは非同等 | SA登録slot／wrapper所有者、公開境界・配布審査。AP02のS01／06、AP03 C06、AP05のFX04／PK02 | Hは元import順・同SA slot・再取得とclass非露出を保持し、[FX04](../tests/review/fixtures/compiled-source-status-binding.mjs)のcode検査を維持。回復側で初回取得を求めるなら別観測。Pは通常classの正常loadを正対照に、SAの旧名・登録・runner／別名・専用wrapper不在を分けて確認 |
| ED03／ND-30・A1-X03 | [元ND](../tests/review/native-session-composition.test.ts)：ND wrapperの先行import後、class own `probeNativeStatusComposition` 不在と `takeNativeStatusCompositionProbe()` の同期 `internal_review_error` を含むthrow。最初の取得をcase内で直接assertしない | ND固有slotの再取得拒否・class非露出。SA側の結果やDのnative連続試験では、ND旧rootの同登録・一度限り取得を代替しない | ND登録slot／driver・wrapper所有者、公開境界・配布審査。AP02のS01／06、AP03 C06、AP05のFX03／PK02。純粋診断・無bridge・resource所有とUN62はB-03別gate | Hは同ND slot・元import順と[FX03](../tests/review/fixtures/compiled-native-session-composition.mjs)の再取得時の正規表現検査を維持。Pの通常loadとND固有の旧名・登録・driver／別名・専用wrapper不在を分離。SAの証拠を流用しない |
| ED04／ACK-34・NS02 N2-X07 | [元ACK](../tests/review/private-composition-ack.test.ts)：creation内keyのobject／undefined／nullでclaim=falseと同期 `invalid_input`、全variant後にcapture未呼出し。同じ既存sessionで `chargePayload('x')` 後にpayload=1 | 元keyでの実session採用拒否と、拒否後も**同じ**sessionの会計が使える保証。payload=1を全状態不変としない。creation内keyがundefinedと、JS第3引数そのものが明示undefinedは別 | source／session・canonical accounting所有者。AP02 S02、AP03 C07-B／C06、AP05の旧ACK保持 | 回復は同一sessionで3入力・元の拒否位置・capture・後続payloadを保持。Pは型だけでなく実JS・転送呼出し、旧creation拒否と候補が許す明示undefined、既存sessionの後続利用を独立に観測 |
| ED05／ACK-35・NS02 N2-X08 | [元ACK](../tests/review/private-composition-ack.test.ts)：成功を返すstatic `claimCompositionSource` をテストで設置してもcreation付きsourceが同期 `invalid_input`、capture未呼出し。設置関数の呼出し数は直接assertしない | 成功値を返す外部の置換関数を信頼しない元境界。設置名を製品の現行APIとは数えず、候補Pでの不在だけから旧private verifierを通ったとは推定しない | 固定rootのsource／session所有者。AP02 S02のclaim境界、AP03 C06／C07、AP05のH保持・再露出対照 | 回復は同じ注入位置・旧拒否・capture非実行を保持。Pでは通常の初期source／ownerが実参照で結ぶことと、外部verifier・別名・互換shimが採用経路にならないことを別確認。新friendを観測口にしない |
| ED06／ACK-36・NS02 N2-R11 | [元ACK](../tests/review/private-composition-ack.test.ts)：`bindReviewReleaseSource` をno-opへ置換したsynthetic runのPromiseが `code: internal_review_error` で拒否。内部停止理由・効果数・正確な拒否site・cleanup完了は直接assertしない | hookが成功風に戻っただけではpreparedへ進めない、同source／Permit／port／登録ownerの実結合。案Pの受付での同期 `invalid_input`、Dのunknown／withheld、FX05の他のACK対照で置換しない | session／source／Permit／port・登録ready所有者。AP02 S03／05／07と通常K02〜04、AP04の結果差、AP05の故障位置・旧H保持 | 回復は同じno-op注入・実class／同故障位置・Promise拒否を保持し、正常な実結合を別対照にする。Pは通常matched経路の実binding成功と結合欠失で通らないことを別々に確認し、入口の同期拒否を後段保証の回復としない |
| ED07／CR04・NS05 N5-C04 | [元CR](../tests/review/release-comparison-receipt-session.test.ts)：推測key付きsourceが同期 `invalid_input`、capture／`observeReleaseUtc`／`acceptReleaseObservation` はすべて未呼出し | 実sourceのconstructorで外部観測receiverを採用しない元位置。Dのschema拒否や固定O供給は同field・同時計位置ではない。未呼出しは通常時計／採取全体が動かないことではない | 同source／sessionの観測・receipt所有者。AP02 S02／04／07、AP03 C07／C06、AP05とNS05の回復審査 | 回復は推測key・元constructor位置・3 callback各未呼出しを維持。Pは外部観測hook不在と、通常sourceの実観測・pin済みpolicy・legacy判定・通常停止を独立に確認。新しい公開clock／supplierを足さない |

ACK行の専用根拠は[NS02](BEST_PRACTICE_RELEASE_AP01_NS02_ACK_RELEASE_GUARANTEE_REVIEW.md)、CR04は[NS05](BEST_PRACTICE_RELEASE_AP01_NS05_OBSERVATION_COMPARISON_GUARANTEE_REVIEW.md)。FX04／FX03はSA-26／ND-30相当の2点を持つが、SA-25の4点は両fixtureにない。[PK01／FX05](BEST_PRACTICE_RELEASE_AP05_PK01_FX05_VERIFICATION_SPLIT_DESIGN.md)と[PK02／FX03・04](BEST_PRACTICE_RELEASE_AP05_PK02_FX03_FX04_VERIFICATION_SPLIT_DESIGN.md)の旧fixture・配布境界は維持し、ACK-36とCR04を既存fixtureの収録済みとは推定しない。[PK03／FX06](BEST_PRACTICE_RELEASE_AP05_PK03_FX06_VERIFICATION_SPLIT_DESIGN.md)の時刻・handoff対照もCR04の旧constructor入口の代替にしない。

## 2 個別の処遇記録と、3つの承認を分ける

AP01の個別票には、元ID・revision／入力・直接assertion・失われ得る条件、通常維持条件、未代替項目、停止／失効／未確認の保持先、将来回復の判定、承認者・日付・除外条件を記録する。対象ごとの維持／回復先行／保証低下受容の審査／受容不可・停止は、ED02・ED03・ED06が非提供、他の4件が回復先行で承認済み（ED06は2026-11-22、ED03は2026-11-23に変更。7件とも条件付きで確定し、2026-11-27に正式のAP05候補検証で確定）。個別承認のない残差を非提供済み・代替済みとせず、通常K条件は受容で弱めない。[AP04の結果差](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)も別判断で、旧rejectとDのunknown／withheldは非同等。

| 別承認 | 申請時に必要な範囲・証拠 | 承認しても含まないこと／欠落時 |
|---|---|---|
| AP02実装 | 対象となる定義・登録・呼出し・解放・成果物の範囲、共有ownerと残す通常経路、参照する確定仕様、影響EDの処遇と回復責務、旧試験・fixtureを保持する境界 | 設計採用や文書の存在で撤去を許可しない。対象patchの実装許可は候補検証・旧試験切替・保証低下受容・設定変更・公開の許可ではない。共有責務／旧試験維持が不明なら着手しない |
| AP05候補検証 | 旧Hを維持した別のPの対象・許可操作・entry／対照・禁止範囲。G01仕様、G02処遇／許可、G03段階別pin、G04終了四軸・通常枠／cleanup予約・残存責務の根拠 | 限定対照の個別承認や候補patchの許可は候補検証を代替しない。旧試験切替の承認は検証前に要求しないが、旧試験の維持と影響行の検証時の扱いは固定する。必要証拠・承認が欠ければ起動0 |
| AP05旧試験切替 | 旧ID・故障位置・assertion単位でHと移行先を対応付け、承認済み版の独立正負対照・compiled等の成果物・確認済み終了、新旧の残差／個別処遇／回復条件を提示。切替対象となる試験・fixture・期待値を限定 | Pの不在・Dの成功・候補検証許可だけで旧Hを削除／skip／改変しない。未代替はAP01の個別判断を別に要し、処遇・証拠が不足なら旧試験を維持。公開・AP06は別承認 |

ED01〜07の個別票は[個別処遇案・承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)に、7件の回復先行案の横断照合は[横断審査表](BEST_PRACTICE_RELEASE_AP05_G02_ED_RECOVERY_CROSS_REVIEW_DESIGN.md)にまとめている。処遇はED02・ED03・ED06が非提供案、他の4件が回復先行案で承認済み（ED06は2026-11-22、ED03は2026-11-23に回復先行案から変更。ED02・ED03・ED06の分離は未確認。ED01・04・05・07の回復は、2026-11-27に候補では成り立たないと判定（§3））で、いずれも本節の3つの承認を代替しない。

## 3 回復判定と現時点の停止

- **回復と認める範囲を固定する。** 元入力・元の注入／停止位置・同session／source／slot・元assertion・元期限を先に記録する。同じ障害の判別では比較する正対照と負対照を分け、元source／対象compiled artifact・終了確認を揃えてから行単位で再レビューする。旧経路を非提供にする場合、P側で確認した「通常が動く／禁止入口に到達しない」は別の保証として記録し、旧経路の不具合検出が回復したとは書かない。
- **維持できない、または確認できない場合は止める。** 通常K条件・共有ownerに未確認がある、元assertionが弱くなる、残差の引受先が定まらない、あるいは対象・処遇・許可範囲が欠けるならUnknown／調査保留。既存試験と閉鎖条件を保持する。新friend・公開supplier・互換shim、期限延長や検査の読み替えで不足を埋めない。
- **G02は未充足。段階AではSL01〜SL04を事前固定として実行済み（2026-11-21、ユーザーの指示。G01・G02は未充足のまま）。P+とP0（15本）とPΔの37行を2026-11-22に事前実行として動かし、P+とP0はすべて合格、PΔはすべてで意図した失敗を検出した（SL12を直した検査器`35356d7`での系列p4・pd3・pd4。G03§9）。SL22は起動0。** 本票は候補検証の入場材料であり、AP02実装・候補検証・旧試験切替のいずれも承認しない。候補revision・digest、数値・観測手段・保全方式・保全先は確定しない。
- **2026-11-27、G02は充足とした（§5）。** 上の「G02は未充足」は充足の前の記述。充足は、入場や実行の許可ではない。
- **2026-11-27、ED01・04・05・07の回復は、候補では成り立たないと判定した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§11）。** §1の回復の条件は、4件とも旧の位置のまま保つことを求めるが、候補にはclaimとcreationの経路がなく（旧の経路を提供しない）、旧の位置の保証は保証低下として受け入れている（個別承認票§8）。旧の経路を提供しないため、上の1つ目の定めを当てて、候補で確かめたP側の保証は、§6の対応表で合格とした行だけを別の保証として認定し、旧経路の不具合検出が回復したとは書かない。処遇は回復先行案のまま。

## 4 静的確認

基準`ef6be90`で、AP01残差台帳のA1-I02・A1-X01〜03・A1-R02／05・A1-P01〜10、NS02のN2-X07／X08／R11（ACK-34〜36）、NS05のN5-C04（CR04）の各行、旧testの直接assertion（SA-25のcapture未呼出しと `requests` 0、ACK-34の `chargePayload('x')` 後のpayload 1、ACK-35のclass staticへの `claimCompositionSource` 設置、ACK-36のprototype `bindReviewReleaseSource` のno-op置換と `internal_review_error` 拒否、CR04の3 callback未呼出し）、[FX04](../tests/review/fixtures/compiled-source-status-binding.mjs)のhasOwnと `code` 検査、[FX03](../tests/review/fixtures/compiled-native-session-composition.mjs)のhasOwnと正規表現検査を静的に照合した。draft-0.3で§2末尾に個別処遇案・承認票と横断審査表への参照を加えた。以下の数はdraft-0.3時点で、本書に新規IDはなく（ED／A1／N2／N5／S／K／FXは他文書への参照キー）、表2・ローカル参照22（重複を除き17。draft-0.2時点の20（同15）に上記2件を加えたもの）・明示anchor0、参照先・表列数・末尾改行・差分空白を確認した。製品・試験・設定の差分はなく、実行・build／pack・process操作は行っていない。

## 5 G02の充足（2026-11-27承認）

2026-11-27、ユーザーがG01・G02の充足の票をおすすめ案で承認した。G02について承認したのは、次の5点。

| 論点 | 承認した内容 |
|---|---|
| 5 処遇 | 7件の条件付きの処遇（ED02・ED03・ED06は非提供案、ED01・ED04・ED05・ED07は回復先行案。[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§7・§8）を、G02の処遇とする。条件の「AP05候補検証での確認」は、その検証の系列で確かめる |
| 6 AP05候補検証の許可範囲（§2の別承認） | 対象は候補 `9ad7d6d` の配布物（P）だけ。許す操作は、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§21・[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§26の固定物の中での、SL01〜SL04の取得・build・pack・展開、P+・P0の実行、[候補の入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)§7の条件の中でのPΔの変異と実行、SL22の照合・保全・後片付け。禁止するのは、mainの変更、旧試験・fixture・期待値の変更、実PDIへの接続・token・設定やACLの変更、npmのレジストリ以外への通信（名前の解決の扱いは[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§28）、公開・Push、正式発行口の開放。欠けたものがあれば起動0 |
| 7 旧試験 | 旧試験（H）は維持する。mainの旧試験・fixture・期待値は変えず、候補に対して動かさない。旧試験の切替の承認は求めない（§2の3つ目の別承認は、まだ申請しない） |
| 8 AP04の結果差 | ED02・ED03・ED06の結果差の受容は、入場の条件にしない。公開の前の別の審査とする |
| 9 承認者・担当・期日 | 承認者と担当はユーザー。日付は各承認の日付。期日は設けない |

§2の3つの別承認のうち、AP02実装は段階ごとに候補用branchで承認済み（mainは変えていない。[AP02の撤去範囲](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)のStatus）で、AP05候補検証は上の論点6で許可範囲を固定した。G02は、2026-11-27に充足とした。

G02の充足は、AP05の候補検証の入場や実行の許可ではない。次は、別の承認として残る：`B_obs` とSL22の枠、PΔ以外の隔離の値とSL01のnpmの取得で使う通信、系列の実行の許可、npmの取得の許可（G03・G04は未充足）。この承認で決まらないもの：回復の認定、外部利用（Unknown）、AP04、旧試験の切替、AP06。

2026-11-27、§5の論点5の「条件はその検証の系列で確かめる」のとおり、正式のAP05候補検証の系列 `f1`（照会は合格）で7件とも確定の条件を満たし、処遇を確定した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§9）。回復の認定、Unknown、AP04、旧試験の切替、AP06は決まらない。

2026-11-27、ユーザーがAP04の判定表をおすすめ案で承認し、§5の論点8の「公開の前の別の審査」として、ED02・ED03・ED06の結果差を受け入れた（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§10。条件は、公開するときにCHANGELOGとREADMEに結果差を書くこと）。AP04の一般の定めは維持する。外部利用（Unknown）、回復の認定、旧試験の切替、AP06・公開は決まらない。

## 6 旧試験の失敗の実測（2026-11-28承認、まだ動かしていない）

2026-11-28、ユーザーが旧試験の失敗の実測の判定表をおすすめ案で承認した。§5の論点7は、旧試験（H）を「候補に対して動かさない」と定めている。この承認は、その例外として、測定のためだけに、候補 `9ad7d6d` に対して旧試験を動かすことを認めるものである。Hは固定版の経路（`32a24ae`）で維持し、測定の結果は旧試験の切替の材料にだけ使い、Hの合否には数えない。

承認の前に、読むだけで次を確かめた。

- [AP02の撤去範囲](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)§6には「旧試験の失敗の全体は実測していない」とある。
- これまでの旧試験の記録は、固定版の経路の正式な再実行 `32a24ae-20261121-r2`（H02〜H05の方式）で、Hの7ファイル・145件がすべて合格し、build・PK01・PK03もexit 0だった。全体は265秒。H02〜H05の方式で試験の全体を動かした記録は、旧試験の経路の記録（`32a24ae-20261121`・`-r2`）にはない（どちらもHの7ファイルだけ）。
- 候補 `9ad7d6d` は、`32a24ae` に比べて `src` の3ファイルを削除し（ND旧root、SAのprobe、fake I/O）、2ファイルを変えている。`package.json` とlockの差はない。`tests` は2ファイルを足しただけ（試験のファイルは390から392）。
- 撤去した10の名前（`abort-scope-evidence-native-diagnostic`、`abort-scope-evidence-source-status-probe`、`review-composition-fake-io`、`claimPrivateCompositionSource`、`sourceConstructionClaim`、`takeStatusAcceptanceProbe`、`takeNativeStatusCompositionProbe`、`synthetic_io`、`observeReleaseUtc`、`acceptReleaseObservation`）を、候補 `9ad7d6d` の `tests` の中で部分一致で探すと、47ファイル（試験のファイル26、fixture 19、PK01・PK03の2つ）に当たった。部分一致のため、残したhelper（`…-native-diagnostic-facts` など）も拾っていて、当たっても失敗するとは限らず、当たらなくても間接に失敗しうる。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 実測してよいか | 案A。§5の論点7の例外として、測定のためだけに、候補に対して旧試験を動かす。Hは `32a24ae` の経路で維持し、結果は切替の材料にだけ使い、Hの合否には数えない |
| 2 | 範囲 | 案A。試験の全体（vitestの全体と、build・PK01・PK03） |
| 3 | 比べる基準 | 案A。同じ方式・同じイメージ・同じ依存で、旧版 `32a24ae` の全体も動かし、試験ごとに比べる |
| 4 | 分類（動かす前に固定） | 試験ごとに、①候補での失敗（旧版で合格、候補で失敗）、②両方で失敗（旧版からの失敗として別に記録）、③両方で合格、④候補でだけ合格、のどれかとする。ファイルごと読み込めないものは、ファイルの単位で①か②に入れる。静的な一覧は「見込み」として先に記録するが、期待にはしない。見込みとの違いは報告するだけで、合否は付けない |
| 5 | 止める条件 | 旧版の実行で、Hの7ファイルの結果がr2と違えば止める（基準がずれているため）。枠を超えた場合、後片付けで残るものがある場合も止める |
| 6 | 隔離と依存 | r2と同じ方式。実行のコンテナは `--network none`、読み取り専用のroot、専用のPID名前空間と外側のobserver。依存は、lockを変えずに準備のコンテナで `npm ci` を1回だけ行い、旧版と候補の両方で読み取り専用で使う（lockが同じため）。`npm ci` の取得には、実行の前に別の許可が要る |
| 7 | 時間枠・スクリプト・記録先 | この票では決めない。後で固定物の票として出す（スクリプト、全体の枠、分類の数え方、記録先の名前）。記録先の例は `/Volumes/HD/ServiceNow-MCP-old-route/measure-9ad7d6d/<実行日>-m<番号>/`。全体の所要時間は測ったことがないため、枠は根拠を付けて示す |
| 8 | 守ること | 旧試験・fixture・期待値は変えない。mainは変えない。Vitestのtokenのファイルは読まない・探さない・hashをとらない。実PDIには接続しない |

進め方：固定物の票 → 入口の確かめ（HDD、コンテナ、Nodeのイメージ） → 実行の許可と `npm ci` の取得の許可 → 旧版、候補の順に動かす → 封印して、読み取り専用で数え、照会を受ける。

この承認は、固定物・時間枠・実行・取得の許可ではない。実測しても、旧試験の切替（どれを移し、どれを残すか）、AP02の撤去のmainへの取り込み、AP06・公開、外部利用（Unknown）は決まらない。

### 固定物（2026-11-28承認、まだ動かしていない）

2026-11-28、ユーザーが旧試験の失敗の実測の固定物の票をおすすめ案で承認した。承認の前に、読むだけで次を確かめた。

- r2の段ごとの実測（`timeline.txt`・`runner.jsonl`）と枠（`MANIFEST.txt`）：準備のコンテナの `npm ci` は約17秒（枠5分）、buildは11.3秒（2分）、vitest（7ファイル・145件）は4.2秒（2分）、PK01は2.1秒（2分）、PK03は125.6秒（5分）、全体は265秒（通常の枠16分、後片付けの予約5分のうち0.3秒）。実行のコンテナは `--network none`、読み取り専用のroot、`--init`、`mem 4g`、`pids 512`、cap-drop ALL、no-new-privileges で、外側にobserverを置いた。
- 候補の試験のファイルは392。`vitest.config.ts` は `unit` と `real-host` の2つのprojectで、`real-host` の10ファイルはtsxの子プロセスを起動し、製品の5秒の上限の中で報告させるため、`maxWorkers: 3` で後に回す。
- 手元で全体を動かした記録では、258ファイル・12,437件で約35.5秒（2026-11-02。同日の257ファイルの回は約35.8〜44.3秒）。コンテナの中で全体を動かした記録はない。通常の並列での3件のtimeoutは、未解消として記録されている（2026-11-14）。
- このマシンのCPUは10、Dockerが使えるメモリは約7.65 GiB。
- `package.json` とlockは `32a24ae` と `9ad7d6d` で同じ。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 動かすもの | 旧版 `32a24ae` と候補 `9ad7d6d` のそれぞれで、build → vitestの全体（`npx vitest run`、既定の設定・既定の並列度、JSONのreporter）→ PK01 → PK03。旧版を先に動かす。並列度は変えない |
| 2 | ソースの用意 | `git archive` で各commitを新しく書き出し、ファイルの数がtreeと一致することを確かめる。読み取り専用でmountし、tmpfsの `/work` に写して動かす（r2と同じ）。書き出したものはhashしない（Vitestのtokenのファイルが含まれるため） |
| 3 | コンテナのメモリ | 案A。`mem 6g`（Dockerの約7.65 GiBの中で、observerなどの余裕を残す）。メモリの量は試験の並列度や期限を変えない。ほかの値はr2と同じ |
| 4 | 時間枠 | 1回（旧版または候補）ごとに、build 2分、vitest 15分、PK01 2分、PK03 5分。準備（`npm ci`）は5分で1回だけ。全体の通常の枠は55分（段の枠は1回ごとに24分で2回分の48分、準備の5分を足して53分、残りの2分はソースの写しとコンテナの起動の分）、後片付けの予約は5分。vitestの15分は、手元の見込み（約1分）に、コンテナの中の重さとreal-hostの段の分を見込んで、大きく余裕をとった値 |
| 5 | 数え方（分類） | 試験ごとの鍵は「ファイル + `fullName`」。旧版と候補のJSONを突き合わせて、§6の論点4の①〜④に分ける。ファイル単位の失敗（読み込めず、試験が0件）は、ファイルの単位で①か②に入れる。鍵が重なるときは、出てきた順番で区別する。PK01・PK03・buildは、段ごとにexitと出力で①か②にする。数えるスクリプトは、動かす前に固定してSHA-256を記録する |
| 6 | 見込み（期待にはしない） | §6の静的な47ファイルの一覧を、動かす前に記録先へ置く。結果との違いは数えて報告するだけ |
| 7 | 止める条件 | 旧版のHの7ファイルが、r2の145件と同じ名前で全部合格にならない（候補は動かさない）、どれかの段が枠を超える、メモリ不足（OOMKilled）、後片付けで残るものがある、入口の確かめに通らない、のどれかで止めて報告する。試験の失敗そのものでは止めない |
| 8 | 記録先 | `/Volumes/HD/ServiceNow-MCP-old-route/measure-9ad7d6d/<実行日>-m<番号>/`（1回目は `m1`。G03§23の `<実行日>-f<番号>` と同じ形）。中に `old/`・`cand/`・`compare/` を置く。動かし直すときは別に承認して `m2` とし、前のフォルダは消さない。封印はSHA256SUMSで、責任の持ち主はユーザー |
| 9 | 入口の確かめ | 系列の前に1回だけ：HDDの読み込みが毎秒5 MB以上、コンテナの起動が5秒以内、Nodeのイメージ（`af01d58b…`）がある。満たさなければ動かさずに確認する |
| 10 | 取得 | `npm ci` の取得（`registry.npmjs.org` だけ、準備のコンテナで1回）は、実行の許可と一緒に、別に許可を受ける |

次の手順：実行スクリプトと数えるスクリプトを作る（動かさない） → レビューを受けてSHA-256を固定する → 実行の許可と取得の許可を受ける → 入口を確かめてから動かす。

この承認は、実行・取得の許可ではない。旧試験の切替、AP02の撤去のmainへの取り込み、AP06、外部利用（Unknown）は決まらない。

### ファイルの単位の分け方と、固定したスクリプト（2026-11-28）

2026-11-28、ユーザーがファイルの単位の分け方の判定表をおすすめ案で承認した。上の固定物の論点5（数え方）を、次のとおり補う。ファイルの単位は、vitestの結果でファイルの状態が `failed` で試験が0件のもの（読み込めなかったファイル）を指す。

| # | 場合 | 承認した分け方 |
|---|---|---|
| 1 | 候補で読み込めず、旧版の状態が `passed`／`failed` | 旧版が `passed` なら①、`failed` なら②（§6の論点4のとおり。旧版のファイルで一部の試験だけが失敗していても②） |
| 2 | 旧版でだけ読み込めない（候補では読み込める） | 案A。候補のファイルが `passed` なら④、`failed` なら②。候補の試験は1件ずつ分けず、状態ごとの件数だけを残す |
| 3 | ファイルの状態が `passed`・`failed` 以外（`skipped` など。もう一方の版では読み込めない） | 案A。分類しない。`old_status_…` か `candidate_status_…` の印を付けて、状態を記録する（試験ごとの分け方で、skipなどを含む組を分類しないのと同じ） |
| 4 | 片方の版にしかないファイル（そのファイルが読み込めない） | 案A。分類しない。`only_in_old` か `only_in_candidate` の印を付けて記録する |
| 5 | 結果での見せ方 | 分類しなかったファイルの単位は、件数（`unclassified_file_units`）と一覧を出し、①〜④の合計には入れない |

実行スクリプトと数えるスクリプトは、作業側がユーザーの依頼で4回レビューし、直した後のものを、次のSHA-256で固定する（scratchpadの `measure/`。どれも、まだ動かしていない）。

| ファイル | SHA-256 | 行数 | 役割 |
|---|---|---|---|
| `orchestrate-m.py` | `223aeb64ebc8e242b207267868bd619ee3e65b3732f2f3bb5cf7f2b569245ba6` | 217 | 系列の全体（入口の確かめ、ソースの書き出し、準備、旧版、候補、後片付け、封印、数え）。下の4つのファイルを入口でSHA-256で確かめる |
| `runner-m.mjs` | `456abfbe215a400df50d2f6ba5779fb6e96d92a6f375b5dcad8576cfd75bb49a` | 37 | コンテナの中で段を順に動かす。f1のrunnerから、`stop_on_fail: false` の段は0以外で終わっても次へ進む点だけを変えた（timeout、EOFがない、残るプロセス、起動の失敗では止まる） |
| `observer.mjs` | `a955c8298709445174c1d1d75905157c11a4a1e35fd395cee9c120cdbf2ca7f3` | 9 | f1と同じ |
| `count-m.mjs` | `85e88600a4ed2573f7872eac89d5e1c288d9b9b31fc69191fe2b8e83138f1a6b` | 104 | 読み取り専用で①〜④に分ける。全体の判定は付けない。環境の限界を示す文字列（`EAGAIN` など）が出た失敗には印を付けるが、分類は変えない |
| `outlook.json` | `1ef21ebdd7d25737911153eb694e642833c97e780c8cd69d30f6d8abc2bd0acc` | 180 | 静的な見込みの47ファイル（期待にはしない） |

レビューで決めた、票になかった値：実行のコンテナだけを `mem 6g` とし、observer・準備・数えのコンテナはr2と同じ4g。tmpfsの `/work` は3g。1回ごとの写しと起動の分は50秒（1回の枠1490秒）。準備の `npm ci` は `--registry` と `--loglevel http` を付け、取得先が `registry.npmjs.org` だけであることを確かめる（r2と同じく `--ignore-scripts` は付けない）。書き出したソースと依存の作業用のフォルダは、終わった後も残し、消すときは別に確認を受ける。

この承認と固定は、実行・取得の許可ではない。次は、実行の許可の票（実行の許可と `npm ci` の取得の許可、入口の確かめ）。
