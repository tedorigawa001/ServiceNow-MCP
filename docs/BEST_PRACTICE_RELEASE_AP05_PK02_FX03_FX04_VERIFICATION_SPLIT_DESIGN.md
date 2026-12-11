# AP05：PK02／FX03・04の旧compiled保証とfriend不在・開発補完

Version: release-ap05-pk02-fx03-fx04-verification-split-draft-0.12 / Date: 2026-11-19。
Status: **試験分離の設計案。2026-12-10、切替の形を決めた（§6。決めたのは、形と、実装の前に揃える条件で、切替の実施ではない）。旧試験の変更・撤去・移行は未承認。** 静的基準HEADは`06e8d34`。[PK02の保証レビュー](BEST_PRACTICE_RELEASE_FRIEND_TEST_GUARANTEE_REVIEW.md)、[B-03のFX03／04](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)、[AP02の範囲基準](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)のS01／02／06／07、K01〜04を接続する。[PK01／FX05](BEST_PRACTICE_RELEASE_AP05_PK01_FX05_VERIFICATION_SPLIT_DESIGN.md)は参照のみ。PK02 scriptに共存するPK03／FX06、旧ND単体UN62・LM03、既存値kernelの梱包／移行判定は対象外。

draft-0.12の決裁記録：記録時のHEADは`17b96a1`。2026-12-11、ユーザーがB-03の隔離・終了確認の判定表をおすすめ案で承認したことにより、§6の末尾に、2026-12-11の追記（B-03の隔離・終了確認）を足した。§6の箇条、前の追記、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、B-03設計と、旧試験切替の対応表を変えた。

draft-0.11のレビュー修正：レビュー修正の基準HEADは`d482402`（修正時のHEADは`d482402`）。直したのは、`d482402`で書いた§6の2026-12-11の追記（AP04の判断）の、末尾の文である。指す言葉を『照らし合わせる』と書いていたが、AP04の判断に触れる箇条の言葉は、「読むだけの照らし合わせを2つ行う」である。その言葉に改め、2つとも済んだことを足した。ほかの文、§6の箇条、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表と、PK03／FX06の設計を変えた。

draft-0.10の決裁記録：記録時のHEADは`cfacc22`。2026-12-11、ユーザーがAP04の判断の判定表をおすすめ案で承認したことにより、§6の末尾に、2026-12-11の追記（AP04の判断）を足した。§6の箇条、前の追記、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表と、個別承認票を変えた。

draft-0.9のレビュー修正：レビュー修正の基準HEADは`1ac745a`（修正時のHEADは`1ac745a`）。直したのは、`1ac745a`で書いた§6の2026-12-11の追記（行ごとの対応表）の、`unresolved_dynamic_edge` についての1文である。「変異の行がない」は、範囲を書いていなかった。変異manifestには、同じ名前の理由を期待する行が、SL23に1つある（MT97）。ないのは、SL18・SL19に当たる行である。そう書き直した。数（SAに4つ、NDに7つ、共通が1つ）、対応表の7行、承認した扱い、Status、ほかの節は変えていない。試験は動かしていない。旧試験切替の対応表は、変えていない。

draft-0.8のレビュー修正：レビュー修正の基準HEADは`f54256f`（修正時のHEADは`f54256f`）。直したのは、`f54256f`で書いた§6の2026-12-11の追記（行ごとの対応表）の、2か所である。1つ目は、変異の行のない理由の数である。SAの5つに `unresolved_dynamic_edge` を入れ、NDの7つには入れていなかった。この理由は、SL18とSL19の両方にある。SAを4つ、NDを7つとし、共通の1つを別に書いた。数えから外した理由（必要なものが欠けていることを言う理由）も書いた。2つ目は、残差の表の5番である。「Unknownという判定は、ない」は、言い過ぎだった。検査器は、deep importの解決の判定を、Unknownと記録することがある。動的な辺に限った文に改めた。対応表の7行、承認した扱い、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表を変えた。

