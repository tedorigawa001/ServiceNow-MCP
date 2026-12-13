# AP01 NS02：同bytes課金・private ack・legacy release判断とPermit結合の保証レビュー

Version: release-ap01-ns02-ack-release-guarantee-draft-0.23 / Date: 2026-11-18。
Status: **承認前整理として始めた文書。限定リリースの公開方針は採用済み。2026-11-29、RV07の票の進め方・判定・1件ごとの一覧を承認した（§9〜§11）。2026-11-30、release notesの制限の文の案を承認した（§12）。32件のうち①-削除が15件（うち同等の8件は、実装の段で通常経路の試験が候補で合格することを確かめてから）、①-移行が17件。CHANGELOGに載せる時期と版、新しい試験の中身は決まっていない。§9のとおり、RV07の票はAP01のlaneごとの審査で、RV07の32件の処遇はAP01の個別の承認に当たる。§7と§12の末尾にある、まだ決まっていないとしたAP01の保証低下の受容は、それぞれを書いた時点のことで、RV06〜RV11のlaneの票は2026-12-02までに揃った（[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§15）。** 基準HEADは`a5687ba`。[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)NS02／RV07の非提供範囲・未代替保証・将来回復条件を旧caseへ対応付ける。台帳の移行の分類（部分対応・未対応）は変えず、新しい試験成功は追加しない。§10の「同等」は、通常経路の既存の試験との、読むだけの照らし合わせである。

draft-0.23の決裁記録：記録時のHEADは`8543ba7`。2026-12-13、ユーザーが上限・期限・新しいrunの判定表をおすすめ案で承認したことにより、§11の末尾に、2026-12-13の追記（上限・期限・失敗の後の新しいrunの、行の表）を足した。§10・§11の表、17件の処遇、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、①-移行の負の対照の一覧を変えた。

draft-0.22の決裁記録：記録時のHEADは`df024fa`。2026-12-13、ユーザーがreleaseの行の判定表をおすすめ案で承認したことにより、§11の末尾に、2026-12-13の追記（releaseの行の、行の表）を足した。§10・§11の表、17件の処遇、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、①-移行の負の対照の一覧を変えた。

draft-0.21の決裁記録：記録時のHEADは`c2c869c`。2026-12-13、ユーザーがOAuthとparentの判定表をおすすめ案で承認したことにより、§11の末尾に、2026-12-13の追記（OAuthの応答と、parentの厳しい検査の、行の表）を足した。§10・§11の表、17件の処遇、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、①-移行の負の対照の一覧と、NS01を変えた。

draft-0.20の決裁記録：記録時のHEADは`bdddc31`。2026-12-13、ユーザーがRV07の仕分けの判定表をおすすめ案で承認したことにより、§11の末尾に、2026-12-13の追記（負の対照の一覧の枠）を足した。§10・§11の表と論点、17件の処遇、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、①-移行の負の対照の一覧を変えた。

draft-0.19のレビュー修正：レビュー修正の基準HEADは`2c7828c`（修正時のHEADは`2c7828c`）。直前のcommitで直した§7の追記を、その場で直した。AP05のbuild変更の文の「（作業側が探した範囲）」では、どこまで探したかがわからなかったので、「（作業側がdocsの中を『build変更』で探した範囲）」とした。draft-0.18の記録の(1)の言い方と、追記のほかの文、Status、前置き、ほかの節は変えていない。

draft-0.18のレビュー修正：レビュー修正の基準HEADは`05c8521`（修正時のHEADは`05c8521`）。直前のcommitで足した追記を、その場で直した。(1) §7の追記の「AP02の撤去、…まだ決まっていない（AP02／03設計と旧試験切替の対応表のStatus）。」は、出どころが中身を支えていなかった。対応表のStatusは切替の実装・測定を「行っていない」としていて「決まっていない」ではなく、build変更とAP06の版・公開は、どちらのStatusにも出てこない。項目ごとに出どころを分け、AP02の撤去は未承認（AP02／03設計のStatus）、AP05の切替の実装・測定は行っていない（対応表のStatus）、AP05のbuild変更はその後に決めた記録が見当たらない（作業側が探した範囲）、AP06の版・公開は未承認（保証回復レビューのStatusと§6のAP06のチェック欄）とした。(2) 前置きの後の追記の「保証低下の受容と旧試験の処遇はAP01のlaneの票で決まった」は、NS01・NS03のStatusでRV12の部分をB-03で扱うとしていることと比べて言い過ぎに読めたので、6つの文書とも同じく、括弧に「RV12の部分はB-03で扱う」を書き添えた。前置きの元の段落、Status、ほかの節は変えていない。同じcommitで、NS01〜NS06に同じ書き添えをした。

draft-0.17の決裁記録：記録時のHEADは`00aacb9`。2026-12-03、ユーザーが前置きの文とNS02§7のAP02〜AP06の部分の判定表をおすすめ案で承認したことにより、前置きの段落の後に、日付のある追記の段落を足した。前置きの段落は`f9aeb67`で書いた文で、変えていない。§7の追記の「上の段落の文のAP02〜AP06の部分は、この追記では扱っていない。」を、その後に決まったことと決まっていないことを出どころ付きで挙げる文に置き換えた。この文は`972416f`で足し、`c686555`で「上の文」を「上の段落の文」に直した文である。§7の元の文（`f9aeb67`）は変えていない。Statusと、ほかの節は変えていない。同じcommitで、NS01〜NS06の前置きに同じ追記を足した。AP01詳細・保証回復レビュー・旧試験切替の対応表・族4の一覧・個別承認票は変えていない。

draft-0.16のレビュー修正：レビュー修正の基準HEADは`972416f`（修正時のHEADは`972416f`）。直前のcommitで§7の末尾に足した追記を、その場で直した。§7には3つの段落があり、「上の文」ではどの文を指すかがはっきりしなかったので、2か所とも「上の段落の文」とした。追記の中身、Status、§1〜§12は変えていない。

draft-0.15の決裁記録：記録時のHEADは`891058b`。2026-12-03、ユーザーがNS02§7とAP01詳細のStatusの判定表をおすすめ案で承認したことにより、Statusの太字の部分を改め、§7の末尾に日付のある追記を足した。改めたStatusの文のうち「§7と§12の末尾にある…AP01全体のことである。」は`a5e5b85`で書いた文である。書き出しに「限定リリースの公開方針は採用済み。」を足したのは、`173193b`で太字の部分を改めたときに、この言葉が落ちていたため（ほかのNSのStatusにはある）。§7の元の文は`f9aeb67`で書いた文で、変えていない。§1〜§6、§8〜§12と、旧試験切替の対応表は変えていない。

draft-0.14のレビュー修正：レビュー修正の基準HEADは`f48ff41`（修正時のHEADは`f48ff41`）。旧試験切替の対応表§5がRV07の①-削除の根拠として§11を引くようになったが、§12の末尾の「この承認で、AP01の保証低下の受容…は決まらない」と§7の「AP01の保証低下受容…は未承認のままである」から、RV07についてもAP01の承認がないと読めたため、Statusに範囲を書き添えた。§12は`63c9e6b`で足した日付のある記録、§7は前からある本文で、どちらも直前のcommitで足した文ではないため、書き換えていない。§1〜§12と、旧試験切替の対応表は変えていない（対応表は同じcommitで別に直した）。

draft-0.13のレビュー修正：レビュー修正の基準HEADは`bd81d97`（修正時のHEADは`bd81d97`）。直前のcommitで足した§12の書き添えを、その場で直した。承認した文を改めたという書き添えは「英文の案（…）：」の見出しにだけあり、同じく改めた日本語の対訳を指していなかったため、英文の案の前の1つの文として、英文の案と対訳の2つを指すようにした。あわせて、足した1文（範囲の方針で、コードを取り除いたものではない）が論点3の書く中身の一覧にないことを、同じ所に書き添えた。§12の6つの論点の承認した案、英文と対訳の中身、§1〜§11、旧試験切替の対応表と、`CHANGELOG.md`は変えていない。

draft-0.12のレビュー修正：レビュー修正の基準HEADは`63c9e6b`（修正時のHEADは`63c9e6b`）。直前のcommitで足した§12を、その場で直した。英文の「development-only path」「Leaving this path out」と対訳の「開発用の経路」「この経路を外したことは」は、コードを取り除いた、または配布しないと読めた。読む限り、`src/servicenow/bounded-read.ts`:10が`review-composition-fake-io.js`をimportし、`tsconfig.json`は`src/**/*`を`dist/`へコンパイルし、`package.json`の`files`は`dist/`を含んでこのファイルを除いていない（packは流していない）。AP01詳細§1では非提供は撤去済みの実績ではないため、「開発中の閉じた経路」「この経路を提供しないことは」に改め、「範囲の方針で、コードを取り除いたものではない」の1文を足した。コードが配布物に残るとは書いていない。snapshotは、AP01詳細のKP02・本書§1・`CHANGELOG.md`の既存の項目に合わせ、「independent immutable release snapshot」「独立した不変のrelease snapshot」とした。前置きの「§2のとおり」は「AP01詳細§2のとおり」とした。これらの文の言い回しは、作業側が判定表に出した案から来ている。承認した文を改めたことを§12にも書き添えた。§12の6つの論点の承認した案と、§1〜§11と、旧試験切替の対応表と、`CHANGELOG.md`は変えていない。

draft-0.11の決裁記録：記録時のHEADは`b778be9`。2026-11-30、ユーザーがRV07のrelease notesの制限の文の判定表をおすすめ案で承認したことにより、§12を足し、Statusを改めた。Statusの太字の部分の「release notesの制限の文と、新しい試験の中身は決まっていない。」は`61f3796`で足した文で、直前のcommitで足した文ではない。§1〜§11と、旧試験切替の対応表と、`CHANGELOG.md`は変えていない。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`9136867`（修正時のHEADは`9136867`）。直前のcommitで直した§11の表の前の説明の文と、直前のcommitで足したdraft-0.9のレビュー修正の記録の文を、その場で直した。台帳§2は、開発draftのunknown／mismatchedの返却をACK-08〜13・16の旧の停止の代替にしないとしているが、「開発draftの」を落としたため、§10で通常経路の試験と同等としたACK-08・09・11・12・13・16の処遇と食い違って読めた。このため「開発draftの」を戻し、これらのうち①-削除（条件付き）とした件の根拠は「通常経路の試験」の欄で、この欄の候補ではないことを書き添えた。ACK-10は①-移行なので「これらのうち」とした。台帳の文にある「legacy preparedの拒否、ReleasePermit発行、旧classのprivate結合・公開shape」の3つを、言い換えずに挙げた。「—」の意味は台帳には書かれておらず、旧330case表の欄が「—」であることから読み取ったため、出どころを書き添えた。§11の一覧の欄の中身と、§1〜§10と、旧試験切替の対応表は変えていない。

draft-0.9のレビュー修正：レビュー修正の基準HEADは`2e24c4b`（修正時のHEADは`2e24c4b`）。直前のcommitで足した§11の表の前の説明の文と、draft-0.8のレビュー修正の記録の文を、その場で直した。台帳§2の「追加候補の読み方・旧記述の補正」では、DC／DA／NRは現HEADの試験があるため上表に追加したものとされ、legacy preparedの拒否、ReleasePermitの発行、旧classのprivate結合・公開shapeとは同じではなく、ACK-08〜13・16では開発draftのunknown／mismatchedの返却を旧の停止の代替にしないとされている。このため、「追加：」の後ろを差分参照で移行先の候補ではないとした書き方を、台帳が足した候補という書き方に改め、「—」は旧表から引き継いだ候補がないこととした。この読み違いは、作業側の`05251db`のレビューでの読み方を持ち込んだものである。`2e24c4b`のcommitの件名の「difference-reference marks」も同じ読み違いだが、履歴は書き換えない。§11の一覧の欄の中身と、§1〜§10と、旧試験切替の対応表は変えていない。

draft-0.8のレビュー修正：レビュー修正の基準HEADは`05251db`（修正時のHEADは`05251db`）。直前のcommitで変えた§11の欄の名前と、ACK-24の根拠に足した文を、その場で直した。台帳の欄は「移行先候補／差分参照」で、「追加：」の後ろは台帳がDC／DA／NRの試験から足した候補、「—」は旧表から引き継いだ候補がないことを表す。§11の一覧ではこの印を落としていたため、欄の名前を「台帳の移行先の候補・差分参照（台帳のとおり）」とし、ACK-01・03・04・08〜16の12件の欄を台帳のとおりに戻した。印を落とした欄は、直前のcommitではなく`61f3796`で足したものである。§9と§11の論点4の承認した案の文は変えず、論点4の欄と表の欄の名前の対応を、§11の表の前の説明に書き添えた。この説明の文も`61f3796`で足したもので、直前のcommitで足したものではない。ACK-24の根拠の文は、同じ行の旧名前の「fake」と読み違えないよう、通常経路の試験の名前を書き、「fake」が `fetch` のmockを指すのは試験を読んで考えたことだと分かる書き方にした。§1〜§10と、旧試験切替の対応表は変えていない。

draft-0.7のレビュー修正：レビュー修正の基準HEADは`61f3796`（修正時のHEADは`61f3796`）。直前のcommitで足した§11の一覧をその場で直した。「Dの関連する試験（台帳のとおり）」の欄には、SV-03・SV-08・DS-01・DS-21・NR17などDの試験ではない参照も入っていたため、台帳の欄に合わせて「台帳の移行先の候補（台帳のとおり）」とした。§11の論点4の承認した案の文は変えていない。ACK-24の根拠に挙げた試験の名前に「fake release read」とあり、fake laneの試験と読み違えうるため、`fetch` のmockのことで通常経路の試験であることを書き添えた。§1〜§10と、旧試験切替の対応表は変えていない。

draft-0.6の決裁記録：記録時のHEADは`a1511c6`。2026-11-29、ユーザーがRV07の票の一覧の判定表をおすすめ案で承認したことにより、§11を足し、Statusを改めた。Statusの「1件ごとの一覧はまだ作っていない。」は`84b6e12`で足した文で、太字の部分は`173193b`で改めた文である。どちらも直前のcommitで足した文ではない。§1〜§10と、旧試験切替の対応表は変えていない。

draft-0.5のレビュー修正：レビュー修正の基準HEADは`173193b`（修正時のHEADは`173193b`）。Statusの後ろの文を改めた。「2026-11-29、RV07の票の進め方を承認した（§9）。同じ日、票の判定を承認した（§10）。」は、直前のcommitで改めた太字の部分と同じことを書いていたため除いた（`b76ff65` と `84b6e12` で足した文で、直前のcommitで足した文ではない）。「新しい試験成功・移行同等性判定は追加しない。」は2026-11-18からある文で、§10の「同等」と食い違って読めたため、「台帳の移行の分類（部分対応・未対応）は変えず、新しい試験成功は追加しない。§10の「同等」は、通常経路の既存の試験との、読むだけの照らし合わせである。」に改めた。§1〜§10と、旧試験切替の対応表は変えていない。

draft-0.4のレビュー修正：レビュー修正の基準HEADは`84b6e12`（修正時のHEADは`84b6e12`）。Statusの太字の部分「MDによる承認前整理。限定リリースの公開方針だけ採用済みで、NS02の保証低下は未承認。」が、§10の論点1でfake laneだけの3件（ACK-02・22、ACKB-02）の保証低下を受け入れたことと食い違って読めたため、今の状態に改めた。この文は2026-11-18からある文で、直前のcommitで足した文ではない。§1〜§10と、旧試験切替の対応表は変えていない。

draft-0.3の決裁記録：記録時のHEADは`b76ff65`。2026-11-29、ユーザーがRV07の票の判定表をおすすめ案で承認したことにより、§10を足し、Statusを改めた。Statusの「票はまだ作っていない。」は直前のcommitで足した文で、今の状態に合わせてその場で直した。§1〜§9と、旧試験切替の対応表は変えていない。

draft-0.2の決裁記録：記録時のHEADは`cfc2199`。2026-11-29、ユーザーがRV07の票の判定表をおすすめ案で承認したことにより、§9を足し、Statusに1文を足した。§1〜§8と、旧試験切替の対応表は変えていない。

正式発行口閉鎖・全体受付無効・C実行入口／body起動閉鎖・通常経路未切替・Unknown・VM／監視／telemetry調査保留を維持する。保証低下・旧試験削除／skip／期待値弱化・friend撤去・設定変更・公開は未承認。実装・発行／claim消費・試験再実行・build／pack・負荷採取・実接続・実通信・実機操作・コミット・Pushは行わない。元期限・既定並列度とLOAD6／LOAD7選択未承認も維持する。

2026-12-03の追記：この段落の「保証低下・旧試験削除／skip／期待値弱化・friend撤去・設定変更・公開は未承認」は書いた時点のことで、保証低下の受容と旧試験の処遇はAP01のlaneの票で決まった（[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§15。RV12の部分はB-03で扱う）。旧試験の削除・skip・期待値の変更、friend撤去、設定変更、公開は、まだ行っていない。「コミット・Pushは行わない」も書いた時点のことで、この文書はその後commitされ、pushされた版もある。

## 1 通常Permitと閉鎖laneの未代替保証を分ける

非提供対象は、新しいfake200連続経路を本番へ採用する機能である。通常sourceのReleasePermit・不変release snapshot・既存C方式・通常workerを撤去／延期する方針ではない。[通常source binding試験](../tests/review/source-release-binding.test.ts)には、同session／source／Permit・独立snapshot、foreign／copy混入、取消／close、C方式のlimitations等の維持対象がある。存在の静的確認を今回の試験成功とはしない。

NS02で未代替なのは、実classのsnapshot起点で認証modeを導出し、同canonical会計のbodyを解析・cleanup・ackし、その値を同sourceのlegacy release判断・実Permit／port・登録ownerのprepared検査へ連続して結ぶ保証である。Dの合成auth指定や純粋matchedだけではこの連続性を回復しない。実classを使う旧caseもfake I/Oであり、実認証・実通信・正式発行のprovenanceの証拠ではない。

正規参照は[旧case移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)のACK-01〜37／ACKB-01〜02の39行である。本書では全39行を一度ずつ主表へ対応付け、旧fullNameは各リンク先を正規とし、ここでは入力variantを明記する。行数は台帳の責務単位で、現HEADのtest発見数・実行成功数・移行済み件数ではない。旧「部分対応／未対応」分類は変えず、N2-IDは本書内だけの整理IDとする。

## 2 現行のprivate連続境界と証拠の限界

| ID | sourceの生成・消費点 | 保持する保証と、同一視しないもの |
|---|---|---|
| N2-E01 | [session入口](../src/servicenow/bounded-read.ts)と[固定fake供給](../src/servicenow/review-composition-fake-io.ts) | snapshot／oauthをpinし、全transcriptのcaller bytesをawait前にcopy。authは元snapshotのtoken・expiryとDate.now＋全deadlineからper-user／cached／exchangeを選ぶ。Dのauth文字列指定は同じ導出ではない |
| N2-E02 | sessionの#openComposition→[bootstrap契約](../src/servicenow/review-bootstrap-contract.ts) | 同source・transport handle・snapshot／lease・canonical bootstrap accountingを結合し、final4枠を予約。第二core・予算・期限を生成しない。予約返却と既発生C/G/Pの返金は別 |
| N2-E03 | [native body](../src/servicenow/review-native-body.ts)→[body lane](../src/servicenow/review-bootstrap-body.ts) | 同attemptのcopyされたchunk長を同会計へ課金し、その保持chunkを連結してfatal UTF-8／JSON解析・hash化。typed cleanup終端後のcandidate→draft→ackと、後段のsource ackは別の消費境界。hashやbyte総量だけは採用権限でない |
| N2-E04 | sessionのmint／take→[sourceのprivate consumer](../src/review/bounded-source.ts) | 同key内のWeakMapでpurposeと値を結び、takeでguard・自ack削除・purpose確認。parentは同targetのstrict行として受理し、releaseには同body由来のr.valueを渡す。caller JSONや公開methodをprivate ackとして採用しない |
| N2-E05 | sourceの#observeRelease | readRows後guard・UTC採取・receipt側比較を経ても、legacy判断は同source内で行う。20／21境界・空／不完全・family競合・policyを扱う。側方の純粋比較候補がmatchedでもPermitを発行する根拠に置き換えない |
| N2-E06 | sourceの#completeRelease→session.bindReviewReleaseSource | legacy matchがmatchedの時だけ同sourceがprivate Permit・独立snapshot・portを生成して登録ownerへbind。port.matchesは元Permit／snapshotの同一性を見る。書換え可能な公開decisionやPermit形JSONから復元しない |
| N2-E07 | bootstrapのbind／prepared→[lifecycle](../src/servicenow/review-evidence-lifecycle.ts)のinspectSource／inspectPrepared | 同source／Permit／port・登録ready参照・snapshot／lease・同transportを再確認し、固定prepared copyへ進む。公開bind hookの成功らしい返却だけでは不十分。実source→owner結合はNS01のready保証とも別に確認 |
| N2-E08 | inner finally→handoff終端→外側close | consumer／contract・観測ownerを失効し、予約返却・元会計・最初の理由を保持。公開prepared_onlyはauthorityなしで、Permit・live handleを返さない。時刻projection／O／handoffの元位置はNS04〜06の未代替責務として残す |

同bytesとはcopyを禁止する意味ではなく、課金した受領内容を元attemptに保持し、その同じ内容から解析・candidate／ackを導出することをいう。総byte数の一致だけでは内容・purpose・同sourceの一致を証明できない。旧ACK-01／03／04／22の総量assertとN2-E03のsource順序を区別し、将来の取得・cleanup失敗時の計数は別の対照で確認する。

Permitは既存release gateへの入場証であり、新しい正式証拠・実測Australia・table ACL・正式transport開始の証明ではない。この意味を限定リリースのために強めたり、既存C方式を新status用fallbackへ拡張したりしない。

## 3 会計・認証・親受理の18行

元assertionは[private ack試験](../tests/review/private-composition-ack.test.ts)を静的に読む。DのDB／DS候補とDA／DC追加参照の正規名・分類は移行台帳を継承する。

| ID／旧case・入力variant | 元Pのassertion | 未代替残差と将来回復条件 |
|---|---|---|
| N2-A01／[ACK-01](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-01) parent＋release Australia | prepared_only・auth_ready・generation1、requests2・received_bytes=2body合計・payload0、closed／reserved0、正式発行disabled・dispatch unavailable・秘密／Permit非出力 | DB-01／DS-32／DA01／16は部分対応。元body→private ack→実source Permit→owner preparedの連続性を正負対照で回復。summary一致だけで同参照を証明しない |
| N2-A02／[ACK-02](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-02) 公開GET／source read／remainingMs／stats／closeを置換 | 置換された公開取得methodで失敗せずprepared・requests2。公開close未呼出し・timer0 | DB-17は部分対応。公開値の999やremaining0に依存せず元private供給を使う位置を回復。元caseは全spyの未呼出しを個々にassertしておらず、結果とthrow spyの証拠を分ける |
| N2-A03／[ACK-03](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-03) service-account・有効cached token | generation1、requests2・全body bytes・payload0、秘密非出力 | DB-19／DA16／DC15は部分対応。Dのcached指定ではなく、pin済み実snapshotのexpiryからmodeを導出し同会計へ結ぶ元位置を回復 |
| N2-A04／[ACK-04](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-04) service-account・exchange用OAuth応答 | generation1、requests3・認証を含む全body bytes・payload0、秘密非出力 | DB-20／DA16／DC15は部分対応。元snapshot→exchange選択→認証body解析→ready→parentを回復し、authを後から差替えない |
| N2-A05／[ACK-05](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-05) access_token空 | reject authentication_failed | DB-32は部分対応。元OAuth入力・認証完了前の停止位置・ready未成立を固定し、未assertの全効果0を旧実績へ追加しない |
| N2-A06／[ACK-06](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-06) expires_in=0 | reject authentication_failed | DB-33は部分対応だが新入力はexpires_in=60の等号。0と全run期限等号を別variantとして回復 |
| N2-A07／[ACK-07](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-07) token_type=mac | reject authentication_failed | DB-34は部分対応。合成token検査だけでなく元classのready失敗伝播と秘密非出力を同位置へ戻す |
| N2-A08／[ACK-17](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-17) 異なるparent sys_id | reject invalid_response | DB-30は部分対応。同target・strict親とrelease binding前の停止を回復し、foreign親なら全予算0だったと推定しない |
| N2-A09／[ACK-18](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-18) sys_mod_count欠落 | reject invalid_response | SV-03／DB-30は部分対応。欠落field以外を正規にした同入力で、元parent ackからreleaseへの進行を拒否 |
| N2-A10／[ACK-19](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-19) 親に余剰script列 | reject invalid_response | DB-31は部分対応。余剰列のstrict拒否を同private親受理位置へ戻し、本文をdiagnosticへ保持しない |
| N2-A11／[ACK-20](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-20) UTF-8 c3 28 | reject invalid_response | DB-29は部分対応。別の不正byte列の成功で代替せず、同bytesの課金・fatal decode・失敗後cleanupを確認 |
| N2-A12／[ACK-21](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-21) UTF-8有効・不正JSON | reject invalid_response | 移行先なし・未対応。decode成功後のparse失敗を独立variantとして回復。元assertはcodeであり、例外本文非出力の全欄検査を済みとはしない |
| N2-A13／[ACK-22](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-22) run呼出し直後にcaller全bytesを0化 | prepared_only・received_bytesは変更前の合計 | DB-35は部分対応。await前pinと同内容からの元解析／ackを回復。総量一致から全field内容の完全照合を推定しない |
| N2-A14／[ACK-25](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-25) totalBytes=1 | reject receive_budget_exceeded・後続fresh run closed | DB-26は部分対応。元classの課金後超過・失敗計数保持を同会計で回復。元Pのcaseは失敗budgetの実数を直接assertしていない |
| N2-A15／[ACK-26](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-26) responseBytes=1 | 同上のrejectとfresh cleanup | DB-27は部分対応。responseとaggregateの上限を別に検査し、Dの失敗計数をPへ加算しない |
| N2-A16／[ACK-27](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-27) request cap4 | reject request_budget_exceeded・後続fresh run closed | DB-21は部分対応。元ownerでfinal4枠を侵食しない受付と予約返却を確認。元caseが予約peak4や全失敗prefixを直接assertしたとはしない |
| N2-A17／[ACK-28](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-28) request cap5 | 同じrejectとfresh cleanup | DB-22は部分対応。cap4とcap5の進行prefixを同一視せず、費目・残予約・先行理由を回復 |
| N2-A18／[ACK-37](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-37) pending親・dispatch後elapsed=60000 | reject deadline_exceeded・timer0 | DB-04は部分対応。元全run期限等号・遅延I/O取消と実class closeを回復。新deadlineで救済しない |

ACK-25〜28の旧titleにあるcharged overshoot／final-fourという目的と、本文が直接assertするcode・fresh runの成功は分ける。sourceの課金順・予約条件は静的根拠として補い、未assertの失敗budget・全解放操作を旧caseの成功保証として遡及加算しない。

## 4 legacy release判断・実Permit結合の11行

| ID／旧case・入力variant | 元Pのassertion | 未代替残差と将来回復条件 |
|---|---|---|
| N2-R01／[ACK-08](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-08) Zurichのみ | reject release_not_admitted・後続fresh run closed | DA12はmismatched非実行draftの関連参照で未対応。元sourceの不許可→prepared拒否を回復。Dのok=trueをPの成功へ変換しない |
| N2-R02／[ACK-09](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-09) nonsense family | 同じ拒否とfresh cleanup | DA11のunknownとは入力／返却契約が異なり未対応。同文字列・同legacy判断とPermit未採用を回復 |
| N2-R03／[ACK-10](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-10) build_name=null・assertionなし | 同じ拒否とfresh cleanup | DA11／13は関連参照で未対応。null行と空観測／有効assertionを混同せず、元policy条件で拒否 |
| N2-R04／[ACK-11](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-11) result=[]・assertionなし | 同じ拒否とfresh cleanup | DA11はunknown draftを返せる別契約で未対応。元classのrelease_not_admittedを維持し、空200だけでC方式を有効化しない |
| N2-R05／[ACK-12](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-12) Australia＋Zurich | 同じ拒否とfresh cleanup | DA14の実測／設定conflictは実測2familyと別で未対応。元rowsとlegacy conflict→prepared拒否を回復 |
| N2-R06／[ACK-13](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-13) Australia 21行 | 同じ拒否とfresh cleanup | DA11の21null行は同入力でなく未対応。source projectionの21受付とlegacy観測上限20を分け、limit判断後にPermitを採用しない |
| N2-R07／[ACK-14](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-14) trim／大小文字とaddress／certificate余剰値 | family Australia・raw_buildname='australia'、PRIVATE非出力、instance_release／limitations凍結 | SV-08／DS-01／DA02／12は部分対応。同sourceのprojection・legacy正規化と独立snapshotを回復。元caseは全warningsの順序を比較していない |
| N2-R08／[ACK-15](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-15) 空200＋有効Australia設定 | source=operator_config・resolution_status=asserted、limitationsにrelease_config_may_be_stale | DA13／NR17は未対応の関連参照。実policyのinstance binding／期間pin→legacy C方式→同Permit結合を回復。1正対照で全fallback条件・全warning順の網羅を主張しない |
| N2-R09／[ACK-16](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-16) 実測Australia・有効Zurich設定 | reject release_not_admitted | DA14／NR17は関連参照で未対応。元の有効設定とexpired設定の差、unknown draft公開と旧rejectの差を残して回復 |
| N2-R10／[ACK-29](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-29) body JSONにrelease_match／instance_release／permitを偽装 | reject release_not_admitted | DS-21の入力envelope拒否とは別で未対応。bodyを通常観測として扱う元位置で、caller製Permit・matched申告を採用しない |
| N2-R11／[ACK-36](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-36) bindReviewReleaseSourceをno-opへ置換 | reject internal_review_error | 同条件の移行先なし・未対応。#completeReleaseが公開hookを呼んだだけでは足りず、登録ownerの実source／Permit／port／ready結合をpreparedで再検査する。元caseは内部理由・効果数・拒否siteを直接assertしていない |

legacy比較をDの値比較器へ差し替える承認ではない。[開発release比較試験](../tests/review/development-release-adoption.test.ts)はunknown／mismatchedでも非実行結果を返せる。[同bindingの開発試験](../tests/review/development-release-no-request.test.ts)はrelease消費後もbootstrap.release_match=not_evaluatedを保つ。これらの値保証と元prepared受理／拒否・実Permit結合を別に集計する。

ACK-15は空resultと有効設定の1正対照である。「only」という旧titleだけから、空白／不完全行・HTTP差分・失効設定等の全組合せが元caseで検証済みとはしない。通常sourceの既存C方式は維持し、閉鎖transcriptの200限定guardも緩めない。ACK-36のbind偽装拒否は[NS01](BEST_PRACTICE_RELEASE_AP01_NS01_BINDING_GUARANTEE_REVIEW.md)のmarkReady偽装拒否と別供給点の責務である。

## 5 取消・入力境界・HTTP差分の10行

| ID／旧case・入力variant | 元Pのassertion | 未代替残差と将来回復条件 |
|---|---|---|
| N2-X01／[ACK-23](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-23) pending親のdelay中取消 | reject cancelled、timer0・fresh run closed・timer0 | DB-36は部分対応。元parent待機・同期停止・実class回収を維持。予約解放から費目返金を推定しない |
| N2-X02／[ACK-24](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-24) pending releaseのdelay中取消 | 同じ拒否・timer／fresh cleanup | DB-37は部分対応。親受理後のrelease待機を独立位置として残し、受理前取消に集約しない |
| N2-X03／[ACK-30](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-30) 空transcript object | 同期throw invalid_input | DB-08は部分対応。同入口のpin前段拒否と同期／非同期の返却差を回復。元caseはC=0を直接assertしていない |
| N2-X04／[ACK-31](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-31) parent・release・releaseの3応答 | 同期throw invalid_input | 移行先なし・未対応。件数だけでなくpurpose順序・余剰releaseを同入力で拒否 |
| N2-X05／[ACK-32](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-32) dispatch=function追加 | 同期throw invalid_input | DB-13は部分対応。旧schema・callback非採用を維持。別rootの余剰field拒否を同入口保証へ換算しない |
| N2-X06／[ACK-33](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-33) parent responseへstatus=403追加 | 同期throw invalid_input | DB-06は部分対応。固定200 transcriptの入力拒否を維持し、後述dispatch後HTTP拒否と混同しない |
| N2-X07／[ACK-34](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-34) 推測construction key（object／undefined／null） | claimPrivateCompositionSource=false、creation付きsourceはinvalid_input・capture未呼出し、既存sessionはpayload1を計上可能 | 未対応。元private key／既存session採用不可と被害側不変を維持。入口撤去後の不在検査はAP02／03の意図的仕様変更で別承認 |
| N2-X08／[ACK-35](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-35) static verifierを成功関数へ置換 | creation付きsourceはinvalid_input、capture未呼出し | 未対応。置換したpublic staticを採用せず元private verifierを使う位置を回復。新friend／互換shimで保証を再導入しない |
| N2-X09／[ACKB-01](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ackb-01) 親のstructuredClone時にelapsed=50000 | [境界試験](../tests/review/private-composition-boundary.test.ts)はreject phase_deadline_exceeded | DB-03は関連参照で未対応。待機timeoutではなく親受理後guardが上げる非停止phase cutoffの理由を保持。旧caseがrun停止なしを全診断で直接assertしたとはしない |
| N2-X10／[ACKB-02](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ackb-02) release JSON={}・dispatch完了後、同bodyを使うResponseのstatusを403へ置換 | 同境界試験はreject invalid_response。bodyなしResponseを渡す対照ではない | DB-06のstatus入力事前拒否と別で未対応。sessionのresolveRelease継続の先頭で非200を拒否し、source consumer.releaseの観測／C方式へ渡さない元位置を回復 |

全39行は旧assertionを保存する責務の対応であって、全retry・typed cleanup・一度ackの故障matrixを網羅した表ではない。retry回数・故障位置・同attempt・lease・費目の上界は既存契約と別の対照へ残し、正常な1応答列の成功だけで回復済みとしない。

## 6 個別承認前の確認順と将来回復条件

1. 通常sourceのPermit・C方式・private snapshot・取消／closeの正負対照と、非提供transcriptの連続性を分離する。通常KP01〜05の保証低下をNS02の延期へ紛れ込ませない。
2. N2-R11の実bindとN2-E06／07の供給点を確認し、public hook成功・公開matched・Permit形JSON・別Dのsummaryからの昇格を拒否する。N2-R01〜06／08〜10の元rejectとDの値結果を対応付け、差を受容するかは別承認へ残す。
3. N2-A01／03／04／13を基点に、同snapshot→mode→課金したbody→typed終端／ack→source ackの所有と同内容性を確認する。総量だけでなく内容差替え・foreign／copy／重複・用途混入・失敗後再採用の独立対照が必要である。
4. 失敗時のC/G/P・予約・retry・先行理由・診断とcleanup責務を実供給点へ対応付ける。元Pが直接assertしていない費目や完全回収は未確認のままにし、Unknownをfresh run成功やsummaryで消さない。
5. 元revision／旧ID・fullName／入力variant／注入位置／旧assertion・artifact、新実装・新case／artifact、共有部分・残差、独立oracle・負対照、実行結果と終了／cleanup確認を揃える。回復しない保証を受容するなら非提供範囲・責務先・将来条件を個別承認へ渡す。承認できなければ回復先行またはリリース停止であり、旧caseを黙って削除しない。

[NS03](BEST_PRACTICE_RELEASE_AP01_NS03_CONSUMPTION_REVOCATION_GUARANTEE_REVIEW.md)の消費・失効・closeはstatus用の別consumerであり、その取消対照をACK経路の消費や返却gapへ流用しない。元UTC／projectionと上位時刻handoffはNS04〜06へ残し、NS02の表が揃っただけで一括承認しない。

## 7 compiled・配布境界と未承認事項

現行[compiled private ack](../tests/review/fixtures/compiled-private-composition-ack.mjs)はper-user・Australiaの基本prepared／同byte合計・closed／reserved0・非公開handleを確認するが、cached／exchange・6つの不許可観測・C方式・bind hook偽装・post-dispatch非200等の全39行を実行するfixtureではない。過去のpack成功やscriptの存在からcompiled移行済みとしない。

[B-03](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)の本番／開発別artifact・source fallbackなし・同一process非干渉、通常依存を欠落させない正対照とfake閉包不在の負対照、実tarball検査を別gateへ残す。保証回復のための新しい公開writer・汎用installer・診断昇格口・fixture台帳共有を追加しない。

AP01の保証低下受容、AP02のfriend撤去、AP03のsynthetic overload／同期返却互換変更、AP04のreject／unknown／withheld差、AP05の試験切替・build変更、AP06の版・公開は未承認のままである。元5秒・既定並列度、旧比較childの60秒、製品全体60秒を区別し、実認証／実通信の確認も別承認・未実施とする。

2026-12-03の追記：上の段落の文のうちAP01の保証低下受容は、書いた時点のことである。RV07については本書§9〜§12で、ほかのlaneは各NSの票で決まった（[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§15）。上の段落の文のAP02〜AP06の部分のうち、その後に決まったことは次のとおりである。AP03の互換方針（C05-B＋C07-B、C02〜04の案P、C06）を採用した（[AP02／03設計](BEST_PRACTICE_RELEASE_AP02_AP03_REMOVAL_COMPATIBILITY_DESIGN.md)のStatus）。AP04のうち、ED02・ED03・ED06の結果差を受け入れた（2026-11-27。[保証回復レビュー](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)§6のAP04のチェック欄の注記）。AP05の族1〜5の対応表を承認し、族1〜4のうち決まった件の処遇を承認した（族4の618件と族5は①-保留。[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)のStatus）。入口7件（ED01〜07）の処遇を決めた（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)のStatus）。AP02の撤去は未承認である（AP02／03設計のStatus）。AP05の切替の実装・測定は行っていない（旧試験切替の対応表のStatus）。AP05のbuild変更は、その後に決めた記録が見当たらない（作業側がdocsの中を「build変更」で探した範囲）。AP06の版・公開は未承認である（保証回復レビューのStatusと§6のAP06のチェック欄）。

## 8 今回の静的確認

元private ack／境界試験、正規移行台帳、session／bootstrap／body／source／lifecycleとcompiled fixtureを静的に読取り、ACK37行＋ACKB2行を対応付けた。新しい試験実行・同等性分類は追加していない。

2026-11-18の静的確認：本書とAP01親文書の2MDについて表7・ローカルlink73・明示anchor45、N2設計ID47（E8／A18／R11／X10）、ACK-01〜37／ACKB-01〜02の39行に重複・欠落がないことを確認した。この引用範囲の旧分類は部分対応23／未対応16のままで、移行済み数・試験成功数へ換算しない。元caller bytes改変・bind hook偽装・親受理後phase cutoff／dispatch後403の本文と、既存compiledの限定範囲も照合した。末尾改行・差分空白・AP01〜06の未承認欄維持を確認し、tracked差分はAP01親MD1件、新規は本書1MD、stage0、製品・試験・設定の変更0だった。製品moduleのimport／実行、試験再実行、build／packは行っていない。これは文書の静的整合で、保証回復・保証低下受容・撤去・公開可の証拠ではない。

### コミット前レビュー（2026-11-19）

旧test・bootstrapのprepared検査、sourceのlegacy判断／Permit生成、現行compiled fixtureを再照合した。N2-X10を、bodyなしではなくJSON={}を持つResponseのstatus403置換と明確化し、拒否位置をsessionのresolveRelease継続の先頭・source consumer.releaseの前と記した。旧code期待値・case分類・公開方針と各未承認事項は変更しない。製品・試験・設定を編集せず、試験再実行・build／packは行わない。

再確認でも39旧台帳行の重複・欠落0、既存分類23／16、N2-ID47、2MDの表7・ローカルlink73・明示anchor45、差分空白・末尾改行とAP01〜06の未承認欄維持を確認した。修正対象は本書とAP01親文書だけで、他のsource・試験・設定変更は含めない。

## 9 RV07の票の進め方（2026-11-29承認）

2026-11-29、ユーザーがRV07の票の判定表をおすすめ案で承認した。[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§9の論点2（案B）で、laneごとに一度のAP01の審査とし、lane全体のcoverageの低下を受け入れるかを1枚の票で決め、1件ごとの一覧を付けること、RV07で票の形を固めてからほかに写すことを決めている。判定表の材料は次のとおり。

- RV07の①-保留は32件。`private-composition-ack` のACK-01〜29とACK-37の30件と、`private-composition-boundary` のACKB-01・ACKB-02の2件（対応表§5）。候補でも合格するACK-30〜33と、RV13のACK-34〜36は入れない。
- [私的case移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)の分類では、32件のうち部分対応が20件、未対応が12件（ACK-08〜13・ACK-15・ACK-16・ACK-21・ACK-29・ACKB-01・ACKB-02）。未対応のうち9件（ACK-08〜13・ACK-15・ACK-16・ACK-29）は、release判断の拒否を確かめる。
- [保証回復・互換変更レビュー案](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)§3のRV07の行には「RV03／05の通常Permit・C方式は維持」とある。
- 通常経路の試験（[通常source binding試験](../tests/review/source-release-binding.test.ts)など）が32件と同じ保証をどこまで確かめているかは、まだ照らし合わせていない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 票の前にすること | 案A。通常経路の既存の試験と32件を、読むだけで照らし合わせ、「fake laneだけの保証」と「通常経路の保証」を分けてから票を作る。試験は流さない。結果は票の材料としてチャットで報告し、まだ記録しない |
| 2 | 票の結論の形 | 案B。fake laneだけの保証は低下を受け入れて①-削除とし、通常経路で確かめていない通常の保証が見つかったものだけ①-移行とする。①-移行の件数は、論点1の結果で決まる |
| 3 | 票の置き場所 | 案A。本書に新しい節として足す。決まった後に、対応表§5の32件の処遇の欄だけを直す |
| 4 | 1件ごとの一覧の欄 | 案A。台帳のID、旧名前、台帳の分類、Dの関連する試験、通常経路の試験の有無、処遇、根拠 |
| 5 | 受け入れるときに一緒に決めること | 案A。将来の回復条件は本書の表と§6を引き、書き換えない。release notesに書く制限の文の案を票に付ける。「非提供だから安全」「移行が終わった」とは書かない |

この承認で、32件の1件ごとの処遇、①-移行にした試験の中身と変異の入れ方、RV09から先のlane、AP02の取り込みの時期は決まらない。

## 10 RV07の票の判定（2026-11-29承認）

2026-11-29、ユーザーがRV07の票の判定表をおすすめ案で承認した。§9の論点1のとおり、承認の前に、通常経路の既存の試験と32件を読むだけで照らし合わせた（試験は流していない）。通常経路とは、fake I/O（`synthetic_io`）を使わず、`fetch` を差し込んだ `BoundedReadSession`・`BoundedUpdateSetSource` で動かす試験をいう。通常経路では、不許可のreleaseはrejectにならず、unknownかmismatchedになってPermitが出ないので、旧caseのrejectと後続のfresh runの後片付けはfake lane側の見え方とし、Permitを出さないことなどの核だけを比べた。

| 区分 | 件数 | 対象 |
|---|---|---|
| 通常経路に同じ保証の試験がある（同等） | 8 | ACK-06・08・09・11・12・13・16・21 |
| 通常経路に一部だけある | 16 | ACK-01・03・04・10・14・15・17・19・23〜28・37、ACKB-01 |
| 通常経路の試験がない | 5 | ACK-05・07・18・20・29 |
| fake laneだけの保証で、通常経路では意味を持たない | 3 | ACK-02・22、ACKB-02 |

- 同等の主な根拠：ACK-06は[run-owner lifecycle試験](../tests/review/run-owner-lifecycle.test.ts)の46〜53行、ACK-08・09・11・12・13は[release gate試験](../tests/review/release-gate.test.ts)の32〜38行、ACK-16は[通常fallback試験](../tests/review/operator-release-fallback.test.ts)の97行から、ACK-21は[canonical session移行試験](../tests/review/canonical-session-migration.test.ts)の134〜140行。どれも静的な判断で、候補での合格は確かめていない。
- ACK-10は、release gate試験の入力が「`''` と `null` の2行」で、`null` だけの1行ではないため一部とした。
- ACK-05・07のOAuthの検査は[session](../src/servicenow/bounded-read.ts)の814〜816行にあるが、通常経路でこの入力を確かめる試験は見つからなかった。
- native probe、abort-scope-evidenceのfixture、parent-stability-modelの試験は、fakeやfixtureの道具で動くので通常経路に数えなかった。D側（`development-*`）の試験は読んでいない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | fake laneだけの3件 | 案A。①-削除とし、根拠は通常経路では意味を持たない保証であることとする |
| 2 | 同等の8件 | 案A。①-削除とし、根拠に通常経路の試験の場所を書く |
| 3 | 通常経路の試験がない5件 | 案A。①-移行とし、通常経路の試験を新しく書く |
| 4 | 一部の16件 | 案A。1件ごとに足りない部分を通常経路の保証とfake laneだけの保証に分け、通常経路の保証の部分は①-移行、fake laneだけの部分は①-削除とする。仕分けは票の一覧で行う |
| 5 | 失敗の後に新しいrunが入れること（ACK-23〜28） | 案A。通常経路の保証として扱い、①-移行の対象に入れる |
| 6 | 同等が静的な判断であること | 案A。票に条件として書き、実装の段で通常経路の試験が候補で合格することを確かめてから①-削除とする |
| 7 | 通常経路から外した試験 | 案A。通常経路のcoverageに数えず、参考として一覧に書くだけとする |

①-移行で新しく書く試験は通常経路の試験で、`private-composition-ack` の中には置かない。置き場所は実装の段で決める。この承認で、一部の16件の1件ごとの仕分け、新しい試験の中身と変異の入れ方、release notesに書く制限の文、RV09から先のlaneは決まらない。

## 11 RV07の票の一覧（2026-11-29承認）

2026-11-29、ユーザーがRV07の票の一覧の判定表をおすすめ案で承認した。§10の論点4のとおり、一部の16件は、足りない部分が通常経路の保証かfake laneだけの保証かで分けた。ACK-01・03・04は、足りない部分がbootstrapからackまでの連続やclosed／reserved0などfake laneだけのものなので①-削除とした。ACKB-01は、通常経路では、parentを受け入れた後に別に確かめる仕組みはなく、どのGETも送る前に同じ確かめをする（[session](../src/servicenow/bounded-read.ts)の685行）ので、①-削除とした。release用のGETに限った試験はない。ほかの12件は、足りない部分が通常経路の保証なので①-移行とした。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 一部の16件の仕分け | 案A。下の一覧のとおり |
| 2 | ACKB-01 | 案A。①-削除 |
| 3 | ①-移行の試験のまとめ方 | 案A。一覧には1件ごとの移行先を書き、試験は主題ごとにまとめる。主題は、OAuthの応答、parentの厳しい検査、releaseの行、失敗の後の新しいrun、上限、期限の6つ |
| 4 | Dの関連する試験の欄 | 案A。台帳とNS02の参照をそのまま写す。`development-*` の試験は読み直していない |
| 5 | release notesの制限の文 | 案A。一覧の承認の後に、別の判定表で案を出す |

一覧の「通常経路の試験」の欄は、§10の照らし合わせ（読むだけで、試験は流していない）による。ファイルはどれも `tests/review/` の下にある。「①-削除（条件付き）」は、§10の論点6のとおり、実装の段で通常経路の試験が候補で合格することを確かめてから外す。処遇の括弧の中は、①-移行の主題である。ACK-20（不正なUTF-8）は、parentの本文の解析なので「parentの厳しい検査」に入れた。§9と§11の論点4の「Dの関連する試験」の欄は、表の「台帳の移行先の候補・差分参照（台帳のとおり）」の欄である。台帳のとおり、「追加：」の後ろは、台帳がDC／DA／NRの試験から足した候補である（台帳§2「追加候補の読み方・旧記述の補正」）。legacy preparedの拒否、ReleasePermitの発行、旧classのprivate結合・公開shapeとは同じではなく、ACK-08〜13・16では、開発draftのunknown／mismatchedの返却を旧の停止の代替にしない。これらのうち①-削除（条件付き）とした件の根拠は「通常経路の試験」の欄で、この欄の候補ではない。「—」は、旧表から引き継いだ候補がないことを表す（旧330case表の欄が「—」）。

| ID | 旧名前（`fullName`） | 台帳の分類 | 台帳の移行先の候補・差分参照（台帳のとおり） | 通常経路の試験 | 処遇 | 根拠 |
|---|---|---|---|---|---|---|
| [ACK-01](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-01) | `accepts parent/release acks from the same byte budget and real source release decision, then closes without authority` | 部分対応 | DB-01、DS-32、追加：DA01、DA16 | `source-release-binding`:12-20、`ed06-normal-source-positive`:57、`run-owner-lifecycle`:15,19 | ①-削除 | 一部。各部分は通常経路にある。1つの入力でまとめて見ることと、closed／reserved0はfake laneだけ |
| [ACK-02](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-02) | `never reenters legacy GET or the source public acquisition methods, and ignores public observation replacements` | 部分対応 | DB-17 | —（通常経路では意味を持たない） | ①-削除 | fake laneだけ。合成laneが公開取得methodへ戻らないことの保証 |
| [ACK-03](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-03) | `derives cached authentication from the pinned snapshot and keeps its bytes in one budget` | 部分対応 | DB-19、追加：DA16、DC15 | `canonical-session-migration`:141-149、`abort-scope-evidence-session-owner`:82-91 | ①-削除 | 一部。bootstrapからackまでの連続とgen1はfake laneだけ |
| [ACK-04](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-04) | `derives exchange authentication from the pinned snapshot and keeps its bytes in one budget` | 部分対応 | DB-20、追加：DA16、DC15 | `canonical-session-migration`:141-149、`bounded-source`:108-124、`abort-scope-evidence-session-owner`:82-91 | ①-削除 | 一部。3回の要求の連続とgen1はfake laneだけ |
| [ACK-05](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-05) | `stops invalid OAuth before parent readiness: {"access_token":""}` | 部分対応 | DB-32 | なし | ①-移行（OAuthの応答） | 通常経路の検査（`bounded-read.ts`:814）を確かめる試験がない |
| [ACK-06](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-06) | `stops invalid OAuth before parent readiness: {"expires_in":0}` | 部分対応 | DB-33 | `run-owner-lifecycle`:46-53 | ①-削除（条件付き） | 同等 |
| [ACK-07](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-07) | `stops invalid OAuth before parent readiness: {"token_type":"mac"}` | 部分対応 | DB-34 | なし | ①-移行（OAuthの応答） | 通常経路の検査（`bounded-read.ts`:816）を確かめる試験がない |
| [ACK-08](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-08) | `does not prepare a non-admitted release observation`（Zurichのみ） | 未対応 | —、追加：DA12 | `release-gate`:32 | ①-削除（条件付き） | 同等 |
| [ACK-09](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-09) | `does not prepare a non-admitted release observation`（未知family nonsense） | 未対応 | —、追加：DA11 | `release-gate`:33 | ①-削除（条件付き） | 同等（文字列は違うが、未知familyの同じ分類） |
| [ACK-10](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-10) | `does not prepare a non-admitted release observation`（build_name=null） | 未対応 | —、追加：DA11、DA13 | `release-gate`:35 | ①-移行（releaseの行） | 一部。`null` だけの1行の入力がない |
| [ACK-11](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-11) | `does not prepare a non-admitted release observation`（result=[]） | 未対応 | —、追加：DA11 | `release-gate`:34 | ①-削除（条件付き） | 同等 |
| [ACK-12](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-12) | `does not prepare a non-admitted release observation`（Australia＋Zurich） | 未対応 | —、追加：DA14 | `release-gate`:37 | ①-削除（条件付き） | 同等 |
| [ACK-13](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-13) | `does not prepare a non-admitted release observation`（Australia 21行） | 未対応 | —、追加：DA11 | `release-gate`:38 | ①-削除（条件付き） | 同等 |
| [ACK-14](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-14) | `projects only build_name and does not retain unexpected node addresses or certificates` | 部分対応 | SV-08、DS-01、追加：DA02、DA12 | `release-gate`:59-65、`bounded-source`:271-283 | ①-移行（releaseの行） | 一部。`raw_buildname` の正規化がない |
| [ACK-15](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-15) | `uses the existing C-mode assertion only for a complete empty 200 observation` | 未対応 | —、追加：DA13、NR17 | `operator-release-fallback`:111,121 | ①-移行（releaseの行） | 一部。空の200のときのlimitationsがない |
| [ACK-16](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-16) | `keeps measured/configured conflicts closed rather than trusting a supplied family` | 未対応 | —、追加：DA14、NR17 | `operator-release-fallback`:97-109 | ①-削除（条件付き） | 同等 |
| [ACK-17](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-17) | `rejects invalid parent bytes before release binding`（異なるsys_id） | 部分対応 | DB-30 | `source-values`:10-12 | ①-移行（parentの厳しい検査） | 一部。純粋関数だけで、`readParent` の経路がない |
| [ACK-18](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-18) | `rejects invalid parent bytes before release binding`（sys_mod_count欠落） | 部分対応 | SV-03、DB-30 | なし | ①-移行（parentの厳しい検査） | 欠けた列の拒否を確かめる試験がない |
| [ACK-19](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-19) | `rejects invalid parent bytes before release binding`（余剰script列） | 部分対応 | DB-31 | `source-values`:10 | ①-移行（parentの厳しい検査） | 一部。純粋関数だけで、`readParent` の経路がない |
| [ACK-20](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-20) | `rejects malformed JSON/UTF8 without exposing bytes`（不正UTF-8: c3 28） | 部分対応 | DB-29 | なし | ①-移行（parentの厳しい検査） | 通常経路のfatal decode（`bounded-read.ts`:757）を確かめる試験がない |
| [ACK-21](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-21) | `rejects malformed JSON/UTF8 without exposing bytes`（UTF-8有効・不正JSON文字列） | 未対応 | — | `canonical-session-migration`:134-140 | ①-削除（条件付き） | 同等 |
| [ACK-22](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-22) | `pins the entire transcript before awaiting and never reparses caller-mutated bytes` | 部分対応 | DB-35 | —（通常経路では意味を持たない） | ①-削除 | fake laneだけ。呼び出し側のtranscriptのbytesの改変 |
| [ACK-23](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-23) | `cancels a pending fake parent and frees all timers/admission without resuming` | 部分対応 | DB-36 | `bounded-source`:220-230、`update-set-adapter`:132-145 | ①-移行（失敗の後の新しいrun） | 一部。取消の後の新しいrunがない |
| [ACK-24](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-24) | `cancels a pending fake release and frees all timers/admission without resuming` | 部分対応 | DB-37 | `source-release-binding`:71-75 | ①-移行（失敗の後の新しいrun、期限） | 一部。timerが0になることと、新しいrunがない。通常経路の試験の名前（`does not issue a binding when cancelled during the fake release read`）の「fake」は、旧名前の「fake」とは別で、同じファイルの `make()` で差し込んだ `fetch` のmockのことと読める（試験を読んで考えたこと） |
| [ACK-25](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-25) | `keeps a lowered totalBytes cap and closes after a charged overshoot` | 部分対応 | DB-26 | `canonical-session-migration`:89-96、`bounded-source`:158-164 | ①-移行（上限、失敗の後の新しいrun） | 一部。失敗の後の新しいrunがない |
| [ACK-26](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-26) | `keeps a lowered responseBytes cap and closes after a charged overshoot` | 部分対応 | DB-27 | `canonical-session-migration`:89-96、`bounded-source`:37-55 | ①-移行（上限、失敗の後の新しいrun） | 一部。失敗の後の新しいrunがない |
| [ACK-27](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-27) | `does not consume final-four capacity with C cap 4` | 部分対応 | DB-21 | `canonical-session-migration`:67-80、`bounded-source`:181-194 | ①-移行（上限、失敗の後の新しいrun） | 一部。要求の上限4と、新しいrunがない |
| [ACK-28](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-28) | `does not consume final-four capacity with C cap 5` | 部分対応 | DB-22 | `canonical-session-migration`:67-80、`bounded-source`:181-194 | ①-移行（上限、失敗の後の新しいrun） | 一部。要求の上限5と、新しいrunがない |
| [ACK-29](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-29) | `does not upgrade raw release decisions/permits encoded as response JSON` | 未対応 | DS-21 | なし | ①-移行（releaseの行） | bodyに偽装したPermitを採らないことを確かめる試験がない |
| [ACK-37](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ack-37) | `rejects hard deadline equality after dispatch and clears delayed fake I/O` | 部分対応 | DB-04 | `canonical-session-migration`:27-39 | ①-移行（期限） | 一部。期限ちょうどのときにtimerが0になることがない |
| [ACKB-01](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ackb-01) | `keeps a non-stopping phase cutoff raised by the session guard after parent acceptance as phase_deadline_exceeded` | 未対応 | DB-03 | `canonical-session-migration`:150-162 | ①-削除 | 一部。通常経路はどのGETも送る前にphaseの期限を確かめる（`bounded-read.ts`:685）。parentのstructuredCloneの最中という位置はfake laneだけ |
| [ACKB-02](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#c-ackb-02) | `refuses a non-200 release before the source can treat a missing body as an observation` | 未対応 | DB-06 | —（通常経路ではわざと逆の振る舞い） | ①-削除 | fake laneだけ。閉じたtranscriptの200だけを受けるguard |

32件のうち、①-削除は15件（fake laneだけの3件、同等の8件、一部のACK-01・03・04・ACKB-01）、①-移行は17件（試験がない5件と、一部の12件）。将来の回復条件は、§3〜§6の表を引き、書き換えない。この承認で、新しい試験の中身と変異の入れ方・置き場所、release notesの文、旧試験切替の対応表§5を直す時期、RV09から先のlaneは決まらない。

2026-12-13の追記（負の対照の一覧の枠）：上の「新しい試験の中身と変異の入れ方・置き場所」のうち、変異の入れ方の枠を、2026-12-13に承認した（[①-移行の負の対照の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MIGRATION_NEGATIVE_CONTROL_LIST.md)§3.2）。一覧は、6つの主題ごとに作り、負の対照は、ソースの段の変異を主にする。新しい試験のファイルは、主題ごとに1ファイルを、出発点とする。試験の中身、変異の行、ファイルの名前は、主題ごとの票で決める。上の表と、17件の処遇は、変えていない。上の表の行の番号（`bounded-read.ts` の814・816・757行など）は、mainのものである。候補 `9ad7d6d` では、番号が違う。

2026-12-13の追記（OAuthの応答と、parentの厳しい検査の、行の表）：2つの主題（ACK-05・07と、ACK-17〜20）の、変異の行の表と、新しい試験の中身を、2026-12-13に承認した（[①-移行の負の対照の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MIGRATION_NEGATIVE_CONTROL_LIST.md)§3.3）。行は5つで、新しい試験は、`normal-oauth-response.test.ts` と `normal-parent-strict.test.ts` の2ファイルである。ACK-20の旧い入力（`c3 28`）は、JSONとしても読めないので、`fatal: true` の負の対照にならない。新しい入力を足し、旧い入力は、正の対照として残す。上の表と、17件の処遇は、変えていない。行は、動かしていない。試験も、書いていない。

2026-12-13の追記（releaseの行の、行の表）：主題「releaseの行」（ACK-10・14・15・29）の、変異の行の表と、新しい試験の中身を、2026-12-13に承認した（[①-移行の負の対照の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MIGRATION_NEGATIVE_CONTROL_LIST.md)§3.4）。行は4つで、新しい試験は、`normal-release-rows.test.ts` の1ファイルである。ACK-10とACK-29は、表明がないとき、条件を1つ壊しても、Permitは出ない。新しい試験は、理由（`observation_unavailable`、`observation_incomplete`）まで確かめる。ACK-29は、表明のある場合も確かめる。上の表と、17件の処遇は、変えていない。行は、動かしていない。試験も、書いていない。

2026-12-13の追記（上限・期限・失敗の後の新しいrunの、行の表）：残りの3つの主題（ACK-23〜28・37）の、変異の行の表と、新しい試験の中身を、2026-12-13に承認した（[①-移行の負の対照の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MIGRATION_NEGATIVE_CONTROL_LIST.md)§3.5）。行は4つで、新しい試験は、`normal-run-limits.test.ts` の1ファイルである。これで、17件の全部について、行の表ができた。期限の「ちょうど」（ACK-37の半分）は、3か所で守られていて、行を作っていない。上の一覧が挙げた行の隣に、既存の通常経路の試験が、もう確かめているものがあった（`update-set-adapter.test.ts` の132〜145行の、timerが0。`bounded-source.test.ts` の231〜251行の、終わった後の枠の返却）。足りないもの（失敗の後の新しいrun、要求の上限4と5、releaseの読み取りの途中の取消の後）は残っているので、上の表と、17件の処遇は、変えていない。行は、動かしていない。試験も、書いていない。

## 12 RV07のrelease notesの制限の文（2026-11-30承認）

2026-11-30、ユーザーがRV07のrelease notesの制限の文の判定表をおすすめ案で承認した。§9の論点5のとおり、文の案を票に付ける。[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§1のとおり、非提供は機能や本番保証を約束しないという範囲の方針で、撤去済み・安全確認済みという実績ではない。AP01詳細§2のとおり、通常経路（KP01〜05）は将来のリリース前に守る条件で、再試験の成功を表さない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 案を置く場所 | 案A。本節に記録し、`CHANGELOG.md` はAP06の段まで変えない |
| 2 | 言語 | 案A。`CHANGELOG.md` 用の英文と、本節の日本語の対訳 |
| 3 | 書く中身 | 案A。非提供の範囲、通常経路は範囲に残ること、言わないこと（安全、移行が終わった、壊れている）、AP01詳細への参照。試験の処遇の件数は書かない |
| 4 | 通常経路の書き方 | 案A。「この版の範囲に残る」とし、試験し直したとは言わないと明記する |
| 5 | 他の線との関係 | 案A。RV07の文として作る。RV09から先も票ごとに1項目ずつ足し、公開の段でAP01の1つの段にまとめる |
| 6 | `CHANGELOG.md` の見出し | 案A。`### Not included in this release` |

英文の案と対訳は、2026-11-30、`63c9e6b`のレビューを受けたユーザーの指示で、承認した文を改めた（draft-0.12のレビュー修正を参照）。論点3の書く中身に加え、範囲の方針で、コードを取り除いたものではないという1文を足している。

英文の案：

```text
### Not included in this release

- AP01 NS02/RV07: the closed path under development that carries a fixed 200 transcript through private acknowledgements and the existing release decision to the prepared state is not offered as a production feature. This is a scope decision, not a removal of its code. The normal source's ReleasePermit, independent immutable release snapshot, existing C-mode release configuration and normal worker stay within this release's scope; this note does not claim that they were re-tested. Not offering this path does not mean that it is safe, that its old tests have been migrated, or that it is broken. Details: docs/BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md (§3).
```

日本語の対訳：AP01 NS02／RV07：固定の200のtranscriptを、private ackと既存のrelease判断を経てpreparedまで運ぶ開発中の閉じた経路は、本番の機能として提供しない。これは範囲の方針で、コードを取り除いたものではない。通常sourceのReleasePermit、独立した不変のrelease snapshot、既存のC方式のrelease設定、通常workerは、この版の範囲に残る。この文は、それらを試験し直したとは言わない。この経路を提供しないことは、安全であることも、旧試験の移行が終わったことも、壊れていることも意味しない。詳細：AP01詳細§3。

この承認で、AP01の保証低下の受容、`CHANGELOG.md` に載せる時期と版（AP06）、RV09から先のlaneの文、①-移行の新しい試験の中身は決まらない。
