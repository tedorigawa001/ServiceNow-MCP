# AP01 NS04：同sessionのstartedAt・全deadline・pin済みpolicyと実field照合の保証レビュー

Version: release-ap01-ns04-session-projection-guarantee-draft-0.15 / Date: 2026-11-19。
Status: **MDによる個別承認前整理として始めた文書。限定リリースの公開方針は採用済み。2026-11-30、RV09の票の進め方を承認した（§7）。2026-12-01、RV09の票の判定と一覧を承認した（§8）。24件のうち①-削除が14件、①-移行が10件。同じ日、release notesの制限の文の案を承認した（§9）。CHANGELOGに載せる時期と版と、①-移行にした試験の中身は決まっていない。§7のとおり、RV09の票はAP01のlaneごとの審査で、決まった処遇はAP01の個別の承認に当たる。まだ決まっていないとしていたAP01の保証低下の受容は、この文を書いた時点のことで、RV06〜RV11のlaneの票は2026-12-02までに揃った（[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§15）。** 基準HEADは`f9aeb67`。[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)NS04／RV09を、旧case・未代替残差・将来回復条件へ対応付ける。試験成功・移行同等性判定は追加しない。§8の「通常経路の試験」の欄は、通常経路の既存の試験との、読むだけの照らし合わせである。

draft-0.15の決裁記録：記録時のHEADは`46ecfaa`。2026-12-13、ユーザーがRV09の判定表をおすすめ案で承認したことにより、§8の末尾に、2026-12-13の追記（①-移行の10件の、試験の中身と、負の対照）を足した。§8の表、一覧、処遇、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、①-移行の負の対照の一覧を変えた。

draft-0.14のレビュー修正：レビュー修正の基準HEADは`05c8521`（修正時のHEADは`05c8521`）。直前のcommitで足した追記を、その場で直した。前置きの後の追記の「保証低下の受容と旧試験の処遇はAP01のlaneの票で決まった」は、NS01・NS03のStatusでRV12の部分をB-03で扱うとしていることと比べて言い過ぎに読めたので、6つの文書とも同じく、括弧に「RV12の部分はB-03で扱う」を書き添えた。前置きの元の段落、Status、ほかの節は変えていない。同じcommitで、NS01〜NS06に同じ書き添えをした。

draft-0.13の決裁記録：記録時のHEADは`00aacb9`。2026-12-03、ユーザーが前置きの文とNS02§7のAP02〜AP06の部分の判定表をおすすめ案で承認したことにより、前置きの段落の後に、日付のある追記の段落を足した。前置きの段落は`f360198`で書いた文で、変えていない。Statusと、ほかの節は変えていない。同じcommitで、NS01〜NS06の前置きに同じ追記を足した。AP01詳細・保証回復レビュー・旧試験切替の対応表・族4の一覧・個別承認票は変えていない。

draft-0.12の決裁記録：記録時のHEADは`891058b`。2026-12-03、ユーザーがNS02§7とAP01詳細のStatusの判定表をおすすめ案で承認したことにより、Statusの太字の部分の「まだ決まっていないAP01の保証低下の受容は、RV10から先のlaneを含むAP01全体のことである。」を改めた。この文は`b829af3`で書いた文である。Statusのほかの文と、§1から後ろと、前置きは変えていない。

draft-0.11のレビュー修正：レビュー修正の基準HEADは`4d5cbd8`（修正時のHEADは`4d5cbd8`）。直前のcommitで§9に足した、承認した文を改めたという書き添えを、その場で直した。書き添えは英文の案と対訳の両方を改めたとしながら、言い換えは対訳の言葉だけを挙げていたため、英文の言い換えも挙げた。英文の案と対訳の中身、§9の論点の承認した案、Status、§1〜§8と、旧試験切替の対応表と、`CHANGELOG.md`は変えていない。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`946d90c`（修正時のHEADは`946d90c`）。直前のcommitで足した§9の英文の案と対訳を、ユーザーの指示で、その場で直した。英文の「the values pinned at configuration」と対訳の「設定のpin時の値」は、startedAtも設定のpinで決まったと読めたが、`src/servicenow/bounded-read.ts`ではstartedAtは518行（clockの段）で決まり、532行で設定のpin（529〜530行）の直後に、startedAt・deadline・policyをまとめて `#releaseInputOrigin` に固める。このため、「the values fixed when the session was created, right after its configuration pin」「sessionを作るとき（設定のpinの直後）に固めた値」に改め、承認した文を改めたことを§9にも書き添えた。§9の論点の承認した案、論点の表の後ろの書き添え、ほかの英文と対訳、Status、§1〜§8と、旧試験切替の対応表と、`CHANGELOG.md`は変えていない。

draft-0.9の決裁記録：記録時のHEADは`84aab5f`。2026-12-01、ユーザーがRV09のrelease notesの制限の文の判定表をおすすめ案で承認したことにより、§9を足し、Statusを改めた。Statusの太字の部分の「release notesの制限の文と、①-移行にした試験の中身は決まっていない。」は`9721f69`で足した文で、直前のcommitで足した文ではない。§1〜§8と、旧試験切替の対応表と、`CHANGELOG.md`は変えていない。

draft-0.8のレビュー修正：レビュー修正の基準HEADは`6cc8f1b`（修正時のHEADは`6cc8f1b`）。直前のcommitで足したdraft-0.7のレビュー修正の記録の最後の文を、その場で直した。前置きの文を変えていない理由を「NS02にも同じ文があるため」としていたが、NS02に同じ文があるからこの文で差し支えないとも読めたため、揃えるかを含めて決まっていないことを書き添えた。前置きの文、§1〜§8、Statusと、旧試験切替の対応表は変えていない。

draft-0.7のレビュー修正：レビュー修正の基準HEADは`9721f69`（修正時のHEADは`9721f69`）。直前のcommitで足した§8を、その場で直した。論点2の承認した案の欄の「fakeの照合は移さない」は、判定表の案Bの文になく、理由の欄（作業側）から持ち込んだものだったため、欄から除き、表の後ろに、判定表の理由の欄にあることが分かる1文として書いた。論点の承認した案（案A／案B）、一覧、Status、§1〜§7と、旧試験切替の対応表は変えていない。本書の前置きの「保証低下・旧試験削除／skip／期待値弱化…は未承認」（`f360198`からある文）は、NS02にも同じ文があり、揃えるかを含めて決まっていないため、このレビュー修正では変えていない。

draft-0.6の決裁記録：記録時のHEADは`163b009`。2026-12-01、ユーザーがRV09の判定と一覧の判定表をおすすめ案で承認したことにより、§8を足し、Statusを改めた。Statusの太字の部分の「24件の1件ごとの処遇は、まだ決まっていない。」は`b829af3`で足した文で、後ろの「今回の試験成功・移行同等性判定を追加しない。」は`f360198`で書いた文である。どちらも直前のcommitで足した文ではない。後ろの文は、§8で通常経路の試験を読んで照らし合わせたことと食い違って読めないよう、「今回の」を除き、§8の欄が読むだけの照らし合わせであることを書き添えた。§1〜§7と、旧試験切替の対応表は変えていない。

draft-0.5のレビュー修正：レビュー修正の基準HEADは`f5633e6`（修正時のHEADは`f5633e6`）。直前のcommitで§7の組の材料の見立ての文に書き添えた、台帳のSP08〜10の名前の説明を、その場で直した。この説明は判定表には書いておらず、直前のcommitで足したものだが、「判定表には…添えた」の文の括弧の中にあったため、判定表に書いたことのように読めた。このため括弧の外へ出し、「なお、」で始まる別の文とした。説明の中身、見立ての中身、§7の6つの論点の承認した案、Status、§1〜§6と、旧試験切替の対応表は変えていない。

draft-0.4のレビュー修正：レビュー修正の基準HEADは`8f4a992`（修正時のHEADは`8f4a992`）。直前のcommitで足したdraft-0.3のレビュー修正の記録の最後の文と、§7の組の材料に書き添えた見立ての文を、その場で直した。記録の最後の文は「6つの論点の承認した案の中身…は変えていない」とし、論点2の承認した案の欄から言葉を除いたことと食い違って読めたため、論点2の欄で除いた言葉のほかは承認した案の文を変えておらず、どの論点も承認した案（案A／案B）は変わらないとした。見立ての文は、startedAt・policy・deadlineが入っているのが台帳のSP08〜10の名前ではなく対応表§5の行の名前であることが読み取れなかったため、それを書き添えた。見立ての中身、§7の6つの論点の承認した案、Status、§1〜§6と、旧試験切替の対応表は変えていない。

draft-0.3のレビュー修正：レビュー修正の基準HEADは`b829af3`（修正時のHEADは`b829af3`）。直前のcommitで足した§7を、その場で直した。前置きで、「RV07で票の形を固めてからほかに写すこと」を旧試験切替の対応表§9の論点2で決めたとしていたが、これは論点3の文のため、「論点2（案B）と論点3で」とした。論点2の承認した案の欄の「まだ記録しない」と、末尾の決まらないことの「変異の入れ方」は、承認した判定表の文になかったため除いた。判定表の材料にあった、SP08〜10などは行を分けられそうだという作業側の見立てを書き写していなかったため、組の材料に書き添えた。論点2の欄で除いた言葉のほかは、6つの論点の承認した案の文を変えておらず、どの論点も承認した案（案A／案B）は変わらない。Status、§1〜§6と、旧試験切替の対応表は変えていない。

draft-0.2の決裁記録：記録時のHEADは`a5e5b85`。2026-11-30、ユーザーがRV09の票の進め方の判定表をおすすめ案で承認したことにより、§7を足し、Statusを改めた。Statusの太字の部分「MDによる個別承認前整理。限定リリースの公開方針だけ採用済みで、NS04の保証低下は未承認。」は`f360198`で書いた文で、直前のcommitで足した文ではない。§1〜§6と、旧試験切替の対応表は変えていない。

正式発行口閉鎖・全体受付無効・C実行入口／body起動閉鎖・通常経路未切替・Unknown・VM／監視／telemetry調査保留を維持する。保証低下・旧試験削除／skip／期待値弱化・friend撤去・設定変更・公開は未承認。実装・発行／claim消費・試験再実行・build／pack・負荷採取・実接続・実通信・実機操作・コミット・Pushは行わない。元期限・既定並列度とLOAD6／LOAD7選択未承認も維持する。

2026-12-03の追記：この段落の「保証低下・旧試験削除／skip／期待値弱化・friend撤去・設定変更・公開は未承認」は書いた時点のことで、保証低下の受容と旧試験の処遇はAP01のlaneの票で決まった（[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§15。RV12の部分はB-03で扱う）。旧試験の削除・skip・期待値の変更、friend撤去、設定変更、公開は、まだ行っていない。「コミット・Pushは行わない」も書いた時点のことで、この文書はその後commitされ、pushされた版もある。

## 1 非提供範囲と固定値の意味

NS04は、実session projectionの新しい全入力化・元pin照合経路を本番へ採用しない範囲である。通常sessionの開始時刻・設定pin・canonical予算・通常source判断まで非提供／削除対象にしない。SP01〜24の閉鎖fake継続と、SP25の通常source維持を分ける。[旧case台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)の25variantを全て本書へ一度ずつ対応付けるが、これは現HEADのtest発見数・成功数・同等移行数ではない。

ここで「全deadline」は、既存deadlineMs getterが返す元runの全duration Lという一つの数値である。残時間、UTCの終了日時、複数phaseの期限一覧を意味しない。[既存getter再利用契約](BEST_PRACTICE_ABORT_SCOPE_RELEASE_DEADLINE_REUSE_DESIGN.md)に沿い、新getter・公開supplier・独立deadlineを追加しない。

| 記号 | 元の供給位置・意味 | 代替にしない値・権限 |
|---|---|---|
| S | 同sessionの構築時startedAt（開始UTC文字列） | 後の観測UTC・callerのstarted_at・別sessionの同値文字列から同session identityを推定しない |
| L | 同sessionのlimits.deadlineMsを返す既存getter。元全duration | remainingMsや取得時刻から再計算しない。getterの値一致だけでは生存・同sourceを証明しない |
| P | 同sessionのreleasePolicy。元S／Lでpinしたpolicyの同参照 | provider再呼出し・同値copy・別session policy・公開診断を採用しない |
| M | 元sessionのmonotonic開始。core／hard timer／remainingに使う | Sとの相互変換や、取得後の新しい起点にしない。SとMが同一時計であるとは主張しない |
| O | release取得後guardに続く観測UTC | NS05の別責務。S／L・policy有効期間を更新する入力には使わない |

設定expiryをE_cfgとすると、binding一致・日時整合済みの設定を元run全体に有効とするにはE_cfg > Date.parse(S)+Lが必要である。S < E_cfg <= S+Lはconfig_validity_insufficient、E_cfg <= Sはconfig_expiredで、等号を残時間やOで救済しない。この必要条件はassertionの有効性であって、実測releaseが得られる全経路を一律停止する規則ではない。

元classをfake I/Oで使う経路（旧台帳の区分P）と、独立開発assembly（D）は別保証である。本書では前者を「元class」と記し、上表のpolicy記号Pと区別する。以下の「部分対応／未対応／維持」は旧静的分類を引用し、変更しない。N4-IDは本書内だけの整理IDで、旧SP-ID・元testの宣言やvariantを置換しない。合成成功を実認証・実通信・正式発行の証拠にしない。

## 2 現行の生成順・実field照合と失敗保持

| ID | 現行sourceの位置・順序 | 未代替保証を読む時の制限 |
|---|---|---|
| N4-E01 | [session constructor](../src/servicenow/bounded-read.ts)でlimitsをcopy・低減検査→M採取→S採取 | caller options参照を採用しない。TSのreadonlyと、実field／limits全体の実行時freeze・任意改変耐性を同一視しない |
| N4-E02 | [pinReviewReleaseConfig](../src/servicenow/review-release-config.ts)へ同S／元limits.Lを渡し、Pを保持→private origin={session,S,L,P}をfreeze | provider使用時の採取位置は構築時である。originは通常sessionにも確保するが、通常sourceから新projectionの生成／消費を呼ぶこととは別 |
| N4-E03 | 固定fake-200継続の親ack受理後、release dispatch前にfresh→capturing。guard→local S→既存getter L→Pの順で採取→guard | getterは当該captureで一度だけ読む。Sをlocalに読んだ後でgetterが現在fieldを改変する故障もあり、local値一致だけで済ませない |
| N4-E04 | 同origin／session／source／composition key、local S／L／Pと現在startedAt／limits.L／releasePolicyを照合→projection／timingをfreeze→pending | Pの同値copyでも同参照でなければ拒否。projectionは私有借用値であり、公開authority・全fieldのdeep copyではない |
| N4-E05 | release200受理後・source consumer.releaseの前、slotを先に空にしpending→consuming。guard・同projection／origin／現在field再照合→guard→consumed | getterを再読・policyを再pinしない。slotを戻して再消費しない。旧SPは直接二重consumeを呼ぶprivate口を持たず、全claim故障の実行保証は別に必要 |
| N4-E06 | 同projectionを観測UTC・receipt比較・上位時刻handoffの継続へ渡し、同origin／fieldをguardでも確認 | NS05／06の後段は別承認・別故障位置である。SPの成功だけで全O／worker時刻・全postの照合まで保証しない |
| N4-E07 | #failReleaseInputはslotを破棄しstate=closed。先行stopCode、disposed時closed、それ以外の固定理由を選んで同ownerを停止。取消継続・finally・rollbackも私有slotを退役 | first reasonをgetter例外で上書きせず、freshへ戻さない。外側closeでoriginを退役しても、全backing解放・完全preemptionを証明したとはしない |
| N4-E08 | 通常のsource.readParent→resolveReleaseはlegacy判断を維持 | SP25のgetter未呼出しは新projectionを使わない正対照。constructorのorigin割当てまで存在しないという意味ではない。通常Permit・C方式を一括撤去しない |

Sは値として照合する一方、session／source／keyとPは同一性も照合する。Dの[conditions](../tests/support/review/ef03/release-conditions.ts)はstarted_at／observed_at／policyを入力値としてpinし、独立context・source・handleとdeadline引数を検査する。これは元sessionのgetter・provider採取位置・実field差替え後の再照合とは別である。

## 3 旧SP25variantの対応表

元assertionは[release-session-projection.test.ts](../tests/review/release-session-projection.test.ts)を静的に確認した。元宣言・入力variantは各正規リンクを参照し、it.eachの実行時fullNameを捏造しない。候補DC／DAは[移行台帳のDカタログ](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)・[開発conditions試験](../tests/review/development-release-conditions.test.ts)を参照する。

| ID／旧case・入力／故障位置 | 元classで直接assertする範囲 | 未代替残差と将来回復条件 |
|---|---|---|
| N4-S01／[SP01](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp01) pin全L=60000・getter=10000 | reject internal_review_error | DC06は関連参照で未対応。実getter値と構築pin時Lの同値照合を同capture位置で回復。Dのbind deadline引数不一致だけでは代替しない |
| N4-S02／[SP02](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp02) 全L=60000 | getter1回・同receiverの元getter値60000、prepared／closed／reserved0・requests2／payload0、指定private名／秘密のJSON非出力、prototypeのreleaseInput／Projection名なし | DB-01／DC15／DA16は部分対応。同session getter一度・元S／P／Lの結合と非公開projectionを回復。出力名検査を全capability graph不在としない |
| N4-S03／[SP03](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp03) 低減全L=10000 | SP02と同じassertion群。元getter値は10000 | 同候補の部分対応。既定60秒成功から低減Lの同pin・全duration一致を推定せず、独立variantで回復 |
| N4-S04／[SP04](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp04) 親delay1000後、getterをremainingMsへ置換 | reject internal_review_error、getter1回・timer0 | DB-02は別の元clock cutoffで未対応。取得後の残時間を全Lへ縮めた場合の拒否を同位置へ戻し、新しいS／Lを生成しない |
| N4-S05／[SP05](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp05) getter throw | reject internal_review_error、owner.stats.requests=1・run primary同code、timer0 | DC03／09は未対応の関連参照。getter境界の先行診断とrelease進行前停止を回復。元caseの直接assertは総requests1で、purpose別spyではない |
| N4-S06／[SP06](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp06) getter内cancel | reject cancelled、requests1・run primary.cancelled、timer0 | 同候補は未対応。実getter中の同期失効を同位置で保持し、別owner guardの取消だけで代替しない |
| N4-S07／[SP07](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp07) getter内monotonicを全run期限へ進める | reject deadline_exceeded、requests1・run primary同code、timer0 | 同候補は未対応。元M／Lの期限で止まり、getterの戻りLが正しくても生存確認を省略しない |
| N4-S08／[SP08](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp08) getter中にthis.startedAtを別UTCへ差替え | reject internal_review_error、requests1 | DC05／06は関連参照で未対応。getter前local Sと元originだけでなく、getter後の現在fieldを再照合する。元caseに全後段の改変耐性を足さない |
| N4-S09／[SP09](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp09) getter中にreleasePolicyを凍結した同値copyへ差替え | reject internal_review_error、requests1 | 同候補は未対応。内容一致で通さず、元Pの参照と現Pを同位置で照合。policy再pinで救済しない |
| N4-S10／[SP10](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp10) capture getterだけL=10000へ差替え | reject internal_review_error、requests1 | 同候補は未対応。origin.L・local getter.L・現limits.Lを同sessionに結合して照合。callerから別の全Lを指定させない |
| N4-S11／[SP11](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp11) capture後・release待機中にstartedAt差替え | reject internal_review_error、requests2・timer0 | DC17は入力pin後のcaller変更／取消で別方向の未対応。同pendingのconsume時に元Sと現fieldを再照合し、再capture・新deadlineで再開しない |
| N4-S12／[SP12](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp12) 同待機中にpolicy同値copyへ差替え | reject internal_review_error、requests2・timer0 | 同候補は未対応。同P参照の再照合と失敗slotの退役を回復。取得済みbodyがあることを採用資格にしない |
| N4-S13／[SP13](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp13) 前のsessionが保持したpolicyを別sessionへ移植 | reject internal_review_error | DC05は別context拒否の関連参照で未対応。同じ設定profileでも別sessionのPは採用しない。旧case名の同値性と、元P参照の差替えを別のD handle混入へ置換しない |
| N4-S14／[SP14](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp14) L=10000・E_cfg=S+L-1 | provider1回・owner.startedAtは固定S、policy.issue=config_validity_insufficient、limitationsはrelease_visible_nodes_only＋同issue | DC10のissueラベル整合は関連参照で未対応。実provider採取・元S／Lでのpin境界を回復。元caseは実測Australia結果を返しており、一律config_invalid／release_not_admittedへ変えない |
| N4-S15／[SP15](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp15) E_cfg=S+L等号 | SP14と同じprovider／S／issue／limitationsのassertion | 同候補は未対応。等号は不足を維持し、残時間が短くなったので有効と再判定しない |
| N4-S16／[SP16](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp16) E_cfg=S+L+1 | provider1回・固定S、policy.issueはundefined、limitationsはrelease_visible_nodes_onlyのみ | 同候補は未対応。前2境界との対照を維持。これだけでE_cfg<=S、未来asserted_at、全binding条件を網羅したとはしない |
| N4-S17／[SP17](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp17) caller limits.Lをpin後1へ変更、remainingMs=1 | prepared・requests2、getterは10000を返す、remainingMs未呼出し・timer0 | DB-35のbytes pinは対象が異なり未対応。元options copy・getter全L・remaining非使用を同じsessionで回復し、追加deadlineを作らない |
| N4-S18／[SP18](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp18) release delay中cancel | reject cancelled、timer0・fresh run closed | DB-37／DC17は部分対応。実pending projectionの同期失効・非再開を同位置で回復。元assertに失敗budgetや直接slot観測はなく、全解放済みへ補完しない |
| N4-S19／[SP19](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp19) getter=0 | reject internal_review_error | DC06は異なる入力・境界で未対応。元Lと不一致のgetter値を拒否。constructor optionsのinvalid_inputと混同しない |
| N4-S20／[SP20](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp20) getter=NaN | 同じreject internal_review_error | 同候補は未対応。NaNを通常Lや残時間へ丸めず拒否し、旧不正getter variantを独立して維持 |
| N4-S21／[SP21](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp21) getter=Infinity | 同じreject internal_review_error | 同候補は未対応。無限値の置換で期限を無効化・更新せず、同captureの固定失敗へ戻す |
| N4-S22／[SP22](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp22) getter=60001 | 同じreject internal_review_error | 同候補は未対応。既存最大値超えを別Lとして受け入れない。元caseは不正optionsの上限検査を実行したものではない |
| N4-S23／[SP23](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp23) getter内cancel→throw | reject cancelled | DC03は一般first stopの関連参照で未対応。同getter内の順序を保持し、後着例外をinternal_review_errorへ優先させない。全診断層の同値assert済みとはしない |
| N4-S24／[SP24](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp24) release待機中に実session.close | reject closed、timer0・fresh run closed | DS-17／DC04は関連参照で未対応。元pendingのclosed拒否・timer回収を維持。close後にgetterを読めることをprojection再開権限にしない |
| N4-S25／[SP25](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#sp25) 通常source・getter=1 | 通常readParent→resolveReleaseはmatched、getter未呼出し・requests2 | 分類は維持。非提供・削除・Dへの移行対象にしない。通常sourceの既存fetch境界・legacy判断を残す。1正対照で通常経路全体の網羅とはしない |

SP02／03／18だけが旧台帳上の部分対応であり、SP25は通常経路維持、他21variantは未対応のままである。この引用範囲の集計を移行完了率・最新成功数へ変換しない。SP14〜16のprovider一度は元testが直接assertする一方、getter一度の直接assertはSP02／03等の別caseにあり、1caseで全条件を確認済みとはしない。

## 4 個別承認前に確認する残差

1. 最初にSP25と通常sessionの設定pin・元clock・単一会計を維持する。非提供なのは閉鎖継続の本番採用で、getter自体・startedAt・releasePolicyやconstructorの共有部分を一括撤去する方針ではない。
2. SP01〜04／17／19〜22で、同sessionの全durationと残時間・caller optionsを分離する。sourceのguard・phase／cleanup floorは残時間を使えるが、比較入力のLと設定有効期間は作り直さない。
3. SP08〜13で、採取前local値・getter副作用後の現在field・元origin・pending consume時の実fieldの比較位置を固定する。Dのcontext／handle identity検査やcaller入力copyだけでは逆向きの実field破損を代替できない。
4. SP14〜16で、実provider一度・元S／Lのexpiry境界と公開limitationsを対応付ける。issueなし／ありと実測releaseの可否は別であり、policyラベルの値整合試験だけを元pin実行保証にしない。E_cfg<=S等の隣接境界は別対照に残す。
5. SP05〜07／18／23／24で、同ownerの最初の理由・予約・timerとprojectionの非再開を確認する。元caseが直接観測しないslotや失敗計数・全backing容量は未確認／Unknownのままにする。

元private継続への直接capture／consumeや失効後再試行を旧SP試験が全て呼び分けるわけではない。完全な一度claim・同projection／source／key混入拒否の保証を主張する際には、旧caseに加えた独立対照が必要である。新friend・公開projection取得口・汎用supplierや診断からの昇格口は追加しない。任意のローカルcode改変に対する完全防御、同期処理の強制中断、実layout／allocation上界は主張しない。

## 5 将来の回復条件と隣接群

回復記録は元revision／SP-ID・宣言テンプレート・入力variant・注入位置／旧assertion・artifact、新実装の同session／origin／source／key・case・artifact、共有部分と残差、独立oracle・負対照、実行結果と終了／cleanup確認を揃える。旧テンプレートの%+i等を実行時fullNameへ推測変換せず、元variantを保つ。保証低下を受容するなら失うassertionと将来条件を個別承認へ渡し、受容できなければ回復先行またはリリース停止とする。

[NS02](BEST_PRACTICE_RELEASE_AP01_NS02_ACK_RELEASE_GUARANTEE_REVIEW.md)の同bytes／private ack／実Permit、[NS03](BEST_PRACTICE_RELEASE_AP01_NS03_CONSUMPTION_REVOCATION_GUARANTEE_REVIEW.md)のstatus消費・return／close取消は別経路である。NS04のS／L／P整合でこれらを一括回復したとはしない。観測UTC Oの一度採取・空200と比較候補の時刻整合はNS05、上位時刻・worker jobへの移譲はNS06へ残す。設定日時の長さcap追加・policyの再pin・実source値判断差替えも承認しない。

本書で読んだ[compiled private ack](../tests/review/fixtures/compiled-private-composition-ack.mjs)と[compiled time handoff](../tests/review/fixtures/compiled-release-time-handoff.mjs)には、元classの正常fake継続がある。一方、[compiled純粋比較](../tests/review/fixtures/compiled-release-comparison-contract.mjs)は固定timing／policy値を使う。これらはSP01〜24のgetter置換・実field差替え・provider expiry境界・pending closeを全て実行するfixtureではない。存在や過去成功からSPのcompiled保証回復を推定しない。

source fallbackなしの専用artifact、元故障位置のcompiled対照、元class／Dの非干渉、通常依存を欠落させない梱包正対照とfake閉包不在の負対照は[B-03](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)の別gateへ残す。元5秒・既定並列度、旧比較childの60秒、製品全体60秒・元attempt floorは区別して維持する。実認証／実通信の確認は別承認・未実施であり、AP01の保証低下・AP02〜06の撤去／互換変更／試験切替・設定変更・公開も未承認のままである。

## 6 今回の静的確認

元SP試験・移行台帳、sessionの構築／capture／consume／停止と設定pin、Dのconditionsと既存compiled3fixtureを静的に読み、SP01〜25を対応付けた。新しい試験実行・同等性分類は追加していない。

2026-11-19の静的確認：本書とAP01親文書の2MDについて表6・ローカルlink57・明示anchor31、N4設計ID33（E8／S25）、SP01〜25の対応に重複・欠落がないことを確認した。旧分類は部分対応3／未対応21／通常経路維持1のままで、移行済み件数や試験成功数ではない。元getter・field照合順、expiry等号の設定pin、元variant・provider／remaining／通常経路のassertionと、読取り対象compiled3fixtureの限定範囲も照合した。末尾改行・差分空白・AP01〜06の未承認欄維持を確認し、tracked差分はAP01親MD1件、新規は本書1MD、stage0、製品・試験・設定の変更0だった。製品moduleのimport／実行、試験再実行、build／packは行っていない。保証回復・保証低下受容・撤去・公開可の証拠は追加しない。

## 7 RV09の票の進め方（2026-11-30承認）

2026-11-30、ユーザーがRV09の票の進め方の判定表をおすすめ案で承認した。[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§9の論点2（案B）と論点3で、laneごとに一度のAP01の審査とし、1件ごとの一覧を付けること、RV07で票の形を固めてからほかに写すこと、RV09の票で受け入れを決めるのは「fake専用連続性の部分だけで、通常clock契約…は受け入れの対象にしない」ことを決めている。RV07の票は[NS02](BEST_PRACTICE_RELEASE_AP01_NS02_ACK_RELEASE_GUARANTEE_REVIEW.md)§9〜§12にある。判定表の材料は次のとおり。

- RV09の①-保留は24件。`release-session-projection` のSP01〜24で、対応表§5の55〜78行。`m1` ではどれも `BoundedReadError: invalid_input` で失敗した。SP25は「維持」で候補でも合格するので入れない。
- [私的case移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)の分類では、24件のうち部分対応が3件（SP02・SP03・SP18）、未対応が21件。移行先の候補は、ほとんどがDのDCの試験である。
- [保証回復・互換変更レビュー案](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)§3のRV09の行には「fake専用連続性は延期候補、通常clock契約は維持」とあり、getter・startedAt・policyは通常adapterでも使うため一括削除しないとある。本書§1も、通常sessionの開始時刻・設定pin・canonical予算・通常source判断を非提供・削除の対象にしない。
- 対応表§5には、同じ名前の型の組が4つある（SP08〜10、SP11／12、SP14〜16、SP19〜22）。判定表には、SP08〜10などは対応表§5の行の名前（SP08〜10なら62〜64行の `fullName`）にstartedAt・policy・deadlineが入っていて、行は分けられそうだという作業側の見立てを添えた（まだ照らし合わせていない）。なお、台帳のSP08〜10の名前は `refuses corrupted %s …` で、これらの言葉は入っていない。
- 通常経路の試験が24件と同じ保証をどこまで確かめているかは、まだ照らし合わせていない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 票の置き場所 | 案A。本書に新しい節として足す。決まった後に、対応表§5の24件の処遇の欄だけを直す |
| 2 | 票の前にすること | 案A。通常経路の既存の試験と24件を、読むだけで照らし合わせ、「fake専用連続性」と「通常clock契約」を分けてから票を作る。試験は流さない。結果は判定表の材料としてチャットで報告する |
| 3 | 票の結論の形 | 案A。fake専用連続性だけの保証は低下を受け入れて①-削除とし、通常clock契約のうち通常経路の試験が確かめていないものは①-移行とする |
| 4 | 判定表の数 | 案B。判定と1件ごとの一覧を1枚の判定表にまとめる。その後に、release notesの制限の文と、対応表§5への書き写しを続ける |
| 5 | 一覧の欄 | 案B。NS02§11と同じ欄（ID、旧名前、台帳の分類、台帳の移行先の候補・差分参照（台帳のとおり）、通常経路の試験、処遇、根拠）に、「通常clock契約か」の欄を足す |
| 6 | 一緒に決めること | 案A。将来の回復条件は本書§5を引き、書き換えない。release notesの制限の文は、NS02§12の形で1項目作る。Statusには最初から、RV09の処遇はAP01の個別の承認に当たり、まだ決まっていない受容はAP01全体のことだと書く |

この承認で、24件の1件ごとの処遇、①-移行にした試験の中身、RV10から先のlane、AP02の取り込みの時期、NS02§7とAP01詳細のStatusの扱いは決まらない。

## 8 RV09の票の判定と一覧（2026-12-01承認）

2026-12-01、ユーザーがRV09の判定と一覧の判定表をおすすめ案で承認した。§7の論点2のとおり、判定表の前に、通常経路の既存の試験と24件を読むだけで照らし合わせ、結果をチャットで報告した。試験は流していない。判定表の材料は次のとおり。

- 24件は、どれも `prepareNewReviewComposition` に `synthetic_io` を渡すfakeの経路で動き、getter（`deadlineMs`）をspyで差し替えるか包む。失敗・停止は、fakeの経路だけにある照合（`src/servicenow/bounded-read.ts`:411〜478、`#releaseInputOrigin` と同じ参照かの比較）で起きる。
- 通常clock契約は、sessionを作る所にある。startedAt（同:518）、limitsの検査と写し（同:507〜514）、設定のpin（同:529〜530、`src/servicenow/review-release-config.ts`:44〜46のE=S+Lの境界）、getter（`bounded-read.ts`:650）。通常経路はこれらを使う（`src/review/bounded-source.ts`:152、`src/review/update-set-adapter.ts`:88）が、照らし直しはしない。
- 設定のpinの境界は、`tests/review/operator-release-fallback.test.ts`:41〜60が既定のL=60000で確かめている（S+Lで不足、S+L+1msで一致）。既定でないL、S+L−1msちょうど、providerを呼んだ回数、startedAtが作ったときの時刻に等しいこと、getterがlimitsのとおりの値を返すこと、limitsを作るときに写すこと、deadlineMsの範囲の検査（0・60001など）を確かめる通常経路の試験は、読んだ範囲では見つからなかった。
- 照らし合わせは、grepで探して読んだ範囲である。「なし」とした試験が、ほかのファイルにある可能性はある。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | SP14〜16（設定のpinの境界）の処遇 | 案A。①-移行。通常経路の試験に、既定でないL、S+L−1ms、providerを呼んだ回数、startedAtを足す |
| 2 | 通常の契約に一部触れる件（SP02・03のgetterがLのとおり、SP17のlimitsを写す、SP19〜22のdeadlineMsの範囲）の処遇 | 案B。どれも①-移行。通常のsessionで、その部分だけを確かめる試験にする |
| 3 | fake専用の件（SP01・04〜13・18・23・24）の削除の形 | 案A。条件を付けない①-削除。通常経路の関連する試験は、参照として欄に書く |
| 4 | 組の行（SP08〜10、SP11・12、SP14〜16、SP19〜22）の書き写し | 案A。組の中は処遇が同じなので、組の単位で書き、「どの行がどれかは実装の段で照合する」を残す |

論点2について、判定表の理由の欄（作業側）には、移すのは通常の部分だけで、fakeの照合は移さないとある。

一覧の「台帳の移行先の候補・差分参照（台帳のとおり）」は台帳のとおりに書いた。「通常経路の試験」「通常clock契約か」「根拠」の欄は、作業側が読んで書いたもので、判定表のとおりである。

| ID | 旧名前（`fullName`） | 台帳の分類 | 台帳の移行先の候補・差分参照（台帳のとおり） | 通常経路の試験 | 通常clock契約か | 処遇 | 根拠 |
|---|---|---|---|---|---|---|---|
| SP01 | `stops the fake continuation when the getter differs from the full deadline used at configuration pin` | 未対応 | DC06 | なし（通常経路はgetterとpin時のLを比べない） | いいえ | ①-削除 | fakeの照合だけ |
| SP02 | `reads the existing getter once for the same pinned session at full L=%i`（L=60000） | 部分対応 | DB-01、DC15、DA16 | 間接：`bounded-source.test.ts`:69・84（Lを期限に使う） | 一部（getterがlimitsのとおり） | ①-移行 | getterの値を直接確かめる通常経路の試験がない |
| SP03 | 同上（L=10000） | 部分対応 | DB-01、DC15、DA16 | 同上 | 一部 | ①-移行 | 同上。既定でないL |
| SP04 | `rejects a remaining-time replacement after elapsed parent time instead of silently shrinking L` | 未対応 | DB-02 | なし | いいえ | ①-削除 | fakeの照合だけ |
| SP05 | `keeps fixed stop and no release dispatch on getter %s`（throw） | 未対応 | DC03、DC09 | 参照：`bounded-source.test.ts`:69・84・252・309 | いいえ | ①-削除 | getterの差し替えはfakeだけ。停止の契約は通常経路の試験にある |
| SP06 | 同上（cancel） | 未対応 | DC03、DC09 | 参照：`bounded-source.test.ts`:220 | いいえ | ①-削除 | 同上 |
| SP07 | 同上（deadline） | 未対応 | DC03、DC09 | 参照：`bounded-source.test.ts`:69・252・309 | いいえ | ①-削除 | 同上 |
| SP08 | `refuses corrupted %s at capture with no release I/O`（startedAt） | 未対応 | DC05、DC06 | なし | いいえ | ①-削除 | 取り込みの照合はfakeだけ |
| SP09 | 同上（policy） | 未対応 | DC05、DC06 | なし | いいえ | ①-削除 | 同上 |
| SP10 | 同上（deadline） | 未対応 | DC05、DC06 | なし | いいえ | ①-削除 | 同上 |
| SP11 | `refuses %s replacement after capture but before consumption`（startedAt） | 未対応 | DC17 | なし | いいえ | ①-削除 | 使う前の照らし直しはfakeだけ |
| SP12 | 同上（policy） | 未対応 | DC17 | なし | いいえ | ①-削除 | 同上 |
| SP13 | `rejects equal-valued policy from a different session rather than treating values as identity` | 未対応 | DC05 | なし | いいえ | ①-削除 | 参照の照合はfakeだけ |
| SP14 | `keeps the configuration pin boundary E=S+L%+i while using the original getter`（S+L−1） | 未対応 | DC10 | 一部：`operator-release-fallback.test.ts`:41〜60（L=60000、S+Lより30秒前） | はい | ①-移行 | S+L−1ms、既定でないL、providerの回数、startedAtが未確認 |
| SP15 | 同上（S+L） | 未対応 | DC10 | 一部：同上（S+Lで不足） | はい | ①-移行 | 既定でないL、providerの回数、startedAtが未確認 |
| SP16 | 同上（S+L+1） | 未対応 | DC10 | 一部：同上（S+L+1msで一致） | はい | ①-移行 | 同上 |
| SP17 | `copies options before awaiting and never calls remainingMs to form the projection` | 未対応 | DB-35 | なし（似た試験：`operator-release-fallback.test.ts`:142、`bounded-source.test.ts`:108） | 一部（limitsを写す） | ①-移行 | limitsを写すことを確かめる通常経路の試験がない。remainingMsを呼ばないことはfakeだけ |
| SP18 | `stops a retained pending projection on cancellation and closes admission without resuming it` | 部分対応 | DB-37、DC17 | 参照：`bounded-source.test.ts`:231 | いいえ | ①-削除 | 保留中の値はfakeだけ |
| SP19 | `rejects a corrupt getter value %s without creating a new deadline`（0） | 未対応 | DC06 | なし（`bounded-source.test.ts`:265はresponseBytesだけ） | 一部（deadlineMsの範囲） | ①-移行 | deadlineMsの範囲の検査を確かめる通常経路の試験がない |
| SP20 | 同上（NaN） | 未対応 | DC06 | 同上 | 一部 | ①-移行 | 同上 |
| SP21 | 同上（Infinity） | 未対応 | DC06 | 同上 | 一部 | ①-移行 | 同上 |
| SP22 | 同上（60001） | 未対応 | DC06 | 同上 | 一部 | ①-移行 | 同上 |
| SP23 | `does not let a getter exception replace an earlier cancellation` | 未対応 | DC03 | なし | いいえ | ①-削除 | getterの中の順序はfakeだけ |
| SP24 | `refuses the pending value after session close and releases all timers` | 未対応 | DS-17、DC04 | 参照：`bounded-source.test.ts`:284 | いいえ | ①-削除 | 保留中の値はfakeだけ |

24件のうち、①-削除が14件（SP01・04〜13・18・23・24）、①-移行が10件（SP02・03・14〜17・19〜22）。将来の回復条件は§5のとおりで、書き換えない。

この承認で、①-移行にした試験の中身（通常経路のどのファイルに何を足すか）、release notesの制限の文、対応表§5への書き写し、RV10から先のlane、NS02§7とAP01詳細のStatusの扱いは決まらない。

2026-12-13の追記（①-移行の10件の、試験の中身と、負の対照）：上の「①-移行にした試験の中身（通常経路のどのファイルに何を足すか）」を、2026-12-13に承認した（[①-移行の負の対照の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MIGRATION_NEGATIVE_CONTROL_LIST.md)§3.7）。新しい1ファイル（`normal-session-limits.test.ts`）に置き、既存の試験のファイルは、変えない。変異の行は、7つである。SP02（既定の期限）、SP17（上限の写し）、SP21（Infinity）の3件は、試験には入れるが、変異では示せない。旧い確かめのうち、読み口が1回だけ読まれること、残りの時間の読み口が呼ばれないこと、`internal_review_error` で拒むことは、論点2の理由のとおり、移さない。通常経路では、範囲の外の期限は、入口で、`invalid_input` で止まる。組の行（論点4）は、SP14がS+L−1、SP15がS+L、SP16がS+L+1、SP19が0、SP20がNaN、SP21がInfinity、SP22が60001、と照合した（旧い試験の入力の並びによる）。上の材料の行の番号（`bounded-read.ts` の507〜514行など）は、mainのもので、候補 `9ad7d6d` では、番号が違う。上の表と、処遇は、変えていない。行は、動かしていない。試験も、書いていない。

## 9 RV09のrelease notesの制限の文（2026-12-01承認）

2026-12-01、ユーザーがRV09のrelease notesの制限の文の判定表をおすすめ案で承認した。§7の論点6のとおり、[NS02](BEST_PRACTICE_RELEASE_AP01_NS02_ACK_RELEASE_GUARANTEE_REVIEW.md)§12の形で1項目作る。NS02§12で、`CHANGELOG.md` はAP06の段まで変えないこと、英文の案と日本語の対訳を作ること、試験の処遇の件数は書かないこと、通常経路は「この版の範囲に残る」とし試験し直したとは言わないこと、見出しは `### Not included in this release` とすること、RV09から先も票ごとに1項目ずつ足し公開の段でAP01の1つの段にまとめることが決まっている。[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§3のNS04／RV09の行は、非提供の範囲を「実session projectionの新しい全入力化・元pin照合経路の本番採用」とし、本書§1は、通常sessionの開始時刻・設定pin・canonical予算・通常source判断を非提供・削除の対象にしない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 案を置く場所 | 案A。本書に新しい節（§9）として記録する。`CHANGELOG.md` はAP06の段まで変えない |
| 2 | 書く中身 | 案A。NS02§12と同じ構成にする。非提供の範囲、範囲の方針でコードを取り除いたものではないこと、通常経路は範囲に残り試験し直したとは言わないこと、言わないこと（安全・移行が終わった・壊れている）、AP01詳細への参照。件数と①-移行の試験は書かない |
| 3 | 非提供の経路の書き方 | 案A。固定の200をpreparedまで運ぶ開発中の閉じた経路のうち、同じsessionの開始時刻・全deadline・pin済みのpolicyをreleaseの段へ渡し、pin時の値と照らし直すreadonlyのprojectionと書く。RV07の項目に頼らず、1項目だけで読めるようにする |
| 4 | 範囲に残る通常経路の書き方 | 案A。通常sessionの開始時刻、実行全体のdeadline、既存のdeadline getter、設定のpinとその有効期間の境界、通常sourceの判断を、具体的に挙げる |

「pin時の値と照らし直す」は、`src/servicenow/bounded-read.ts`:532でsessionを作るときに `#releaseInputOrigin` を固め、411〜478行で照らし直すことを、作業側が読んで書いたものである。英文の案と対訳の言い回しは、作業側が判定表に出した案から来ている。

英文の案と対訳は、2026-12-01、`946d90c`のレビューを受けたユーザーの指示で、承認した文を改めた（draft-0.10のレビュー修正を参照）。startedAtは設定のpinより前に決まり、3つの値はsessionを作るときの設定のpinの直後に固めるため、英文の「the values pinned at configuration」を「the values fixed when the session was created, right after its configuration pin」に、対訳の「設定のpin時の値」を「sessionを作るとき（設定のpinの直後）に固めた値」にした。論点3の承認した案の文は変えていない。

英文の案：

```text
### Not included in this release

- AP01 NS04/RV09: in the closed path under development that carries a fixed 200 transcript to the prepared state, the read-only projection that hands the same session's start time, full deadline and pinned release policy to the release step, and re-checks them against the values fixed when the session was created, right after its configuration pin, is not offered as a production feature. This is a scope decision, not a removal of its code. The normal session's start time, whole-run deadline, existing deadline getter, configuration pin and its validity boundary, and the normal source decision stay within this release's scope; this note does not claim that they were re-tested. Not offering this projection does not mean that it is safe, that its old tests have been migrated, or that it is broken. Details: docs/BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md (§3).
```

日本語の対訳：AP01 NS04／RV09：固定の200のtranscriptをpreparedまで運ぶ開発中の閉じた経路のうち、同じsessionの開始時刻・全deadline・pin済みのrelease policyをreleaseの段へ渡し、sessionを作るとき（設定のpinの直後）に固めた値と照らし直すreadonlyのprojectionは、本番の機能として提供しない。これは範囲の方針で、コードを取り除いたものではない。通常sessionの開始時刻、実行全体のdeadline、既存のdeadline getter、設定のpinとその有効期間の境界、通常sourceの判断は、この版の範囲に残る。この文は、それらを試験し直したとは言わない。このprojectionを提供しないことは、安全であることも、旧試験の移行が終わったことも、壊れていることも意味しない。詳細：AP01詳細§3。

この承認で、`CHANGELOG.md` に載せる時期と版（AP06）、公開の段でAP01の項目をどうまとめるか、①-移行の試験の中身、対応表§5への書き写し、RV10から先のlaneは決まらない。