draft-0.7の決裁記録：記録時のHEADは`ef018d0`。2026-12-11、ユーザーがPK02／FX03・04の行ごとの対応表の判定表をおすすめ案で承認したことにより、§6の末尾に、2026-12-11の追記（行ごとの対応表）と、2つの表を足した。§2の表の見出しの「維持する正対照（未実施）」（`8b6e464`で書いた文）は、変えず、今の状態を追記に書いた。§6の箇条、前の追記、Status、H・P・N・Dの各行、ほかの節は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表を変えた。

draft-0.6の決裁記録：記録時のHEADは`a4b01c8`。2026-12-11、ユーザーがRV06・RV08とFX03・FX04の判定表をおすすめ案で承認したことにより、§6の末尾に、2026-12-11の追記を足した。§6の箇条（`b8b9768`で書き、`9262d8f`で直した文）、Status、H・P・N・Dの各行、ほかの節は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表を変えた。

draft-0.5のレビュー修正：レビュー修正の基準HEADは`b8b9768`（修正時のHEADは`b8b9768`）。直したのは、`b8b9768`で書いた§6の、FX03・FX04の箇条である。実行の行を外す根拠を、ED03とED02の確定だけとしていたのは、狭すぎた。§1のH01〜H04のうち、ED02・ED03の票が受けるのは、取得口の部分だけである。根拠を分けて書き、残りの部分の照らし合わせを、実装の前の条件に足した。決まった形、Status、H・P・N・Dの各行、ほかの節は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表を変えた。

draft-0.4の決裁記録：記録時のHEADは`78cc696`。2026-12-10、ユーザーが3つの試験分離設計の切替の判定表をおすすめ案で承認したことにより、§6（切替の形）を足し、Statusに1文を足した。Statusの「旧試験の変更・撤去・移行は未承認」は、残した。決めたのは、切替の形と、実装の前に揃える条件で、切替の実施ではない。H・P・N・Dの各行と、ほかの節は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表を変えた。

draft-0.3のレビュー修正：レビュー修正の基準HEADは`ea16456`（修正時のHEADは`ea16456`）。§5の照合範囲「EF3-N01〜07」は、本文が参照しない・照合していないEF3-N05を含む表記だったため、実際の参照どおり「EF3-N01〜04・06・07」に訂正した。件数・各行・承認状態は変更しない。

draft-0.2のレビュー修正：レビュー修正の基準HEADは`8b6e464`（修正時のHEADは`8b6e464`）。他の設計文書と同じく、末尾に静的確認の記録（§5）を追加した。H／P／N／Dの各行、旧assertion、未代替範囲、承認状態は変更しない。B-03とfriend試験レビューにある本書への参照（draft-0.1）は作業中の変更と重なるため、今回は更新していない。

先行AP03差分、正式発行口・C実行入口／body起動閉鎖、全体受付無効、通常経路未切替、Unknown・調査保留、元期限と既定並列度を維持する。今回はMDのみ。旧試験変更／skip・実装・撤去・試験再実行・build／梱包・混入操作・実接続・実通信・設定変更・公開・コミット・Pushは行わない。

## 1 H：現行PK02と旧compiled試験の直接保証

[現行PK02](../tests/review/package-http-classification.mjs)はpack dry-runの一覧でtests、指定のSA／ND wrapper等のJS・宣言・両mapの除外を検査し、同梱JSから指定module名への参照や、JS／宣言／mapへの開発root等の混入も検査する。一方、FX03・04は別childで**リポジトリのdist**を読み、wrapperをimportするとmodule評価時に対応するfriendを各1回取得する。配布物にwrapperがないことは、同梱class moduleにあるfriendのexport・登録・runnerが消えた証拠ではない。2本のchild起動箇所に明示timeoutはなく、既存の別系統60秒・製品期限をこの終了確認へ読み替えない。

