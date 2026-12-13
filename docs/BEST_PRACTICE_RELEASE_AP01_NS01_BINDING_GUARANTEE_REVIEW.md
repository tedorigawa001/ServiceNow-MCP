# AP01 NS01：同constructor・core・登録ready世代と偽ready拒否の保証レビュー

Version: release-ap01-ns01-binding-guarantee-draft-0.20 / Date: 2026-11-18。
Status: **MDによる承認前整理として始めた文書。限定リリースの公開方針は採用済み。2026-12-02、RV06・RV08の票の進め方を承認した（§8）。2026-12-02、族3の35件の判定と一覧を承認した（§9）。2026-12-02、族4の37件の判定と一覧を承認した（§10）。同日、RV06・RV08のrelease notesの制限の文を承認した（§11）。同日、対応表§6・§7と族4の一覧への書き写しを承認し、[NS03](BEST_PRACTICE_RELEASE_AP01_NS03_CONSUMPTION_REVOCATION_GUARANTEE_REVIEW.md)§8に参照の節を足した。2026-12-06、族4の台帳の外のprobeの8件の判定と一覧を承認し、族4の一覧と対応表§7に書き写した（§12）。§8のとおり、RV06・RV08の票はAP01のlaneごとの審査で、決まった処遇はAP01の個別の承認に当たる。RV12の部分は、B-03で扱う。2026-12-10、RV12の部分の処遇は、RV12の審査§4.8で決まった（§10と§12の末尾の追記）。** 基準HEADは`00319b1`。[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)NS01／RV06を、旧case・残差・将来回復条件へ対応付ける。今回は新しい実行結果・移行同等性判定を追加しない。

draft-0.20の決裁記録：記録時のHEADは`5aaf139`。2026-12-13、ユーザーがSA-18とND-17の判定表をおすすめ案で承認したことにより、§9の末尾に、2026-12-13の追記（SA-18の試験）を、§10の末尾に、2026-12-13の追記（ND-17の試験の置き場所）を足した。§9・§10の表、処遇、前の追記、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、①-移行の負の対照の一覧を変えた。

draft-0.19のレビュー修正：レビュー修正の基準HEADは`05e207a`（修正時のHEADは`05e207a`）。直したのは、`05e207a`で書いた§9の2026-12-13の追記（SA-06の試験）の、新しい入力の書き方である。不正な1バイトを入れる列を、`state` と書いた（①-移行の負の対照の一覧§3.3と、そろえた）。ほかの文、§10の追記、表、処遇は変えていない。何も動かしていない。同じcommitで、①-移行の負の対照の一覧を変えた。

draft-0.18の決裁記録：記録時のHEADは`c2c869c`。2026-12-13、ユーザーがOAuthとparentの判定表をおすすめ案で承認したことにより、§9の末尾に、2026-12-13の追記（SA-06の試験）を、§10の末尾に、2026-12-13の追記（ND-13の試験の置き場所）を足した。§9・§10の表、処遇、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、①-移行の負の対照の一覧と、NS02を変えた。