| ID／旧fixture | 固定する入力と直接assertion | 旧試験として保持する境界・対象外 |
|---|---|---|
| PKF2-H01／FX04 [SA正常](../tests/review/fixtures/compiled-source-status-binding.mjs) | 合成per-user、正常親bytes、403／宣言`cancelled`。closed-gateのstate、消費1・accepted_before_close=true、fake_io、cleanup=closed、reserved=0、fallback／正式発行disabled・Permit unavailable、permissions全false、C=2／G=親bytes長／P=0、PRIVATE非出力、global fetch呼出し0 | 元profileと旧実session／sourceで維持。cancelledはprofileの申告値で、実readerのcancel／unlock試験ではない。返値のready世代、全private参照、全post-guardはこのcompiled正常caseの直接assertionにない |
| PKF2-H02／FX04 SA拒否・取得口 | 404／宣言`unconfirmed`はcode=internal_review_errorのPromise拒否。classの`probeNewStatusAcceptance` own property不在、先行import後の`takeStatusAcceptanceProbe()`再取得はcode=internal_review_error | unconfirmed時のcleanup操作数・上位診断保持を直接比較しない。classのown名不在と、取得exportが存在したうえでの二度目拒否を保持し、配布物のexport不在へ換算しない（SA-26） |
| PKF2-H03／FX03 [ND正常](../tests/review/fixtures/compiled-native-session-composition.mjs) | 合成per-user、正常親bytes、403／404×bodyなし／空Streamありの4variant。ok、Permit unavailable、C=2／G=親bytes長／P=0、same_core／same_source=true、session consumptions=1・native consumed=1、native upper sealed、permissions全false・PRIVATE非出力、bodyあり時unlock | 4variantの全てを保持。same_core／same_sourceは返値の観測で私有参照の直接比較ではない。各reader操作数・issued成功数・全資源解放・accepted_before_close値の直接assertionを補完しない |
| PKF2-H04／FX03 ND故障・取得口 | 401＋cancel内の同期throwで、authentication_failedとrelease cleanup.phase=unconfirmedを別々に保持、issued=0／draft=null、PRIVATE非出力。classの`probeNativeStatusComposition` own property不在、先行import後の`takeNativeStatusCompositionProbe()`再取得はinternal_review_errorを含むthrow | hard HTTPとcleanup未確認を別軸のまま維持。故障caseのunlock、例外メッセージ全体、全slot・上位sealは直接assertしない。再取得の正規表現とSAのcode検査も同じassertに書き換えない（ND-30） |

Hは同revisionの旧build・旧wrapper・旧fixtureの組で保持し、候補Pの展開物から起動しない。[NS01](BEST_PRACTICE_RELEASE_AP01_NS01_BINDING_GUARANTEE_REVIEW.md)／[NS03](BEST_PRACTICE_RELEASE_AP01_NS03_CONSUMPTION_REVOCATION_GUARANTEE_REVIEW.md)の元source試験（同登録ready世代、copy／foreign、取消・期限、復帰からcloseまでの失効、診断保持）を別に残す。FX03・04だけでそれらをcompiled網羅済みにしない。

## 2 P：候補配布物の通常経路を正対照にする

候補は同revisionの空buildから生成し、**隔離した配布物の展開root**を対象にする。リポジトリdist・tsx・隣の成果物・開発loaderへのfallbackは禁止。検査は合成入力限定で、実接続・受付の開放ではない。

| ID | 維持する正対照（未実施） | 旧閉鎖試験と混同しないもの |
|---|---|---|
| PKF2-P01 | 展開root内の通常importが成功し、construction／source値kernelと既存の必要依存が解決する。通常sessionを生成し、sourceを2引数で結ぶ。既存fetch・signal・limits、親→release判断→同sourceのPermit／port、失効・固定closeを保持 | 旧status-only経路を通す必要はない。通常matchedのPermitと、旧status draftの`release_permit=unavailable`は別契約 |
| PKF2-P02 | `synthetic_io` 省略時の同期summary、初期source／transport claim、`claimStatusBinding`から同core会計への接続、auth=false／ready=0、C/G/P=0、予約返却・fixed close、dispatch／発行の閉鎖 | 正常省略時にも実session／ownerは構築する。旧probeのready世代1や見かけのsummary一致はこの保証ではない。既存の通常停止／worker／出力をDの結果に置換しない |
| PKF2-P03 | AP03の確定revisionを前提に、通常import成功と、別入力の禁止own synthetic_ioの同期invalid_input／fake未到達を独立に観測。C07-Bの通常2引数の受入も確認 | 入力拒否が成立してもfriendのexport／本体不在は未証明。型エラーや依存欠落だけで実行面の合格にしない |

## 3 P：friend不在と、混入を検出できることを分ける

正常候補でPの正対照と不在の両方が成功した上で、混入対照は隔離した別コピーごとに1種類ずつ判定する。これは将来の設計条件で、今回の混入・実行を許可しない。

| ID／対応 | 正常候補の不在・閉鎖条件 | 混入／欠落の判別条件 |
|---|---|---|
| PKF2-N01／NC04・EF3-N04／06 | 残るbounded-readを正常ロードできることを前提に、SA／ND両方の旧named export不在、namespace own key不在、class static／prototypeの禁止口不在を独立確認。C06どおり旧named importのlink時失敗と、廃止wrapperへのdeep importの解決失敗を区別 | 片側だけ復活した場合も個別に検出。単なるmoduleの起動不能、旧take二度目の同期throw、wrapperのファイル不在だけでは合格にしない |
| PKF2-N02／NC03・04／EF3-N01・02・04 | 定義・登録slot・static代入・private runner／native driver、wrapperのmodule評価時取得への到達辺、別名・再export・dynamic／型・mapの辺が本番に残らない。未解決動的辺はUnknown | 名前を変えた入口、未exportでも残る登録本体、再export・動的参照を構文／解決した依存閉包で検出。denylistの文字列検査だけで代替しない。共有のstatus binding／会計を誤って削除しない |
| PKF2-N03／NC04・EF3-N03 | SA／ND wrapper、旧専用宣言、開発root等が同梱物のJS／宣言／両mapや埋込みsourceに残らない | stale JS・宣言・各mapの残留を各別コピーの該当理由で検出。現行PK02の他の同梱正対照・負対照は変更しない |
| PKF2-N04／NC05・EF3-N07 | 必要な通常kernelは存在し、P正対照を同じ展開rootで実行できる | 必要module欠落は正対照失敗として検出。不在検査に入れない・理由不明・代替loaderで成功は不可。未確認を合格扱いにしない |

## 4 D：補完できる保証と残差

| ID／元境界 | 既存開発側の対照と将来のcompiled候補 | 残す未代替保証 |
|---|---|---|
| PKF2-D01／FX04 | [development source](../tests/review/development-source.test.ts)の別realmで一度ready・一度消費／失効、[development native](../tests/review/development-native.test.ts)のprivate cleanup proofからのstatus消費、二重消費・close後proof拒否を候補にする。Dでは親JSON ackとstatus-only消費を別計数 | Dのready数値、cleanup proof、closed summaryは、旧SAの同constructor／登録lease／登録ready・close前private returnの同位置を回復しない。旧404／unconfirmedの申告profileをDの実cleanup拒否と同等にしない |
| PKF2-D02／FX03 | 既存Dには403／bodyありの同reader（read=0、cancel／closed／release_lock各1）、403／404 no_body時の操作0、401＋cancel失敗時のHTTP理由・cleanup未確認の分離がある。正常404／bodyありは、既存の404取消対照を正常成功と数えず別compiled受入行にする | Dの401故障はcancelのPromise拒否で、旧401＋同期throwと注入位置を分ける。Dのsource／core・上位診断は旧実sessionの私有実体、外側close／診断保持、旧NDの台帳と非同等。UN62／LM03を回復済みにしない |

Dは本番と別brand／別台帳・別buildとし、旧friendを取得したりPのsession／Permit／証拠を採用したりしない。同一processの非干渉はB-03のI対照、子processの終了・stdio／cleanup・外側時間枠は別承認。H／P／Dの結果・元assertion・未代替範囲・候補manifest・失敗理由を個別記録する。AP01／04の保証差とAP05の切替／旧試験処遇が未承認の間は、旧期待値・試験・梱包設定を維持する。

## 5 静的確認