draft-0.17の決裁記録：記録時のHEADは`8d31286`。2026-12-10、ユーザーが処遇の書き写しの判定表をおすすめ案で承認したことにより、§10と§12の末尾に、日付のある追記を1つずつ足し、Statusに1文を足した。RV12の部分の処遇は[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.8で決まったもので、本書では決めていない。§10と§12の表、一覧、本文、§1〜§9、§11は変えていない。同じcommitで、族4の一覧、対応表、AP01詳細、保証回復レビュー、RV12の審査、LM03の作り替えの差分設計を変えた。

draft-0.16のレビュー修正：レビュー修正の基準HEADは`1d1f1bb`（修正時のHEADは`1d1f1bb`）。直前のcommitで足した§12の材料の#9の箇条を、その場で直した。sessionの `stop` は、構築の途中なら668行で戻り、676行に届くのは構築の後だけなので、「構築の後のsessionの `stop`」と限定した。#9は工場で作り終えたsessionの上の失敗なので、結論と処遇は変わらない。§12のほかの箇条、表、一覧、Status、§1〜§11は変えていない。同じcommitで、AP01詳細§15、保証回復レビュー、対応表に、§12の票を入れた。

draft-0.15の決裁記録：記録時のHEADは`0077227`。2026-12-06、ユーザーがprobeの8件の1件ごとの判定表をおすすめ案で承認したことにより、§12（判定と一覧、8行・8欄）を足し、Statusに1文を足した。Statusのほかの文と、§1〜§11は変えていない。同じcommitで、族4の一覧の8行の処遇の欄、対応表§7、下ごしらえの文書を変えた。

draft-0.14のレビュー修正：レビュー修正の基準HEADは`05c8521`（修正時のHEADは`05c8521`）。直前のcommitで足した追記を、その場で直した。前置きの後の追記の「保証低下の受容と旧試験の処遇はAP01のlaneの票で決まった」は、NS01・NS03のStatusでRV12の部分をB-03で扱うとしていることと比べて言い過ぎに読めたので、6つの文書とも同じく、括弧に「RV12の部分はB-03で扱う」を書き添えた。前置きの元の段落、Status、ほかの節は変えていない。同じcommitで、NS01〜NS06に同じ書き添えをした。

draft-0.13の決裁記録：記録時のHEADは`00aacb9`。2026-12-03、ユーザーが前置きの文とNS02§7のAP02〜AP06の部分の判定表をおすすめ案で承認したことにより、前置きの段落の後に、日付のある追記の段落を足した。前置きの段落は`611305d`で書いた文で、変えていない。Statusと、ほかの節は変えていない。同じcommitで、NS01〜NS06の前置きに同じ追記を足した。AP01詳細・保証回復レビュー・旧試験切替の対応表・族4の一覧・個別承認票は変えていない。

draft-0.12の決裁記録：記録時のHEADは`5510e52`。2026-12-02、ユーザーがRV06・RV08の書き写しの判定表をおすすめ案で承認したことにより、Statusに1文を足した。書き写しの記録は、旧試験切替の対応表§6・§7の末尾にある。NS03には§8（参照の節）を足した。Statusのほかの文と、§1〜§11は変えていない。

draft-0.11のレビュー修正：レビュー修正の基準HEADは`28903b7`（修正時のHEADは`28903b7`）。直前のcommitで足した§11を、その場で直した。AP01詳細§3の表の欄を「対象の欄」「回復の欄」と書いていたが、表の欄の名前は「未代替保証・正規caseの例」「将来その範囲を提供する前の回復条件」なので、材料の2つ目の箇条と表の下の段落の3か所を、欄の名前のとおりに直した。承認した案、英文の案と対訳、Status、§1〜§10と、前置きと、NS03と、旧試験切替の対応表と、族4の一覧と、個別承認票は変えていない。

draft-0.10の決裁記録：記録時のHEADは`0dbb657`。2026-12-02、ユーザーがRV06・RV08のrelease notesの制限の文の判定表をおすすめ案で承認したことにより、§11を足し、Statusに1文を足した。Statusのほかの文は変えていない。§1〜§10と、前置きと、NS03と、旧試験切替の対応表と、族4の一覧と、個別承認票は変えていない。

draft-0.9のレビュー修正：レビュー修正の基準HEADは`b3f6757`（修正時のHEADは`b3f6757`）。直前のcommitで直した§10の材料と、足したdraft-0.8のレビュー修正の記録を、その場で直した。(1) ND-01・17を、工場で止まるものとして `#runNativeStatusProbe` を通るものの外に置いていたが、工場（`src/servicenow/bounded-read.ts`:191）は `#runNativeStatusProbe` の中にあり、次の箇条とも食い違っていた。入口で拒むものは `#runNativeStatusProbe` に届かず、工場で止まるものは `#probeStatusAcceptance` に届かない、と分けて書いた。(2) `review-native-*` のmoduleがどれも `review-bootstrap-contract.ts`:4〜6 から使われると読める文だったが、:4〜6 が読み込むのは `review-bootstrap-body`・`review-native-body`・`review-native-adapter` だけで、`review-native-contract` は `src` の中のどこからも読み込まれていない（grep）。分けて書いた。(3) draft-0.8の記録の書き出しの「draft-0.7の決裁記録の対象の文」は、実際には直していなかったので落とした。draft-0.8の記録の(2)と(1)の文も、(1)(2)に合わせて直した。結論、一覧の行、件数、承認した案、Status、§1〜§9と、前置きと、NS03と、旧試験切替の対応表と、族4の一覧は変えていない。

draft-0.8のレビュー修正：レビュー修正の基準HEADは`6c05513`（修正時のHEADは`6c05513`）。直前のcommitで足した§10を、その場で直した。(1) §10の材料の、`cancel_rejected` の試験は `abort-scope-evidence-*` のmoduleの試験にしかない、という文は誤りだった（照らし合わせのgrepの結果を10件で切っていた）。`src/servicenow/` の `review-bootstrap-body`・`review-native-*` のmoduleの試験にもあり、それらは試験だけから読み込まれるものかcomposition側から使われるもので、`withBoundedUpdateSetSource` を通す試験にはない、と直した。同じ誤りは照らし合わせの報告と判定表の材料にもあった。論点4の結論（拒否を診断として残す部分は閉じたlane・RV12）は変わらないと読む（作業側の読み）。(2) 37件がどれも `#runNativeStatusProbe` と `#probeStatusAcceptance` を通る、という文は言い過ぎだった（判定表の材料も同じ）。入口で拒むもの（ND-21〜26・29）と、`#runNativeStatusProbe` の中の工場で止まるもの（ND-01・17）を分け、表の下の「入口はED03の範囲」の説明も、旧friendを取った入口を指すと直した。(3) 一覧の作業側の欄を「判定表のとおり」とし、まとめた行を「判定表では」としていたが、1件ごとの表は判定表の前の照らし合わせの報告にあったので、そう直した。(4) NDの経路も工場の `BoundedReadSession.create` を通ることを、材料に足した。(5) 論点3・6・8の承認した案の欄で、判定表の「native null の部分」「:111 は」の空白を落としていたので、判定表のとおりに戻した。一覧の行、件数、承認した案の中身、Status、§1〜§9と、前置きと、NS03と、旧試験切替の対応表と、族4の一覧は変えていない。

draft-0.7の決裁記録：記録時のHEADは`82252ad`。2026-12-02、ユーザーがRV06・RV08の族4の判定と一覧の判定表をおすすめ案で承認したことにより、§10を足し、Statusを改めた。Statusの「族4の37件の1件ごとの処遇は、まだ決まっていない。」は直前のcommit（`82252ad`）で足した文で、族4の承認の文に置き換えた。§1〜§9と、前置きと、NS03と、旧試験切替の対応表と、族4の一覧は変えていない。

draft-0.6の決裁記録：記録時のHEADは`9080754`。2026-12-02、ユーザーがRV06・RV08の族3の判定と一覧の判定表をおすすめ案で承認したことにより、§9を足し、Statusを改めた。Statusの「72件（族3の35件と族4の37件）の1件ごとの処遇は、まだ決まっていない。」は`c9815d0`で書いた文で、直前のcommitで足した文ではない。族3の承認の文と、族4だけがまだ決まっていないことの文に置き換えた。§1〜§8と、前置きと、NS03と、旧試験切替の対応表は変えていない。

draft-0.5のレビュー修正：レビュー修正の基準HEADは`9a779db`（修正時のHEADは`9a779db`）。直前のcommitで直した§8の材料の箇条と、足したdraft-0.4のレビュー修正の記録を、その場で直した。対応表の§を指す4か所が「§6」「§7」だけで、本書の§6・§7と読み違える余地があったため、どれも「対応表§6」「対応表§7」とした。§8の承認した案、Status、§1〜§7と、前置きと、NS03と、旧試験切替の対応表は変えていない。

draft-0.4のレビュー修正：レビュー修正の基準HEADは`c9815d0`（修正時のHEADは`c9815d0`）。直前のcommitで足した§8の材料の箇条を、その場で直した。「対応表§6・§7の論点1は、それで72件の保証まで受け入れたわけではないとする」は、対応表§7の論点1がED03の受け入れの範囲には触れず、ND旧rootを配布物から外していたことを根拠にしないとしているため、対応表§6の論点1と対応表§7の論点1の言葉に分けて書き直した。§8の承認した案、Status、§1〜§7と、前置きと、NS03と、旧試験切替の対応表は変えていない。

draft-0.3の決裁記録：記録時のHEADは`7329924`。2026-12-02、ユーザーがRV06・RV08の票の進め方の判定表をおすすめ案で承認したことにより、§8を足し、Statusを改めた。Statusの太字の部分は`611305d`で書いた文で、直前のcommitで足した文ではない。§8の論点8のとおり、「MDによる承認前整理。限定リリースの公開方針だけ採用済みで、」を「…として始めた文書。限定リリースの公開方針は採用済み」とし、「NS01の保証低下は未承認」を、§8の承認と、まだ決まっていないことの文に置き換えた。§1〜§7と、前置きと、旧試験切替の対応表は変えていない。NS03は、同じ論点8のとおりStatusだけを改めた。

draft-0.2のレビュー修正：レビュー修正の基準HEADは`611305d`（修正時のHEADは`611305d`）。本書の設計IDを`N1EV01`〜05・`N1RG01`〜06・`N1AD01`〜08へ改名した。旧名のEV01〜05は[保証回復レビュー](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)の通常経路根拠、RG01〜04・AD01〜04は[friend試験レビュー](BEST_PRACTICE_RELEASE_FRIEND_TEST_GUARANTEE_REVIEW.md)の作業順・後続試験と重複し、AP01親文書から同名で意味の違うIDが見えていたためである。KP01〜05・NS01〜06・RV06などAP01側のIDは親文書のものをそのまま引用する。ID名の変更だけで、表の内容・分類・確認順は変えていない。

正式発行口閉鎖・全体受付無効・C実行入口／body起動閉鎖・通常経路未切替・Unknown・VM／監視／telemetry調査保留を維持する。保証低下・旧試験削除／skip／期待値弱化・friend撤去・設定変更・公開は未承認。実装・発行／claim消費・試験再実行・build／pack・負荷採取・実接続・実通信・実機操作・コミット・Pushは行わない。LOAD6／LOAD7選択や元の各期限・既定並列度も変更しない。

2026-12-03の追記：この段落の「保証低下・旧試験削除／skip／期待値弱化・friend撤去・設定変更・公開は未承認」は書いた時点のことで、保証低下の受容と旧試験の処遇はAP01のlaneの票で決まった（[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§15。RV12の部分はB-03で扱う）。旧試験の削除・skip・期待値の変更、friend撤去、設定変更、公開は、まだ行っていない。「コミット・Pushは行わない」も書いた時点のことで、この文書はその後commitされ、pushされた版もある。

## 1 対象と判定の限界

NS01の非提供方針は、閉鎖status／native laneを実session／sourceへ正式bindingして提供しないという範囲である。既存通常sourceのReleasePermit・C方式・認証・workerを非提供へ追加するものではない。通常経路の維持条件はAP01のKP01〜05を引き継ぐ。

本書でいう同constructorは、同じclass関数名やinstanceofではなく、そのrunのprivate構築継続・transport handle・登録ownerに属することをいう。同coreは同じcanonical会計実体への結合であり、同じbudget数値という意味ではない。登録ready世代は同じ登録owner内のready成立に由来し、別runでも返せる数値1やhookのtrueだけでは代替しない。

P＝実classをfake I/Oで使う旧case、D＝独立開発assembly、U＝無bridge注入単体という区別を維持する。いずれの合成成功も実認証・実通信・正式証拠のprovenanceを証明しない。「部分対応／未対応」は[正規移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)の既存静的分類を引用し、新しい失敗判定・coverage率へ変換しない。旧経路が現在壊れているという指摘でもない。

以下はNS01に直接関係する主要6caseと、消費・close・構築失敗にまたがる隣接8caseのレビューである。SA／SAB／ND／NDBの全caseを再照合した表ではない。NS03の取消gap・元floor、NS02のrelease binding等は責務を引き継ぎ、対象外にしたので保証不要とはしない。

## 2 現行sourceで確認する結合点

下表はsource本文の静的読取りであり、現HEADでの実行成功・完全到達性の証明ではない。

| ID | 現行の生成・検査点 | 根拠と、その値だけでは証明できないもの |
|---|---|---|
| N1EV01 | [registerReviewEvidenceSession](../src/servicenow/review-evidence-lifecycle.ts) | sessionの二重登録を拒否し、同closureにsnapshot／lease・readyStarted・ready・generationを保持する。owner返値の形状が同じことだけで別sessionへ採用できるとはしない |
| N1EV02 | 同moduleのmarkReady／claimStatusBinding.inspect | 正規markReadyがcheck後にreadyを生成しgeneration=1へ進む。status用inspectは同handle／snapshot／lease／sourceと継続状態を確認して内部generationを返す。markReadyの戻りtrueを登録完了と同一視しない |
| N1EV03 | [sessionの#openComposition](../src/servicenow/bounded-read.ts) | source生成→transport claim→initial source binding→status binding→同coreのbootstrap会計接続→construction bindingの順。通常source生成と共有するため、fake laneと一括削除しない |
| N1EV04 | 同sessionのstatus receipt／takeStatus | private terminalにsource／snapshot／lease／core／attempt／windowを保持し、消費時に実参照とinspectのgenerationを確認する。公開summary copyやDのproofは元terminalではない |
| N1EV05 | 同sessionのnative checked／診断projection | native分岐はmarkReadyの後・parent dispatchの前にもcheckedを呼ぶ。same_core／same_sourceはともにprogress.boundから作る診断値で、独立した2個の実参照証拠ではない。下位のN1EV03／04の検査と組み合わせて読む |

N1EV02のstatus用検査と、通常release用のbindSource／inspectSourceが持つready参照照合は区別する。通常Permitの正対照を、そのまま閉鎖status laneの登録世代保証へ読み替えない。新しいlookup・公開getter・writer・成功申告APIを保証回復のために追加する案ではない。

## 3 最優先の主要6case：旧assertion・残差・回復条件

表順は承認前レビューの推奨順で、実行順・実装承認・case削除順ではない。旧case ID／fullNameは正規台帳を参照し、元test本文で追加確認したassertionだけを記す。

| ID／旧case・fullName | 元Pの検査と保持する期待値 | Dの候補・未代替の残差 | 将来の回復条件 |
|---|---|---|---|
| N1RG01／[SAB-08](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-sab-08) `does not trust a successful-looking ready hook without the registered ready generation` | [status境界試験](../tests/review/source-status-binding-boundary.test.ts)は実registerの返値を基にmarkReadyだけを`()=>true`へ置換し、probeのreject code=internal_review_errorを要求 | [DS-07](BEST_PRACTICE_ABORT_SCOPE_OLD_CASE_CROSSWALK_B02_DESIGN.md#n-ds-07)は二度目ready拒否。登録を進めない「初回hook成功偽装」とは別で、分類は未対応。元SAB-08はC=0や拒否位置まではassertしていない | 同ownerの登録世代が未成立ならhookがtrueでも受理しない。同じ故障注入位置・元rejectを維持し、どの検査で拒否したかは別の固定対照で確認。元caseが既にC=0を保証したとは主張しない |
| N1RG02／[NDB-08](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ndb-08) `does not trust a successful-looking ready callback without the same registered generation` | [native境界試験](../tests/review/native-session-boundary.test.ts)もmarkReadyだけをtrueへ置換。code=internal_review_error、budget.requests=0、get_reader／closed／cancel／release_lock／read全0を要求 | DS-07は同登録ownerの未更新generationやnative取得前停止を検査しないため未対応。SAB-08のrejectだけでもNDB-08のC=0／native0を代替できない | 正規readyの正対照と、実登録世代を進めない対照を対にする。native分岐の同checked位置でparent dispatch・reader取得より前に停止し、元診断と操作数0を保持 |
| N1RG03／[SA-01](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-sa-01) `binds the real source and session continuation before close, without a permit or fallback` | [status結合試験](../tests/review/source-status-binding.test.ts)はaccepted_before_close=true、consumptions=1、ready_generation=1、cleanup=closed／reserved=0、requests=2、fallback／正式発行disabled・Permit unavailableと秘密非出力を要求 | [DN-01](BEST_PRACTICE_ABORT_SCOPE_OLD_CASE_CROSSWALK_B02_DESIGN.md#n-dn-01)／[DS-32](BEST_PRACTICE_ABORT_SCOPE_OLD_CASE_CROSSWALK_B02_DESIGN.md#n-ds-32)は独立sourceでの類似受理。分類は部分対応で、元session・登録lease・実consumerの結合は未代替 | 正規構築から同snapshot／lease／source／core／attemptへ結合し、一度消費・close前受理を元位置で確認。同じsummaryやready_generation=1だけをoracleにしない |
| N1RG04／[ND-02](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-nd-02) `connects native cleanup and the sole consumer to a fresh real-class session/source before close` | [native結合試験](../tests/review/native-session-composition.test.ts)はsame_core／same_source=true、issued=consumed=1、close前受理・上位seal、requests=2、stream unlock・公開GET／resolveRelease非呼出しを要求 | DN-01の同reader→独立source受理は部分対応。旧ND診断owner／cleanup実装は別で、診断boolean一致は元実参照・同ownerの代替ではない | N1EV03／04の結合と同reader cleanup→唯一consumer→旧上位診断の連続性を確認。booleanを別々のprivate証拠として数えず、非同一実体を同位置で拒否する負対照も揃える |
| N1RG05／[SAB-01](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-sab-01) `refuses a terminal from another closed constructor without changing its history` | status境界試験は最初のprobeのterminalを次のrunへ混入。後着runの外部rejectはinternal_review_error、内部理由はevidence_binding_mismatch、元結果不変、元consumerのclose後呼出し拒否 | [DN-16](BEST_PRACTICE_ABORT_SCOPE_OLD_CASE_CROSSWALK_B02_DESIGN.md#n-dn-16)／[DS-10](BEST_PRACTICE_ABORT_SCOPE_OLD_CASE_CROSSWALK_B02_DESIGN.md#n-ds-10)は別brandのforeign拒否で部分対応。閉鎖済み実constructorの履歴とconsumerを同条件で保持した保証は未代替 | 同じ入力値・世代数でも別constructor／terminalを拒否。先行ownerの履歴を変更せず、自runの内部／外部理由の写像とclose済みconsumerの拒否を保持 |
| N1RG06／[NDB-01](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ndb-01) `rejects a terminal from a different closed source/core without changing its diagnostic history` | native境界試験は別の閉鎖済みsource／coreのterminalを混入。後着ok=false・内部evidence_binding_mismatch、native consumed=0、cleanup confirmed、先行結果不変・先行consumer closedを要求 | DN-16／[DN-19](BEST_PRACTICE_ABORT_SCOPE_OLD_CASE_CROSSWALK_B02_DESIGN.md#n-dn-19)はforeign／closed proofの部分対応。元実core／source・旧ND上位診断の組合せは未代替 | 同core・同source・同attemptを元private消費境界で照合し、foreign側を失効・再消費しない。自runの失敗と先行runの封印履歴・cleanup事実を分離して保持 |

偽readyは「正規readyを一度成立させた後、二度目を拒否」とは独立した故障である。Pの旧fake_readyは本物のregisterを呼んだ上で返却ownerのmarkReadyだけを置換しており、「登録関数自体を呼ばない」入力ではない。この差を消してDの世代1／invalid_stateと一致しただけで回復済みにしない。

N1RG01／02の元assertionは拒否理由・効果数の異なる強さを持つ。将来、SAB側にも取得前停止を追加保証したい場合は新しい受入条件・故障位置として別記し、旧caseの実績や期限を遡及変更しない。

## 4 隣接8case：同一性保証と消費・失敗保持の接点

次のcaseをNS01の主要6件へ統合・吸収して削除しない。NS03の一度消費／close、AP02／03の入口変更、B-03の実行artifact移行へ残差を渡す。

| ID／旧case・正規fullName | 元assertionと未代替の残差 | 将来回復時に対で残す条件 |
|---|---|---|
| N1AD01／[SAB-02](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-sab-02) `refuses copy consumption before returning any accepted summary` | 外部reject internal_review_error・内部evidence_binding_mismatchと後続fresh runの一度消費。DN-15のproof copy拒否は部分対応で、実source draft公開は未代替 | 同値terminal copyは私有identityを持たない。元内部／外部写像と未公開のまま停止することを確認 |
| N1AD02／[NDB-02](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ndb-02) `rejects copy at the actual source boundary and retains both diagnostic layers` | code=internal_review_error・内部evidence_binding_mismatch、native consumed=0・draft=null。DN-15の別proofでは旧二層診断の伝播が未代替 | actual source boundaryでのcopy拒否と旧上位診断を維持。結果のJSON同値を採用資格にしない |
| N1AD03／[SAB-03](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-sab-03) `refuses duplicate consumption before returning any accepted summary` | 外部reject internal_review_error・内部invalid_state。DN-19は部分対応で、二度目呼出し後の旧未公開draft／失敗写像は未代替 | 同terminalの二度目でrunを失敗させ、先行受理を公開成功へ補正しない。fresh別runの成功と失敗run再利用を区別 |
| N1AD04／[NDB-03](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ndb-03) `rejects duplicate at the actual source boundary and retains both diagnostic layers` | 内部invalid_state、native consumed=0・draft=null。DN-19の一度消費だけでは同じ旧publish取消条件・countを代替しない | sourceの一度claimとnative側の受理countを別に確認。数値だけを一致させるため、二段の失敗位置を移さない |
| N1AD05／[SAB-06](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-sab-06) `cannot reuse the real source consumer after close or recover a permit from its draft` | close後consumer拒否、releasePortForからport取得不可、凍結結果・Permit unavailable。DN-19／DS-17では実consumer／Permit境界が未代替 | revoke／close後にtoken・draft・診断からsource consumerやPermitを復元できない。通常Permitの正規発行を変更しない |
| N1AD06／[NDB-07](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ndb-07) `rejects all source consumers after close and does not return source/core identity handles` | 実consumerのclose後拒否とbinding診断・秘密非出力。Dのclose後proof拒否は部分対応 | 同core／sourceのlive handleを公開せず、元consumerの寿命を閉じる。診断projection不変だけで私有参照の退役を証明したとしない |
| N1AD07／[SAB-07](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-sab-07) `maps unexpected private-constructor failure to a fixed internal error and releases admission` | creation付き実source constructorでthrow、外部／内部internal_review_error、後続probeのcleanup closed。DRの部分生成faultは部分対応で同実constructor故障／解放は未代替 | ready／bindingが完成する前の失敗で先行診断とadmissionを保持・解放する。後続fresh成功を、個々の解放操作の直接確認へ過大評価しない |
| N1AD08／[ND-01](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-nd-01) `retains the sealed construction failure before the native owner is created` | 初回clock throwでnative=null・consumptions=0・binding=false・requests=0、constructor診断closed／sealed／clock／teardown confirmed。DRのscalar不正値faultだけでは同copyを代替しない | owner／native未生成prefixと、生成後binding失敗を分ける。先行construction failure copyを固定回収し、未生成を「ready済み」へ補正しない |

N1AD05／06は元test本文の消費後拒否・出力検査を記したものであり、全private graphが解放された証明ではない。Unknownを診断値やfreezeの有無だけで消さない。

## 5 他群へ残す境界と承認前の確認順

ACK-36の「実source→owner bindの成功偽装」は偽readyに似ているが、release／Permitの別供給点である。NS02およびAP02／03の[正規case](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-36)へ残し、N1RG01／02の回復で一緒に完了としない。同様にSAB-09〜11／NDB-04〜06のdraft後失効・return gap・元floorはNS03の個別位置として残る。UN62の旧ND単体保証はB-03で別管理する。

個別承認前の推奨確認順は次の通り。

1. KP01〜05を維持したまま非提供laneを分けられるか、N1EV01〜05と通常sourceの共有生成・会計・closeを確認する。通常経路の保証低下をNS01の非提供へ紛れ込ませない。
2. N1RG01／02を独立した未対応として残し、正規ready成功と偽ready成功の故障位置・効果0の範囲を区別する。元Pの残すassertionと、新しく必要なものを分ける。
3. N1RG03〜06で同constructor／core／source／登録世代の供給点とforeign履歴不変を確認し、N1AD01〜08の消費・失敗・close責務へ渡す。Dの代替不能部分を列単位でレビューする。
4. 失う可能性のある旧assertion、非提供機能、残差の保持先、将来の回復条件を個別記録する。今回レビュー対象外のcaseや未実施試験を「問題なし」へ補完しない。
5. 保証低下を受容するかを別承認へ出す。受容しない残差は回復先行またはリリース停止にし、AP02〜06の撤去・互換変更・試験切替・公開を自動開始しない。

## 6 将来の回復を認めるための記録

元revision／旧case ID・fullName／入力variant／故障位置／期待assertionと診断層、新しい実装境界・case・artifact、共有部分／残差、独立oracle・負対照、実行結果と終了・cleanup確認を揃える。Pの保証をDの成功数へ換算せず、新旧の差は対応表に残す。

sourceの正対照だけでなく、source fallbackなしのcompiled対照が必要である。現行の[compiled SA](../tests/review/fixtures/compiled-source-status-binding.mjs)／[compiled ND](../tests/review/fixtures/compiled-native-session-composition.mjs)は旧入口と基本受理・一部異常を扱うが、N1RG01／02のmarkReady置換を実行するfixtureではない。これらが存在するだけで偽readyのcompiled保証済みとはしない。新しい専用artifact・同一process非干渉・梱包正／負対照は[B-03](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)の別gateへ残す。

将来の試験は元の期限・既定並列度を維持し、秘密・生token・内部handleを観測出力へ出さない。故障注入のための新friend・汎用installer・公開診断からの昇格口を追加しない。実認証／実通信を要するprovenance確認は別承認・未実施として区別する。

本書を埋めたこと、旧case本文にassertionが存在すること、Dで似た拒否理由が得られることは、NS01の保証低下受容・正式binding回復・公開可の根拠にはしない。NS01の保証低下、旧試験の処遇、friend撤去、設定変更・公開は全て未承認のままである。

## 7 今回の静的確認

正規移行台帳・旧test本文とN1EV01〜05のsourceを読取り、主要6case／隣接8caseの残差を対応付けた。これは選択した14caseの文書レビューで、全caseの網羅・新旧同等性や試験成功数ではない。

2026-11-18の静的確認：本書とAP01親文書の2MDについて表6・ローカルlink46・明示anchor27、設計ID19（EV5／RG6／AD8）、14旧caseのID・fullNameと正規台帳の一致を確認した。偽ready2件の旧未対応分類、markReady置換とNDB側のrequest／native操作0、DS-07のduplicate ready条件、既存compiled2fixtureに偽ready置換がないことも本文で照合した。末尾改行・差分空白・AP01〜06の未承認欄維持を確認し、tracked差分はAP01親MD1件、新規MDは本書だけ、stage0、製品・試験・設定の変更0だった。製品moduleのimport／実行、試験再実行、build／packは行っていない。保証回復・保証低下受容・撤去・公開を示す実績は追加しない。

2026-11-18の静的確認（draft-0.2）：設計ID19個（N1EV5／N1RG6／N1AD8）を改名し、本書内に旧名のEV／RG／AD＋数字が冒頭のレビュー注記と上段のdraft-0.1記録以外に残らないこと、新名がdocs・src・testsのほかの文書と重ならないことを確認した。上段のdraft-0.1記録は当時の旧名のまま残す。2MDの表6（列数のずれなし）・ローカルlink48（注記の2件を追加）・明示anchor27の解決、末尾改行・差分空白を再確認した。製品・試験・設定の変更はない。

## 8 RV06・RV08の票の進め方（2026-12-02承認）

2026-12-02、ユーザーがRV06・RV08の票の進め方の判定表をおすすめ案で承認した。[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§9の論点2（案B）で、laneごとに一度のAP01の審査とし、1件ごとの一覧を付けること、RV12と族5はB-03で扱い、RV12は1件ずつのまま残すことを、論点3でRV11の後にRV06・RV08を続けることを決めている。RV11の票は[NS06](BEST_PRACTICE_RELEASE_AP01_NS06_TIME_HANDOFF_GUARANTEE_REVIEW.md)§9〜§11にある。判定表の材料は次のとおり。

- RV06・RV08の①-保留は72件。族3の35件（SA-01〜24、SAB-01〜11。対応表§6）は、候補ではprobeのmoduleがなくファイルが読み込めない。族4の37件（ND-01〜29、NDB-01〜08。[族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)）は、旧rootがなくファイルが読み込めない。
- [保証回復・互換変更レビュー案](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)§4の割り振りでは、SA-01〜24は「RV06／08、通常の会計・入力制約はRV04を維持」、SAB-01〜11とNDB-01〜08は「RV06／08」、ND-01は「RV01のfactory維持とRV06のnative未生成連続性を分離」、ND-02〜29は「RV06／08／12、通常予算はRV04を維持」。同§3は、RV06・RV08を「限定公開では延期候補」とし、RV06の行は「旧実class連続保証低下を個別承認する」、RV08の行は「通常RV01／04／05の同期停止・解放は延期不可」とする。
- ED02（旧SA取得・登録・runnerと再取得拒否）とED03（旧ND friendの取得から専用driverへの経路と、同じslotの再取得の同期拒否）は、非提供として受け入れ済み（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§3・§7）。対応表§6の論点1は、ED02について「ED02で受け入れたのは『旧SA取得・登録・runnerと再取得拒否の保証』で、SAのlaneを通して確かめていた通常経路の保証…まで、非提供として受け入れたわけではない」とし、対応表§7の論点1は「ND旧rootを配布物から外していたことは、保証低下を受け入れた根拠にならない」とする。ED03の範囲は「通常lifecycle、共有診断・resource所有・無bridgeの注入、B-03／UN62は含めない」。
- 本書は主要6caseと隣接8case（§3・§4）を、[NS03](BEST_PRACTICE_RELEASE_AP01_NS03_CONSUMPTION_REVOCATION_GUARANTEE_REVIEW.md)は主要12caseと隣接6case（NS03§3・§4）を対応付けている。2つの文書にIDが出てくる旧caseは、重なりを除いて28件（SA 2・SAB 11・ND 7・NDB 8。grepで数えた）で、72件のうち44件（SA 22件・ND 22件）はどちらにも出てこない。将来の回復条件は、本書§6とNS03§6にある。
- RV07〜RV11は1つのlaneが1つのNS文書に対応していたが、RV06・RV08は2つのlaneが同じ72件を共有している。件数は、これまでで最も多かったRV07（32件）の2倍を超える。
- 判定表の時点の本書のStatusは「限定リリースの公開方針だけ採用済みで、NS01の保証低下は未承認」で、NS03も同じ形だった。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 票の分け方 | 案A。RV06・RV08を1枚の票にし、族ごとに2回に分ける（族3の35件 → 族4の37件） |
| 2 | 票の置き場所 | 案A。NS01に新しい節として足し、NS03には、決まった後に参照の節だけを足す |
| 3 | 票の前にすること | 案A。族ごとに、72件を通常経路と純粋側の既存の試験と読むだけで照らし合わせ、ED02・ED03の範囲に入るか、RV04・RV01（維持）の部分が通常経路の試験にあるかを分ける。NS01・NS03にない44件は、台帳の「未代替」の欄から読む。試験は流さない。結果はチャットで報告する |
| 4 | RV12と重なる件（ND-02〜29）の扱い | 案A。AP01の票では、RV06・RV08の部分（閉じたlaneの連続性）だけを決める。RV12の部分は①-保留のまま、B-03で決める。処遇の欄は、両方を書く形にする |
| 5 | 票の結論の形 | 案A。RV10・RV11と同じにする。閉じたlaneの部分だけのものは、①-削除。純粋・通常の試験が同じ保証を確かめているものは、①-削除（条件付き）。確かめる試験がない純粋・通常の契約（RV04・RV01の維持の部分を含む）は、①-移行。ED02・ED03の範囲そのものは、FR-01と同じく、その承認を根拠に①-削除 |
| 6 | 一覧の欄 | 案A。NS05§9の欄に、「ED02・ED03・RV12との関係」の欄を1つ足す |
| 7 | 判定表の数 | 案A。族3の判定と一覧 → 族4の判定と一覧 → release notesの制限の文（RV06とRV08の2項目を1枚で） → 書き写し（対応表§6と族4の一覧） |
| 8 | 一緒に決めること | 案A。将来の回復条件は、NS01§6とNS03§6を引き、書き換えない。NS01・NS03のStatusには最初から、処遇はAP01の個別の承認に当たると書く。「限定リリースの公開方針」の言葉は落とさない。ファイルの扱い（族3の2ファイル・族4の2ファイルを外すか残すか）は、書き写しの段で決める |

論点5と論点8の承認した案は、判定表では箇条書きだったものを、文につないで写した。

この承認で、72件の1件ごとの処遇、RV12の部分（B-03）、台帳の外の556件の割り振り、①-移行の試験の中身、AP02の取り込みの時期、前置きの「保証低下…は未承認」の扱いは決まらない。

## 9 RV06・RV08の票の判定と一覧：族3（2026-12-02承認）

2026-12-02、ユーザーがRV06・RV08の族3（SA-01〜24、SAB-01〜11の35件）の判定と一覧の判定表をおすすめ案で承認した。§8の論点3のとおり、判定表の前に、35件を通常経路と純粋側の既存の試験と読むだけで照らし合わせ、結果をチャットで報告した。試験は流していない。判定表の材料は次のとおり。

- 35件は、どれも `probeNewStatusAcceptance` に偽のstatus（`synthetic_status`）を渡し、`BoundedReadSession` の `#runStatusAcceptanceProbe`（`src/servicenow/bounded-read.ts`:204）と `#probeStatusAcceptance`（同:230）を通る。SL18の不合格の理由 `sa_private_runner_retained`（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5）から、ED02の非提供の範囲の「runner」はこれだと読める（作業側の読み）。`#probeStatusAcceptance` は、NDのnative status（ED03）とも共有している。
- [旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§6の論点1は、ED02で「SAのlaneを通して確かめていた通常経路の保証…まで、非提供として受け入れたわけではない」とする。[保証回復・互換変更レビュー案](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)§3は、RV04（認証snapshot・元起点／全deadline・単一予算・final予約・admission）とRV05（通常source／worker…・取消と終了）を「維持必須」とし、RV06の行は「旧実class連続保証低下を個別承認する」とする。
- 照らし合わせの結果（作業側の読み）：閉じたlaneの部分だけが23件（SA-01・04・05・09〜16・23、SAB-01〜11）、通常経路か純粋側に同じ保証の試験があるのが10件（SA-02・03・07・08・17・19〜22・24）、通常経路の契約だが試験が見つからないのが2件（SA-06・18）。
- 照らし合わせの最初の報告では、件数を24件・9件とし、純粋側にSAの保証に当たる試験はないとしていた。判定表の前に、件数を数え直して23件・8件に直し、SA-07・08に当たる純粋側の試験（`tests/review/source-values.test.ts`:10。`parseSourceParent` に別のsys_idと余分なscript列を渡して `invalid_response` を確かめる）を見つけた。通常の `readParent` は、`checkedParent`（`src/review/bounded-source.ts`:21）を通して同じ関数を使う。SA-06の不正なUTF-8は、sessionの側の厳しい解読（`src/servicenow/bounded-read.ts`:757）で、`parseSourceParent` の試験は解読の後の値だけを見る。SA-18に当たる通常経路の試験は見つからなかった。
- `tests/review/run-fixed-source.test.ts` にも関連する試験があるが、`abort-scope-evidence-run-stream` の `createFakeRunFixedSource` を使う開発側の試験なので、通常経路の根拠には数えていない。
- 対応表§6の17〜19行は、SA-06〜08の組の行で、組の中で処遇が分かれる。20〜25行（SA-09〜14）は、組の中で処遇が同じ。
- 照らし合わせは、grepで探して読んだ範囲である。見つからなかったとした試験が、ほかのファイルにある可能性はある。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 閉じたlaneの部分だけの23件の処遇 | 案A。条件なしの①-削除（RV06・RV08の閉じたlaneの連続性の低下を受け入れる）。ED02との関係は欄に書き、根拠はAP01の受け入れとする |
| 2 | 同じ保証の試験がある10件の処遇 | 案A。①-削除（条件付き）。実装の段で、挙げた通常経路・純粋側の試験が候補で合格することを確かめてから外す |
| 3 | SA-06（不正なUTF-8の親）の処遇 | 案A。①-移行（通常の `readParent` で、不正なUTF-8の親を `invalid_response` で拒む試験にする） |
| 4 | SA-18（取消済みのrun）の処遇 | 案A。①-移行（通常の `withBoundedUpdateSetSource` に取消済みのsignalを渡し、fetch 0・timer 0・admissionの返却を確かめる試験にする） |
| 5 | 組の行（17〜19行のSA-06〜08） | 案A。組の中で処遇が分かれるので、RV07の8〜13行・RV10の51〜53行と同じく、どの行にも組の中身を書き、どの行がどれかは実装の段で照合する |
| 6 | 一覧の欄 | 案A。NS01§8の論点6のとおり、NS05§9の欄に「ED02・ED03・RV12との関係」を足す |

一覧の「台帳の分類」と「台帳の移行先の候補・差分参照（台帳のとおり）」は、[私的case移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)のとおりに書いた。旧名前は台帳の元宣言の名前で、括弧の中は台帳の入力の区別である。「通常経路・純粋側の試験」「純粋契約・通常の契約か」「ED02・ED03・RV12との関係」「根拠」の欄は、作業側が読んで書いたもので、判定表のとおりである。判定表の一覧の下書きは旧名前を省き、いくつかの件をまとめた行にしていたが、ここでは1件ずつの行にした。一覧に挙げた試験のファイルは、どれも `tests/review/` の下にある。

| ID | 旧名前（`fullName`） | 台帳の分類 | 台帳の移行先の候補・差分参照（台帳のとおり） | 通常経路・純粋側の試験 | 純粋契約・通常の契約か | ED02・ED03・RV12との関係 | 処遇 | 根拠 |
|---|---|---|---|---|---|---|---|---|
| SA-01 | `binds the real source and session continuation before close, without a permit or fallback` | 部分対応 | DN-01、DS-32 | 参照：通常は `operator-release-fallback.test.ts`:142 | いいえ | ED02のrunnerの中 | ①-削除 | 閉じたgateの受理の形は閉じたlaneだけ |
| SA-02 | `accepts 403/no_body as a closed-gate source fact, never EOF or release evidence` | 部分対応 | DN-02 | 通常：`release-gate.test.ts`:89、`bounded-source.test.ts`:56 | 一部（403でpermitを出さない） | 同上 | ①-削除（条件付き） | 通常経路の試験にある |
| SA-03 | `accepts 404/no_body as a closed-gate source fact, never EOF or release evidence` | 部分対応 | DN-03 | 同上 | 一部（404でpermitを出さない） | 同上 | ①-削除（条件付き） | 同上 |
| SA-04 | `does not reenter legacy GET, public source reads or the release/permit decision` | 部分対応 | DB-17、DN-21 | — | いいえ | 同上 | ①-削除 | 閉じたlaneだけ |
| SA-05 | `refuses unconfirmed cleanup and closes without calling fallback` | 部分対応 | DN-07 | — | いいえ | 同上 | ①-削除 | fakeのcleanup申告は閉じたlaneだけ |
| SA-06 | `rejects malformed/foreign parent data before status acceptance`（不正UTF-8: ff） | 部分対応 | DB-29 | 見つからなかった | はい（sessionのUTF-8の厳しい解読） | 同上 | ①-移行 | 確かめる試験がない |
| SA-07 | 同上（異なるsys_id） | 部分対応 | DB-30 | 純粋：`source-values.test.ts`:10 | 一部（別のsys_idを拒む） | 同上 | ①-削除（条件付き） | 純粋側の試験にある |
| SA-08 | 同上（親の余剰script列） | 部分対応 | DB-31 | 同上 | 一部（余分な列を拒む） | 同上 | ①-削除（条件付き） | 同上 |
| SA-09 | `rejects non-profile input before creating authority`（release_status=200） | 未対応 | DN-05 | 参照：通常は `bounded-source.test.ts`:265、`operator-release-fallback.test.ts`:196 | いいえ（SAのprofileの入力） | ED02のrunnerの中 | ①-削除 | 閉じたlaneの入口だけ |
| SA-10 | 同上（release_status=401） | 未対応 | DN-04 | 同上 | いいえ（SAのprofileの入力） | 同上 | ①-削除 | 同上 |
| SA-11 | 同上（cleanup=object） | 部分対応 | DN-14 | 同上 | いいえ（SAのprofileの入力） | 同上 | ①-削除 | 同上 |
| SA-12 | 同上（session=object） | 部分対応 | DS-25、DR-20 | 同上 | いいえ（SAのprofileの入力） | 同上 | ①-削除 | 同上 |
| SA-13 | 同上（fetch=function） | 未対応 | — | 同上 | いいえ（SAのprofileの入力） | 同上 | ①-削除 | 同上 |
| SA-14 | 同上（delay_ms=10001） | 未対応 | — | 同上 | いいえ（SAのprofileの入力） | 同上 | ①-削除 | 同上 |
| SA-15 | `does not relax the existing fixed-200 fake transcript guard` | 部分対応 | DB-06 | 候補では `synthetic_io` を入口で拒む（ED06） | いいえ | 同上 | ①-削除 | 閉じたlaneだけ |
| SA-16 | `copies parent bytes before awaiting and never trusts caller mutation` | 部分対応 | DB-35 | — | いいえ | 同上 | ①-削除 | profileのbytesの写しは閉じたlaneだけ |
| SA-17 | `stops cancellation during delayed fake observation and frees timers/admission` | 部分対応 | DB-37、DN-09 | 通常：`bounded-source.test.ts`:220・231 | 一部（取消でtimerとadmissionを返す。RV04・RV05） | 同上 | ①-削除（条件付き） | 通常経路の試験にある |
| SA-18 | `refuses an already cancelled run before readiness or acceptance` | 部分対応 | DN-12、DR-17 | 見つからなかった | はい（取消済みのrunを拒む。RV04） | 同上 | ①-移行 | 確かめる試験がない |
| SA-19 | `keeps the lowered responseBytes ceiling` | 部分対応 | DB-27 | 通常：`bounded-source.test.ts`:37・47 | 一部（responseBytes。RV04） | 同上 | ①-削除（条件付き） | 通常経路の試験にある |
| SA-20 | `keeps the lowered totalBytes ceiling` | 部分対応 | DB-26 | 通常：`bounded-source.test.ts`:158、`update-set-adapter.test.ts`:166 | 一部（totalBytes。RV04） | 同上 | ①-削除（条件付き） | 同上 |
| SA-21 | `retains final-four reservation at request cap 4` | 部分対応 | DB-21 | 通常：`bounded-source.test.ts`:181、`update-set-adapter.test.ts`:321 | 一部（final予約。RV04） | 同上 | ①-削除（条件付き） | 同上 |
| SA-22 | `retains final-four reservation at request cap 5` | 部分対応 | DB-22 | 同上 | 一部（final予約。RV04） | 同上 | ①-削除（条件付き） | 同上 |
| SA-23 | `rejects the original attempt floor without making a new deadline` | 部分対応 | DB-02、DN-10 | — | いいえ（floorは `#probeStatusAcceptance` の中） | ED02のrunnerの中。ED03とも共有 | ①-削除 | 閉じたlaneだけ |
| SA-24 | `enforces a lowered hard deadline and cancels pending fake I/O without extending it` | 部分対応 | DR-19、DN-11 | 通常：`bounded-source.test.ts`:69・309、`operator-release-fallback.test.ts`:180 | 一部（deadlineを延ばさない。RV04） | ED02のrunnerの中 | ①-削除（条件付き） | 通常経路の試験にある |
| SAB-01 | `refuses a terminal from another closed constructor without changing its history` | 部分対応 | DN-16、DS-10 | — | いいえ | 同上 | ①-削除 | 閉じたlaneのterminal・consumer（本書・NS03） |
| SAB-02 | `refuses copy consumption before returning any accepted summary` | 部分対応 | DN-15 | — | いいえ | 同上 | ①-削除 | 同上 |
| SAB-03 | `refuses duplicate consumption before returning any accepted summary` | 部分対応 | DN-19 | — | いいえ | 同上 | ①-削除 | 同上 |
| SAB-04 | `stops at cancel_pre and discards the unpublished result` | 部分対応 | DN-20 | 参照：通常は `bounded-source.test.ts`:220 | いいえ | 同上 | ①-削除 | consumerの前後の取消は閉じたlaneだけ |
| SAB-05 | `stops at cancel_post and discards the unpublished result` | 部分対応 | DN-28 | 同上 | いいえ | 同上 | ①-削除 | 同上 |
| SAB-06 | `cannot reuse the real source consumer after close or recover a permit from its draft` | 部分対応 | DN-19、DS-17 | 参照：通常は `release-gate.test.ts`:56・79 | いいえ | 同上 | ①-削除 | 閉じたlaneのconsumer。permitの保護は通常経路にある |
| SAB-07 | `maps unexpected private-constructor failure to a fixed internal error and releases admission` | 部分対応 | DR-05〜DR-11 | 参照：通常は `bounded-source.test.ts`:231 | いいえ | 同上（creation objectはED04で撤去） | ①-削除 | private constructorは閉じたlaneだけ |
| SAB-08 | `does not trust a successful-looking ready hook without the registered ready generation` | 未対応 | DS-07 | — | いいえ | ED02のrunnerの中 | ①-削除 | 偽readyとready世代は閉じたlaneだけ（本書） |
| SAB-09 | `checks revocation after draft construction before publishing acceptance` | 部分対応 | DS-31、DN-28 | — | いいえ | 同上 | ①-削除 | draftの後の失効は閉じたlaneだけ（NS03） |
| SAB-10 | `does not publish a result cancelled between the private return and the outer close` | 未対応 | — | — | いいえ | 同上 | ①-削除 | returnと外側closeの間の取消は閉じたlaneだけ（NS03） |
| SAB-11 | `checks the original attempt floor again after draft construction` | 未対応 | DN-10 | — | いいえ | 同上。floorはED03とも共有 | ①-削除 | draftの後のfloorの再確認は閉じたlaneだけ（NS03） |

35件のうち、①-削除が33件（条件なしが23件：SA-01・04・05・09〜16・23、SAB-01〜11。条件付きが10件：SA-02・03・07・08・17・19〜22・24）、①-移行が2件（SA-06・SA-18）。条件なしの①-削除は、論点1のとおり、RV06・RV08の閉じたlaneの連続性の低下を受け入れるものである。族3にはRV12と重なる件はない。将来の回復条件は§6と[NS03](BEST_PRACTICE_RELEASE_AP01_NS03_CONSUMPTION_REVOCATION_GUARANTEE_REVIEW.md)§6のとおりで、書き換えない。SA-18の①-移行で、通常のsourceが取消済みのsignalを同じ形で拒むかは、まだ確かめていない（実装の段で試験を書くときに確かめる）。

この承認で、①-移行の2件の試験の中身、組の行の照合（実装の段）、族4の37件、release notesの制限の文、対応表§6への書き写し、ファイルの扱いは決まらない。

2026-12-13の追記（SA-06の試験）：上の「①-移行の2件の試験の中身」のうち、SA-06（不正なUTF-8）の分を、2026-12-13に承認した（[①-移行の負の対照の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MIGRATION_NEGATIVE_CONTROL_LIST.md)§3.3の論点5）。RV07のACK-20と同じ試験のファイル（`normal-parent-strict.test.ts`）に入れる。旧い入力（`ff` の1バイト）は、JSONとしても読めないので、`fatal: true` の負の対照にならない。新しい入力（正しいparentのJSONの、`state` の値の中に `ff`）で、負の対照を示し、旧い入力は、正の対照として残す。SA-18の分は、決めていない。上の表と、処遇は、変えていない。試験は、書いていない。

2026-12-13の追記（SA-18の試験）：上の「①-移行の2件の試験の中身」のうち、SA-18（取消済みのrun）の分を、2026-12-13に承認した（[①-移行の負の対照の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MIGRATION_NEGATIVE_CONTROL_LIST.md)§3.6）。RV07の `normal-run-limits.test.ts` に入れる。確かめは、`cancelled` で拒まれること、`fetch` が呼ばれないこと、timerが0、その後の新しいrunが通ること、の4つである。上の「通常のsourceが取消済みのsignalを同じ形で拒むかは、まだ確かめていない」について、読んだ範囲の道を、同§3.6に書いた（候補では、sessionを作るときに、取消済みのsignalで止まり、`run` の最初の確かめで、`cancelled` で拒まれる見込みである）。動かしては、確かめていない。実装の段で、試験を書くときに確かめる、という点は、変わらない。これで、①-移行の2件（SA-06、SA-18）の試験の中身は、両方、決まった。上の表と、処遇は、変えていない。試験は、書いていない。

## 10 RV06・RV08の票の判定と一覧：族4（2026-12-02承認）

2026-12-02、ユーザーがRV06・RV08の族4（ND-01〜29、NDB-01〜08の37件）の判定と一覧の判定表をおすすめ案で承認した。§8の論点3のとおり、判定表の前に、37件を通常経路と純粋側の既存の試験と読むだけで照らし合わせ、結果をチャットで報告した。試験は流していない。判定表の材料は次のとおり。

- 37件は、どれも開発用の入口 `probeNativeStatusComposition` に、注入したfakeの `Response` と `parent_bytes` を渡す。この入口は、読み込みの時に旧friend（`takeNativeStatusCompositionProbe`。`src/servicenow/bounded-read.ts`:91）を取る（`src/review/abort-scope-evidence-native-diagnostic.ts`:1648・1653）。入口で `invalid_input` として拒むもの（ND-21〜26・29。同:1655〜1666）は、`#runNativeStatusProbe`（`src/servicenow/bounded-read.ts`:176）に届かない。工場で止まるもの（ND-01・17）は、`#runNativeStatusProbe` の中の工場の `BoundedReadSession.create`（同:191）で止まり、`#probeStatusAcceptance`（同:230）に届かない。ほかは両方を通る。試験のファイルは `tests/review/native-session-composition.test.ts`（ND）と `tests/review/native-session-boundary.test.ts`（NDB）である。
- 通常経路は `withBoundedUpdateSetSource` で、`new BoundedReadSession` を直接作る（`src/servicenow/client.ts`:153）。RV01で維持する工場の `BoundedReadSession.create` は、`tests/review/construction-transaction.test.ts` が確かめている（:7 最初の時計がthrow、:140 不正な時計の値、:163 不変の失敗データ）。NDの経路も、`#runNativeStatusProbe` の中でこの工場を通る（`src/servicenow/bounded-read.ts`:191）。
- 本文のcancelが拒まれたとき、通常経路は `.catch(() => {})` で捨てるだけである（`src/servicenow/bounded-read.ts`:768・769）。`cancel_rejected` を残すことを確かめる試験は、grepで探した範囲では、`abort-scope-evidence-*` のmoduleと、`src/servicenow/` の `review-bootstrap-body`・`review-native-*` のmoduleの試験にある。このうち `review-bootstrap-body`・`review-native-body`・`review-native-adapter` は `src/servicenow/review-bootstrap-contract.ts`:4〜6 から使われ、その契約を作るのは `#prepareCompositionIO`（`src/servicenow/bounded-read.ts`:383〜401）で、composition側である。`review-native-contract`（`tests/review/native-ownership-contract.test.ts` が読み込む）は、`src` の中のどこからも読み込まれていない。`withBoundedUpdateSetSource` を通す試験にはない。
- [族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)では、37件は1件ずつの行（564〜600行）で、組の行はない。laneはNDBが「RV06／08」、ND-01が「RV01／RV06」、ND-02〜29が「RV06／08／12」である。ND-30（601行）は37件の外で、すでに「①-削除（族1、ED03）」である。
- [私的case移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)のND-01の注記は「旧初回clock throw→native null・実失敗copy回収の同caseは未移行」である。`construction-transaction.test.ts`:7 が工場の側を確かめているので、未移行として残るのはnative nullの部分だけと読める（作業側の読み）。
- 族3（§9）と同じ契約の件がある：ND-13とSA-06（不正なUTF-8、①-移行）、ND-17とSA-18（取消済みのrun、①-移行）、ND-03〜06とSA-02・03、ND-09〜12とSA-19〜22、ND-14・15とSA-07・08、ND-16とSA-17、ND-19とSA-24（いずれも条件付き）、ND-18とSA-23、NDBとSAB（いずれも①-削除）。
- 照らし合わせで、`construction-transaction.test.ts`:111 を見つけた。取消済みのsignalで `new BoundedReadSession` を作り、`cancelled`・timer 0本・次のsessionが作れることを確かめる試験である。§9の照らし合わせでは挙げていなかった。sourceを経由せず、fetch 0回も直接は確かめていない。
- 照らし合わせは、grepで探して読んだ範囲である。見つからなかったとした試験が、ほかのファイルにある可能性はある。`tests/review/canonical-session-migration.test.ts` の「legacy oracle」の試験（:106など）は数えていない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 閉じたlaneの部分だけの20件（ND-02・18・20〜29、NDB-01〜08）の処遇 | 案A。条件なしの①-削除。関連する通常経路の試験は参照として書く |
| 2 | 同じ保証の試験がある14件（ND-03〜12・14〜16・19）の処遇 | 案A。①-削除（条件付き）。実装の段で、挙げた通常経路・純粋側の試験が候補で合格することを確かめてから外す |
| 3 | ND-01（RV01の工場とRV06の分離）の処遇 | 案A。①-削除（条件付き）。工場の部分の根拠は `construction-transaction.test.ts`:7・140・163。native null の部分は閉じたlaneとする |
| 4 | ND-07・08のcancel拒否の部分 | 案A。条件付き（401・403の状態の部分を根拠にする）。拒否を診断として残す部分は、閉じたlane・RV12とする |
| 5 | ND-13の処遇 | 案A。①-移行。SA-06と同じ1本の試験で足りるとし、処遇の欄にそう書く |
| 6 | ND-17の処遇 | 案A。①-移行。SA-18と同じ1本の試験とし、:111 は参照として書く |
| 7 | 処遇の欄のRV12の部分の書き方 | 案A。ND-02〜29は、例えば「①-削除（条件付き。RV06・RV08、NS01§10）。RV12の部分は①-保留（B-03）」とする。ND-01とNDBは、RV06・RV08の処遇だけを書く |
| 8 | 記録の置き場所と、SA-18の参照 | 案A。NS01に§10（判定と一覧、37行・9欄）を足し、Statusを改める。:111 は§10の材料に書くだけで、§9は変えない。対応表§7と族4の一覧は、書き写しの段まで変えない |

論点7の例は、対応表§7・族4の一覧に書き写すときの形である。本書の一覧は本書の中にあるので、§9と同じく「RV06・RV08、NS01§10」を省き、「①-削除（条件付き）。RV12の部分は①-保留（B-03）」の形で書いた。

一覧の「台帳の分類」と「台帳の移行先の候補・差分参照（台帳のとおり）」は、台帳のとおりに書いた。旧名前は台帳のとおりである。「通常経路・純粋側の試験」「純粋契約・通常の契約か」「ED02・ED03・RV12との関係」「根拠」の欄は、判定表の前の照らし合わせの報告をもとに、記録の際に作業側が読んで書いたものである（族4の判定表には一覧の下書きがなかった）。照らし合わせの報告では、ND-03〜06とND-09・10の通常経路の試験をそれぞれ1つの行にまとめて挙げたが、ここでは1件ずつ、その件の状態・上限を確かめる試験だけを書いた（403の件はND-03・05、404の件はND-04・06。responseBytesはND-09、totalBytesはND-10。ND-10には§9のSA-20と同じく `update-set-adapter.test.ts`:166 も足した）。一覧に挙げた試験のファイルは、どれも `tests/review/` の下にある。

| ID | 旧名前（`fullName`） | 台帳の分類 | 台帳の移行先の候補・差分参照（台帳のとおり） | 通常経路・純粋側の試験 | 純粋契約・通常の契約か | ED02・ED03・RV12との関係 | 処遇 | 根拠 |
|---|---|---|---|---|---|---|---|---|
| ND-01 | `retains the sealed construction failure before the native owner is created` | 部分対応 | DR-23、DR-24、DR-25 | 工場：`construction-transaction.test.ts`:7・140・163 | 一部（最初の時計の失敗で、工場が封印した失敗のcopyを返す。RV01） | 入口はED03の範囲。RV01の工場は維持 | ①-削除（条件付き） | 工場の部分は工場の試験にある。native nullの部分は閉じたlaneだけ |
| ND-02 | `connects native cleanup and the sole consumer to a fresh real-class session/source before close` | 部分対応 | DN-01 | 参照：通常は `bounded-source.test.ts`:284、`release-gate.test.ts`:79 | いいえ | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | native cleanupとconsumerの結び付けは閉じたlaneだけ |
| ND-03 | `accepts 403/body=true once, with no public release decision` | 部分対応 | DN-01 | 通常：`bounded-source.test.ts`:56、`release-gate.test.ts`:89 | 一部（403で公開の判断をしない） | 入口はED03の範囲。RV12の部分あり | ①-削除（条件付き）。RV12の部分は①-保留（B-03） | 通常経路の試験にある |
| ND-04 | `accepts 404/body=true once, with no public release decision` | 部分対応 | DN-01、DN-03、DN-09 | 通常：`release-gate.test.ts`:89、`operator-release-fallback.test.ts`:161 | 一部（404で公開の判断をしない） | 入口はED03の範囲。RV12の部分あり | ①-削除（条件付き）。RV12の部分は①-保留（B-03） | 同上 |
| ND-05 | `accepts 403/body=false once, with no public release decision` | 部分対応 | DN-02 | ND-03と同じ | 一部（403で公開の判断をしない） | 入口はED03の範囲。RV12の部分あり | ①-削除（条件付き）。RV12の部分は①-保留（B-03） | 同上 |
| ND-06 | `accepts 404/body=false once, with no public release decision` | 部分対応 | DN-03 | ND-04と同じ | 一部（404で公開の判断をしない） | 入口はED03の範囲。RV12の部分あり | ①-削除（条件付き）。RV12の部分は①-保留（B-03） | 同上 |
| ND-07 | `preserves HTTP 401 and rejected cleanup through actual session closure` | 部分対応 | DN-08 | 通常：`bounded-source.test.ts`:108・139、`update-set-adapter.test.ts`:160、`operator-release-fallback.test.ts`:161。cancel拒否の通常経路の試験はない | 一部（401で `authentication_failed`） | 入口はED03の範囲。RV12の部分あり | ①-削除（条件付き）。RV12の部分は①-保留（B-03） | 状態の部分は通常経路の試験にある。拒否を診断として残す部分は閉じたlane・RV12 |
| ND-08 | `preserves HTTP 403 and rejected cleanup through actual session closure` | 部分対応 | DN-07 | 通常：`bounded-source.test.ts`:56、`release-gate.test.ts`:89。cancel拒否の通常経路の試験はない | 一部（403で公開の判断をしない） | 入口はED03の範囲。RV12の部分あり | ①-削除（条件付き）。RV12の部分は①-保留（B-03） | 同上 |
| ND-09 | `keeps canonical responseBytes cap and diagnostics before native acquisition` | 部分対応 | DB-27 | 通常：`bounded-source.test.ts`:37・47・265 | 一部（responseBytes。RV04） | 入口はED03の範囲。RV12の部分あり | ①-削除（条件付き）。RV12の部分は①-保留（B-03） | 通常経路の試験にある |
| ND-10 | `keeps canonical totalBytes cap and diagnostics before native acquisition` | 部分対応 | DB-26 | 通常：`bounded-source.test.ts`:158・265、`update-set-adapter.test.ts`:166 | 一部（totalBytes。RV04） | 入口はED03の範囲。RV12の部分あり | ①-削除（条件付き）。RV12の部分は①-保留（B-03） | 同上 |
| ND-11 | `keeps four final slots at request cap 4` | 部分対応 | DB-21 | 通常：`bounded-source.test.ts`:181、`update-set-adapter.test.ts`:321 | 一部（final予約。RV04） | 入口はED03の範囲。RV12の部分あり | ①-削除（条件付き）。RV12の部分は①-保留（B-03） | 同上 |
| ND-12 | `keeps four final slots at request cap 5` | 部分対応 | DB-22 | 同上 | 一部（final予約。RV04） | 入口はED03の範囲。RV12の部分あり | ①-削除（条件付き）。RV12の部分は①-保留（B-03） | 同上 |
| ND-13 | `retains invalid parent rejection before native acquisition 0` | 部分対応 | DB-29 | 見つからなかった | はい（sessionのUTF-8の厳しい解読） | 入口はED03の範囲。RV12の部分あり | ①-移行（SA-06と同じ試験）。RV12の部分は①-保留（B-03） | 確かめる試験がない |
| ND-14 | `retains invalid parent rejection before native acquisition 1` | 部分対応 | DN-12 | 純粋：`source-values.test.ts`:10 | 一部（`{}` を拒む） | 入口はED03の範囲。RV12の部分あり | ①-削除（条件付き）。RV12の部分は①-保留（B-03） | 純粋側の試験にある |
| ND-15 | `retains invalid parent rejection before native acquisition 2` | 部分対応 | DB-30 | 同上 | 一部（別のsys_idを拒む） | 入口はED03の範囲。RV12の部分あり | ①-削除（条件付き）。RV12の部分は①-保留（B-03） | 同上 |
| ND-16 | `synchronously revokes on external cancel, joins the same cleanup until the original boundary and retains late facts` | 部分対応 | DN-09、DN-10 | 通常：`bounded-source.test.ts`:220・231、`update-set-adapter.test.ts`:132 | 一部（取消でtimerとadmissionを返す。RV04・RV05） | 入口はED03の範囲。RV12の部分あり | ①-削除（条件付き）。RV12の部分は①-保留（B-03） | 通常経路の試験にある。同じcleanupを待つことと遅れた事実は閉じたlaneだけ |
| ND-17 | `stops an already cancelled run before readiness or native creation and frees admission` | 部分対応 | DN-12 | 見つからなかった。参照：`construction-transaction.test.ts`:111 | はい（取消済みのrunを止める。RV04） | 入口はED03の範囲。RV12の部分あり | ①-移行（SA-18と同じ試験）。RV12の部分は①-保留（B-03） | 確かめる試験がない。:111はsourceを経由しない |
| ND-18 | `uses the canonical clock and does not create a fresh cleanup deadline` | 部分対応 | DN-10、DB-02 | 参照：通常は `bounded-source.test.ts`:69・309 | いいえ（floorは `#probeStatusAcceptance` の中） | 入口はED03の範囲。floorはED02のrunnerと共有。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 閉じたlaneだけ |
| ND-19 | `keeps deadline_exceeded only when the canonical run deadline itself is reached` | 部分対応 | DN-11 | 通常：`bounded-source.test.ts`:69・309、`update-set-adapter.test.ts`:132 | 一部（runの期限。RV04） | 入口はED03の範囲。RV12の部分あり | ①-削除（条件付き）。RV12の部分は①-保留（B-03） | 通常経路の試験にある |
| ND-20 | `rejects reuse of the injected Response across fresh actual-class runs` | 部分対応 | DN-13 | — | いいえ（注入する `Response`） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 注入は閉じたlaneだけ |
| ND-21 | `rejects caller session supply` | 未対応 | — | 参照：通常は `operator-release-fallback.test.ts`:196、`construction-transaction.test.ts`:160 | いいえ（閉じたlaneの入力） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 閉じたlaneの入口だけ |
| ND-22 | `rejects caller consumer supply` | 未対応 | — | 同上 | いいえ（閉じたlaneの入力） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 同上 |
| ND-23 | `rejects caller driver supply` | 未対応 | — | 同上 | いいえ（閉じたlaneの入力） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 同上 |
| ND-24 | `rejects caller cleanup supply` | 部分対応 | DN-14 | 同上 | いいえ（閉じたlaneの入力） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 同上 |
| ND-25 | `rejects caller binding supply` | 未対応 | — | 同上 | いいえ（閉じたlaneの入力） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 同上 |
| ND-26 | `rejects caller fetch supply` | 未対応 | — | 同上 | いいえ（閉じたlaneの入力） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 同上 |
| ND-27 | `returns frozen diagnostic copies with no live session/source/budget/consumer capabilities` | 部分対応 | DR-21、DN-10 | 参照：`construction-transaction.test.ts`:163、`operator-release-fallback.test.ts`:142 | いいえ（probeの結果の形） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | probeの結果の形は閉じたlaneだけ |
| ND-28 | `copies parent bytes with native accessors and never invokes shadow getters` | 未対応 | DN-22 | — | いいえ（`parent_bytes` は閉じたlaneの入力） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 閉じたlaneの入力だけ |
| ND-29 | `rejects proxy/accessor input and shared parent storage without exposing exception text` | 部分対応 | DB-13、DN-14 | 参照：`construction-transaction.test.ts`:145 | いいえ（閉じたlaneの入力） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 同上 |
| NDB-01 | `rejects a terminal from a different closed source/core without changing its diagnostic history` | 部分対応 | DN-16、DN-19 | 参照：通常は `release-gate.test.ts`:56 | いいえ | 入口はED03の範囲 | ①-削除 | composition sourceのconsumerは閉じたlaneだけ。permitは別のobject |
| NDB-02 | `rejects copy at the actual source boundary and retains both diagnostic layers` | 部分対応 | DN-15 | 同上 | いいえ | 入口はED03の範囲 | ①-削除 | 同上 |
| NDB-03 | `rejects duplicate at the actual source boundary and retains both diagnostic layers` | 部分対応 | DN-19 | 同上 | いいえ | 入口はED03の範囲 | ①-削除 | 同上 |
| NDB-04 | `discards unpublished drafts at cancel_pre and preserves cancellation` | 部分対応 | DN-20 | 参照：通常は `bounded-source.test.ts`:220 | いいえ | 入口はED03の範囲 | ①-削除 | consumerの前後・間の取消は閉じたlaneだけ |
| NDB-05 | `discards unpublished drafts at cancel_post and preserves cancellation` | 部分対応 | DN-28 | 同上 | いいえ | 入口はED03の範囲 | ①-削除 | 同上 |
| NDB-06 | `discards unpublished drafts at cancel_gap and preserves cancellation` | 未対応 | — | 同上 | いいえ | 入口はED03の範囲 | ①-削除 | 同上 |
| NDB-07 | `rejects all source consumers after close and does not return source/core identity handles` | 部分対応 | DS-17、DN-19 | 参照：通常は `release-gate.test.ts`:79、`bounded-source.test.ts`:284 | いいえ | 入口はED03の範囲 | ①-削除 | 閉じたlaneのconsumer。permitとsourceの保護は通常経路にある |
| NDB-08 | `does not trust a successful-looking ready callback without the same registered generation` | 未対応 | DS-07 | — | いいえ | 入口はED03の範囲 | ①-削除 | 偽readyとready世代は閉じたlaneだけ（本書） |

37件のうち、①-削除が35件（条件なしが20件：ND-02・18・20〜29、NDB-01〜08。条件付きが15件：ND-01・03〜12・14〜16・19）、①-移行が2件（ND-13・17。SA-06・SA-18と同じ試験）。条件なしの①-削除は、論点1のとおり、RV06・RV08の閉じたlaneの連続性の低下を受け入れるものである。ND-02〜29の28件のRV12の部分は、§8の論点4のとおり、①-保留のままB-03で決める。「ED02・ED03・RV12との関係」の欄の「入口はED03の範囲」は、37件が、旧friendを取った入口 `probeNativeStatusComposition` を通ることを指す。[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§7の論点1のとおり、37件の保証そのものはED03の承認に入らない。ED02（SAのrunner）とは、`#probeStatusAcceptance` を共有するだけである。将来の回復条件は§6と[NS03](BEST_PRACTICE_RELEASE_AP01_NS03_CONSUMPTION_REVOCATION_GUARANTEE_REVIEW.md)§6のとおりで、書き換えない。

この承認で、RV12の部分（B-03）、①-移行の試験の中身、release notesの制限の文、対応表§7と族4の一覧への書き写し、ファイルの扱い、NS03の参照の節は決まらない。

2026-12-10の追記：上の「ND-02〜29の28件のRV12の部分は、§8の論点4のとおり、①-保留のままB-03で決める。」は、書いた時点のことである。28件のRV12の部分の処遇は、2026-12-10に、[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.8で決まった（1件ごとの候補は同§4.7）。①-削除（条件付き）が11件（ND-02〜08・16・19・20・27）、①-削除が16件（ND-09〜15・17・21〜26・28・29）、①-移行が1件（ND-18）である。RV06・RV08の部分の処遇は、変わらない。上の表、一覧、本文は、承認の記録として変えていない。族4の一覧の処遇の欄には、書き写した。条件付きの確認と、①-移行の試験は、実装の段で行う。

2026-12-13の追記（ND-13の試験の置き場所）：ND-13は、上の表のとおり、SA-06と同じ試験で受ける。その試験の置き場所は、`normal-parent-strict.test.ts` と決まった（[①-移行の負の対照の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MIGRATION_NEGATIVE_CONTROL_LIST.md)§3.3の論点5・7。2026-12-13承認）。ND-17は、SA-18と一緒に、後で扱う。上の表と、処遇は、変えていない。

2026-12-13の追記（ND-17の試験の置き場所）：ND-17は、上の表のとおり、SA-18と同じ試験で受ける。その試験の置き場所は、`normal-run-limits.test.ts` と決まった（[①-移行の負の対照の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MIGRATION_NEGATIVE_CONTROL_LIST.md)§3.6の論点2・6。2026-12-13承認）。ND-17のRV12の部分（nativeを作らないこと）は、RV12の審査で、①-削除と決まっていて、置き換えない。上の表の「RV12の部分は①-保留（B-03）」は、書いた時点のことである。上の表と、処遇は、変えていない。

## 11 RV06・RV08のrelease notesの制限の文（2026-12-02承認）

2026-12-02、ユーザーがRV06・RV08のrelease notesの制限の文の判定表をおすすめ案で承認した。§8の論点7のとおり、族4の判定と一覧の後に、RV06とRV08の2項目を1枚の判定表で決めた。判定表の材料は次のとおり。

- [NS02](BEST_PRACTICE_RELEASE_AP01_NS02_ACK_RELEASE_GUARANTEE_REVIEW.md)§12で決めた形を、[NS04](BEST_PRACTICE_RELEASE_AP01_NS04_SESSION_PROJECTION_GUARANTEE_REVIEW.md)§9、[NS05](BEST_PRACTICE_RELEASE_AP01_NS05_OBSERVATION_COMPARISON_GUARANTEE_REVIEW.md)§10、[NS06](BEST_PRACTICE_RELEASE_AP01_NS06_TIME_HANDOFF_GUARANTEE_REVIEW.md)§11も使っている。`CHANGELOG.md` はAP06の段まで変えないこと、英文の案と日本語の対訳を作ること、見出しは `### Not included in this release` とすること、試験の処遇の件数は書かないこと、通常経路は「この版の範囲に残る」とし試験し直したとは言わないこと、言わないこと（安全・移行が終わった・壊れている）を書くこと、票ごとに1項目ずつ足し公開の段でAP01の1つの段にまとめることである。
- [AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§3は、非提供の範囲を、NS01／RV06の行で「閉鎖status／native laneを同実session／sourceへ正式結合する機能」、NS03／RV08の行で「閉鎖status／nativeの一度消費・draft採用と外側closeまでの新しい本番経路」とする。NS01の行の「未代替保証・正規caseの例」の欄には「同constructor・登録ready世代・同core／source」、NS03の行の同じ欄には「draft後失効、private return→外側close間取消、元floor再確認」がある。NS03の行の「将来その範囲を提供する前の回復条件」の欄には「confirmedでない解放はUnknownのまま」とある。
- 本書§1は「既存通常sourceのReleasePermit・C方式・認証・workerを非提供へ追加するものではない」とし、[NS03](BEST_PRACTICE_RELEASE_AP01_NS03_CONSUMPTION_REVOCATION_GUARANTEE_REVIEW.md)§1は「通常source／workerの取消・終了・既存Permitの保証まで延期しない」とする。
- NS02§12・NS04§9・NS05§10の英文の案には「This is a scope decision, not a removal of its code.」の1文がある。一方、[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5の `### Removed` の文案には、AP02の段を条件とした「(With the AP02 S01/S06 stage) the status acceptance probe accessor `takeStatusAcceptanceProbe` is no longer exported. (ED02)」と「(With the AP02 S01/S06 ND stage) the native status composition probe accessor `takeNativeStatusCompositionProbe` is no longer exported. (ED03)」の行がある。RV06・RV08の閉じたlaneはこの2つの入口を通るので、前の3つと同じ1文を置くと、AP02が入ったときにこの2行と食い違う（作業側の読み）。RV11では同じ形の食い違いがあり、NS06§11の論点5で、1文を置かず、AP06の段で扱うと記録した。
- AP01詳細§3は、旧ND単体のissuer／consumer・注入reader cleanup／provenance／seal（RV12、UN62）を「NS01〜06を非提供にしただけで放棄しない」とし、B-03に残す。NS06§11では、このような移行の責務には触れていない。
- NS05§10とNS06§11では、純粋側の値の部品に触れないとした。RV06・RV08に当たる値の部品は見当たらない（作業側の読み）。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 案を置く場所 | 案A。NS01に§11として2項目を記録する。NS03は今は変えない（参照の節は書き写しの後） |
| 2 | 書く中身 | 案A。NS06§11と同じ構成にする（非提供の範囲、通常経路は範囲に残り試験し直したとは言わないこと、言わないこと、AP01詳細§3への参照）。件数、条件付き、①-移行、ED02・ED03の承認は書かない |
| 3 | 「not a removal of its code」の1文 | 案A。置かず、Removedも引かない。ED02・ED03のRemovedの行との食い違いは、NS06§11と同じく、AP02の取り込みが決まった後にAP06でまとめて扱うと記録する |
| 4 | RV06の非提供の範囲の書き方 | 案A。「開発中の閉じたstatus・nativeの経路を、実際のreviewのsessionとsourceへ正式に結び付ける本番の接続（同じconstructor、同じ登録したready世代、同じcore・sourceへの結び付けを含む）」とする |
| 5 | RV08の非提供の範囲の書き方 | 案A。「開発中の閉じたstatus・nativeの経路の結果を一度だけ消費し、draftを採用し、外側のcloseまで運ぶ新しい本番の経路（draftの後の失効、privateな返却と外側のcloseの間の取消、元のfloorの再確認を含む）」とする |
| 6 | 範囲に残る通常経路の書き方 | 案A。RV06はNS01§1の「既存の通常sourceのReleasePermit、C方式のrelease設定、認証、worker」。RV08はNS03§1の「既存の通常sourceとworkerの取消・終了、既存のReleasePermit」 |
| 7 | Unknown、RV12・B-03に触れるか | 案A。触れない |
| 8 | 一緒に決めること | 案A。NS01のStatusに1文を足す。NS03・対応表・族4の一覧・個別承認票§5は変えない。値の部品には触れない |

論点3のとおり、ここに記録しておく：個別承認票§5の `### Removed` の文案のED02・ED03の行（AP02の段を条件として、`takeStatusAcceptanceProbe` と `takeNativeStatusCompositionProbe` をexportしなくなるとする行）と、NS02§12・NS04§9・NS05§10の「This is a scope decision, not a removal of its code.」の1文との食い違いは、NS06§11で記録したU2の行の食い違いと同じく、AP02の取り込みが決まった後、公開の段（AP06）でAP01の項目をまとめるときに扱う。個別承認票§5の文案と、NS02・NS04・NS05の文は、この承認では変えていない。

論点6の案で「NS01§1の」「NS03§1の」に続けて引いた語句は、本書§1とNS03§1を作業側がrelease notesの言葉に言い換えたもので、両§1の原文そのものではない（原文は上の材料の箇条のとおり）。論点6の案の「NS01§1」は、判定表のとおりに写した。論点4・5の括弧の中は、AP01詳細§3のNS01・NS03の行の「未代替保証・正規caseの例」の欄から、作業側が読んで書いたものである。英文の案と対訳の言い回しは、作業側が判定表に出した案から来ている。

英文の案：

```text
### Not included in this release

- AP01 NS01/RV06: a production connection that formally binds the closed status and native paths under development to an actual review session and source, including binding them to the same constructor, the same registered ready generation and the same core and source, is not offered. The existing normal source's ReleasePermit, its C-mode release configuration, authentication and the worker stay within this release's scope; this note does not claim that they were re-tested. Not offering this connection does not mean that it is safe, that its old tests have been migrated, or that it is broken. Details: docs/BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md (§3).
- AP01 NS03/RV08: a new production path that consumes a result of the closed status and native paths under development once, adopts its draft and carries it to the outer close, including revocation after the draft, cancellation between the private return and the outer close, and the recheck of the original deadline floor, is not offered. Cancellation and termination of the existing normal source and worker, and the existing ReleasePermit, stay within this release's scope; this note does not claim that they were re-tested. Not offering this path does not mean that it is safe, that its old tests have been migrated, or that it is broken. Details: docs/BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md (§3).
```

日本語の対訳（RV06）：AP01 NS01／RV06：開発中の閉じたstatus・nativeの経路を、実際のreviewのsessionとsourceへ正式に結び付ける本番の接続は、提供しない。同じconstructor、同じ登録したready世代、同じcore・sourceへの結び付けを含む。既存の通常sourceのReleasePermit、そのC方式のrelease設定、認証、workerは、この版の範囲に残る。この文は、それらを試験し直したとは言わない。この接続を提供しないことは、安全であることも、旧試験の移行が終わったことも、壊れていることも意味しない。詳細：AP01詳細§3。

日本語の対訳（RV08）：AP01 NS03／RV08：開発中の閉じたstatus・nativeの経路の結果を一度だけ消費し、draftを採用し、外側のcloseまで運ぶ新しい本番の経路は、提供しない。draftの後の失効、privateな返却と外側のcloseの間の取消、元のfloorの再確認を含む。既存の通常sourceとworkerの取消・終了と、既存のReleasePermitは、この版の範囲に残る。この文は、それらを試験し直したとは言わない。この経路を提供しないことは、安全であることも、旧試験の移行が終わったことも、壊れていることも意味しない。詳細：AP01詳細§3。

この承認で、`CHANGELOG.md` に載せる時期と版（AP06）、公開の段でAP01の項目をどうまとめるか、AP02の取り込みの時期、Removedの項との食い違いの最終的な扱い、対応表§6・§7と族4の一覧への書き写し、ファイルの扱い、NS03の参照の節、RV12の部分（B-03）は決まらない。

## 12 RV06・RV08の票の判定と一覧：族4の台帳の外のprobeの8件（2026-12-06承認）

2026-12-06、ユーザーがprobeの8件の1件ごとの判定表をおすすめ案で承認した。8件は、族4の台帳の外の556件のうち、`probeNativeStatusComposition` を通る `native-construction-recovery` #5〜7・9と `native-diagnostic-facts-workflow` #22〜25である（#は[族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)の番号）。556件のlaneはRV12（B-03）で、この8件はRV06・RV08・ED03と重なる（[下ごしらえ](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_OUT_OF_LEDGER_LANE_PREP.md)§5）。下ごしらえ§6の論点2の進め方（2026-12-04承認）により、§10と同じく、判定表の前に8件を通常経路と純粋側の試験と読むだけで照らし合わせ、結果をチャットで報告した。試験は流していない。判定表の材料は次のとおり。

- 8件は、§10の37件と同じ入口 `probeNativeStatusComposition` を通る。旧rootのコメントでは、この入口は「ND-03 fresh real-class/fake-I/O composition」である。
- #5は、旧rootの348行の `run` のJoinCellの組み立ての失敗を保持し、予約も送信もしないことを確かめる。`construction-transaction.test.ts`:7・47は工場の失敗の試験で、同じ保証ではない（作業側の読み）。
- #6は、`parent_bytes` の写しを1回だけ0で埋めることを確かめる。`parent_bytes` は閉じたlaneの入力で、ND-28と同じである。
- #7は、破棄の失敗を再試行せず、先の401（`authentication_failed`）を上書きせず、次のprobeが成功することを確かめる。401の部分は `bounded-source.test.ts`:108・139にあり、ND-07と同じである。
- #9は、準備の失敗で最初のsessionのstopがthrowしても、ND-03のbeginを終えることを確かめる。構築の後のsessionの `stop`（`src/servicenow/bounded-read.ts`:662。構築の途中なら668行で戻る）は、676行で `#compositionRevoke` を呼び、それは `#probeStatusAcceptance` の中の256行で `native?.stop` を呼ぶ。通知の先はnativeである。`construction-transaction.test.ts`:97は工場の中のstopで、同じ保証ではない（作業側の読み）。
- #22〜25は、注入した同じ `Response` の使い回しを拒むことを確かめる。ND-20と同じである。
- RV04：#5・#9は予算と予約の値を確かめるが、probeの結果の値で、RV04の通常経路の保証は `bounded-source.test.ts`:181、`update-set-adapter.test.ts`:321、`construction-transaction.test.ts`:47・104などにある。8件はRV04の通常経路の保証を確かめていないと読んだ（作業側の読み）。
- 照らし合わせは、grepで探して読んだ範囲である。見つからなかったとした試験が、ほかのファイルにある可能性はある。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | #5 | 案A。①-削除（条件なし）。RV12の部分は①-保留（B-03）。`construction-transaction.test.ts`:7・47は参照として書く |
| 2 | #6 | 案A。①-削除（条件なし）。RV12の部分は①-保留 |
| 3 | #7 | 案A。①-削除（条件付き。`bounded-source.test.ts`:108・139が候補で合格すること）。破棄と次のprobeの部分は閉じたlane。RV12の部分は①-保留 |
| 4 | #9 | 案A。①-削除（条件なし）。RV12の部分は①-保留。`construction-transaction.test.ts`:97は参照として書く |
| 5 | #22〜25 | 案A。4件とも①-削除（条件なし）。RV12の部分は①-保留 |
| 6 | 判定と一覧の置き場所 | 案A。NS01に§12を足し、Statusに1文を足す。下ごしらえの文書には、§6の論点2に参照と決裁記録を書く |
| 7 | 一覧の欄 | 案A。§10の欄から、台帳の欄（ID・台帳の分類・移行先の候補）を、族4の一覧の#と名前に置き換える。ほかの欄は§10と同じにする |
| 8 | 族4の一覧への書き写し | 案A。同じcommitで、族4の一覧の8行の処遇の欄に書き写す。対応表§7にも、日付のある追記を足す。laneの欄は変えない |
| 9 | 一緒に決めること | 案A。§11のrelease notesの文は変えない。条件付きの確認（#7）は実装の段で行う。2つのファイルは変えずに残す |

一覧の「通常経路・純粋側の試験」「純粋契約・通常の契約か」「ED02・ED03・RV12との関係」「根拠」の欄は、判定表の前の照らし合わせの報告をもとに、記録の際に作業側が読んで書いたものである。処遇の欄は、§10と同じく、本書の中では「RV06・RV08、NS01§12」を省いた。

| # | ファイル | 名前（`fullName`） | 通常経路・純粋側の試験 | 純粋契約・通常の契約か | ED02・ED03・RV12との関係 | 処遇 | 根拠 |
|---|---|---|---|---|---|---|---|
| 5 | `native-construction-recovery` | `retains the native failure before the real-class fake driver can reserve or dispatch` | 参照：`construction-transaction.test.ts`:7・47（どちらも工場の失敗） | いいえ（失敗を入れるのは、旧rootの348行の `run` のJoinCellの組み立て） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | nativeの組み立ての失敗の保持は閉じたlaneだけ。予算・予約の値は、probeの結果の形として確かめている |
| 6 | `native-construction-recovery` | `disposes the same parent bytes once even when inner and outer close both reject` | — | いいえ（`parent_bytes` は閉じたlaneの入力。ND-28と同じ） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 閉じたlaneの入力だけ |
| 7 | `native-construction-recovery` | `does not retry failed disposal or overwrite an earlier HTTP failure` | 通常：`bounded-source.test.ts`:108・139。破棄の部分と次のprobeの部分の通常経路の試験はない | 一部（401で `authentication_failed`。ND-07と同じ） | 入口はED03の範囲。RV12の部分あり | ①-削除（条件付き）。RV12の部分は①-保留（B-03） | 401の部分は通常経路の試験にある。破棄を再試行しないことと次のprobeは閉じたlaneだけ |
| 9 | `native-construction-recovery` | `ends ND-03 begin on failed private readiness even when the stop notification itself throws` | 参照：`construction-transaction.test.ts`:97（工場の中のstop）。stopの通知がthrowする通常経路の試験はない | いいえ（通知の先はnative。`src/servicenow/bounded-read.ts`:662・676・256） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 閉じたlaneだけ |
| 22 | `native-diagnostic-facts-workflow` | `retains old-realm Response reuse refusal unitFirst=true body=false` | — | いいえ（注入する `Response`。ND-20と同じ） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 注入は閉じたlaneだけ |
| 23 | `native-diagnostic-facts-workflow` | `retains old-realm Response reuse refusal unitFirst=true body=true` | — | いいえ（注入する `Response`。ND-20と同じ） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 注入は閉じたlaneだけ |
| 24 | `native-diagnostic-facts-workflow` | `retains old-realm Response reuse refusal unitFirst=false body=false` | — | いいえ（注入する `Response`。ND-20と同じ） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 注入は閉じたlaneだけ |
| 25 | `native-diagnostic-facts-workflow` | `retains old-realm Response reuse refusal unitFirst=false body=true` | — | いいえ（注入する `Response`。ND-20と同じ） | 入口はED03の範囲。RV12の部分あり | ①-削除。RV12の部分は①-保留（B-03） | 注入は閉じたlaneだけ |

8件のうち、①-削除が8件（条件なしが7件：#5・6・9・22〜25。条件付きが1件：#7）。①-移行はない。条件なしの①-削除は、§10の論点1と同じく、RV06・RV08の閉じたlaneの連続性の低下を受け入れるものである。「条件付き」は、§10の論点2と同じく、実装の段で、挙げた通常経路の試験が候補で合格することを確かめてから外す。8件のRV12の部分は、§8の論点4のとおり、①-保留のままB-03で決める。「入口はED03の範囲」は、§10と同じく、8件が旧friendを取った入口を通ることを指し、ED03（ND-30）の処遇を8件に広げるものではない。

この承認で、RV12の部分（B-03）、条件付きの確認（実装の段）、AP02の取り込みの時期、台帳の外のほかの548件の処遇は決まらない。

2026-12-10の追記：上の「8件のRV12の部分は、§8の論点4のとおり、①-保留のままB-03で決める。」は、書いた時点のことである。8件のRV12の部分の処遇は、2026-12-10に、[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.8で決まった（1件ごとの候補は同§4.7と、#6の追記）。①-削除（条件付き）が3件（#5・#22・#24）、①-削除が3件（#6・#7・#9）、①-移行が2件（#23・#25）である。RV06・RV08の部分の処遇は、変わらない。上の表、一覧、本文は、承認の記録として変えていない。族4の一覧の処遇の欄には、書き写した。