基準`8b6e464`で、[SA compiled](../tests/review/fixtures/compiled-source-status-binding.mjs)・[ND compiled](../tests/review/fixtures/compiled-native-session-composition.mjs)の各assertion（H01〜04）、現行PK02のpack dry-runによるtests／wrapper除外と明示timeoutのないchild起動、Dの403／404 no_body・bodyあり・401＋cancel拒否の対照（D02）と、D01の候補試験の存在、NC03〜05・EF3-N01〜04・06・07の参照先を静的に照合した。本書のID13行（H4／P3／N4／D2）、表4・ローカル参照13・明示anchor0、参照先・表列数・末尾改行・差分空白を確認し、変更は本書1件のみ、stage0、製品・試験・設定の差分はない。製品module import・試験再実行・build／pack・実展開は行っていない。

## 6 切替の形（2026-12-10承認）

2026-12-10、ユーザーが3つの試験分離設計の切替の判定表をおすすめ案で承認した（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の「3つの試験分離設計の切替の形」の項）。本書の対象について決まったのは、次のとおりである。スクリプトの名前は、対応表の呼び方（`package-http-classification.mjs` をPK03と呼ぶ）による。

- FX03とFX04は、`package-http-classification.mjs` から、実行の行（354行目と351行目）を外す。取得口の部分（PKF2-H02・PKF2-H04のうち、classの名前の不在と再取得の拒否）の根拠は、ED02とED03の確定（個別承認票§9）である。正常・拒否・故障の部分（PKF2-H01・PKF2-H03と、PKF2-H02・PKF2-H04の残り）は、ED02・ED03の票の外で、RV06・RV08の票が受けているかを、実装の前に、読むだけで照らし合わせる。実行の行を外すのは、その後である。本体はそのままで、処遇は①-保留のままである。
- D（§4）は、切替の条件にしない。残差として書き、専用buildの票で扱う。
- 子processの終了確認と時間枠は、この切替では足さない。B-03の票で判定し、その判定を、実装の条件に入れる。
- 実装の前に、上のほかに、読むだけの照らし合わせを2つ行う。AP04の判断と、本書の行（PKF2-P01〜P03、PKF2-N01〜N04）ごとの、候補検証のslotとの対応表である。
- 切替の実施、候補の木の変更、処遇の決め直し、Dの行き先、専用buildと独立した正解（B-03設計§8のBG03・BG04）は、決まっていない。ソース、試験、fixture、期待値は、変えていない。

2026-12-11の追記：上のFX03・FX04の箇条の、RV06・RV08の票との照らし合わせを行い、ユーザーが、その判定表をおすすめ案で承認した（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の、2026-12-11の追記。部分ごとの表は、そこにある）。動きの面では、§1のH01〜H04の部分は、どれも、処遇の決まった旧caseに当たる（H01はSA-01、H02の前半はSA-05、H03はND-02〜06、H04の前半はND-07。取得口はSA-26・ND-30）。buildした `dist` で確かめる層は、票の対象の外である。閉じたlaneだけの部分は、同じ受け入れで外せるとし、明示した差分として書いた。`dist` での404と401の通常の動きの確かめは、行き先のない残差として書き、行き先の候補を、専用buildの票に載せる。実行の行を外すのは、条件付きの確かめ（根拠の試験が、候補で合格すること）の後である。上の箇条の「その後である」は、書いた時点のことである。処遇は、①-保留のままである。突き合わせは、名前と入力によるもので、確かめ1つずつの照合は、実装の段で行う。

2026-12-11の追記（行ごとの対応表）：2026-12-11、ユーザーが、PK02／FX03・04の行ごとの対応表の判定表をおすすめ案で承認した。上の箇条の、読むだけの照らし合わせ2つのうち、本書の行（PKF2-P01〜P03、PKF2-N01〜N04）ごとの対応表は、下のとおりである。これで、対応表の半分は、満たしたとする（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の条件(3)）。残りの半分（AP04の判断の照らし合わせ）は、行っていない。材料は、読むだけの照らし合わせである（HEAD `ef018d0`。本書の§2・§3、[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)の表のMT13〜MT32の行、`tests/candidate/` の検査器、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§25・§26）。表の欄は、[PK01／FX05の設計](BEST_PRACTICE_RELEASE_AP05_PK01_FX05_VERIFICATION_SPLIT_DESIGN.md)§6の、項目1の記入の表にそろえた。試験、build、スクリプトは、動かしていない。封印した原記録は、読んでいない。検査器、変異の一覧、§1〜§5、上の箇条は、変えていない。

| 証拠の行 | 対応するslot | 結果 | 対応するPΔの行 | 結果 |
|---|---|---|---|---|
| PKF2-P01 通常のimportと、sourceを結ぶこと | SL09 | 合格 | — | — |
| PKF2-P02 `synthetic_io` を省いたときの用意 | SL08 | 合格 | — | — |
| PKF2-P03 禁止入力の拒否と、通常2引数の受入 | SL17、SL10 | どちらも合格 | — | — |
| PKF2-N01 旧named取得口の不在 | SL18、SL19 | どちらも合格 | MT13（SL18）、MT14（SL19） | 2行とも検出 |
| PKF2-N02 定義・登録・runnerと、到達辺 | SL18、SL19 | どちらも合格 | MT15・MT17・MT19・MT29（SL18）、MT16・MT18・MT20・MT30・MT31（SL19） | 9行とも検出（MT29は、許容した理由を伴う） |
| PKF2-N03 wrapperと、その宣言とmap | SL18、SL19、SL21 | 3つとも合格 | MT21〜MT24（SL18）、MT25〜MT28（SL19） | 8行とも検出 |
| PKF2-N04 必要なkernel | SL09、SL08 | どちらも合格 | MT32（SL09） | 検出 |

- 結果の欄は、正式のAP05候補検証の系列 `f1`（候補 `9ad7d6d`、検査器 `1850515`、段階 `full`）の記録による（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§26）。slotの「合格」は、「18本とも `pass`・理由なし」を指す。PΔの「検出」は、「115行すべてで意図した失敗を検出」を指す。行ごとの理由は、封印した原記録では確かめていない。
- G03§25の入力manifestの許容一覧は14行で、上の20行（MT13〜MT32）のうち、入っているのはMT29だけである。G03§26は「101行は期待した1つの理由ちょうど」とするので、残りの19行は、その101行に入ると読める（作業側の読み）。MT29とSL17は、G03§26の抜き取りの13件に入っていて、原記録と一致している。
- §2の表の見出しの「維持する正対照（未実施）」は、`8b6e464`（2026-11-19）で書いた、設計の時点の文である。表は変えない。今は、P01〜P03に当たるslotがあり、上のとおり、`f1` で動いている。
- 突き合わせの粒度：SL18は、検査器の本文を読んだ。SL08、SL09、SL10、SL17、SL19、SL21は、検査器の先頭の説明と理由の名前、それに、下の表に書いた語の数えによる。本書の行の文と、検査器の確かめ1つずつとの照合は、していない（作業側の読みによる対応である）。

行の文にあって、検査器に見当たらなかった細かい条件は、次の7つである。どれも、残差として書く。検査器は、変えない。

| # | 行 | 行の文にある条件 | 検査器で見たこと |
|---|---|---|---|
| 1 | PKF2-P02 | auth=false | SL08の検査器（`sl05-sl08-pk01.mjs`）で `auth` を含む語は、入力の `authMode` と `oauth` だけである。auth=falseに当たる確かめは、見当たらない |
| 2 | PKF2-P01 | 既存fetch・signal・limits | SL09の検査器には、`signal` と `limits` の語がない（`fetch` は、合成のfetchを渡す所にある）。SL12の検査器（`sl11-sl12-pk03.mjs`）には、`signal` が13か所、`limits` が5か所ある。SL12が何を確かめているかは、読んでいない。照合は、実装の段に回す |
| 3 | PKF2-P01 | construction／source値kernelの解決 | SL09が、名前を挙げて、在ることを確かめるのは、`source-values.js`、`client.js`、`bounded-source.js` の3つである。constructionのkernelは、名前を挙げていない |
| 4 | PKF2-N01 | 旧named importのlink時の失敗と、wrapperへのdeep importの解決の失敗を、区別する | SL18・SL19は、残るsessionのmoduleをloadする。旧い名前のnamed importと、廃止したwrapperのimportは、行わない。deep importの解決は、配布物だけから判定し、記録するが、理由にはしない（検査器の先頭の説明） |
| 5 | PKF2-N02 | 未解決動的辺はUnknown | SL18・SL19は、解決できない動的な辺を、`unresolved_dynamic_edge` という理由で、不合格にする。動的な辺については、Unknownにしない。Unknownと記録するのは、deep importの解決の判定だけである（`package.json` に `exports` があるとき、`unknown_package_exports`） |
| 6 | PKF2-N02 | 名前を変えた入口 | 検査器は、決まった名前で探す（作業側の読み）。名前を変えた入口は、変異の行にもない |
| 7 | PKF2-N02・N03 | mapの辺と、埋込みsource | SL18・SL19が見るのは、wrapperのmapのファイル（`.js.map` と `.d.ts.map`）が在るかである。mapの中身は、読まない。`tsconfig.json` に、`inlineSources` の指定はない |

検査器に理由の名前があって、変異の行がないものは、SAに4つ（`sa_accessor_import_edge`、`sa_wrapper_edge`、`sa_named_declaration_present`、`sa_class_surface_present`）、NDに7つ（`nd_accessor_import_edge`、`nd_driver_probe_retained`、`nd_driver_type_present`、`nd_class_surface_present`、`nd_named_declaration_present`、`nd_wrapper_edge`、`nd_friend_reexport_edge`）ある。ほかに、SL18とSL19の両方にある `unresolved_dynamic_edge` も、SL18・SL19に当たる変異の行がない（同じ名前の理由を期待する行は、SL23にはある。MT97）。数えたのは、旧い部品が残っていることを言う理由である。必要なものが欠けていることを言う理由（`required_session_missing`、`required_session_load_failed`）は、数えていない。この2つにも、SL18・SL19に当たる変異の行はない（`required_session_load_failed` は、MT29の許容一覧に出る）。今のままとする。「検出できること」が `f1` で示されているのは、変異の行のある理由だけである。NDの3つ（`nd_accessor_import_edge`、`nd_driver_probe_retained`、`nd_driver_type_present`）は、変異の行なしで、2026-11-22に、SL19の範囲として承認されている（SL19の検査器の先頭の説明による）。再exportの行はSAだけ（MT29）、動的な辺と型の行はNDだけ（MT30・MT31）である。変異の行を足すことは、変異の一覧の変更で、別の票である。

この承認で、検査器と変異の一覧の変更、AP04の判断の照らし合わせ、切替の実施、候補の木の変更、ほかの条件は、決まらない。処遇は、①-保留のままである。

2026-12-11の追記（AP04の判断）：上の箇条の、AP04の判断の照らし合わせを行い、ユーザーが、その判定表をおすすめ案で承認した（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の、2026-12-11の追記（AP04の判断）。表は、そこにある）。切替の形は、AP04の3つの定め（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§10）と、ぶつかっていない。FX04とFX03の取得口の部分は、受け入れた結果差（ED02・ED03）の中である。FX03とFX04にある、値のdraftを昇格しないことに当たる確かめは、実行の行を外すとなくなり、候補では、draftがないことの確かめに置き換わる（作業側の読み）。残差として書いた。これで、対応表§8の条件(3)は、済みである。§4の「未承認の間は」の前提のうち、切替に要るAP04の部分は、済んでいるとする。「旧試験の期待値を緩めない」は、切替の後は、固定版の経路 `32a24ae` で旧試験が変わっていないことで確かめる。承認した処遇に基づく切替は、緩めることには数えない（今回の承認）。AP04全体の承認ではない。切替の実施は、決まっていない。上の箇条の「読むだけの照らし合わせを2つ行う」は、書いた時点のことである。2つとも、済んだ。

2026-12-11の追記（B-03の隔離・終了確認）：上の箇条の、B-03の票での判定が済んだ（[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§8の、追記（15個目）。2026-12-11承認）。切替の後のPK01・PK03は、スクリプトの外側の契約（旧版の正式の再実行r2と同じ方式）で動かし、スクリプトにtimeoutは足さない。時間枠の値の確定と、動かす許可は、決まっていない。
