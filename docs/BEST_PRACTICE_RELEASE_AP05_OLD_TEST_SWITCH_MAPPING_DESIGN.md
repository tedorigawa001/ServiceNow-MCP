# AP05：旧試験切替の対応表

Version: release-ap05-old-test-switch-mapping-draft-0.71 / Date: 2026-11-28。
Status: **枠だけ。進め方（範囲・単位・区分・証拠・順番・場所・確かめ・記録）を2026-11-28に承認した。族1（ED01〜07の旧ID）の対応表を2026-11-28に承認した（§4）。族2（`synthetic_io`・旧creation）の対応表を同日に承認した（§5。82件すべての処遇を決めた（RV07の32件、RV09の24件、RV10の20件、RV11の6件。NS02§9〜§12、NS04§7〜§9、NS05§8〜§10、NS06§9〜§11））。族3（SAのprobe）の対応表を同日に承認した（§6。35件すべての処遇を決めた（RV06・RV08。NS01§9））。族4（ND旧root）の対応表を同日に承認した（§7。655件のうち、ND-01〜29・NDB-01〜08の37件と、台帳の外の8件（2026-12-06）はRV06・RV08の処遇を決めた（NS01§10・§12）。台帳の外の520件（2026-12-07）はRV12の処遇を決めた（RV12の審査§4.1・§4.2）。ほかの90件と、ND-02〜29の28件・台帳の外の8件のRV12の部分（2026-12-10）も、RV12の処遇を決めた（RV12の審査§4.8）。族4に①-保留は残っていない。一覧は付属の文書）。族4のファイルの扱いは、2026-12-10に決めた（§7の末尾。候補で外すのが10個、残して直すのが6個、新しく作るのが1個。実装の段まで、ファイルは変えない）。族5（PK01・PK03とfixture）の対応表を同日に承認した（§8。全部を①-保留とし、B-03で決める）。族5の進め方は、2026-12-10に承認した（§8の末尾の追記。範囲を30に広げ、3つの組に分けて、組ごとに照らし合わせと判定表を出す。処遇は、まだ決めていない）。組アの20の処遇は、同じ日に決めた（§8の末尾の「組ア」の項。①-削除（条件付き）が16、①-移行が2、①-保留のままが2。前の文の「まだ決めていない」は、書いた時点のことである。組イと組ウは、まだ決めていない）。組イの2つは、同じ日に、変えない（切替の範囲の外。測っていない）と決めた（§8の末尾の「組イ」の項。前の文の「組イと組ウは、まだ決めていない」は、書いた時点のことである。組ウは、まだ決めていない）。組ウの8つは、同じ日に、①-保留のままとし、対象ごとの解く条件を書いた（§8の末尾の「組ウ」の項。処遇は、決めていない）。族5の30の今の処遇は、①-削除（条件付き）が16、①-移行が2、変えないが2、①-保留が10である。3つの試験分離設計の切替の形は、同じ日に決めた（§8の末尾の「切替の形」の項。決めたのは、形と、実装の前に揃える条件で、切替の実施ではない。8つの処遇は、①-保留のままである）。これで族1〜5の対応表が揃った。残りの進め方（次のリリースの目的を先に決め、保留はlaneごとの審査とB-03で解く）は同日に承認した（§9）。次のリリースの目的も同日に承認した（§9。棚卸しの後に判断し直し、v1.16.2の線からrelease用のbranchで出すことにした。先に試し当てをする）。候補用branchでの実装、切替の測定、AP02の撤去のmainへの取り込みは、どれも行っていない。** mainの旧試験・fixture・期待値は変えていない。H（固定版の経路 `32a24ae`）は維持する。

draft-0.71のレビュー修正：レビュー修正の基準HEADは`b2d9eb0`（修正時のHEADも`b2d9eb0`）。§8の2026-12-14の追記（PK03の344行目より後ろ）で、356・357行目のfixtureの道にかかる違いを、4か所としていたのを、5か所に改めた。止める処理から除かれた呼び出しは、2つあり（`#clearReleaseComparison()` と、`this.#compositionRevoke?.();`）、後のほうを落としていた。論点4の行と、箇条の見出しと、箇条の本文を直した。直前のcommit（`b2d9eb0`）で書いた文である。読んだ範囲では通る見込み、という読みと、ほかの論点、ほかの箇条、Status、ほかの節は変えていない。何も動かしていない。

draft-0.70の決裁記録：記録時のHEADは`76ad78f`。2026-12-14、ユーザーがPK03の344行目より後ろの判定表をおすすめ案で承認したことにより、§8の末尾に、2026-12-14の追記（PK03の344行目より後ろ）を足した。§8のこれまでの表と追記（「確かめていない」と書いた文を含む）、Status、ほかの節は変えていない。何も動かしていない。ほかの文書は変えていない。

draft-0.69のレビュー修正：レビュー修正の基準HEADは`405fa7d`（修正時のHEADは`405fa7d`）。直したのは、`405fa7d`で書いた§4の2026-12-13の追記（族1の負の対照）の、slotの並びである。6つだけを挙げていたが、①-移行の負の対照の一覧§3.1のED01の表は、正の対照の行に、SL16と、SL18〜SL21も挙げている。かっこの中に、足した。決まった中身、§6の追記、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、①-移行の負の対照の一覧を変えた。

draft-0.68の決裁記録：記録時のHEADは`f2563b7`。2026-12-13、ユーザーが族1の仕分けの判定表をおすすめ案で承認したことにより、§4の末尾に、2026-12-13の追記（族1の負の対照）を、§6の末尾に、2026-12-13の追記（SA-25の置き換え）を足した。§4の表と論点、§6の表と段落、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、①-移行の負の対照の一覧と、個別承認票を変えた。

draft-0.67の決裁記録：記録時のHEADは`2d701d2`。2026-12-12、ユーザーが変異の一覧の判定表をおすすめ案で承認したことにより、§2の末尾に、2026-12-12の追記（①-移行の負の対照の一覧）を足した。§2の表、§1の論点4、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、①-移行の負の対照の一覧を新しく作り、候補の入場条件と、LM03の作り替えの差分設計を変えた。

draft-0.66のレビュー修正：レビュー修正の基準HEADは`f2bacc1`（修正時のHEADは`f2bacc1`）。直したのは、`f2bacc1`で書いた§8の2026-12-12の追記の、PK03の295行目の箇条の2か所である。(1) 外す行を『PK03から外す行は、295〜298行目』と書いていたが、PK03からは、351・352・354行目も外す。旧 `stop` の直結の確かめとして外す行、と書き直した。(2) PK03を『lintの対象の外』と書いていたが、確かめたのは、規則が `.ts` の組にだけあることである。そう書き直し、lintを動かしていないことを足した。承認した表、決まった中身、ほかの箇条、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、PK03／FX06の設計を変えた。

draft-0.65の決裁記録：記録時のHEADは`8611dd0`。2026-12-12、ユーザーが、切替の実装の前の5つの点の判定表をおすすめ案で承認したことにより、§8の2026-12-11の追記（FX02の行き先）の後ろに、2026-12-12の追記（切替の実装の前に決めた名前など）と表を足した。2026-12-11の追記（PK03の299〜343行目）の論点2の表（`6cb6d7c`で書いた表）は変えず、295行目の分が改まることを、追記に書いた。Status、ほかの節は変えていない。何も動かしていない。同じcommitで、PK03／FX06の設計、LM03の作り替えの差分設計、B-03設計を変えた。

draft-0.64のレビュー修正：レビュー修正の基準HEADは`06e8c03`（修正時のHEADは`06e8c03`）。直したのは、`06e8c03`で直した§8の2026-12-11の追記（FX02の行き先）の、配布物の箇条と材料である。一覧を使う行を、334行目だけのように書いていたが、343行目でも使う。2つの行が何を確かめるかと、一覧に足したときに両方に広がることを書いた。承認した表、ほかの箇条、Status、ほかの節は変えていない。何も動かしていない。ほかの文書は変えていない。

draft-0.63のレビュー修正：レビュー修正の基準HEADは`37d0639`（修正時のHEADは`37d0639`）。直したのは、`37d0639`で書いた§8の2026-12-11の追記（FX02の行き先）の、PK03の名前の一覧の場所である。一覧を「334行目」のものと書いていたが、一覧があるのは9行目で、334行目は、それを使う行である。材料と、配布物の箇条を直した。承認した表の論点10の見出しは変えず、箇条に、9行目の一覧のことである、と書いた。ほかの箇条、Status、ほかの節は変えていない。何も動かしていない。ほかの文書は変えていない。

draft-0.62の決裁記録：記録時のHEADは`937c4a1`。2026-12-11、ユーザーがFX02の行き先の判定表をおすすめ案で承認したことにより、§8の2026-12-11の追記（FX01の行き先）の後ろに、2026-12-11の追記（FX02の行き先）と表を足した。切替の形の論点6（`b8b9768`で書いた表）は変えず、FX02の分も改まることを、追記に書いた。対象ごとの表、条件(5)の文、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、B-03設計と、LM03の作り替えの差分設計を変えた。

draft-0.61のレビュー修正：レビュー修正の基準HEADは`8ca5516`（修正時のHEADは`8ca5516`）。直したのは、`8ca5516`で書いた§8の2026-12-11の追記（FX01の行き先）の、3か所である。(1) 先例の試験を『30行目の1件』と書いていたが、§7の30は、族4の一覧の行の番号で、試験のファイルの30行目は、LM02のexportの確かめである。旧rootのexportの面の試験は、54行目からの1件である。指し方を直した。(2) 候補のPK03が『353行目で落ちる』と書いていたが、それより前の行が候補で通るかは、確かめていない。353行目が候補では動かないこと、と書き直した。(3) 試験の数を数え、50件であることを書いた。承認した表、ほかの箇条、Status、ほかの節は変えていない。何も動かしていない。B-03設計は、変えていない。

draft-0.60の決裁記録：記録時のHEADは`7a6ddab`。2026-12-11、ユーザーがFX01の行き先の判定表をおすすめ案で承認したことにより、§8の2026-12-11の追記（B-03の隔離・終了確認）の後ろに、2026-12-11の追記（FX01の行き先）と表を足した。切替の形の論点6（`b8b9768`で書いた表）は変えず、FX01の分が改まることを、追記に書いた。対象ごとの表、条件(5)の文、「確かめていないこと」の文（`a4b01c8`で足した文）、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、B-03設計を変えた。

draft-0.59の決裁記録：記録時のHEADは`17b96a1`。2026-12-11、ユーザーがB-03の隔離・終了確認の判定表をおすすめ案で承認したことにより、§8の2026-12-11の追記（FX06の分け方）の後ろに、2026-12-11の追記（B-03の隔離・終了確認）を足した。判定と表は、B-03設計§8に置いた。条件(1)は、満たしたとした。条件(1)の文（`b8b9768`で書いた文）、対象ごとの表、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、B-03設計と、3つの試験分離設計を変えた。

draft-0.58の決裁記録：記録時のHEADは`dbc973a`。2026-12-11、ユーザーがFX06の分け方の判定表をおすすめ案で承認したことにより、§8の2026-12-11の追記（AP04の判断）の後ろに、2026-12-11の追記（FX06の分け方）を足した。対応表そのものは、PK03／FX06の設計§6に置いた。条件(4)は、満たしたとした。条件(4)の文（`b8b9768`で書いた文）、対象ごとの表、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、PK03／FX06の設計を変えた。

draft-0.57のレビュー修正：レビュー修正の基準HEADは`a7b4d64`（修正時のHEADは`a7b4d64`）。直したのは、§8の2026-12-11の追記（AP04の判断）の、U2・U3の箇条の、行の番号だけである。この箇条は、直前のcommitではなく、`d482402`で書いた文である。「PK03の298行目（U2）」と書いていたが、同じ節の前の追記（PK03の299〜343行目）で、候補で外す行は296〜298行目としている。そろえた。承認した表（切替の形の表の「298行目」を含む）、ほかの箇条、Status、ほかの節は変えていない。試験は動かしていない。ほかの文書は変えていない。

draft-0.56のレビュー修正：レビュー修正の基準HEADは`d482402`（修正時のHEADは`d482402`）。直したのは、`d482402`で書いた§8の2026-12-11の追記（AP04の判断）の、材料の書き方だけである。PK01・PK03と族5の6つのfixtureを「本文」としていたが、今回行ったのは、語の数えと、該当の行の確かめで、本文を通しては読んでいない。そう書き直した。承認した表、ほかの箇条、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、PK02／FX03・04の設計と、PK03／FX06の設計を変えた。

draft-0.55の決裁記録：記録時のHEADは`cfacc22`。2026-12-11、ユーザーがAP04の判断の判定表をおすすめ案で承認したことにより、§8の2026-12-11の追記（PK02／FX03・04の行ごとの対応表）の後ろに、2026-12-11の追記（AP04の判断）と表を足した。条件(3)は、済みとした。「旧試験の期待値を緩めない」の、切替の後の確かめ方を、承認として書いた。条件(3)の文（`b8b9768`で書いた文）、対象ごとの表、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、個別承認票と、3つの試験分離設計を変えた。保証回復レビューは、変えていない。

draft-0.54のレビュー修正：レビュー修正の基準HEADは`f54256f`（修正時のHEADは`f54256f`）。直したのは、`f54256f`で書いた§8の2026-12-11の追記（PK02／FX03・04の行ごとの対応表）の、変異の行のない理由の数だけである。「SAに5つ、NDに7つ」は、SAの側にだけ、両方の検査器にある `unresolved_dynamic_edge` を入れた数だった。「SAに4つ、NDに7つ、両方に共通のものが1つ」に改めた。承認した扱い、ほかの箇条、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、PK02／FX03・04の設計を変えた。

draft-0.53の決裁記録：記録時のHEADは`ef018d0`。2026-12-11、ユーザーがPK02／FX03・04の行ごとの対応表の判定表をおすすめ案で承認したことにより、§8の2026-12-11の追記（PK03の299〜343行目）の後ろに、2026-12-11の追記（PK02／FX03・04の行ごとの対応表）を足した。対応表そのものは、PK02／FX03・04の設計§6に置いた。条件(3)のうち、行ごとの対応表の半分は満たしたとし、AP04の判断の半分は、残した。条件(3)の文（`b8b9768`で書いた文）、対象ごとの表、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、PK02／FX03・04の設計を変えた。

draft-0.52のレビュー修正：レビュー修正の基準HEADは`6cb6d7c`（修正時のHEADは`6cb6d7c`）。直したのは、`6cb6d7c`で書いた§8の2026-12-11の追記（PK03の299〜343行目）の、行のつながりの箇条である。箇条は、295行目を、299行目も使う行としていたが、PK03で変数の使われ方を数えると、295行目の変数を使うのは、296行目だけである。宣言の文面を使うのも、299行目ではなく、300行目である。箇条を改め、295行目についての箇条を1つ足した。承認した論点2（294〜295行目は残す）は、表を残し、295行目の扱いを、実装の票で決め直すと書いた。判定表を作ったときに、変数の使われ先を数えていなかった。行ごとの見込みの表、ほかの箇条、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、PK03／FX06の試験分離設計を変えた。

draft-0.51の決裁記録：記録時のHEADは`50a41f8`。2026-12-11、ユーザーがPK03の299〜343行目の判定表をおすすめ案で承認したことにより、§8の2026-12-11の追記（RV06・RV08の票と、FX03・FX04）の後ろに、2026-12-11の追記（PK03の299〜343行目）と2つの表を足した。条件(2)は、読みの上では満たしたとし、296〜297行目を298行目と一緒に外すことと、実装の段で `dist` を消してからbuildすることを書いた。条件(2)と、対象ごとの表の2の行（`b8b9768`で書き、`9262d8f`で根拠の欄を直した行）は、残した。承認した表、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、PK03／FX06の試験分離設計を変えた。

draft-0.50のレビュー修正：レビュー修正の基準HEADは`0e59967`（修正時のHEADは`0e59967`）。直したのは、`0e59967`で書いた§8の2026-12-11の追記の、fixtureの部分ごとの表の、ND-07の行だけである。ND-03〜06とND-02の行は、RV12の部分の処遇まで書いていたが、ND-07の行は、書いていなかった。ND-07のRV12の部分も、①-削除（条件付き）である（NS01§10の末尾の追記）。同じ言葉を足して、そろえた。処遇、ほかの行、承認した表、Status、ほかの節は変えていない。試験は動かしていない。

draft-0.49の決裁記録：記録時のHEADは`a4b01c8`。2026-12-11、ユーザーがRV06・RV08とFX03・FX04の判定表をおすすめ案で承認したことにより、§8の「3つの試験分離設計の切替の形」の項の後ろに、2026-12-11の追記と2つの表を足した。条件(6)は、動きの面では満たしたとし、compiledの層の差分と残差を書き、実行の行を外す時期を、条件付きの確かめの後とした。条件(6)と、対象ごとの表の5・8の行（`9262d8f`で書いた文）は、残した。2つのfixtureの処遇は、①-保留のままである。承認した表、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、PK02／FX03・04の試験分離設計とB-03設計を変えた。

draft-0.48のレビュー修正：レビュー修正の基準HEADは`9262d8f`（修正時のHEADは`9262d8f`）。足したのは、§8の「3つの試験分離設計の切替の形」の項の、「確かめていないこと」の箇条の末尾の1文である（箇条は`b8b9768`で書き、`9262d8f`で1文を足したものである）。`9262d8f`で直した対象ごとの表の6の行は、形の欄がLM03の段で、根拠の欄がLM02で、1つの行の中で食い違って見えた。FX01の行き先の出どころが2つあることと、整理していないことを書いた。表、承認した13の論点の表、処遇、Status、ほかの節は変えていない。試験は動かしていない。

draft-0.47のレビュー修正：レビュー修正の基準HEADは`b8b9768`（修正時のHEADは`b8b9768`）。直したのは、`b8b9768`で書いた§8の「3つの試験分離設計の切替の形」の項の、対象ごとの表の根拠の欄と、箇条である。(1) FX03・FX04の実行の行を外す根拠を、ED03・ED02の確定だけとしていたのは、狭すぎた。2つのfixtureは、取得口のほかに、正常・拒否・故障の形も見ていて、そこは、ED02・ED03の票の外である。根拠の欄を分けて書き、範囲の箇条を足し、実装の前に揃える条件に(6)を足した。PK03の行の根拠も、そろえた。(2) FX01・FX02の根拠の出どころを、組ウの表としていたが、その表に「移す側」という言葉はない。行き先を書いているB-03設計§4の行に替えた。承認した13の論点の表、切替の形の欄、処遇、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、PK02／FX03・04の試験分離設計を変えた。

draft-0.46の決裁記録：記録時のHEADは`78cc696`。2026-12-10、ユーザーが3つの試験分離設計の切替の判定表をおすすめ案で承認したことにより、§8の末尾に「3つの試験分離設計の切替の形（2026-12-10承認）」の項と2つの表を足し、Statusに1文を足した。決めたのは、切替の形と、実装の前に揃える条件で、切替の実施ではない。8つの処遇は、①-保留のままである。§8の承認した表と、組ア・組イ・組ウの項は変えていない。ほかの節は変えていない。試験は動かしていない。同じcommitで、3つの試験分離設計とB-03設計を変えた。

draft-0.45のレビュー修正：レビュー修正の基準HEADは`7a872d9`（修正時のHEADは`7a872d9`）。直したのは、`7a872d9`で書いた§7の末尾の「ファイルの扱い」の段落の、ファイルごとの形の表の2行と、箇条である。残して直すファイルのうち、`native-construction-recovery` の5・7行と、`native-diagnostic-facts-workflow` の22・24行は、処遇に条件付きを含むのに、表は、外すとだけ書いていた。条件付きの行があるファイルの箇条も、ファイルごと外す3つの組だけを挙げていた。2行に行の番号を足し、残して直すファイルでも、条件の確かめの後に外すことの箇条を足した。処遇、数、承認した11の論点の表、Status、ほかの節は変えていない。試験は動かしていない。

draft-0.44の決裁記録：記録時のHEADは`1ed6436`。2026-12-10、ユーザーが族4のファイルの扱いの判定表をおすすめ案で承認したことにより、§7の末尾に「ファイルの扱い：族4の16個の試験ファイル（2026-12-10）」の段落と2つの表を足し、Statusに1文を足し、§8の組アの項の末尾に、12件目についての日付のある追記を足した。候補で外すのが10個、残して直すのが6個、新しく作るのが1個である。§7の論点4（`9935a3b`で書いた表）と、2026-12-02・2026-12-06の段落の「変えずに残す」は、表と段落を残したまま、足した段落で改めた。処遇と数は変えていない。試験は動かしていない。同じcommitで、族4の一覧を変えた。

draft-0.43の決裁記録：記録時のHEADは`00538c9`。2026-12-10、ユーザーがU3の確定の判定表をおすすめ案で承認したことにより、§8の「組ウ」の項の末尾に、U3の確定が済んだことの、日付のある追記を足した。組ウの表と箇条、Status、ほかの節は変えていない。処遇は変えていない。試験は動かしていない。同じcommitで、PK01／FX05の試験分離設計を変えた。

draft-0.42の決裁記録：記録時のHEADは`3a7e1f0`。2026-12-10、ユーザーが組ウの判定表をおすすめ案で承認したことにより、§8の末尾に「組ウ：B-03の道の8（2026-12-10承認）」の項を足し、Statusに2文を足した。8つは①-保留のままで、対象ごとの解く条件を書いた。処遇は決めていない。§8の承認した表と、組ア・組イの項は変えていない。ほかの節は変えていない。試験は動かしていない。同じcommitで、B-03設計を変えた。

draft-0.41のレビュー修正：レビュー修正の基準HEADは`433bdc8`（修正時のHEADは`433bdc8`）。直したのは、`433bdc8`で書いた§8の「組イ」の項の、2つのfixtureの行数だけである。24行と60行と書いていたが、数え直すと、23行と59行である。文末の改行のあとの空の1行まで数えていた。処遇、数、承認した8つの論点の表、Status、ほかの節は変えていない。試験は動かしていない。

draft-0.40の決裁記録：記録時のHEADは`22a8fe2`。2026-12-10、ユーザーが組イの判定表をおすすめ案で承認したことにより、§8の末尾に「組イ：撤去したファイルを読まない2（2026-12-10承認）」の項を足し、Statusに1文を足した。処遇は、2つとも、変えない（切替の範囲の外。測っていない）である。Statusの前の文の「組イと組ウは、まだ決めていない」（`46757ae`で書いた文）は、残した。§8の承認した表と、組アの項は変えていない。ほかの節は変えていない。試験は動かしていない。

draft-0.39のレビュー修正：レビュー修正の基準HEADは`46757ae`（修正時のHEADは`46757ae`）。直したのは、`46757ae`で書いた§8の「組ア」の項の、モデルを使う試験の数である。材料の箇条と20の表の9の行は、`native-control-preparation-model.mjs` を、移す11件が使うと書いていた。試験を読むと、モデルを呼ぶのは、11件のうち4件（#12・#13・#14・#21）である。construction-recoveryのモデルも、呼ぶのは#2・#3だけである。材料の2つの箇条と9の行を改め、承認した表の論点4・5の文は残して、箇条を1つ足した。処遇、数、承認した10の論点の表、Status、ほかの節は変えていない。試験は動かしていない。

draft-0.38の決裁記録：記録時のHEADは`ee02a62`。2026-12-10、ユーザーが組アの判定表をおすすめ案で承認したことにより、§8の末尾に「組ア：族4に連なる20（2026-12-10承認）」の項を足し、Statusに1文を足した。処遇は、①-削除（条件付き）が16（joinのモデル8つとcompiledの確かめ8つ）、①-移行が2（モデルの2つ）、①-保留のままが2（compiledの確かめの2つ）である。Statusの前の文の「まだ決めていない」（`c63b6bb`で書いた文）は、残した。§8の承認した表と、足した9つの表は変えていない。ほかの節は変えていない。試験は動かしていない。同じcommitで、RV12の審査を変えた。

draft-0.37のレビュー修正：レビュー修正の基準HEADは`c63b6bb`（修正時のHEADは`c63b6bb`）。直したのは、`c63b6bb`で書いた§8の「族5の進め方」の項の、材料の2つの箇条と、足した表の30の行である。(1) 差分設計の数を引いたかぎ括弧の中が、もとの文のとおりではなかった。もとの文のとおりに引いた。(2) `native-construction-recovery-model.mjs` の扱いを、どの文書も決めていないと書いていたのは、言い過ぎだった。差分設計§4.4のT4の行と、§4.5の論点5が、このモデルを残して直す形を書いている。文書を探したときに、このモデルの名前を入れていなかった。箇条を改め、30の行の使われ方の欄に、直し方が決まっていることを足した。承認した10の論点の表、組の分け方、数、処遇の欄、Status、ほかの節は変えていない。試験は動かしていない。

draft-0.36の決裁記録：記録時のHEADは`81214a0`。2026-12-10、ユーザーが族5の進め方の判定表をおすすめ案で承認したことにより、§8の末尾に「族5の進め方（2026-12-10承認）」の項を足し、Statusに1文を足した。範囲を21から30に広げ（モデルの9つ）、3つの組（ア20・イ2・ウ8）に分け、組ごとに照らし合わせと判定表を出す。§8の承認した2つの表は変えていない。処遇は決めていない。ほかの節は変えていない。試験は動かしていない。

draft-0.35のレビュー修正：レビュー修正の基準HEADは`58a90ea`（修正時のHEADは`58a90ea`）。直したのは、`58a90ea`で書いたdraft-0.34の決裁記録の中の、文を書いたcommitの名前だけである。(1) 記録は、改めた2つの文をどちらも`ae71319`の文としていた。Statusと§3の族4の行を版ごとに比べると、1つ目の文は`fd96059`（2026-12-06）で入り、2つ目の文は`ae71319`（2026-12-07）で入っている。分けて書いた。(2) §3の行で替えた文には、書いたcommitの名前がなかった。この文は、`9935a3b`（2026-11-28）で族4の行に入っている。足した。Status、§3、§7、ほかの節は変えていない。処遇と数は変えていない。試験は動かしていない。同じcommitで、RV12の審査を変えた。

draft-0.34の決裁記録：記録時のHEADは`8d31286`。2026-12-10、ユーザーが処遇の書き写しの判定表をおすすめ案で承認したことにより、Statusと§3の族4の行の「ND-02〜29の28件と台帳の外の8件はRV12の部分が①-保留」「ほかの90件は①-保留」を、RV12の処遇を決めたこと（RV12の審査§4.8）と、族4に①-保留が残っていないことに改めた。1つ目は`fd96059`で書いた文で、2つ目は`ae71319`で書いた文である。§3の行の「laneごとのAP01の審査が要る」は、実装の段に残ることの文に替えた。この文は、`9935a3b`で§3の族4の行に書いた文である。§7の末尾に、書き写しの記録の段落を足した。§7の論点4の前提がなくなったことは、その段落に書き、表は変えていない。§7の表、ほかの段落、ほかの節は変えていない。同じcommitで、族4の一覧、NS01、AP01詳細、保証回復レビュー、RV12の審査、LM03の作り替えの差分設計を変えた。

draft-0.33の決裁記録：記録時のHEADは`cf2edc1`。2026-12-07、ユーザーが組イの判定表をおすすめ案で承認したことにより、Statusと§3の族4の行の「台帳の外の54件…ほかの556件」を、「台帳の外の520件…ほかの90件」に改め、出どころにRV12の審査§4.2を足した。2つの文は`a86572f`で改めた文である。§7の末尾に、書き写しの記録の段落を足した。§7の表、ほかの段落、ほかの節は変えていない。同じcommitで、RV12の審査、族4の一覧、AP01詳細、保証回復レビューを変えた。

draft-0.32の決裁記録：記録時のHEADは`2e040db`。2026-12-07、ユーザーが組アの判定表をおすすめ案で承認したことにより、Statusと§3の族4の行に、台帳の外の54件のRV12の処遇を決めたことを足し、「ほかの610件」を「ほかの556件」に改めた。2つの文は`fd96059`で改めた文である。§7の末尾に、書き写しの記録の段落を足した。§7の表、ほかの段落、ほかの節は変えていない。同じcommitで、RV12の審査、族4の一覧、AP01詳細、保証回復レビューを変えた。

draft-0.31のレビュー修正：レビュー修正の基準HEADは`1d1f1bb`（修正時のHEADは`1d1f1bb`）。Statusと§3の族4の行の「ほかの618件は①-保留」は、2026-12-06のNS01§12の票（台帳の外の8件）の後は、今の状態と食い違っていた。2つとも、37件に台帳の外の8件（2026-12-06）を足し、出どころをNS01§10・§12とし、RV12の部分が①-保留のものに台帳の外の8件を足し、「ほかの618件」を「ほかの610件」に改めた。2つの文は`8fdc314`で書いた文である。§7の2026-12-02の書き写しの記録の「618件」は、その時点の記録なので変えていない。ほかの節は変えていない。同じcommitで、AP01詳細、保証回復レビュー、NS01を直した。

draft-0.30の決裁記録：記録時のHEADは`0077227`。2026-12-06、ユーザーがprobeの8件の1件ごとの判定表をおすすめ案で承認したことにより、§7の末尾に、書き写しの記録の段落を足した。Status、§7の表と、ほかの段落、ほかの節は変えていない。同じcommitで、NS01に§12を足し、族4の一覧の8行の処遇の欄と、下ごしらえの文書を変えた。

draft-0.29の決裁記録：記録時のHEADは`7ef7714`。2026-12-04、ユーザーが台帳の外の556件の割り振りの案（[下ごしらえ](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_OUT_OF_LEDGER_LANE_PREP.md)§5）の判定表をおすすめ案で承認したことにより、§7の台帳の外の556件の段落の後に、日付のある追記の段落を足した。元の段落は`9935a3b`で書いた文で、変えていない。Status、§7の表と書き写しの記録、ほかの節は変えていない。同じcommitで、族4の一覧の556行のlaneの欄と、下ごしらえの文書を変えた。

draft-0.28のレビュー修正：レビュー修正の基準HEADは`8fdc314`（修正時のHEADは`8fdc314`）。直前のcommitで足したdraft-0.27の決裁記録を、その場で直した。前半で§3の状態の欄を改めたと書きながら、最後の文で「§1〜§5…は変えていない」としていたので、変えていない範囲から§3を外し、「§1・§2・§4・§5・§8・§9と、§3のほかの行と、…」とした。記録の対象の変更、表、書き写しの記録、Statusと、族4の一覧と、NS01・NS03は変えていない。

draft-0.27の決裁記録：記録時のHEADは`5510e52`。2026-12-02、ユーザーがRV06・RV08の書き写しの判定表をおすすめ案で承認したことにより、§6の35行（1〜35行）の処遇の欄を直し、§6と§7の末尾に書き写しの記録を足し、Statusと§3の族3・族4の状態の欄を改めた。Statusと§3の「35件は①-保留」の文は`20bb335`で、「655件は①-保留」の文は`9935a3b`で書いた文で、どちらも直前のcommitで足した文ではない。族3は「35件すべての処遇を決めた（RV06・RV08。NS01§9）」とし、族4は37件の処遇を決めたことと、ほかの618件が①-保留であることの文にした。§3の族3の欄の「で、RV06・RV08のAP01の審査が要る」は落とした。§6の論点3と§7の論点4（ファイルの扱い）の承認した案は変えず、新しい扱いは書き写しの記録に書いた。§1・§2・§4・§5・§8・§9と、§3のほかの行と、§6の36〜43行と、§7のグループの表は変えていない。

draft-0.26の決裁記録：記録時のHEADは`a90de25`。2026-12-02、ユーザーがRV11の処遇の書き写しの判定表をおすすめ案で承認したことにより、§5の6行（79〜84行）の処遇の欄を直し、§5の末尾に書き写しの記録を足し、Statusと§3の族2の状態の欄を改めた。Statusと§3の「82件のうち、RV07の32件、RV09の24件、RV10の20件は処遇を決めた（NS02§9〜§12、NS04§7〜§9、NS05§8〜§10）。ほかの6件（RV11）は①-保留」と、§3の「で、laneごとのAP01の審査が要る」は`4c527d2`で書いた文で、直前のcommitで足した文ではない。族2に①-保留が残らないため、前者を「82件すべての処遇を決めた（…）」とし、後者を落とした。§4・§6〜§9と、§5のほかの行と、RV07・RV09・RV10の書き写しの記録は変えていない。

draft-0.25のレビュー修正：レビュー修正の基準HEADは`4c527d2`（修正時のHEADは`4c527d2`）。直前のcommitで§5の末尾に足したRV10の書き写しの記録を、その場で直した。「OU14の処遇の欄の括弧の中の」は、OU14だけの行はなく、括弧は51〜53行の組の処遇の欄の中にあるのに、OU14の行があるように読めたため、「51〜53行の処遇の欄の、OU14の括弧の中の」とした。§5の処遇の欄、Status、§3と、§4・§6〜§9と、RV07・RV09の書き写しの記録は変えていない。

draft-0.24の決裁記録：記録時のHEADは`85c5f68`。2026-12-02、ユーザーがRV10の処遇の書き写しの判定表をおすすめ案で承認したことにより、§5の20行（35〜54行）の処遇の欄を直し、§5の末尾に書き写しの記録を足し、Statusと§3の族2の状態の欄を改めた。Statusと§3の「82件のうち、RV07の32件とRV09の24件は処遇を決めた（NS02§9〜§12、NS04§7〜§9）。ほかの26件は①-保留」は`e0b2fca`で書いた文で、直前のcommitで足した文ではない。§4・§6〜§9と、§5のほかの行と、RV07・RV09の書き写しの記録は変えていない。

draft-0.23のレビュー修正：レビュー修正の基準HEADは`e0b2fca`（修正時のHEADは`e0b2fca`）。直前のcommitで§5の末尾に足したRV09の書き写しの記録を、その場で直した。「§2のとおり、処遇の根拠は1件ごとに…ある」は、§2が1件ごとの根拠を①-削除にだけ求めているのに、①-移行にも求めているように読めたため、RV07の記録と同じく①-削除に限り、①-移行の根拠も同じ欄にあることを括弧で書き添えた。§5の処遇の欄、Status、§3と、§4・§6〜§9と、RV07の書き写しの記録は変えていない。

draft-0.22の決裁記録：記録時のHEADは`fdd65a4`。2026-12-01、ユーザーがRV09の処遇の書き写しの判定表をおすすめ案で承認したことにより、§5の24行の処遇の欄を直し、§5の末尾に書き写しの記録を足し、Statusと§3の族2の状態の欄を改めた。Statusと§3の「82件のうち、RV07の32件は処遇を決めた（NS02§9〜§12）。ほかの50件は①-保留」は`f48ff41`で書いた文で、直前のcommitで足した文ではない。§4・§6〜§9と、§5のほかの行と、RV07の書き写しの記録は変えていない。

draft-0.21のレビュー修正：レビュー修正の基準HEADは`f48ff41`（修正時のHEADは`f48ff41`）。直前のcommitで§5の末尾に足した書き写しの記録を、その場で直した。§2では①-削除の根拠はAP01の個別の承認などでなければならないが、NS02§7・§12やAP01詳細のStatusにはAP01の保証低下の受容は未承認とあり、根拠があるのか読み分けにくかったため、NS02§9のとおりRV07の票はAP01のlaneごとの審査で、§2のAP01の個別の承認に当たることを書き添えた。また、§2の区分にない「条件付き」の意味を書き添えた。§5の表、Status、§3と、§4・§6〜§9は変えていない。

draft-0.20の決裁記録：記録時のHEADは`03f31a8`。2026-11-30、ユーザーがRV07の処遇の書き写しの判定表をおすすめ案で承認したことにより、§5の32行の処遇の欄を直し、§5の末尾に書き写しの記録を足し、Statusと§3の族2の状態の欄を改めた。Statusの「82件は①-保留」と§3の「82件は①-保留で、laneごとのAP01の審査が要る」は`4c384ed`で足した文で、直前のcommitで足した文ではない。§9の承認の材料にある約800件の①-保留は、2026-11-28の記録として変えていない。§4・§6〜§9と、§5のほかの行は変えていない。

draft-0.19のレビュー修正：レビュー修正の基準HEADは`76e70c2`（修正時のHEADは`76e70c2`）。直前のcommitで§9の末尾に足した文をその場で直し、pushしたものにbranch `release/1.17.0` を足した（手引きとリリース1.17.0の記録の書き方にそろえた）。§9のほかの記録とStatusは変えていない。

draft-0.18の決裁記録：記録時のHEADは`f708a41`。2026-11-28、リリース1.17.0の公開への参照を§9の末尾に加えた（ユーザーが後片付けの判定表をおすすめ案で承認したことによる）。§9のほかの記録とStatusは変えていない。

draft-0.17の決裁記録：記録時のHEADは`5c0c48a`。2026-11-28、リリース1.17.0のAP06の承認への参照を末尾に加えた。過去の記録は変えていない。

draft-0.16の決裁記録：記録時のHEADは`39591ce`。2026-11-28、試し当てと進め方の承認を、リリース1.17.0の記録への参照として§9の末尾に加えた。§9のほかの記録は変えていない。

draft-0.15の決裁記録：記録時のHEADは`16df407`。2026-11-28、通常経路の変更の棚卸しの結果と、ユーザーがおすすめ案で承認したリリースの要否の判断し直しを、§9の末尾に記録し、Statusを改めた。§9の「次のリリースの目的」の記録はその時点のものとして変えていない（論点1は、新しい記録で改めた）。

draft-0.14のレビュー修正：レビュー修正の基準HEADは`094623f`（修正時のHEADは`094623f`）。§9の「次のリリースの目的」で、`src/servicenow/review-*`・`review-kernel/` を20ファイルとしていたが、20には `bounded-read.ts` が入っていて、`review-*`・`review-kernel/` は19（足したもの18、変えたもの1）だったため直した（58＋19＋1＋1で79ファイル）。あわせて、760のcommitの数え方の基準（`32a24ae` まで。その後は文書の変更だけ）を書き添えた。承認した論点は変えていない。

draft-0.13の決裁記録：記録時のHEADは`85dcee7`。2026-11-28、ユーザーが次のリリースの目的の判定表をおすすめ案で承認したため、§9に「次のリリースの目的」を加え、Statusに書き添えた。§9の論点1〜5は変えていない。

draft-0.12のレビュー修正：レビュー修正の基準HEADは`430aac6`（修正時のHEADは`430aac6`）。§9の材料で、RV06〜RV11をまとめて「限定公開では延期候補」としていたが、保証回復・互換変更レビュー案§3でその言い回しなのはRV06・RV07・RV08・RV11だけで、RV09は「fake専用連続性は延期候補、通常clock契約は維持」、RV10は「fake専用連続性は延期候補、純粋契約は補完」のため、分けて書いた。あわせて、論点2に、RV09・RV10の票で受け入れを決めるのはfake専用連続性の部分だけで、通常clock契約と純粋契約は対象にしないことを書き添えた。承認した道（laneごとに一度の審査）は変えていない。

draft-0.11の決裁記録：記録時のHEADは`361a8f4`。2026-11-28、ユーザーが残りの進め方の判定表をおすすめ案で承認したため、§9を加え、Statusに書き添えた。§1〜§8は変えていない。

draft-0.10の決裁記録：記録時のHEADは`9935a3b`。2026-11-28、ユーザーが族5の対応表の案をおすすめ案で承認したため、§8を加え、Statusと§3の族5の状態を改めた。§1〜§7は変えていない。

draft-0.9の決裁記録：記録時のHEADは`20bb335`。2026-11-28、ユーザーが族4の対応表の案をおすすめ案で承認したため、§7を加え、656件の一覧を付属の文書（族4の一覧）に分けて作り、Statusと§3の族4の状態を改めた。§1〜§6は変えていない。

draft-0.8の決裁記録：記録時のHEADは`05c44b2`。2026-11-28、ユーザーが族3の対応表の案をおすすめ案で承認したため、§6（43件の一覧を含む）を加え、Statusと§3の族3の状態を改めた。§1〜§5は変えていない。

draft-0.7のレビュー修正：レビュー修正の基準HEADは`4c384ed`（修正時のHEADは`4c384ed`）。§5の一覧の30番（ACK-34、ED04）と31番（ACK-36、ED06）のlaneをRV07としていたが、保証回復・互換変更レビュー案§4のMP09ではACK-34〜36はRV13のため直した。laneの割り振りの出どころを「台帳§4」としていたが、割り振りの表（MP08〜MP18）は保証回復・互換変更レビュー案§4にあり、CRとTHも明示されていたため、その表のとおりに書き直した。台帳の状態の数は、IDの族ごとの全部の行の数で、①でない行（ACK-30〜33・ACK-35・CR04）を含み、「どれも未対応か部分対応」もSP25（維持）を考えると正しくなかったため、族2の84件に当たる84行の数（未対応47・部分対応37）に直した。処遇と、ほかの記録は変えていない。

draft-0.6の決裁記録：記録時のHEADは`b4fb5b0`。2026-11-28、ユーザーが族2の対応表の案をおすすめ案で承認したため、§5（84件の一覧を含む）を加え、Statusと§3の族2の状態を改めた。§1〜§4は変えていない。

draft-0.5のレビュー修正：レビュー修正の基準HEADは`98bb422`（修正時のHEADは`98bb422`）。§4のED04の「合格の9行」に「同じsessionの会計」を挙げていたが、個別承認票§6のED04の記入と見直しでは、同じsessionの会計の行9（拒否の前後）・行10（後続の計上）は部分的で、会計で合格なのは行11（健全な別run）と行12（終わり）だけだったため、合格の9行を行2〜7・11・12・14として書き直し、行9・10は認定に入らないことを書き添えた。承認した処遇（①-移行）は変えていない。

draft-0.4の決裁記録：記録時のHEADは`d2d9c87`。2026-11-28、ユーザーが族1の対応表の案をおすすめ案で承認したため、§4を加え、Statusと§3の族1の状態を改めた。§1〜§3の承認の内容は変えていない。

draft-0.3のレビュー修正：レビュー修正の基準HEADは`1da16e1`（修正時のHEADは`1da16e1`）。§2の「229件（16ファイル）は、本書の範囲の外」は、16ファイルの全体が範囲の外と読めたため（`native-join-generation` の11件と、timeoutの5ファイルのほかの試験は範囲に入っている）、範囲の外は229件の試験だけであることを書いた。ほかの記録は変えていない。

draft-0.2のレビュー修正：レビュー修正の基準HEADは`8d1a861`（修正時のHEADは`8d1a861`）。レビューの指摘1：`native-join-generation` は、旧版で1件がtimeoutしたため②のファイルの単位になり、旧版で合格した残りの11件（候補では読み込めない）が、①にもG02§6の229件にも入らず範囲から抜けていた。ユーザーの指示（2026-11-28、「指摘1・2を修正してコミット」）により、範囲に加え、族4に入れた。指摘2：「それらが使うfixture 19」は、撤去した名前を含むfixtureの数で、使われていることは確かめていなかった（19のうち12は、候補の `tests` のどのファイルにも名前が出てこない）ため、書き方を直し、使われ方は族5で確かめるとした。ほかの論点は変えていない。

draft-0.1の決裁記録：記録時のHEADは`882715c`。2026-11-28、ユーザーが旧試験の切替の進め方の判定表をおすすめ案で承認したため、本書を作り、承認した進め方を§1〜§3に記録した。

## 1 目的と、承認した進め方（2026-11-28）

[G02](BEST_PRACTICE_RELEASE_AP05_G02_OLD_ASSERTION_RECOVERY_DESIGN.md)§2の「AP05旧試験切替」の申請に要るもの（「旧ID・故障位置・assertion単位でHと移行先を対応付け、承認済み版の独立正負対照・compiled等の成果物・確認済み終了、新旧の残差／個別処遇／回復条件を提示。切替対象となる試験・fixture・期待値を限定」）を、本書の対応表で用意する。守ること（「Pの不在・Dの成功・候補検証許可だけで旧Hを削除／skip／改変しない。未代替はAP01の個別判断を別に要し、処遇・証拠が不足なら旧試験を維持」）は変えない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 切替の範囲 | 案A。旧試験の失敗の実測 `20261128-m1`（G02§6）の①の全部（試験545件、読み込めない10ファイルの227件、PK01・PK03）と、撤去した名前を含むfixture 19（静的な見込みの一覧。どの試験から使われているかは、族5で確かめる）。2026-11-28のレビューの後に、②のファイルの単位のうち旧版で合格した試験（`native-join-generation` の11件）を加えた。[私的case移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)（228行）は、それが扱う行の対応付けに使う |
| 2 | 対応付けの単位 | 旧試験1件ごと（`m1` の鍵「ファイル + `fullName`」）。台帳のIDとED01〜07の旧IDがある行は、それも書く。読み込めないファイルは、旧版の `vitest.json` から1件ずつ書き出す |
| 3 | 1件ごとの処遇の区分 | 次の3つのどれか1つを付ける（下の§2）。どれも、Hにはそのまま残す |
| 4 | ①-移行の証拠 | 案A。置き換えた試験ごとに、候補で合格し、固定した変異を入れると意図どおりに失敗すること（独立の正と負の対照）。既存のPΔの行で代わりにできるものは、それを示す |
| 5 | 進める順番 | 案A。族ごとに、対応表 → 承認 → 実装 → 測定 → 照会を1つずつ進める（下の§3） |
| 6 | 実装の場所 | 候補用branch（`9ad7d6d` から新しいbranchを切る）。mainの旧試験は、AP02を取り込むまで変えない |
| 7 | 各族の後の確かめ | 切り替えた族のファイルを、候補で `m1` と同じ方式で動かし、①-移行と①-削除で①が減ること、③が変わらないこと、Hが変わらないことを確かめる。動かすたびに実行の承認を受ける |
| 8 | 記録の場所 | 本書。G02§2・§6と引継ぎから本書を参照する |

## 2 処遇の区分と、それぞれの要件

| 区分 | 中身 | 要件 |
|---|---|---|
| ①-移行 | 候補での別の保証（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§11で認定したP側の保証など）を確かめる試験に置き換える | 置き換えた試験が候補で合格し、固定した変異で意図どおりに失敗すること（§1の論点4）。元の試験との対応と、移らない残差を書く |
| ①-削除 | 撤去した内部だけを確かめる試験として、候補の試験から外す | 根拠が、承認済みの非提供・保証低下（個別承認票§7・§8・§10・§11）か、AP01の個別の承認であること。根拠を1件ごとに書く |
| ①-保留 | 根拠が足りないもの。候補でも変えずに残す（失敗のまま） | AP02の取り込みの条件として扱う（G02§6の測れていない229件と同じく、取り込む前に解く） |

旧試験は、どの区分でもH（固定版の経路 `32a24ae`）にそのまま残す。①-削除にしても、元の保証の記録は失われない。G02§6で測れていないとした229件の試験（16ファイルの中。同じファイルのほかの試験は、範囲に入りうる）は、本書の範囲の外とし、G02§6の条件のとおり扱う。

2026-12-12の追記（①-移行の負の対照の一覧）：上の表の①-移行の要件の、固定した変異の一覧は、[①-移行の負の対照の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MIGRATION_NEGATIVE_CONTROL_LIST.md)に置く。一覧の作り方（単位、仕組み、順番）を、2026-12-12に承認した（同§2）。一覧の中身は、まだない。上の表は、変えていない。

## 3 進める順番と、族

| 順 | 族 | `m1` での中身 | 台帳 | 状態 |
|---|---|---|---|---|
| 1 | ED01〜07の旧ID | ED01（SA-25）、ED02（SA-26）、ED03（ND-30）、ED04（ACK-34）、ED05（ACK-35）、ED06（ACK-36）、ED07（CR04）。処遇は個別承認票§7〜§11で決まっている | SA・ND・ACK・CR | 対応表を承認（§4）。実装は未着手 |
| 2 | `synthetic_io`・旧creationの族 | `private-composition-ack`（32件）・`private-composition-boundary`（2件）・`release-*` の4ファイル（50件） | ACK・ACKB、後続4ファイルの52 variant | 対応表を承認（§5）。82件すべての処遇を決めた（RV07の32件、RV09の24件、RV10の20件、RV11の6件。NS02§9〜§12、NS04§7〜§9、NS05§8〜§10、NS06§9〜§11） |
| 3 | SAのprobeの族 | `source-status-binding`・`source-status-binding-boundary`・`source-status-probe-friend`（読み込めない3ファイル） | SA・SAB | 対応表を承認（§6）。35件すべての処遇を決めた（RV06・RV08。NS01§9） |
| 4 | ND旧rootの族 | 読み込めない7ファイル、`native-join-*` の7ファイル（460件）、`native-diagnostic-pure`（1件）、`native-join-generation` の旧版で合格した11件（候補では読み込めない。旧版でtimeoutした1件はG02§6の229件に入る） | ND・NDB（単体の試験の多くは台帳の外） | 対応表を承認（§7）。655件のうち、ND-01〜29・NDB-01〜08の37件と、台帳の外の8件（2026-12-06）はRV06・RV08の処遇を決めた（NS01§10・§12）。台帳の外の520件（2026-12-07）はRV12の処遇を決めた（RV12の審査§4.1・§4.2）。ほかの90件と、ND-02〜29の28件・台帳の外の8件のRV12の部分（2026-12-10）も、RV12の処遇を決めた（RV12の審査§4.8）。族4に①-保留は残っていない。条件付きの確認と、①-移行の証拠は、実装の段で示す |
| 5 | PK01・PK03とfixture | PK01（`package-canonical-budget.mjs`）、PK03（`package-http-classification.mjs`）、撤去した名前を含むfixture 19（うち12は、どの試験のファイルにも名前が出てこない。使われ方はこの族で確かめる） | BD05（B-03） | 対応表を承認（§8）。全部を①-保留とし、B-03の別の承認で決める |

族1の旧IDの試験は、族2〜4のファイルの中にある。族1で決めた処遇は、族2〜4の表にそのまま写し、二重に決めない。

この進め方の承認で、各族の中身（1件ごとの処遇）、G02§6の測れていない229件、AP02の撤去のmainへの取り込み、AP06、AP01の個別の承認（①-削除で要る場合）は決まらない。

## 4 族1：ED01〜07の旧ID（2026-11-28承認）

2026-11-28、ユーザーが族1の対応表の案をおすすめ案で承認した。`m1` の記録（記録先の `old/vitest.json`・`cand/vitest.json`・`compare/classification.json`）から、7つの旧試験の結果を読んだ。7件のうち、ED05（ACK-35）とED07（CR04）は候補でもそのまま合格していた（③）。旧creationの入力が、入口の同期の `invalid_input` で拒否され、callbackも呼ばれないためである。ほかの5件が `m1` の①に入る。

| 旧ID | 旧試験（ファイル :: 名前） | `m1` | 決まっている処遇 | 承認した処遇 | 根拠 |
|---|---|---|---|---|---|
| ED01／SA-25 | `source-status-binding` :: cannot attach a private status consumer to an existing session with a guessed key | ①（ファイルが読み込めない。旧版は合格） | 回復先行案。回復は候補では成り立たない。旧claimが `false` を返す保証（行16）は保証低下として受容（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§8・§11） | ①-移行 | §11で別の保証として認定した合格の10行（入口での拒否、captureを呼ばない、`requests=0` など）を確かめる試験に置き換える。旧claimのassertionは外す（§8の保証低下） |
| ED02／SA-26 | `source-status-binding` :: keeps the probe out of the runtime class and hands the friend out only once | ①（同上） | 非提供案。保証低下と結果差を受容（個別承認票§7・§10） | ①-削除 | 個別承認票§7・§10。取得口そのものを撤去したので、確かめる相手がない |
| ED03／ND-30 | `native-session-composition` :: keeps the entry out of the runtime class and consumes the fresh-fake friend only once | ①（ファイルが読み込めない。旧版は合格） | 非提供案（個別承認票§7・§10） | ①-削除 | 同上 |
| ED04／ACK-34 | `private-composition-ack` :: cannot retrieve a consumer or adopt an existing session with a guessed construction key | ①（`claimPrivateCompositionSource is not a function`） | 回復先行案。回復は成り立たない。旧claimが `false` の保証（行13）は保証低下として受容（個別承認票§8・§11） | ①-移行 | §11で認定した合格の9行（3つの `key`・第3引数の4種・4引数以上が入口で同期の `invalid_input`、callback・getter・trapが0、C06、明示の `undefined`、健全な別runと終わり、K01。個別承認票§6の行2〜7・11・12・14）を確かめる試験に置き換える。同じsessionの会計（行9「拒否の前後」・行10「後続の計上」）は部分的で、認定に入らない。旧claimのassertionは外す |
| ED05／ACK-35 | `private-composition-ack` :: does not trust a replaced static verifier or expose a private source consumer | ③（候補でも合格） | 回復先行案。回復は成り立たない。拒否の位置（ac）は保証低下として受容 | 変えない（切替の範囲の外） | 承認した範囲（§1の論点1）の外。合格は入口での拒否によるもので、回復ではない（個別承認票§11、[私的case移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)§6の4の「入口を削除しただけで元入力拒否の移行試験成功へ読み替えない」） |
| ED06／ACK-36 | `private-composition-ack` :: requires the actual private source-to-owner binding instead of accepting a successful-looking hook | ①（`BoundedReadError: invalid_input`） | 非提供案（個別承認票§7・§10） | ①-削除 | 個別承認票§7・§10。`synthetic_io` を撤去したので、後段のPromise拒否は提供しない |
| ED07／CR04 | `release-comparison-receipt-session` :: does not expose the source observation receiver through a guessed constructor key | ③（候補でも合格） | 回復先行案。回復は成り立たない。旧key照合の位置での拒否とNS05の旧handoffは保証低下として受容 | 変えない（範囲の外） | ED05と同じ |

どの旧IDも、H（`32a24ae` の経路）の旧試験はそのまま残る。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 候補でも合格するED05・ED07 | 案A。切替の範囲の外として変えない。合格は入口での拒否によるもので、回復ではないと記録する |
| 2 | ED01・ED04 | 案A。①-移行。§11で認定した合格の行を確かめる試験に置き換え、旧claimのassertionだけを外す。正と負の対照は実装の段で示す |
| 3 | ED02・ED03・ED06 | ①-削除。根拠は個別承認票§7（非提供と保証低下）と§10（結果差） |
| 4 | ファイルが読み込めないこと | ED01〜03のファイル（`source-status-binding`・`native-session-composition`）のファイルとしての直しは、族3（SA）と族4（ND）で扱う。族1では、この3件の処遇だけを決める |
| 5 | ①-移行の証拠の出し方 | 実装の段で、置き換えた試験ごとに、候補で合格することと、固定した変異（入口の拒否を外すなど）で失敗することを示す。変異の入れ方は、実装の段の票で決める |

この承認で、置き換える試験の中身と変異の入れ方、族2〜5、実装と測定の実行、AP02の撤去のmainへの取り込みは決まらない。

2026-12-13の追記（族1の負の対照）：2026-12-13、ユーザーが族1の仕分けの判定表をおすすめ案で承認した（[①-移行の負の対照の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MIGRATION_NEGATIVE_CONTROL_LIST.md)§3.1。表は、そこにある）。ED01とED04の「置き換えた試験」は、slot（SL17・SL23・SL05・SL06・SL10・SL12。ED01の正の対照の行には、SL16と、SL18〜SL21も使う）そのものとみなし、新しいvitestの試験は、書かない。負の対照は、個別承認票§6の対応表のPΔの行を、そのまま示す。上の論点5の「変異の入れ方は、実装の段の票で決める」は、族1については、この承認で決まった。上の「置き換える試験の中身と変異の入れ方…は決まらない」は、書いた時点のことである。弱くなる点は、ED01とED04の保証が、`npm test` では確かめられず、候補検証の系列を動かしたときにだけ、確かめられることである。切替の実装の後の候補でも、同じslotの合格と、PΔの行の検出を、系列で確かめる。上の表は、変えていない。

## 5 族2：`synthetic_io`・旧creationの族（2026-11-28承認）

2026-11-28、ユーザーが族2の対応表の案をおすすめ案で承認した。`m1` の記録と[私的case移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)（draft-0.1）を、試験の名前で突き合わせた。

- 族2の①は84件。`private-composition-ack` は37件のうち32件が失敗し、合格の5件はACK-30〜33とED05（ACK-35）。`private-composition-boundary` は2件とも失敗。`release-*` の4ファイルは52件のうち50件が失敗し、合格の2件はSP25とED07（CR04）。
- 84件のうち83件の失敗は `BoundedReadError: invalid_input`、ED04（ACK-34）の1件は `claimPrivateCompositionSource is not a function`。どの試験も `synthetic_io`（fake I/O）でsessionを動かして予算・OAuth・releaseの判断などを確かめていて、候補では `synthetic_io` が入口で拒否される。確かめていた保証は通常経路にもあるが、試験の道具（fakeのlane）がなくなった。
- 族2の84件に当たる台帳の84行は、未対応47・部分対応37（候補でも合格するACK-30〜33・ACK-35・CR04・SP25は入れない。SP25は「維持」）。部分対応も、Dの試験（`development-release-*` の3ファイル。DC・DA・NR）は関連するassertionだけで、台帳§6の5は「旧caseやfixtureを先に削除せず…旧期待値の緩和・skipで成功件数を維持しない」とする。
- laneは、[保証回復・互換変更レビュー案](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)§3でどれも限定公開での延期候補。同§4の割り振り（MP08〜MP18）では、ACK-01〜33・ACK-37・ACKBがRV07、ACK-34〜36がRV13、SP01〜24がRV09、OUとCR01〜03・CR05がRV10、CR04がRV13、THがRV11。RV07には「既存の実class fake laneを廃止する互換変更とcoverage低下が未承認」とある。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 82件の今の処遇 | 案A。①-保留とする。候補でも変えずに残し、AP02の取り込みの条件とする（個別承認票§7で受け入れたのはED06の後段のPromise拒否の保証だけで、`synthetic_io` で動かしていたほかの保証を非提供として受け入れたわけではない） |
| 2 | 保留を解く道 | 案A。laneごとに、AP01の個別の審査を開く（RV07・RV09・RV10・RV11の順）。1件ごとに、①-削除（coverageの低下を受け入れる）か、①-移行（通常経路で確かめる試験を新しく書く）かを決める。材料は、台帳の「未代替」の欄と、Dの試験・通常経路の既存の試験（③）がどこまで同じ保証を確かめているか |
| 3 | ED04の置き換え | 族1のとおり。置き換えた試験は `private-composition-ack` の中に置くので、このファイルのほかの試験が保留のまま失敗しても、ED04の新しい試験は別に合格・失敗が分かるように書く |

84件の一覧（`m1` の①の順。台帳のIDは、名前、またはvariantの型（`%s`・`%i`・`%#`・`$expected`）で突き合わせた。同じ名前の型の行が複数あるものは、IDの組を書いた）：

| # | ファイル | 名前（`fullName`） | 台帳のID | lane | `m1` の失敗 | 処遇 |
|---|---|---|---|---|---|---|
| 1 | `private-composition-ack` | accepts parent/release acks from the same byte budget and real source release decision, then closes without authority | ACK-01 | RV07 | `BoundedReadError: invalid_input` | ①-削除（RV07、NS02§11） |
| 2 | `private-composition-ack` | never reenters legacy GET or the source public acquisition methods, and ignores public observation replacements | ACK-02 | RV07 | `BoundedReadError: invalid_input` | ①-削除（RV07、NS02§11） |
| 3 | `private-composition-ack` | derives cached authentication from the pinned snapshot and keeps its bytes in one budget | ACK-03 | RV07 | `BoundedReadError: invalid_input` | ①-削除（RV07、NS02§11） |
| 4 | `private-composition-ack` | derives exchange authentication from the pinned snapshot and keeps its bytes in one budget | ACK-04 | RV07 | `BoundedReadError: invalid_input` | ①-削除（RV07、NS02§11） |
| 5 | `private-composition-ack` | stops invalid OAuth before parent readiness: {"access_token":""} | ACK-05 | RV07 | `BoundedReadError: invalid_input` | ①-移行（OAuthの応答。RV07、NS02§11） |
| 6 | `private-composition-ack` | stops invalid OAuth before parent readiness: {"expires_in":0} | ACK-06 | RV07 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV07、NS02§11） |
| 7 | `private-composition-ack` | stops invalid OAuth before parent readiness: {"token_type":"mac"} | ACK-07 | RV07 | `BoundedReadError: invalid_input` | ①-移行（OAuthの応答。RV07、NS02§11） |
| 8 | `private-composition-ack` | does not prepare a non-admitted release observation | ACK-08〜ACK-13 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV07 | `BoundedReadError: invalid_input` | ACK-10は①-移行（releaseの行）、ACK-08・09・11〜13は①-削除（条件付き）。RV07、NS02§11。どの行がどれかは実装の段で照合する |
| 9 | `private-composition-ack` | does not prepare a non-admitted release observation #2 | ACK-08〜ACK-13 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV07 | `BoundedReadError: invalid_input` | ACK-10は①-移行（releaseの行）、ACK-08・09・11〜13は①-削除（条件付き）。RV07、NS02§11。どの行がどれかは実装の段で照合する |
| 10 | `private-composition-ack` | does not prepare a non-admitted release observation #3 | ACK-08〜ACK-13 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV07 | `BoundedReadError: invalid_input` | ACK-10は①-移行（releaseの行）、ACK-08・09・11〜13は①-削除（条件付き）。RV07、NS02§11。どの行がどれかは実装の段で照合する |
| 11 | `private-composition-ack` | does not prepare a non-admitted release observation #4 | ACK-08〜ACK-13 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV07 | `BoundedReadError: invalid_input` | ACK-10は①-移行（releaseの行）、ACK-08・09・11〜13は①-削除（条件付き）。RV07、NS02§11。どの行がどれかは実装の段で照合する |
| 12 | `private-composition-ack` | does not prepare a non-admitted release observation #5 | ACK-08〜ACK-13 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV07 | `BoundedReadError: invalid_input` | ACK-10は①-移行（releaseの行）、ACK-08・09・11〜13は①-削除（条件付き）。RV07、NS02§11。どの行がどれかは実装の段で照合する |
| 13 | `private-composition-ack` | does not prepare a non-admitted release observation #6 | ACK-08〜ACK-13 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV07 | `BoundedReadError: invalid_input` | ACK-10は①-移行（releaseの行）、ACK-08・09・11〜13は①-削除（条件付き）。RV07、NS02§11。どの行がどれかは実装の段で照合する |
| 14 | `private-composition-ack` | projects only build_name and does not retain unexpected node addresses or certificates | ACK-14 | RV07 | `BoundedReadError: invalid_input` | ①-移行（releaseの行。RV07、NS02§11） |
| 15 | `private-composition-ack` | uses the existing C-mode assertion only for a complete empty 200 observation | ACK-15 | RV07 | `BoundedReadError: invalid_input` | ①-移行（releaseの行。RV07、NS02§11） |
| 16 | `private-composition-ack` | keeps measured/configured conflicts closed rather than trusting a supplied family | ACK-16 | RV07 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV07、NS02§11） |
| 17 | `private-composition-ack` | rejects invalid parent bytes before release binding | ACK-17〜ACK-19 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV07 | `BoundedReadError: invalid_input` | ①-移行（parentの厳しい検査。RV07、NS02§11） |
| 18 | `private-composition-ack` | rejects invalid parent bytes before release binding #2 | ACK-17〜ACK-19 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV07 | `BoundedReadError: invalid_input` | ①-移行（parentの厳しい検査。RV07、NS02§11） |
| 19 | `private-composition-ack` | rejects invalid parent bytes before release binding #3 | ACK-17〜ACK-19 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV07 | `BoundedReadError: invalid_input` | ①-移行（parentの厳しい検査。RV07、NS02§11） |
| 20 | `private-composition-ack` | rejects malformed JSON/UTF8 without exposing bytes | ACK-20 か ACK-21（同上） | RV07 | `BoundedReadError: invalid_input` | ACK-20は①-移行（parentの厳しい検査）、ACK-21は①-削除（条件付き）。RV07、NS02§11。どの行がどれかは実装の段で照合する |
| 21 | `private-composition-ack` | rejects malformed JSON/UTF8 without exposing bytes #2 | ACK-20 か ACK-21（同上） | RV07 | `BoundedReadError: invalid_input` | ACK-20は①-移行（parentの厳しい検査）、ACK-21は①-削除（条件付き）。RV07、NS02§11。どの行がどれかは実装の段で照合する |
| 22 | `private-composition-ack` | pins the entire transcript before awaiting and never reparses caller-mutated bytes | ACK-22 | RV07 | `BoundedReadError: invalid_input` | ①-削除（RV07、NS02§11） |
| 23 | `private-composition-ack` | cancels a pending fake parent and frees all timers/admission without resuming | ACK-23 | RV07 | `BoundedReadError: invalid_input` | ①-移行（失敗の後の新しいrun。RV07、NS02§11） |
| 24 | `private-composition-ack` | cancels a pending fake release and frees all timers/admission without resuming | ACK-24 | RV07 | `BoundedReadError: invalid_input` | ①-移行（失敗の後の新しいrun、期限。RV07、NS02§11） |
| 25 | `private-composition-ack` | keeps a lowered totalBytes cap and closes after a charged overshoot | ACK-25 | RV07 | `BoundedReadError: invalid_input` | ①-移行（上限、失敗の後の新しいrun。RV07、NS02§11） |
| 26 | `private-composition-ack` | keeps a lowered responseBytes cap and closes after a charged overshoot | ACK-26 | RV07 | `BoundedReadError: invalid_input` | ①-移行（上限、失敗の後の新しいrun。RV07、NS02§11） |
| 27 | `private-composition-ack` | does not consume final-four capacity with C cap 4 | ACK-27 | RV07 | `BoundedReadError: invalid_input` | ①-移行（上限、失敗の後の新しいrun。RV07、NS02§11） |
| 28 | `private-composition-ack` | does not consume final-four capacity with C cap 5 | ACK-28 | RV07 | `BoundedReadError: invalid_input` | ①-移行（上限、失敗の後の新しいrun。RV07、NS02§11） |
| 29 | `private-composition-ack` | does not upgrade raw release decisions/permits encoded as response JSON | ACK-29 | RV07 | `BoundedReadError: invalid_input` | ①-移行（releaseの行。RV07、NS02§11） |
| 30 | `private-composition-ack` | cannot retrieve a consumer or adopt an existing session with a guessed construction key | ACK-34 | RV13 | `claimPrivateCompositionSource is not a function` | ①-移行（族1、ED04） |
| 31 | `private-composition-ack` | requires the actual private source-to-owner binding instead of accepting a successful-looking hook | ACK-36 | RV13 | `BoundedReadError: invalid_input` | ①-削除（族1、ED06） |
| 32 | `private-composition-ack` | rejects hard deadline equality after dispatch and clears delayed fake I/O | ACK-37 | RV07 | `BoundedReadError: invalid_input` | ①-移行（期限。RV07、NS02§11） |
| 33 | `private-composition-boundary` | keeps a non-stopping phase cutoff raised by the session guard after parent acceptance as phase_deadline_exceeded | ACKB-01 | RV07 | `BoundedReadError: invalid_input` | ①-削除（RV07、NS02§11） |
| 34 | `private-composition-boundary` | refuses a non-200 release before the source can treat a missing body as an observation | ACKB-02 | RV07 | `BoundedReadError: invalid_input` | ①-削除（RV07、NS02§11） |
| 35 | `release-comparison-receipt-session` | keeps the fixed fake legacy output and same-byte accounting 0 | CR01 | RV10 | `BoundedReadError: invalid_input` | ①-削除（RV10、NS05§9） |
| 36 | `release-comparison-receipt-session` | keeps the fixed fake legacy output and same-byte accounting 1 | CR02 | RV10 | `BoundedReadError: invalid_input` | ①-削除（RV10、NS05§9） |
| 37 | `release-comparison-receipt-session` | never reparses caller-mutated body storage or adopts an externally supplied candidate | CR03 | RV10 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV10、NS05§9） |
| 38 | `release-comparison-receipt-session` | closes after cancelled body delivery and does not reuse that run for a new candidate | CR05 | RV10 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV10、NS05§9） |
| 39 | `release-observation-session` | stops empty-200 fallback when its single observation UTC conversion fails | OU01 | RV10 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV10、NS05§9） |
| 40 | `release-observation-session` | samples once for complete-200 operator_config with no legacy resample | OU02〜OU08 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV10 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV10、NS05§9） |
| 41 | `release-observation-session` | samples once for complete-200 operator_config with no legacy resample #2 | OU02〜OU08 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV10 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV10、NS05§9） |
| 42 | `release-observation-session` | samples once for complete-200 sys_cluster_state.build_name with no legacy resample | OU02〜OU08 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV10 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV10、NS05§9） |
| 43 | `release-observation-session` | samples once for complete-200 none with no legacy resample | OU02〜OU08 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV10 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV10、NS05§9） |
| 44 | `release-observation-session` | samples once for complete-200 none with no legacy resample #2 | OU02〜OU08 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV10 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV10、NS05§9） |
| 45 | `release-observation-session` | samples once for complete-200 none with no legacy resample #3 | OU02〜OU08 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV10 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV10、NS05§9） |
| 46 | `release-observation-session` | samples once for complete-200 conflict with no legacy resample | OU02〜OU08 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV10 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV10、NS05§9） |
| 47 | `release-observation-session` | does not read observation UTC for invalid row projection 0 | OU09 | RV10 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV10、NS05§9） |
| 48 | `release-observation-session` | does not read observation UTC for invalid row projection 1 | OU10 | RV10 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV10、NS05§9） |
| 49 | `release-observation-session` | rejects UTC reverse without adjusting S or extending the monotonic budget | OU11 か OU12（同上） | RV10 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV10、NS05§9） |
| 50 | `release-observation-session` | rejects UTC forward without adjusting S or extending the monotonic budget | OU11 か OU12（同上） | RV10 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV10、NS05§9） |
| 51 | `release-observation-session` | retains cancel when it occurs during the observation read | OU13〜OU15 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV10 | `BoundedReadError: invalid_input` | OU14は①-移行（先の取消を保つ）、OU13・15は①-削除（条件付き）。RV10、NS05§9。どの行がどれかは実装の段で照合する |
| 52 | `release-observation-session` | retains cancel_throw when it occurs during the observation read | OU13〜OU15 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV10 | `BoundedReadError: invalid_input` | OU14は①-移行（先の取消を保つ）、OU13・15は①-削除（条件付き）。RV10、NS05§9。どの行がどれかは実装の段で照合する |
| 53 | `release-observation-session` | retains deadline when it occurs during the observation read | OU13〜OU15 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV10 | `BoundedReadError: invalid_input` | OU14は①-移行（先の取消を保つ）、OU13・15は①-削除（条件付き）。RV10、NS05§9。どの行がどれかは実装の段で照合する |
| 54 | `release-observation-session` | does not reach the observation clock after cancellation of the delayed release body | OU16 | RV10 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV10、NS05§9） |
| 55 | `release-session-projection` | stops the fake continuation when the getter differs from the full deadline used at configuration pin | SP01 | RV09 | `BoundedReadError: invalid_input` | ①-削除（RV09、NS04§8） |
| 56 | `release-session-projection` | reads the existing getter once for the same pinned session at full L=60000 | SP02 | RV09 | `BoundedReadError: invalid_input` | ①-移行（getterがLのとおり。RV09、NS04§8） |
| 57 | `release-session-projection` | reads the existing getter once for the same pinned session at full L=10000 | SP03 | RV09 | `BoundedReadError: invalid_input` | ①-移行（getterがLのとおり。RV09、NS04§8） |
| 58 | `release-session-projection` | rejects a remaining-time replacement after elapsed parent time instead of silently shrinking L | SP04 | RV09 | `BoundedReadError: invalid_input` | ①-削除（RV09、NS04§8） |
| 59 | `release-session-projection` | keeps fixed stop and no release dispatch on getter throw | SP05 | RV09 | `BoundedReadError: invalid_input` | ①-削除（RV09、NS04§8） |
| 60 | `release-session-projection` | keeps fixed stop and no release dispatch on getter cancel | SP06 | RV09 | `BoundedReadError: invalid_input` | ①-削除（RV09、NS04§8） |
| 61 | `release-session-projection` | keeps fixed stop and no release dispatch on getter deadline | SP07 | RV09 | `BoundedReadError: invalid_input` | ①-削除（RV09、NS04§8） |
| 62 | `release-session-projection` | refuses corrupted startedAt at capture with no release I/O | SP08〜SP10 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV09 | `BoundedReadError: invalid_input` | ①-削除（RV09、NS04§8） |
| 63 | `release-session-projection` | refuses corrupted policy at capture with no release I/O | SP08〜SP10 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV09 | `BoundedReadError: invalid_input` | ①-削除（RV09、NS04§8） |
| 64 | `release-session-projection` | refuses corrupted deadline at capture with no release I/O | SP08〜SP10 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV09 | `BoundedReadError: invalid_input` | ①-削除（RV09、NS04§8） |
| 65 | `release-session-projection` | refuses startedAt replacement after capture but before consumption | SP11 か SP12（同上） | RV09 | `BoundedReadError: invalid_input` | ①-削除（RV09、NS04§8） |
| 66 | `release-session-projection` | refuses policy replacement after capture but before consumption | SP11 か SP12（同上） | RV09 | `BoundedReadError: invalid_input` | ①-削除（RV09、NS04§8） |
| 67 | `release-session-projection` | rejects equal-valued policy from a different session rather than treating values as identity | SP13 | RV09 | `BoundedReadError: invalid_input` | ①-削除（RV09、NS04§8） |
| 68 | `release-session-projection` | keeps the configuration pin boundary E=S+L%+i while using the original getter | SP14〜SP16 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV09 | `BoundedReadError: invalid_input` | ①-移行（設定のpinの境界。RV09、NS04§8） |
| 69 | `release-session-projection` | keeps the configuration pin boundary E=S+L%+i while using the original getter #2 | SP14〜SP16 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV09 | `BoundedReadError: invalid_input` | ①-移行（設定のpinの境界。RV09、NS04§8） |
| 70 | `release-session-projection` | keeps the configuration pin boundary E=S+L%+i while using the original getter #3 | SP14〜SP16 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV09 | `BoundedReadError: invalid_input` | ①-移行（設定のpinの境界。RV09、NS04§8） |
| 71 | `release-session-projection` | copies options before awaiting and never calls remainingMs to form the projection | SP17 | RV09 | `BoundedReadError: invalid_input` | ①-移行（limitsを写す。RV09、NS04§8） |
| 72 | `release-session-projection` | stops a retained pending projection on cancellation and closes admission without resuming it | SP18 | RV09 | `BoundedReadError: invalid_input` | ①-削除（RV09、NS04§8） |
| 73 | `release-session-projection` | rejects a corrupt getter value 0 without creating a new deadline | SP19〜SP22 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV09 | `BoundedReadError: invalid_input` | ①-移行（deadlineMsの範囲。RV09、NS04§8） |
| 74 | `release-session-projection` | rejects a corrupt getter value NaN without creating a new deadline | SP19〜SP22 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV09 | `BoundedReadError: invalid_input` | ①-移行（deadlineMsの範囲。RV09、NS04§8） |
| 75 | `release-session-projection` | rejects a corrupt getter value Infinity without creating a new deadline | SP19〜SP22 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV09 | `BoundedReadError: invalid_input` | ①-移行（deadlineMsの範囲。RV09、NS04§8） |
| 76 | `release-session-projection` | rejects a corrupt getter value 60001 without creating a new deadline | SP19〜SP22 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV09 | `BoundedReadError: invalid_input` | ①-移行（deadlineMsの範囲。RV09、NS04§8） |
| 77 | `release-session-projection` | does not let a getter exception replace an earlier cancellation | SP23 | RV09 | `BoundedReadError: invalid_input` | ①-削除（RV09、NS04§8） |
| 78 | `release-session-projection` | refuses the pending value after session close and releases all timers | SP24 | RV09 | `BoundedReadError: invalid_input` | ①-削除（RV09、NS04§8） |
| 79 | `release-time-handoff-session` | keeps fake prepared output, clocks and accounting after the private time handoff 0 | TH01 | RV11 | `BoundedReadError: invalid_input` | ①-削除（RV11、NS06§10） |
| 80 | `release-time-handoff-session` | keeps fake prepared output, clocks and accounting after the private time handoff 1 | TH02 | RV11 | `BoundedReadError: invalid_input` | ①-削除（RV11、NS06§10） |
| 81 | `release-time-handoff-session` | cannot transfer a normal comparison candidate when legacy release is not admitted | TH03 | RV11 | `BoundedReadError: invalid_input` | ①-削除（条件付き。RV11、NS06§10） |
| 82 | `release-time-handoff-session` | stops at late injected monotonic-clock boundaries (sync), releases admission and exposes no time authority | TH04 か TH05（同上） | RV11 | `BoundedReadError: invalid_input` | ①-削除（RV11、NS06§10） |
| 83 | `release-time-handoff-session` | stops at late injected monotonic-clock boundaries (queued), releases admission and exposes no time authority | TH04 か TH05（同上） | RV11 | `BoundedReadError: invalid_input` | ①-削除（RV11、NS06§10） |
| 84 | `release-time-handoff-session` | stops synchronously at every post-O clock boundary, including the handoff, source-close and discard guards | TH06 | RV11 | `BoundedReadError: invalid_input` | ①-削除（RV11、NS06§10） |

この承認で、82件の最終的な処遇（laneごとのAP01の審査）、族3〜5、実装、AP02の撤去のmainへの取り込みは決まらない。

RV07の処遇の書き写し（2026-11-30）：2026-11-30、ユーザーが書き写しの判定表をおすすめ案で承認した。[NS02](BEST_PRACTICE_RELEASE_AP01_NS02_ACK_RELEASE_GUARANTEE_REVIEW.md)§9の論点3（「決まった後に、対応表§5の32件の処遇の欄だけを直す」）のとおり、RV07の票（NS02§9〜§12）で決めた処遇を、上の表の32行の処遇の欄に書き写した。①-削除は15件（うち条件付きが8件）、①-移行は17件。§2のとおり、①-削除の根拠は1件ごとにNS02§11の根拠の欄にある。NS02§9のとおり、RV07の票はAP01のlaneごとの審査で、§2のAP01の個別の承認に当たる。「条件付き」は、NS02§10の論点6のとおり、実装の段で通常経路の試験が候補で合格することを確かめてから外す。同じ名前の型の組のうち、8〜13行（ACK-08〜13）と20・21行（ACK-20／21）は組の中で処遇が違うため、どの行にも組の中身を書き、どの行がどれかは2026-11-28の承認のとおり実装の段で照合する。17〜19行（ACK-17〜19）は3件とも同じ処遇なので、そのまま書いた。試験ファイルの `it.each` の並びは台帳の順と同じだが、`m1` の「#2」などの番号がその順に付いているかは確かめていない。ほかの行、表の他の欄、上の承認した論点は変えていない。この書き写しで、組の行の照合、①-移行の新しい試験の中身、AP02の取り込みの時期、RV09から先のlaneの処遇は決まらない。

RV09の処遇の書き写し（2026-12-01）：2026-12-01、ユーザーが書き写しの判定表をおすすめ案で承認した。[NS04](BEST_PRACTICE_RELEASE_AP01_NS04_SESSION_PROJECTION_GUARANTEE_REVIEW.md)§7の論点1（「決まった後に、対応表§5の24件の処遇の欄だけを直す」）のとおり、RV09の票（NS04§7〜§9）で決めた処遇を、上の表の24行（55〜78行）の処遇の欄に書き写した。①-削除は14件、①-移行は10件で、条件付きの①-削除はない。§2のとおり、①-削除の根拠は1件ごとにNS04§8の根拠の欄にある（①-移行の根拠も同じ欄にある）。NS04§7のとおり、RV09の票はAP01のlaneごとの審査で、§2のAP01の個別の承認に当たる。①-移行は、NS04§8の論点2のとおり、通常のsessionでその部分だけを確かめる試験にする。処遇の欄の括弧の中の「getterがLのとおり」などは、移す部分を短く書いたものである。同じ名前の型の組（62〜64行のSP08〜10、65・66行のSP11／12、68〜70行のSP14〜16、73〜76行のSP19〜22）は、NS04§8の論点4のとおり、組の中で処遇が同じなので、そのまま書き、どの行がどれかは2026-11-28の承認のとおり実装の段で照合する。ほかの行、表の他の欄、上の承認した論点、RV07の書き写しの記録は変えていない。この書き写しで、組の行の照合、①-移行の試験の中身、RV10から先のlaneの処遇、AP02の取り込みの時期は決まらない。

RV10の処遇の書き写し（2026-12-02）：2026-12-02、ユーザーが書き写しの判定表をおすすめ案で承認した。[NS05](BEST_PRACTICE_RELEASE_AP01_NS05_OBSERVATION_COMPARISON_GUARANTEE_REVIEW.md)§8の論点1（「決まった後に、対応表§5の20件の処遇の欄だけを直す」）のとおり、RV10の票（NS05§8〜§10）で決めた処遇を、上の表の20行（35〜54行）の処遇の欄に書き写した。①-削除は19件（うち条件付きが17件）、①-移行は1件（OU14）。「条件付き」は、NS05§9の論点1のとおり（RV07と同じ形。NS02§10の論点6）、実装の段で、挙げた純粋側・通常経路の試験が候補で合格することを確かめてから外す。§2のとおり、①-削除の根拠は1件ごとにNS05§9の根拠の欄にある（①-移行の根拠も同じ欄にある）。NS05§8のとおり、RV10の票はAP01のlaneごとの審査で、§2のAP01の個別の承認に当たる。51〜53行の処遇の欄の、OU14の括弧の中の「先の取消を保つ」は、移す部分を短く書いたものである。同じ名前の型の組のうち、51〜53行（OU13〜15）は、NS05§9の論点4のとおり、組の中で処遇が分かれるので、RV07の8〜13行と同じく、どの行にも組の中身を書き、どの行がどれかは2026-11-28の承認のとおり実装の段で照合する。40〜46行（OU02〜08）と49・50行（OU11／12）は、組の中で処遇が同じなので、そのまま書いた。35・36行（CR01・02）は `%#` の番号の行で、組になっていない。ほかの行、表の他の欄、上の承認した論点、RV07・RV09の書き写しの記録は変えていない。この書き写しで、組の行の照合、OU14の①-移行の試験の中身、RV11のlaneの処遇、AP02の取り込みの時期は決まらない。

RV11の処遇の書き写し（2026-12-02）：2026-12-02、ユーザーが書き写しの判定表をおすすめ案で承認した。[NS06](BEST_PRACTICE_RELEASE_AP01_NS06_TIME_HANDOFF_GUARANTEE_REVIEW.md)§9の論点1（「決まった後に、対応表§5の6件の処遇の欄だけを直す」）のとおり、RV11の票（NS06§9〜§11）で決めた処遇を、上の表の6行（79〜84行）の処遇の欄に書き写した。①-削除は6件（うち条件付きが1件：TH03）、①-移行は0件。「条件付き」は、NS06§10の論点2のとおり、実装の段で、挙げた通常経路・純粋側の試験が候補で合格することを確かめてから外す。§2のとおり、①-削除の根拠は1件ごとにNS06§10の根拠の欄にある。NS06§9のとおり、RV11の票はAP01のlaneごとの審査で、§2のAP01の個別の承認に当たる。82・83行（TH04 か TH05）は、NS06§10の論点6のとおり、組の中で処遇が同じなので、そのまま書いた。これで族2の82件すべての処遇が決まり、①-保留はなくなった。§8の7行（`compiled-release-time-handoff.mjs`）は族5の行で、B-03で決めるので、変えていない。ほかの行、表の他の欄、上の承認した論点、RV07・RV09・RV10の書き写しの記録は変えていない。この書き写しで、TH03の条件の確認、①-移行と条件付きの①-削除の実装、AP02の取り込みの時期、RV06・RV08は決まらない。

## 6 族3：SAのprobeの族（2026-11-28承認）

2026-11-28、ユーザーが族3の対応表の案をおすすめ案で承認した。`m1` の旧版の記録と[私的case移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)を、試験の名前で突き合わせた。

- 族3の3ファイルは、候補では3つとも読み込めない（ファイルの単位の①）。旧版では43件がすべて合格していた。`source-status-binding`（26件、SA-01〜26）と `source-status-binding-boundary`（11件、SAB-01〜11）は `Cannot find module …abort-scope-evidence-source-status-probe.js`、`source-status-probe-friend`（6件）は `takeStatusAcceptanceProbe is not a function`。friendの6件は、台帳の行の表にはなく、台帳§2の本文に「原表FR-01〜06」として出てくる。
- 台帳の状態は、SAが部分対応20・未対応6、SABが部分対応8・未対応3。
- lane（[保証回復・互換変更レビュー案](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)§4）：MP01でSA-01〜24は「RV06／08、通常の会計・入力制約はRV04を維持」、MP02でSA-25〜26はRV13、MP03でSAB-01〜11はRV06／08。FRはこの表にない。
- ED02の非提供の範囲（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§3の票）は「対象は旧SA取得・登録・runnerと再取得拒否の保証に限り、旧試験は保持する」で、§7で保証低下と結果差を受け入れている。台帳§2は、FRについて「FR-01の初回take成功／2回目拒否は将来のexport・登録本体不在検査へ、FR-02〜06のcaller-built fake入力拒否はその入口の撤去／新開発schemaの負対照へ」とする。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | SA-01〜24・SAB-01〜11の35件 | 案A。①-保留。lane（RV06・RV08）ごとに、AP01の個別の審査で、削除か移行かを決める（族2と同じ道）。ED02で受け入れたのは「旧SA取得・登録・runnerと再取得拒否の保証」で、SAのlaneを通して確かめていた通常経路の保証（会計・入力の制約はRV04で維持とされている）まで、非提供として受け入れたわけではない |
| 2 | FR-01〜06の6件 | ①-削除。FR-01は、ED02の非提供の範囲（旧SA取得と再取得拒否）そのもの。FR-02〜06は案A：根拠はED02の非提供の範囲の「runner」で、caller-built fakeを受ける入口が候補にない。台帳の「入口の撤去」の確かめは、候補のSL18（SAの取得口・登録・runnerがないこと）で済んでいる。新しい開発schemaの負の対照は、Dの側の話で、旧試験の切替には要らない |
| 3 | ファイルの扱い | `source-status-probe-friend` は、6件とも①-削除なので、候補の試験からファイルごと外す。`source-status-binding` と `-boundary` は、保留の試験があるので、候補でも変えずに残す（読み込めないまま）。ED01の置き換えた試験は新しいファイルに置き、ED02は保留のファイルの中で印だけ付ける（ファイルは変えない） |

43件の一覧（旧版の `vitest.json` の順。台帳のIDは名前で突き合わせた。friendの6件は、1件目がFR-01（one-shot friendの取得と2回目の拒否）で、残りの5件はFR-02〜06。同じ名前の型の行が複数あるものは、IDの組を書いた）：

| # | ファイル | 名前（`fullName`） | 台帳のID | lane | `m1` の失敗（ファイルの単位） | 処遇 |
|---|---|---|---|---|---|---|
| 1 | `source-status-binding-boundary` | refuses a terminal from another closed constructor without changing its history | SAB-01 | RV06／08 | `Cannot find module '/src/review/abort-scope-evidence-source-status-probe.js` | ①-削除（RV06・RV08、NS01§9） |
| 2 | `source-status-binding-boundary` | refuses copy consumption before returning any accepted summary | SAB-02 | RV06／08 | `Cannot find module '/src/review/abort-scope-evidence-source-status-probe.js` | ①-削除（RV06・RV08、NS01§9） |
| 3 | `source-status-binding-boundary` | refuses duplicate consumption before returning any accepted summary | SAB-03 | RV06／08 | `Cannot find module '/src/review/abort-scope-evidence-source-status-probe.js` | ①-削除（RV06・RV08、NS01§9） |
| 4 | `source-status-binding-boundary` | stops at cancel_pre and discards the unpublished result | SAB-04 | RV06／08 | `Cannot find module '/src/review/abort-scope-evidence-source-status-probe.js` | ①-削除（RV06・RV08、NS01§9） |
| 5 | `source-status-binding-boundary` | stops at cancel_post and discards the unpublished result | SAB-05 | RV06／08 | `Cannot find module '/src/review/abort-scope-evidence-source-status-probe.js` | ①-削除（RV06・RV08、NS01§9） |
| 6 | `source-status-binding-boundary` | cannot reuse the real source consumer after close or recover a permit from its draft | SAB-06 | RV06／08 | `Cannot find module '/src/review/abort-scope-evidence-source-status-probe.js` | ①-削除（RV06・RV08、NS01§9） |
| 7 | `source-status-binding-boundary` | maps unexpected private-constructor failure to a fixed internal error and releases admission | SAB-07 | RV06／08 | `Cannot find module '/src/review/abort-scope-evidence-source-status-probe.js` | ①-削除（RV06・RV08、NS01§9） |
| 8 | `source-status-binding-boundary` | does not trust a successful-looking ready hook without the registered ready generation | SAB-08 | RV06／08 | `Cannot find module '/src/review/abort-scope-evidence-source-status-probe.js` | ①-削除（RV06・RV08、NS01§9） |
| 9 | `source-status-binding-boundary` | checks revocation after draft construction before publishing acceptance | SAB-09 | RV06／08 | `Cannot find module '/src/review/abort-scope-evidence-source-status-probe.js` | ①-削除（RV06・RV08、NS01§9） |
| 10 | `source-status-binding-boundary` | does not publish a result cancelled between the private return and the outer close | SAB-10 | RV06／08 | `Cannot find module '/src/review/abort-scope-evidence-source-status-probe.js` | ①-削除（RV06・RV08、NS01§9） |
| 11 | `source-status-binding-boundary` | checks the original attempt floor again after draft construction | SAB-11 | RV06／08 | `Cannot find module '/src/review/abort-scope-evidence-source-status-probe.js` | ①-削除（RV06・RV08、NS01§9） |
| 12 | `source-status-binding` | binds the real source and session continuation before close, without a permit or fallback | SA-01 | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（RV06・RV08、NS01§9） |
| 13 | `source-status-binding` | accepts 403/no_body as a closed-gate source fact, never EOF or release evidence | SA-02 | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（条件付き。RV06・RV08、NS01§9） |
| 14 | `source-status-binding` | accepts 404/no_body as a closed-gate source fact, never EOF or release evidence | SA-03 | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（条件付き。RV06・RV08、NS01§9） |
| 15 | `source-status-binding` | does not reenter legacy GET, public source reads or the release/permit decision | SA-04 | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（RV06・RV08、NS01§9） |
| 16 | `source-status-binding` | refuses unconfirmed cleanup and closes without calling fallback | SA-05 | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（RV06・RV08、NS01§9） |
| 17 | `source-status-binding` | rejects malformed/foreign parent data before status acceptance | SA-06〜SA-08 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | SA-06は①-移行、SA-07・08は①-削除（条件付き）。RV06・RV08、NS01§9。どの行がどれかは実装の段で照合する |
| 18 | `source-status-binding` | rejects malformed/foreign parent data before status acceptance | SA-06〜SA-08 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | SA-06は①-移行、SA-07・08は①-削除（条件付き）。RV06・RV08、NS01§9。どの行がどれかは実装の段で照合する |
| 19 | `source-status-binding` | rejects malformed/foreign parent data before status acceptance | SA-06〜SA-08 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | SA-06は①-移行、SA-07・08は①-削除（条件付き）。RV06・RV08、NS01§9。どの行がどれかは実装の段で照合する |
| 20 | `source-status-binding` | rejects non-profile input before creating authority | SA-09〜SA-14 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（RV06・RV08、NS01§9） |
| 21 | `source-status-binding` | rejects non-profile input before creating authority | SA-09〜SA-14 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（RV06・RV08、NS01§9） |
| 22 | `source-status-binding` | rejects non-profile input before creating authority | SA-09〜SA-14 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（RV06・RV08、NS01§9） |
| 23 | `source-status-binding` | rejects non-profile input before creating authority | SA-09〜SA-14 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（RV06・RV08、NS01§9） |
| 24 | `source-status-binding` | rejects non-profile input before creating authority | SA-09〜SA-14 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（RV06・RV08、NS01§9） |
| 25 | `source-status-binding` | rejects non-profile input before creating authority | SA-09〜SA-14 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（RV06・RV08、NS01§9） |
| 26 | `source-status-binding` | does not relax the existing fixed-200 fake transcript guard | SA-15 | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（RV06・RV08、NS01§9） |
| 27 | `source-status-binding` | copies parent bytes before awaiting and never trusts caller mutation | SA-16 | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（RV06・RV08、NS01§9） |
| 28 | `source-status-binding` | stops cancellation during delayed fake observation and frees timers/admission | SA-17 | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（条件付き。RV06・RV08、NS01§9） |
| 29 | `source-status-binding` | refuses an already cancelled run before readiness or acceptance | SA-18 | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-移行（RV06・RV08、NS01§9） |
| 30 | `source-status-binding` | keeps the lowered responseBytes ceiling | SA-19 | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（条件付き。RV06・RV08、NS01§9） |
| 31 | `source-status-binding` | keeps the lowered totalBytes ceiling | SA-20 | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（条件付き。RV06・RV08、NS01§9） |
| 32 | `source-status-binding` | retains final-four reservation at request cap 4 | SA-21 | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（条件付き。RV06・RV08、NS01§9） |
| 33 | `source-status-binding` | retains final-four reservation at request cap 5 | SA-22 | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（条件付き。RV06・RV08、NS01§9） |
| 34 | `source-status-binding` | rejects the original attempt floor without making a new deadline | SA-23 | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（RV06・RV08、NS01§9） |
| 35 | `source-status-binding` | enforces a lowered hard deadline and cancels pending fake I/O without extending it | SA-24 | RV06／08 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（条件付き。RV06・RV08、NS01§9） |
| 36 | `source-status-binding` | cannot attach a private status consumer to an existing session with a guessed key | SA-25 | RV13 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-移行（族1、ED01。置き換えた試験は新しいファイルに置く） |
| 37 | `source-status-binding` | keeps the probe out of the runtime class and hands the friend out only once | SA-26 | RV13 | `Cannot find module '../../src/review/abort-scope-evidence-source-status-pro` | ①-削除（族1、ED02） |
| 38 | `source-status-probe-friend` | accepts a pinned fake through the one-shot friend and refuses a second take | FR-01 | MPの表になし | `takeStatusAcceptanceProbe is not a function` | ①-削除（ED02の非提供の範囲） |
| 39 | `source-status-probe-friend` | rejects a missing method from a caller-built fake without accepting | FR-02〜FR-06 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | MPの表になし | `takeStatusAcceptanceProbe is not a function` | ①-削除（ED02の非提供の範囲） |
| 40 | `source-status-probe-friend` | rejects a non-byte parent from a caller-built fake without accepting | FR-02〜FR-06 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | MPの表になし | `takeStatusAcceptanceProbe is not a function` | ①-削除（ED02の非提供の範囲） |
| 41 | `source-status-probe-friend` | rejects a extra observation key from a caller-built fake without accepting | FR-02〜FR-06 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | MPの表になし | `takeStatusAcceptanceProbe is not a function` | ①-削除（ED02の非提供の範囲） |
| 42 | `source-status-probe-friend` | rejects a non-candidate status from a caller-built fake without accepting | FR-02〜FR-06 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | MPの表になし | `takeStatusAcceptanceProbe is not a function` | ①-削除（ED02の非提供の範囲） |
| 43 | `source-status-probe-friend` | rejects a accessor observation from a caller-built fake without accepting | FR-02〜FR-06 のどれか（同じ名前の型の行。1件ずつの対応は実装の段で照合する） | MPの表になし | `takeStatusAcceptanceProbe is not a function` | ①-削除（ED02の非提供の範囲） |

この承認で、35件の最終的な処遇（RV06・RV08のAP01の審査）、ED01の新しい試験の中身、族4・5、実装、AP02の撤去のmainへの取り込みは決まらない。

RV06・RV08の処遇の書き写し：族3（2026-12-02）：2026-12-02、ユーザーが書き写しの判定表をおすすめ案で承認した。[NS01](BEST_PRACTICE_RELEASE_AP01_NS01_BINDING_GUARANTEE_REVIEW.md)§9（RV06・RV08の票の判定と一覧：族3）で決めた処遇を、上の表の35行（1〜35行）の処遇の欄に書き写した。①-削除は33件（条件なしが23件、条件付きが10件）、①-移行は2件（SA-06・SA-18）。17〜19行（SA-06〜SA-08 のどれか）は、NS01§9の論点5のとおり、組の中で処遇が分かれるので、どの行にも組の中身を書き、どの行がどれかは実装の段で照合する。20〜25行（SA-09〜SA-14 のどれか）は、組の中で処遇が同じなので、そのまま書いた。「条件付き」は、NS01§9の論点2のとおり、実装の段で、挙げた通常経路・純粋側の試験が候補で合格することを確かめてから外す。§2のとおり、①-削除の根拠は1件ごとにNS01§9の根拠の欄にある。NS01§8のとおり、RV06・RV08の票はAP01のlaneごとの審査で、§2のAP01の個別の承認に当たる。ファイルの扱いは、NS01§8の論点8のとおり書き写しの段で決め、上の論点3（2026-11-28承認）を次のとおり改めた。`source-status-binding-boundary` は、11件すべて条件なしの①-削除なので、候補の試験からファイルごと外す。`source-status-binding` も、①-保留がなくなったのでファイルごと外すが、実装の段で、条件付きの10件の試験が候補で合格すること、①-移行の3件（SA-06・SA-18と、ED01のSA-25）の試験を別のファイルに書いたことを確かめた後とし、それまでは変えない。`source-status-probe-friend` は、論点3のとおり外す。36〜43行と、上の承認した論点の表は変えていない。この書き写しで、①-移行の試験の中身と置き場所、条件付きの確認と組の行の照合（実装の段）、AP02の取り込みの時期は決まらない。

2026-12-13の追記（SA-25の置き換え）：上の表の36行目（SA-25。族1のED01）の「置き換えた試験は新しいファイルに置く」は、2026-12-13の承認で改まった（[①-移行の負の対照の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MIGRATION_NEGATIVE_CONTROL_LIST.md)§3.1の論点1・7）。ED01の置き換えた試験は、slotそのものとみなし、新しいファイルは、作らない。上の段落の「①-移行の3件（SA-06・SA-18と、ED01のSA-25）の試験を別のファイルに書いたことを確かめた後」のうち、SA-25の分は、切替の実装の後の候補で、同じslotの合格と、PΔの行の検出を、系列で確かめることに替わる。SA-06とSA-18の2件は、そのままである。上の表と段落は、変えていない。

## 7 族4：ND旧rootの族（2026-11-28承認）

2026-11-28、ユーザーが族4の対応表の案をおすすめ案で承認した。`m1` の記録と[私的case移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)・[保証回復・互換変更レビュー案](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)§4を突き合わせた。族4は656件で、どれも旧版で合格している。1件ごとの一覧は[族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)に分けた。

| グループ | 件数 | `m1` | 台帳 | lane（§4） |
|---|---|---|---|---|
| `native-session-composition`（ED03のND-30を含む） | 30 | ファイルが読み込めない | ND-01〜30（部分対応23・未対応7） | ND-01はRV01／RV06（MP04）、ND-02〜29はRV06／08／12（MP05）、ND-30はRV13（MP06） |
| `native-session-boundary` | 8 | 同上 | NDB-01〜08（部分対応6・未対応2） | RV06／08（MP07） |
| `native-diagnostic-workflow` | 62 | 同上 | UN-01〜62（未対応34・部分対応28） | RV12（MP12） |
| `native-construction-recovery`・`native-control-preparation`・`native-diagnostic-facts-workflow`・`native-status-diagnostic` | 84（10・11・8・55） | 同上 | 台帳の外 | 表になし |
| `native-join-*` の7ファイル | 460 | 試験ごとの①（`ENOENT …native-diagnostic.ts`。試験が撤去したソースのファイルを読む） | 台帳の外 | 表になし |
| `native-join-generation` | 11 | 候補で読み込めない（旧版で1件timeoutしたので②のファイルの単位） | 台帳の外 | 表になし |
| `native-diagnostic-pure` | 1（50件のうち） | 試験ごとの① | 台帳の外 | 表になし |

台帳の外の556件は、§4の割り振りの表にない。RV12の説明「旧ND単体のissuer・consumer・同reader cleanup・故障と診断」に当たる見込みだが、確かめていない。RV12は「D／純粋側の保証回復を先行」「単体保証まで一括放棄しない」と定める。ED03の非提供の範囲（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§3）は「対象は、旧ND friendの取得から専用driverへの経路と、同じslotの再取得の同期拒否の保証に限る。通常lifecycle、共有診断・resource所有・無bridgeの注入、B-03／UN62は含めない」。

2026-12-04の追記：この段落の「確かめていない」は書いた時点のことである。論点2の下ごしらえは[台帳の外の556件の下ごしらえ](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_OUT_OF_LEDGER_LANE_PREP.md)で行い、その§5の割り振りの案（556件ともRV12。B-03のBG01が56件、BG02が500件で、BG02のうち8件はRV06・RV08・ED03と重なる）を2026-12-04に承認して、[族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)のlaneの欄に書き写した。556件の処遇は①-保留のままである。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 655件（ND-30以外）の処遇 | 案A。①-保留。laneごと（RV06・RV08・RV12、ND-01はRV01も）のAP01の審査で、削除か移行かを決める。ND旧rootを配布物から外していたことは、保証低下を受け入れた根拠にならない。ND-30（ED03）は族1のとおり①-削除 |
| 2 | 台帳の外の556件のlane | 案A。AP01の審査の前の下ごしらえとして、各ファイルが確かめているもの（issuer・join・status診断など）を読んで割り振りの案を作る。確かめずに決めない |
| 3 | `native-join-*` が撤去したソースを読むこと | ①-移行にする場合でも、撤去したファイルを試験のために戻さない（AP02-S06の「新friend…で代替しない」と同じ考え方）。どう移すかは、AP01の審査で決める |
| 4 | ファイルの扱い | どのファイルにも①-保留があるので、候補でも変えずに残す。ED03は印だけ付ける（ファイルは変えない） |
| 5 | 一覧の置き場所 | 案A。656件の一覧は[族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)に分け、本節にはグループの表と参照を置く |

この承認で、655件の最終的な処遇（laneごとのAP01の審査）、台帳の外の556件のlane、族5（fixture、compiledの対照、B-03）、実装、AP02の撤去のmainへの取り込みは決まらない。

RV06・RV08の処遇の書き写し：族4（2026-12-02）：2026-12-02、ユーザーが書き写しの判定表をおすすめ案で承認した。[NS01](BEST_PRACTICE_RELEASE_AP01_NS01_BINDING_GUARANTEE_REVIEW.md)§10（RV06・RV08の票の判定と一覧：族4）で決めた処遇を、[族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)の37行（564〜600行。ND-01〜29、NDB-01〜08）の処遇の欄に書き写した。①-削除は35件（条件なしが20件、条件付きが15件）、①-移行は2件（ND-13・17。SA-06・SA-18と同じ試験）。NS01§10の論点7のとおり、ND-02〜29の28行には「RV12の部分は①-保留（B-03）」を付け、ND-01とNDBの9行にはRV06・RV08の処遇だけを書いた。括弧の中の「RV06・RV08」は票の名前で、ND-01のlane（RV01／RV06）は一覧のlaneの欄のとおりである。「条件付き」は、NS01§10の論点2のとおり、実装の段で、挙げた通常経路・純粋側の試験が候補で合格することを確かめてから外す。§2のとおり、①-削除の根拠は1件ごとにNS01§10の根拠の欄にある。ファイルの扱いは、NS01§8の論点8のとおり書き写しの段で決め、上の論点4（2026-11-28承認）を次のとおり改めた。`native-session-boundary` は、8件すべて条件なしの①-削除なので、候補の試験からファイルごと外す。`native-session-composition` は、ND-02〜29のRV12の部分が①-保留なので、変えずに残す（ED03の印はそのまま）。ほかのファイルは、論点4のとおり残す。これで、655件のうち、ND-01〜29・NDB-01〜08の37件はRV06・RV08の処遇が決まった（ND-02〜29の28件はRV12の部分が①-保留）。ほかの618件（UN-01〜62の62件と、台帳の外の556件）は①-保留のままである。上のグループの表と、承認した論点の表は変えていない。この書き写しで、RV12の部分（B-03）、台帳の外の556件のlane、①-移行の試験の中身と置き場所、条件付きの確認（実装の段）、AP02の取り込みの時期は決まらない。

RV06・RV08の処遇の書き写し：族4の台帳の外のprobeの8件（2026-12-06）：2026-12-06、ユーザーがprobeの8件の1件ごとの判定表をおすすめ案で承認した。[NS01](BEST_PRACTICE_RELEASE_AP01_NS01_BINDING_GUARANTEE_REVIEW.md)§12で決めた処遇を、[族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)の8行（5〜7・9行、22〜25行）の処遇の欄に書き写した。①-削除は8件（条件なしが7件、条件付きが1件（7行。`bounded-source.test.ts`:108・139））で、①-移行はない。8行とも「RV12の部分は①-保留（B-03）」を付けた。「条件付き」は、実装の段で、挙げた通常経路の試験が候補で合格することを確かめてから外す。`native-construction-recovery` と `native-diagnostic-facts-workflow` は、ほかの件のRV12の部分が①-保留なので、変えずに残す。これで、台帳の外の556件のうち8件はRV06・RV08の処遇が決まり（RV12の部分は①-保留）、ほかの548件は①-保留のままである。この書き写しで、RV12の部分（B-03）、条件付きの確認（実装の段）、AP02の取り込みの時期は決まらない。

RV12の処遇の書き写し：族4の台帳の外の `native-status-diagnostic` の54件（2026-12-07）：2026-12-07、ユーザーが組アの判定表をおすすめ案で承認した。[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.1で決めた処遇を、[族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)の54行（602〜635行、637〜656行）の処遇の欄に書き写した。54件とも①-削除（条件付き）で、条件は、実装の段で、純粋側の試験が候補で合格することを確かめることである。636行と30行（4つのexportの面）は①-保留のままである。族4で全部が①-保留のものは556件になった。

RV12の処遇の書き写し：族4の台帳の外の `native-join-*` の466件（2026-12-07）：2026-12-07、ユーザーが組イの判定表をおすすめ案で承認した。[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.2で決めた処遇を、[族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)の466行（93〜208行、214〜563行）の処遇の欄に書き写した。466件とも①-削除（条件付き）で、条件は、旧rootの撤去と同時に外すこと、BG02を再開するときは見直すこと、旧rootがmainにある間は動かすことである。`native-join-generation` の注入の組の5行（209〜213行）は①-保留のままである。族4で全部が①-保留のものは90件になった。

RV12の処遇の書き写し：族4の残りの90件と、36件のRV12の部分（2026-12-10）：2026-12-10、ユーザーが処遇の書き写しの判定表をおすすめ案で承認した。[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.8で決めた処遇を、[族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)の処遇の欄に書き写した。全部が①-保留だった90行は、89行（1〜4・8・10〜21・26〜29・31〜92・209〜213・636行）が①-移行、1行（30行）が①-削除である。636行は、新しい試験のファイルに移す（足す試験の、ND-18の形と、#23・#25の本文ありの形も、同じファイルに置く）。89行のうち、2・3・20・213行の4件は、importや読む先を替えるだけでは済まず、中身が変わる（[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)§4.5の論点2・5・6）。RV12の部分だけが①-保留だった36行（5〜7・9行、22〜25行、573〜600行）は、RV12の部分が、①-削除（条件付き）が14行、①-削除が19行、①-移行が3行（589行のND-18、23・25行）である。1件ごとの候補は、RV12の審査§4.7の表と、#6の追記にある。36行のRV06・RV08の部分は変えていない。2つの部分で処遇が違う行（584・588・589行と、23・25行）は、両方を書く形のままにした。条件付きの14行のうち、区分Aの13行の条件は、根拠に挙げた試験が、LM03の上で合格することである（RV12の審査§4.7の論点2）。ND-19の条件は、同§4.8の箇条による。①-移行の証拠（§1の論点4。候補で合格し、固定した変異を入れると意図どおりに失敗すること）は、まだ示していない。実装は、族1の実装と同じ時で（§9の論点4）、まだ行っていない。これで、族4に①-保留のものは、なくなった。族5は、全部が①-保留のままである（§8）。上の表の論点4の「どのファイルにも①-保留があるので、候補でも変えずに残す」は、前提がなくなった。承認した表は変えていない。ファイルの扱いは、この書き写しでは決めておらず、実装の段の前に、別に決める。族4のファイルは、実装するまで、候補では今のまま失敗する。

ファイルの扱い：族4の16個の試験ファイル（2026-12-10）：2026-12-10、ユーザーが族4のファイルの扱いの判定表をおすすめ案で承認した。材料は、読むだけの照らし合わせである（HEAD `1ed6436`。[族4の一覧](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_LIST.md)の656行をファイルごとに数え直したもの、[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)§4.4・§4.6、16個の試験ファイルのimport）。試験は、動かしていない。決まったのは、ファイルの形だけで、実装の段まで、どのファイルも変えない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 形1の10個（全部の行が、ファイルから出るもの） | 案A。候補の試験から、ファイルごと外す |
| 2 | 形1を外す時期と条件 | 案A。実装の段で、旧rootの撤去と同じ時に外す。条件付きの行があるファイル（`native-join-*` の7つ、`native-status-diagnostic`、`native-session-composition`）は、条件の確かめが済んでから外す。満たさない行が出たら、そのファイルは外さず、この票に戻る |
| 3 | 形2の5個と形3の1個 | 案A。ファイルは残し、差分設計§4.4のとおりに直す（外す件を外し、読む先を替え、4件は中身を変える） |
| 4 | `native-join-generation` の12件目 | 案A。この票では処遇を決めない。族4の一覧にないことと、LM03では成り立たない見込みを書き、処遇は、実装の前の別の票で決める。それまで、このファイルの直しの範囲に入れない |
| 5 | §8の組アの条件(iv)との関係 | 案A。12件目もjoinのモデルを使うことを、§8の組アの項に、日付のある追記で足す |
| 6 | 新しい試験のファイルの名前 | 案A。`tests/review/native-diagnostic-injected.test.ts` とする（ソースの名前に合わせたもの。作業側の読み） |
| 7 | ND-13・17の行き先 | 案A。この票では決めない。置き場所は、族3のファイルの扱いか、実装の段で決める |
| 8 | 古い決まりの改め方 | 案A。本節の末尾に、この段落を足す。承認した表と、前の段落は、変えない |
| 9 | 「ED03は印だけ付ける」 | 案A。要らなくなったと書く。ND-30の処遇（①-削除、族1）は、変わらない |
| 10 | mainの扱い | 案A。mainでは、何も変えない。旧rootがmainにある間は、今の試験を動かす |
| 11 | 書き写す先 | 案A。本書（本節の末尾、Status）と、族4の一覧のStatus。一覧の行は、変えない |

ファイルごとの形（行の番号は、族4の一覧の番号）：

| ファイル | 件数 | 形 | 処遇の内訳 | 候補での扱い |
|---|---|---|---|---|
| `native-join-execution-seed` | 75（93〜167行） | 1 | 全部①-削除（条件付き） | ファイルごと外す。条件の確かめの後 |
| `native-join-execution-values` | 35（168〜202行） | 1 | 全部①-削除（条件付き） | ファイルごと外す。条件の確かめの後 |
| `native-join-handlers` | 31（214〜244行） | 1 | 全部①-削除（条件付き） | ファイルごと外す。条件の確かめの後 |
| `native-join-live-state` | 68（245〜312行） | 1 | 全部①-削除（条件付き） | ファイルごと外す。条件の確かめの後 |
| `native-join-precall` | 37（313〜349行） | 1 | 全部①-削除（条件付き） | ファイルごと外す。条件の確かめの後 |
| `native-join-runtime-pin` | 33（350〜382行） | 1 | 全部①-削除（条件付き） | ファイルごと外す。条件の確かめの後 |
| `native-join-scan-values` | 181（383〜563行） | 1 | 全部①-削除（条件付き） | ファイルごと外す。条件の確かめの後 |
| `native-session-boundary` | 8（564〜571行） | 1 | 全部①-削除 | ファイルごと外す（2026-12-02に決定済み） |
| `native-status-diagnostic` | 55（602〜656行） | 1 | 54が①-削除（条件付き）、636行が①-移行（新しいファイルへ） | ファイルごと外す。条件の確かめの後 |
| `native-session-composition` | 30（572〜601行） | 1 | 27が①-削除（うち、条件付きを含むのが18。ND-30はED03）。移行を含むのが3（584・588・589行）で、行き先はこのファイルの外 | ファイルごと外す。条件の確かめの後 |
| `native-diagnostic-workflow` | 62（31〜92行） | 2 | 全部①-移行 | 残す。importの先を替える（差分設計§4.4のT1） |
| `native-control-preparation` | 11（11〜21行） | 2 | 全部①-移行 | 残す。読む先を替え、20行は期待を変える（T3） |
| `native-construction-recovery` | 10（1〜10行） | 2 | 6が①-移行（1〜4・8・10行）、4が①-削除（5〜7・9行。うち、条件付きを含むのが5・7行） | 残す。4件を外し、2・3行はモデルの直しに伴って変える（T4） |
| `native-diagnostic-facts-workflow` | 8（22〜29行） | 2 | 4が①-移行（26〜29行）。22〜25行は、このファイルから外す（うち、条件付きを含むのが22・24行。23・25行のRV12の部分は、形を変えて新しいファイルへ） | 残す。4件を外す（T2） |
| `native-join-generation` | 11（203〜213行） | 2 | 6が①-削除（条件付き。203〜208行）、5が①-移行（209〜213行） | 残す。6件を外し、213行は中身を変える（T5）。一覧にない12件目は、論点4 |
| `native-diagnostic-pure` | 1（30行。ファイルの試験は50件） | 3 | ①-削除 | 残す。30行の1件だけを外す |
| `native-diagnostic-injected`（新しく作る） | — | — | 636行、ND-18の形、23・25行の本文ありの形を置く | `tests/review/native-diagnostic-injected.test.ts` として作る |

- 数は、候補で外すのが10個（形1）、残して直すのが6個（形2の5個と、形3の1個）、新しく作るのが1個である。件数の計は656である。
- 改めた決まり（論点8）：上の表の論点4の「どのファイルにも①-保留があるので、候補でも変えずに残す。ED03は印だけ付ける（ファイルは変えない）」と、2026-12-02の段落の `native-session-composition` の「変えずに残す」、2026-12-06の段落の `native-construction-recovery` と `native-diagnostic-facts-workflow` の「変えずに残す」は、この票で改めた。どれも、理由は、RV12の部分が①-保留であることで、その理由はなくなっている。2026-12-02の `native-session-boundary` をファイルごと外す決まりは、そのままである。論点3（撤去したファイルを、試験のために戻さない）も、そのままである。
- ED03の印（論点9）：`native-session-composition` をファイルごと外すので、印を付ける先がない。印は、要らなくなった。
- 12件目（論点4）：`native-join-generation` には、一覧にない試験が1件ある（「keeps strict roles, contexts, half-pairs, phase prefixes and null publication at the semantic boundary」）。旧版でtimeoutした1件で、G02§6の229件の側にあると、[下ごしらえ](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_FAMILY4_OUT_OF_LEDGER_LANE_PREP.md)が推している（作業側の読み）。229件は、本書の範囲の外である。この試験は、旧rootの文面にJRの型を使う文を足してコンパイルし、joinのモデルから `end` という名前を使う。LM03には、JRの型がないので、残すと、候補で落ちる見込みである。処遇は、決めていない。
- ND-13・17（論点7）：[NS01](BEST_PRACTICE_RELEASE_AP01_NS01_BINDING_GUARANTEE_REVIEW.md)§10は、処遇を「①-移行（SA-06と同じ試験）」「①-移行（SA-18と同じ試験）」とし、根拠の欄を「確かめる試験がない」とする。足す試験の置き場所は、SAの側の話で、決めていない。
- 条件付きの行があるファイル（論点2）：`native-join-*` の7つは460件、`native-status-diagnostic` は54件、`native-session-composition` は、条件付きを含む行が18件である。
- 残して直すファイルの、条件付きの行：`native-construction-recovery` の5・7行、`native-diagnostic-facts-workflow` の22・24行、`native-join-generation` の203〜208行は、処遇に条件付きを含む。ファイルを残す場合も、これらの行は、条件の確かめが済んでから外す。満たさない行が出たら、その行は外さず、この票に戻る。
- 確かめていないこと：形1の「全部の行が、ファイルから出る」は、一覧の行と、ファイルの試験を照らした範囲である。一覧に入らない試験が、`native-join-generation` と `native-diagnostic-pure` のほかのファイルにないかは、見ていない。12件目がtimeoutした1件かは、読みである。
- この承認で、12件目の処遇、ND-13・17の足す試験の置き場所、条件付きの確認、①-移行の証拠、変異の一覧、専用buildと独立した正解（BG03・BG04）、3つの試験分離設計の切替、実装、LM03のファイルを作ること、AP02の取り込みの時期は、決まらない。ソース、試験、fixture、期待値は、変えていない。

## 8 族5：PK01・PK03とfixture（2026-11-28承認）

2026-11-28、ユーザーが族5の対応表の案をおすすめ案で承認した。候補 `9ad7d6d` の `tests` を読み、`m1` の記録と[私的case移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)と突き合わせた。

- PK01（24行）は、packに `dist/servicenow/review-composition-fake-io.*` があることを確かめていて、候補ではfake I/Oのmoduleを撤去したので失敗する。使うfixtureは4つで、そのうち19に入るのは `compiled-private-composition-ack.mjs` だけ。
- PK03（382行）は、候補では「run stop must directly revoke upper time after ordinary source hook removal」（`bounded-read` の構造を構文の木で確かめる箇所）で失敗する。compiledのfixtureを25個動かし、そのうち5つが19に入る。
- fixture 19のうち、PK01・PK03から使われるのが6、族4の試験などから使われるmodelが1（`native-control-preparation-model.mjs`）、どの試験やスクリプトにも名前が出てこない単独のcompiledの確かめが12。12は `m1` では動いていない。12のうち10は撤去したND旧rootのdistを読み（ソースを読んだ限りで、動かしてはいない）、2つ（`-diagnostic-facts`・`-diagnostic-pure`）は撤去したファイルを読まない。
- 台帳のBD05は「現行はfake I/O同梱・friend fixture実行を要求する。将来のB-03で本番不在検査とDのcompiled連続試験へ分け、必要runtime欠落で失敗する状態を成功に数えない」、§6の5は「compiled実行・配布物不在の保証はまだない。旧caseやfixtureを先に削除せず、別承認のB-03準備→保証低下レビュー→EF-03C／Dの順とする」とする。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 族5の全部の処遇 | 案A。全部を①-保留とし、AP01のlaneの審査ではなく、B-03の別の承認（B-03準備 → 保証低下の審査 → EF-03C・D）で決める。PK01のfake I/Oの1点だけを直しても、PK03の構文の確かめなどが残る（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5の文案にあるU3のfake I/Oの撤去は、PK01の直し方の材料にする） |
| 2 | 動いていない12のcompiledの確かめ | 案A。「`m1` で測っていない」と記録し、B-03の中で、候補で動かして確かめる（動かすときは別の承認）。動かしていないものを①とは書かない |

21の対象：

| # | 種類 | 対象 | `m1`・使われ方 | 処遇 |
|---|---|---|---|---|
| 1 | PK01 | `tests/review/package-canonical-budget.mjs`（段） | ①（exit 1。`assert(files.has('dist/servicenow/'+name+suffix))`：packに `review-composition-fake-io.*` があることを確かめる） | ①-保留（B-03） |
| 2 | PK03 | `tests/review/package-http-classification.mjs`（段） | ①（exit 1。「run stop must directly revoke upper time after ordinary source hook removal」） | ①-保留（B-03） |
| 3 | fixture | `tests/review/fixtures/compiled-private-composition-ack.mjs` | 使う段（PK01）の結果に入る。撤去したものを使う：`synthetic_io` | ①-保留（使う段と同じ） |
| 4 | fixture | `tests/review/fixtures/compiled-native-diagnostic-workflow.mjs` | 使う段（PK03）の結果に入る。撤去したものを使う：ND旧rootのdist | ①-保留（使う段と同じ） |
| 5 | fixture | `tests/review/fixtures/compiled-native-session-composition.mjs` | 使う段（PK03）の結果に入る。撤去したものを使う：ND旧rootのdist、`takeNativeStatusCompositionProbe` | ①-保留（使う段と同じ） |
| 6 | fixture | `tests/review/fixtures/compiled-native-status-diagnostic.mjs` | 使う段（PK03）の結果に入る。撤去したものを使う：ND旧rootのdist | ①-保留（使う段と同じ） |
| 7 | fixture | `tests/review/fixtures/compiled-release-time-handoff.mjs` | 使う段（PK03）の結果に入る。撤去したものを使う：`synthetic_io` | ①-保留（使う段と同じ） |
| 8 | fixture | `tests/review/fixtures/compiled-source-status-binding.mjs` | 使う段（PK03）の結果に入る。撤去したものを使う：SAのprobe、`takeStatusAcceptanceProbe` | ①-保留（使う段と同じ） |
| 9 | fixture | `tests/review/fixtures/native-control-preparation-model.mjs` | 使う試験（族4の `native-control-preparation.test.ts`）の結果に入る。`takeNativeStatusCompositionProbe` の名前を含む | ①-保留（族4と同じ） |
| 10 | fixture | `tests/review/fixtures/compiled-native-construction-recovery.mjs` | 動いていない（どこからも呼ばれない単独のcompiledの確かめ）。撤去した `dist/review/abort-scope-evidence-native-diagnostic.js` を読む（ソースを読んだ限り） | ①-保留（B-03。測っていない） |
| 11 | fixture | `tests/review/fixtures/compiled-native-control-preparation.mjs` | 動いていない（どこからも呼ばれない単独のcompiledの確かめ）。撤去した `dist/review/abort-scope-evidence-native-diagnostic.js` を読む（ソースを読んだ限り） | ①-保留（B-03。測っていない） |
| 12 | fixture | `tests/review/fixtures/compiled-native-join-execution-seed.mjs` | 動いていない（どこからも呼ばれない単独のcompiledの確かめ）。撤去した `dist/review/abort-scope-evidence-native-diagnostic.js` を読む（ソースを読んだ限り） | ①-保留（B-03。測っていない） |
| 13 | fixture | `tests/review/fixtures/compiled-native-join-execution-values.mjs` | 動いていない（どこからも呼ばれない単独のcompiledの確かめ）。撤去した `dist/review/abort-scope-evidence-native-diagnostic.js` を読む（ソースを読んだ限り） | ①-保留（B-03。測っていない） |
| 14 | fixture | `tests/review/fixtures/compiled-native-join-generation.mjs` | 動いていない（どこからも呼ばれない単独のcompiledの確かめ）。撤去した `dist/review/abort-scope-evidence-native-diagnostic.js` を読む（ソースを読んだ限り） | ①-保留（B-03。測っていない） |
| 15 | fixture | `tests/review/fixtures/compiled-native-join-handlers.mjs` | 動いていない（どこからも呼ばれない単独のcompiledの確かめ）。撤去した `dist/review/abort-scope-evidence-native-diagnostic.js` を読む（ソースを読んだ限り） | ①-保留（B-03。測っていない） |
| 16 | fixture | `tests/review/fixtures/compiled-native-join-live-state.mjs` | 動いていない（どこからも呼ばれない単独のcompiledの確かめ）。撤去した `dist/review/abort-scope-evidence-native-diagnostic.js` を読む（ソースを読んだ限り） | ①-保留（B-03。測っていない） |
| 17 | fixture | `tests/review/fixtures/compiled-native-join-precall.mjs` | 動いていない（どこからも呼ばれない単独のcompiledの確かめ）。撤去した `dist/review/abort-scope-evidence-native-diagnostic.js` を読む（ソースを読んだ限り） | ①-保留（B-03。測っていない） |
| 18 | fixture | `tests/review/fixtures/compiled-native-join-runtime-pin.mjs` | 動いていない（どこからも呼ばれない単独のcompiledの確かめ）。撤去した `dist/review/abort-scope-evidence-native-diagnostic.js` を読む（ソースを読んだ限り） | ①-保留（B-03。測っていない） |
| 19 | fixture | `tests/review/fixtures/compiled-native-join-scan-values.mjs` | 動いていない（どこからも呼ばれない単独のcompiledの確かめ）。撤去した `dist/review/abort-scope-evidence-native-diagnostic.js` を読む（ソースを読んだ限り） | ①-保留（B-03。測っていない） |
| 20 | fixture | `tests/review/fixtures/compiled-native-diagnostic-facts.mjs` | 動いていない（同上）。撤去したファイルは読まない（見込みの一覧には、残したhelperの名前の部分一致で入った） | ①-保留（B-03。測っていない） |
| 21 | fixture | `tests/review/fixtures/compiled-native-diagnostic-pure.mjs` | 動いていない（同上）。撤去したファイルは読まない（見込みの一覧には、残したhelperの名前の部分一致で入った） | ①-保留（B-03。測っていない） |

この承認で、B-03の中身、族5の最終的な処遇、12のcompiledの確かめを動かすこと、実装、AP02の撤去のmainへの取り込みは決まらない。

### 族5の進め方（2026-12-10承認）

2026-12-10、ユーザーが族5の進め方の判定表をおすすめ案で承認した。決まったのは、進め方だけである。処遇は、決めていない。判定表の材料は次のとおり。

- 上の論点1は、族5の全部を①-保留とし、B-03の別の承認で決めるとしている。上の論点2は、呼ばれない12について「動かしていないものを①とは書かない」としている。
- [B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§4は「FX03〜06はAP01〜05の承認後に最終切替する」としている。専用buildと独立した正解（同設計§8のBG03・BG04）は、承認されていない。
- 同じ日に、読むだけで、fixtureの数を突き合わせた（候補 `9ad7d6d` とmainの `tests/review/fixtures/` は、どちらも171個で、中身の違いはない）。上の表の19は、旧rootの `dist` を読む13、`synthetic_io` の2、SAのprobeの1、モデルの1、名前の部分一致で入った2である。[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)の「（18個）のうち、旧rootの `dist` を読む13個」と、上の「12のうち10」と、[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§4.2の8つと8つは、母数が違うだけで、食い違いはない。
- モデル（`-model.mjs`）は10個あり、上の表にあるのは1つだけである。joinのモデルの8つは、RV12の審査§4.2が「処遇は族5で決める」としている。`native-construction-recovery-model.mjs` は、差分設計§4.5の論点5（2026-12-08承認）が、#2・#3のモデルの直し方を「3つ目の引数と、通知の回数の確かめだけを外す。」と決めている。残して直す形である。族5の対象としての処遇は、どの文書にも書かれていない。
- 族4では、`native-control-preparation` の11件は①-移行、joinの文面の466件は①-削除（条件付き）に決まっている（族4の一覧）。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 範囲 | 案B。モデルの9つを足して、30にする（下の表）。撤去した名前を含まない、呼ばれないcompiledの確かめの33個は、足さない |
| 2 | 組の分け方 | 案B。3つの組に分ける。組ア（20）は、族4に連なるもので、モデルの10（上の表の9と、下の表の22〜30）と、旧rootの `dist` を読む呼ばれない10（上の表の10〜19）。組イ（2）は、撤去したファイルを読まない2（上の表の20・21）。組ウ（8）は、B-03の道のもので、PK01・PK03とFX01〜06（上の表の1〜8） |
| 3 | 組の順 | 案A。ア → イ → ウ |
| 4 | 組ごとの進め方 | 案A。RV12の審査§1の論点6と同じ。先に読むだけで照らし合わせ、チャットで報告し、判定表を出す |
| 5 | 処遇の区分と基準 | 案A。本書§2の3つの区分と、RV12の審査§1の論点2・3（①-削除には明示した差分を書く。認める基準は(a)か(b)）を、そのまま使う |
| 6 | 呼ばれない12の「測っていない」 | 案A。上の論点2のままとし、処遇の欄の「測っていない」を残す。動かすかどうかは、組ア・組イの判定表で決める |
| 7 | 組ウの扱い | 案A。読むだけの照らし合わせまで行い（3つの試験分離設計の今の状態と、候補での落ち方）、①-保留のまま、解く条件を書く |
| 8 | 件数の集計 | 案A。モデルとfixtureは、[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§15の772件に足さない。数は、本節にだけ書く |
| 9 | 置き場所 | 案A。本節の末尾に、日付のある追記と表を置く（承認した表は変えない）。組ウの条件は、B-03設計§8にも追記する |
| 10 | 族4のファイルの扱い（§7の論点4の前提がなくなった件） | 案A。別の判定表にし、組アの後に出す |

足した9つの対象（番号は、上の表の続き）：

| # | 種類 | 対象 | 使われ方 | 処遇 |
|---|---|---|---|---|
| 22 | モデル | `tests/review/fixtures/native-join-execution-seed-model.mjs` | 撤去した名前を含まない。同じ名前の試験（`native-join-*.test.ts`）と、同じ名前のcompiledの確かめと、ほかのjoinのモデルから読まれる | ①-保留（組ア） |
| 23 | モデル | `tests/review/fixtures/native-join-execution-values-model.mjs` | 撤去した名前を含まない。同じ名前の試験（`native-join-*.test.ts`）と、同じ名前のcompiledの確かめと、ほかのjoinのモデルから読まれる | ①-保留（組ア） |
| 24 | モデル | `tests/review/fixtures/native-join-generation-model.mjs` | 撤去した名前を含まない。同じ名前の試験（`native-join-*.test.ts`）と、同じ名前のcompiledの確かめと、ほかのjoinのモデルから読まれる | ①-保留（組ア） |
| 25 | モデル | `tests/review/fixtures/native-join-handlers-model.mjs` | 撤去した名前を含まない。同じ名前の試験（`native-join-*.test.ts`）と、同じ名前のcompiledの確かめと、ほかのjoinのモデルから読まれる | ①-保留（組ア） |
| 26 | モデル | `tests/review/fixtures/native-join-live-state-model.mjs` | 撤去した名前を含まない。同じ名前の試験（`native-join-*.test.ts`）と、同じ名前のcompiledの確かめと、ほかのjoinのモデルから読まれる | ①-保留（組ア） |
| 27 | モデル | `tests/review/fixtures/native-join-precall-model.mjs` | 撤去した名前を含まない。同じ名前の試験（`native-join-*.test.ts`）と、同じ名前のcompiledの確かめと、ほかのjoinのモデルから読まれる | ①-保留（組ア） |
| 28 | モデル | `tests/review/fixtures/native-join-runtime-pin-model.mjs` | 撤去した名前を含まない。同じ名前の試験（`native-join-*.test.ts`）と、同じ名前のcompiledの確かめと、ほかのjoinのモデルから読まれる | ①-保留（組ア） |
| 29 | モデル | `tests/review/fixtures/native-join-scan-values-model.mjs` | 撤去した名前を含まない。同じ名前の試験（`native-join-*.test.ts`）と、同じ名前のcompiledの確かめから読まれる（ほかのモデルからは読まれない） | ①-保留（組ア） |
| 30 | モデル | `tests/review/fixtures/native-construction-recovery-model.mjs` | 撤去した名前を含まない。`native-construction-recovery.test.ts` と `compiled-native-construction-recovery.mjs` から読まれる。直し方は、差分設計§4.5の論点5で決まっている | ①-保留（組ア） |

- 30の内訳は、組アが20、組イが2、組ウが8である。上の表の21の処遇の欄は、変えていない。
- 「読まれる」は、`tests`・`scripts`・`package.json` を、ファイルの名前の文字列で探した範囲である。名前を組み立てて読む所があるかは、見ていない。
- モデルどうしは、つながっている。`native-join-generation-model.mjs` は `native-control-preparation-model.mjs` をimportし、joinのモデルも互いにimportする。線の全部は、組アの照らし合わせで確かめる。
- 確かめていないこと：モデルごとに、①-移行に決まった試験が使うか。旧rootの `dist` を読む10が、LM03を読む形に替えられるか。試験とfixtureは、動かしていない。
- この承認で、30の対象の処遇、呼ばれない12を動かすこと、専用buildと独立した正解（BG03・BG04）、B-03設計§8の残りの3つのチェック、LM03の実装、EF-03C・D、AP02の取り込みの時期は、決まらない。

### 組ア：族4に連なる20（2026-12-10承認）

2026-12-10、ユーザーが組アの判定表をおすすめ案で承認した。材料は、読むだけの照らし合わせである（HEAD `ee02a62`。10個のモデルのimportの線、10個のcompiledの確かめの全文、使う3つの試験、族4の一覧の処遇、[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)§4.4・§4.5）。モデルもfixtureも、動かしていない。

- joinの16（モデルの8つと、`compiled-native-join-*.mjs` の8つ）が確かめるのは、JRの区画である。LM03には、JRの区画がない。使う試験は、①-削除（条件付き）の466件と、#213である。#213は、差分設計§4.5の論点6が「JRの文面の確かめを外し、入口の面の確かめだけにして、移す」と決めている。直した後は、モデルを使わなくなる見込みである（作業側の読み）。
- joinのモデルの8つは、互いにimportする。外へ出る線は、`native-join-generation-model.mjs` から `native-control-preparation-model.mjs` への1本だけで、逆向きの線はない。
- `native-control-preparation-model.mjs` は、移す11件（#11〜21）のファイルが読み、そのうち4件（#12・#13・#14・#21）がモデルを呼ぶ。差分設計§4.4のT3の行は、このモデルを「変えずに済む見込み」としている。
- `native-construction-recovery-model.mjs` は、移す6件（#1〜4・8・10）のファイルが読み、そのうち2件（#2・#3）がモデルを呼ぶ。直し方は、差分設計§4.5の論点5で決まっている。
- compiledの確かめの10は、旧rootの `dist` の `.js` をモデルに渡して、試験と同じ期待を見る。そのほかに、`dist` の `.d.ts` に内部の名前が出ていないことを見る。`.d.ts` の確かめは、試験の側にはない。`compiled-native-construction-recovery.mjs` には、`probeNativeStatusComposition` を使う部分もある（試験の側でprobeを使う#5〜7・9は、①-削除に決まっている）。
- compiledの確かめの10は、どこからも呼ばれず、`m1` で動いていない。候補には、読む先の旧rootの `dist` がない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | joinのモデル8つの処遇 | 案A。①-削除（条件付き）。根拠は、[RV12の審査](BEST_PRACTICE_RELEASE_AP01_RV12_GUARANTEE_REVIEW.md)§1の論点3の基準(b)で、466件と同じ |
| 2 | joinのcompiledの確かめ8つの処遇 | 案A。①-削除（条件付き。測っていない）。根拠は、同じ基準(b) |
| 3 | 論点1・2の条件 | 案A。(i) 外すのは、旧rootを撤去する時と同時にする。(ii) BG02を再開するときは、この処遇を見直す。(iii) 旧rootがmainにある間は、変えない。(iv) #213を直した後に、モデルを使う所が残らないことを、実装の段で確かめる。残れば、そのモデルは外さない |
| 4 | control-preparationのモデルの処遇 | 案A。①-移行（使う11件と同じ。変えずに残す見込み） |
| 5 | construction-recoveryのモデルの処遇 | 案A。①-移行（使う#1〜4・8・10と同じ。差分設計§4.5の論点5のとおりに直す） |
| 6 | compiledの確かめ2つ（control-preparation・construction-recovery）の処遇 | 案A。①-保留のままとする。解く条件は、専用buildと、compiledの確かめを動かす入口が決まること（[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§8のBG04） |
| 7 | `.d.ts` の確かめの行き先 | 案A。論点6と一緒に、専用buildを決めるときに決める。LM03のexportが2つの入口だけであることの確かめに使えることを、材料として書く |
| 8 | 「測っていない」の書き方 | 案A。compiledの確かめの10の処遇の欄に「測っていない」を残す。動かさない |
| 9 | 明示した差分（論点1・2） | 案A。RV12の審査§4.2の論点3の差分に、compiledの出力についての同じ確かめを足して書く（下の箇条） |
| 10 | 件数の集計と書き写す先 | 案A。進め方の論点8・9のとおり。772件には足さない。本節の末尾に置き、上の21の表の処遇の欄は変えない。RV12の審査§4.2に、日付のある追記を足す |

組アの20の処遇（番号は、上の2つの表の番号。ファイルは `tests/review/fixtures/` にある）：

| # | 種類 | 対象 | 使う試験 | 処遇（2026-12-10） |
|---|---|---|---|---|
| 9 | モデル | `native-control-preparation-model.mjs` | `native-control-preparation.test.ts` の#12・#13・#14・#21（①-移行） | ①-移行（使う試験と同じ。変えずに残す見込み） |
| 10 | compiledの確かめ | `compiled-native-construction-recovery.mjs` | 呼ばれない | ①-保留（測っていない。解く条件は論点6） |
| 11 | compiledの確かめ | `compiled-native-control-preparation.mjs` | 呼ばれない | ①-保留（測っていない。解く条件は論点6） |
| 12 | compiledの確かめ | `compiled-native-join-execution-seed.mjs` | 呼ばれない | ①-削除（条件付き。測っていない） |
| 13 | compiledの確かめ | `compiled-native-join-execution-values.mjs` | 呼ばれない | ①-削除（条件付き。測っていない） |
| 14 | compiledの確かめ | `compiled-native-join-generation.mjs` | 呼ばれない | ①-削除（条件付き。測っていない） |
| 15 | compiledの確かめ | `compiled-native-join-handlers.mjs` | 呼ばれない | ①-削除（条件付き。測っていない） |
| 16 | compiledの確かめ | `compiled-native-join-live-state.mjs` | 呼ばれない | ①-削除（条件付き。測っていない） |
| 17 | compiledの確かめ | `compiled-native-join-precall.mjs` | 呼ばれない | ①-削除（条件付き。測っていない） |
| 18 | compiledの確かめ | `compiled-native-join-runtime-pin.mjs` | 呼ばれない | ①-削除（条件付き。測っていない） |
| 19 | compiledの確かめ | `compiled-native-join-scan-values.mjs` | 呼ばれない | ①-削除（条件付き。測っていない） |
| 22 | モデル | `native-join-execution-seed-model.mjs` | joinの文面の試験（①-削除（条件付き）） | ①-削除（条件付き） |
| 23 | モデル | `native-join-execution-values-model.mjs` | joinの文面の試験（①-削除（条件付き）） | ①-削除（条件付き） |
| 24 | モデル | `native-join-generation-model.mjs` | joinの文面の試験（①-削除（条件付き））と、#213（直した後は使わない見込み） | ①-削除（条件付き） |
| 25 | モデル | `native-join-handlers-model.mjs` | joinの文面の試験（①-削除（条件付き）） | ①-削除（条件付き） |
| 26 | モデル | `native-join-live-state-model.mjs` | joinの文面の試験（①-削除（条件付き）） | ①-削除（条件付き） |
| 27 | モデル | `native-join-precall-model.mjs` | joinの文面の試験（①-削除（条件付き）） | ①-削除（条件付き） |
| 28 | モデル | `native-join-runtime-pin-model.mjs` | joinの文面の試験（①-削除（条件付き）） | ①-削除（条件付き） |
| 29 | モデル | `native-join-scan-values-model.mjs` | joinの文面の試験（①-削除（条件付き）） | ①-削除（条件付き） |
| 30 | モデル | `native-construction-recovery-model.mjs` | `native-construction-recovery.test.ts` の#2・#3（①-移行） | ①-移行（使う試験と同じ。差分設計§4.5の論点5のとおりに直す） |

- 数は、①-削除（条件付き）が16、①-移行が2、①-保留のままが2で、計20である。上の21の表と、足した9つの表の処遇の欄は、承認した時の記録として、変えていない。今の処遇は、この表による。
- 論点4・5の「使う11件と同じ」「使う#1〜4・8・10と同じ」は、判定表の文のままである。モデルを呼ぶ件は、そのうちの4件（#12・#13・#14・#21）と2件（#2・#3）で、ほかの件は、モデルを呼ばない。モデルを呼ぶ件は、どれも①-移行なので、処遇は変わらない。
- 明示した差分（論点9）：失う保証は、RV12の審査§4.2の論点3が書くJoinRuntimeの準備のコードについての確かめのうち、モデルを通して行うものの全部と、compiledの出力（旧rootの `dist` の `.js` と `.d.ts`）についての同じ確かめである。compiledの出力についての確かめは、`m1` では測っていない。失ってよい理由は、RV12の審査§4.2の論点3と同じである（コードがworkflowから呼ばれず、コード自体が旧rootと一緒になくなる）。
- ①-移行の2つは、モデルで、試験の件ではない。本書§2の①-移行の要件（「置き換えた試験が候補で合格し、固定した変異で意図どおりに失敗すること」）は、使う試験の側で示す。
- 論点7の材料：compiledの確かめは、どれも、最後に `.d.ts` を読み、内部の名前が出ていないことを見る。LM03のexportは2つの入口だけと決まっているので（差分設計§4.6）、同じ形の確かめは、LM03でも意味がある。置き場所と動かす段は、決めていない。
- 確かめていないこと：#213を直した後に、モデルを使う所が残らないか（直した文面は、まだない）。`.ts` をその場で変換した文面と、`dist` の `.js` とで、モデルの結果が変わりうるか。compiledの確かめの10が、以前、手でどう動かされたか。
- この承認で、組イ・組ウの処遇、族4のファイルの扱い、専用buildと動かす入口（BG03・BG04）、`.d.ts` の確かめの置き場所、モデルとfixtureを動かすこと、実装は、決まらない。ソース、試験、fixture、期待値は、変えていない。

2026-12-10の追記（12件目）：論点3の条件(iv)（「#213を直した後に、モデルを使う所が残らないことを、実装の段で確かめる」）に関わる所が、もう1つある。`native-join-generation.test.ts` の、族4の一覧にない12件目の試験は、`native-join-generation-model.mjs` から `end` という名前を使う。この試験が残ると、モデルを使う所が残る。12件目の処遇は、決めていない（§7の末尾の「ファイルの扱い」の段落の論点4。2026-12-10承認）。上の表と箇条は、変えていない。

### 組イ：撤去したファイルを読まない2（2026-12-10承認）

2026-12-10、ユーザーが組イの判定表をおすすめ案で承認した。材料は、読むだけの照らし合わせである（HEAD `22a8fe2`。2つのcompiledの確かめの全文、3つの補助、読む先の `dist` のもとになるソース3つ、族4の一覧、[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§4・§10）。fixtureは、動かしていない。

- `compiled-native-diagnostic-facts.mjs`（23行）は、`dist` の `abort-scope-evidence-native-diagnostic-facts.js` を読む。`compiled-native-diagnostic-pure.mjs`（59行）は、`dist` の `abort-scope-evidence-native-diagnostic-state.js` と `abort-scope-evidence-native-diagnostic-pure-fixture.js` を読む。
- もとのソース3つは、候補 `9ad7d6d` にあり、mainとの違いは0である。3つのimportは、旧rootに届かない。2つのfixtureは、旧rootを読まない。上の21の表も、この2つを「撤去したファイルは読まない（見込みの一覧には、残したhelperの名前の部分一致で入った）」としている。
- 補助は3つ（`native-diagnostic-facts-oracle.mjs`・`native-diagnostic-facts-audit.mjs`・`native-diagnostic-pure-oracle.mjs`）で、撤去した名前を含まない。`native-diagnostic-facts.test.ts` と `native-diagnostic-pure.test.ts` も使う。
- 対になる試験は、族4の一覧に、`native-diagnostic-pure` の1行（#30。旧rootのexportの面で、①-削除）しかない。`native-diagnostic-facts` の行は、ない。
- B-03設計§10は、`compiled-native-diagnostic-pure.mjs` を、BG01で足した新しいcompiledの確かめとして書いている。
- 2つは、どこからも呼ばれず、`m1` で動いていない。
- 先例：族1のED05・ED07は、候補でも合格していた（③）ので、「変えない（切替の範囲の外）」とした（§4）。ED05・ED07には測った結果があり、この2つにはない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 2つの処遇 | 案A。「変えない（切替の範囲の外。測っていない）」とする。①とも③とも書かない |
| 2 | 根拠の書き方 | 案A。読んだ範囲を書く（読む先のソース3つが候補にあり、違いが0である。旧rootを読まない。補助に撤去した名前がない）。合格するとは書かない |
| 3 | 候補で動かすか | 案A。動かさない。「測っていない」を残す |
| 4 | 動かす入口 | 案A。組アで①-保留のまま残した2つと一緒に、専用build（B-03設計§8のBG04）を決めるときに決める。この2つは、U側のcompiledの確かめの材料として書く |
| 5 | 条件 | 案A。専用buildを決めるときに、候補のbuildで、読む先の `.js` が `dist` に出ることを確かめる。出なければ、処遇を見直す |
| 6 | PK03が名前を持つ理由 | 案A。組ウの照らし合わせで見る。結果が論点1に効くなら、組ウの判定表で見直す |
| 7 | 補助の3つの扱い | 案A。族5の対象に足さない。変えないものとして、材料に書くだけにする |
| 8 | 置き場所と数 | 案A。本節の末尾に置く。上の21の表の欄は変えず、今の処遇は下の表による。772件には足さない |

組イの2つの処遇（番号は、上の21の表の番号。ファイルは `tests/review/fixtures/` にある）：

| # | 種類 | 対象 | 読む先 | 処遇（2026-12-10） |
|---|---|---|---|---|
| 20 | compiledの確かめ | `compiled-native-diagnostic-facts.mjs` | 候補に残る `dist` の1つ | 変えない（切替の範囲の外。測っていない。条件は論点5） |
| 21 | compiledの確かめ | `compiled-native-diagnostic-pure.mjs` | 候補に残る `dist` の2つ | 変えない（切替の範囲の外。測っていない。条件は論点5） |

- 族5の30の今の処遇は、①-削除（条件付き）が16、①-移行が2、変えないが2、①-保留のままが10（組アの2つと、組ウの8つ）である。
- 「変えない」の根拠は、読んだ範囲だけである。候補で合格することは、確かめていない。
- 確かめていないこと：候補のbuildで、3つの `.js` が `dist` に出るか（buildの設定は、読んでいない）。候補で動かして合格するか。PK03（`package-http-classification.mjs`）が、3つのmoduleの名前を、何のために持つか。
- この承認で、組ウの処遇、族4のファイルの扱い、専用buildと動かす入口（BG03・BG04）、fixtureを動かすこと、実装は、決まらない。ソース、試験、fixture、期待値は、変えていない。

### 組ウ：B-03の道の8（2026-12-10承認）

2026-12-10、ユーザーが組ウの判定表をおすすめ案で承認した。決まったのは、8つを①-保留のままとすることと、解く条件の書き方である。処遇は、決めていない。材料は、読むだけの照らし合わせである（HEAD `3a7e1f0`。PK01・PK03と6つのfixtureの全文、候補 `9ad7d6d` に残るソースと名前、3つの試験分離設計のStatusと§4、[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§4、[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§7・§9、[NS06](BEST_PRACTICE_RELEASE_AP01_NS06_TIME_HANDOFF_GUARANTEE_REVIEW.md)、本書§5）。スクリプトもfixtureも、動かしていない。

- 上の進め方の論点7は、組ウを「①-保留のまま、解く条件を書く」とし、論点9は「組ウの条件は、B-03設計§8にも追記する」としている。
- 候補での落ち方（読んだ範囲）：
  - PK01（`package-canonical-budget.mjs`、23行）は、10行目で、packに `review-composition-fake-io` の4つのファイルがあることを求める。候補には、そのソースがない。FX05を動かす22行目までは、届かない。
  - PK03（`package-http-classification.mjs`、381行）は、298行目で、`BoundedReadSession` の `stop` が `#clearReleaseComparison` を呼ぶことを、構文の木で求める。候補の `bounded-read.ts` には、この名前がない。fixtureを動かす344〜380行目までは、届かない。
  - FX05は、`synthetic_io` を渡す。FX01・FX02・FX03は、旧rootの `dist` を読む。FX03は、`takeNativeStatusCompositionProbe` も使う。FX04は、SAのprobeの `dist` と `takeStatusAcceptanceProbe` を使う。どれも、候補にない。
  - FX06は、前半（`createReleaseTimeHandoff` の値の確かめ）が、候補に残るmoduleを読み、後半が、`synthetic_io` を使う。
  - PK01とPK03の中身は、mainと候補で同じである。
- 決まっていること：ED02・ED03・ED06は、非提供として2026-11-27に確定した（個別承認票§9）。U2（旧時刻の引渡し・取消）は、非提供として2026-12-02に確定した（NS06§10）。試験の側の処遇は、決まっている（本書§5〜§7、族4の一覧）。
- 決まっていないこと：
  - 3つの試験分離設計は、どれも、旧試験の変更・撤去・移行を未承認としている（[PK01／FX05](BEST_PRACTICE_RELEASE_AP05_PK01_FX05_VERIFICATION_SPLIT_DESIGN.md)、[PK02／FX03・04](BEST_PRACTICE_RELEASE_AP05_PK02_FX03_FX04_VERIFICATION_SPLIT_DESIGN.md)、[PK03／FX06](BEST_PRACTICE_RELEASE_AP05_PK03_FX06_VERIFICATION_SPLIT_DESIGN.md)のStatus）。
  - PK02／FX03・04の設計§4は、AP01・04の保証差とAP05の切替・旧試験の処遇が未承認の間は「旧期待値・試験・梱包設定を維持する」としている。PK03／FX06の設計§4も、同じ向きである。
  - B-03設計§4は、「FX03〜06はAP01〜05の承認後に最終切替する」としている。
  - U3（fake I/Oの同梱）の確定の記録は、探した範囲（個別承認票、NS02、PK01／FX05の設計、AP01詳細、保証回復レビュー、本書）では、見つからない。PK01／FX05の設計§6は、「処遇の確定は、項目1の証拠が揃った後の個別再審査で行う」としている。
  - 専用buildと独立した正解（B-03設計§8のBG03・BG04）は、承認されていない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 8つの処遇 | 案A。8つとも①-保留のままとし、対象ごとに解く条件を書く |
| 2 | 解く条件の書き方 | 案A。対象ごとの表にする（下の表）。条件は、すでにある決まりから拾い、新しい条件は作らない |
| 3 | U3の確定 | 案A。この票では決めない。確定の記録が見つからないことを書き、PK01・FX05の解く条件に入れる。確定の票は、別に出す |
| 4 | PK01の10行目とPK03の298行目の期待 | 案A。この票では変えない。期待を変える承認を、解く条件に入れる |
| 5 | PK03の298行目より後ろの確かめ | 案A。材料として書く（下の箇条）。扱いは、PK03の切替の票で決める |
| 6 | FX06の前半と後半 | 案A。分けられる形であることを、材料として書く。分けるかどうかは、PK03／FX06の設計の切替の票で決める |
| 7 | FX01・FX02 | 案A。解く条件を、LM03の実装、独立した正解、専用buildとする。FX01の、exportが4つという期待が、LM03では2つになることを、材料として書く |
| 8 | 組イの論点6（PK03が名前を持つ理由） | 案A。答えを書く（下の箇条）。組イの「変えない」は、変わらない |
| 9 | PK02とPK03の名前の違い | 案A。材料に書き留める（下の箇条）。文書は直さない |
| 10 | 置き場所 | 案A。本節の末尾に置く。B-03設計§8に、日付のある追記で、解く条件の表への参照と、4つのcompiledの確かめ（組アの2つ、組イの2つ）を専用buildで扱うことを書く。B-03設計の表とチェックは変えない |

組ウの8つの解く条件（番号は、上の21の表の番号。処遇は、8つとも①-保留のままである）：

| # | 対象 | 解く条件（すでにある決まりから） |
|---|---|---|
| 1 | PK01（`package-canonical-budget.mjs`） | U3の確定。10行目の期待を変える承認（PK01／FX05の設計の切替）。子processの終了確認と時間枠、梱包と設定の変更の承認（同設計§4） |
| 2 | PK03（`package-http-classification.mjs`） | 298行目の期待を変える承認（PK03／FX06の設計の切替）。298行目より後ろの確かめの扱い |
| 3 | FX05（`compiled-private-composition-ack.mjs`） | U3の確定。行き先（Dの別のfixture）と、動かす入口（専用build） |
| 4 | FX02（`compiled-native-diagnostic-workflow.mjs`） | LM03の実装。独立した正解（BG03）。専用build（BG04） |
| 5 | FX03（`compiled-native-session-composition.mjs`） | PK02／FX03・04の設計の切替の承認。Dの行き先と入口（専用build） |
| 6 | FX01（`compiled-native-status-diagnostic.mjs`） | 専用build。exportの面の期待の改め方 |
| 7 | FX06（`compiled-release-time-handoff.mjs`） | PK03／FX06の設計の切替の承認（前半と後半の扱いを含む） |
| 8 | FX04（`compiled-source-status-binding.mjs`） | PK02／FX03・04の設計の切替の承認。Dの行き先と入口（専用build） |

- 8つに共通の条件は、B-03設計§4の順番（AP01〜05の承認の後）と、B-03設計§8の残りの3つのチェックである。
- 族5の30の今の処遇は、①-削除（条件付き）が16、①-移行が2、変えないが2、①-保留のままが10（組アの2つと、組ウの8つ）で、この承認では変わらない。
- 論点5の材料：PK03は、298行目より後ろに、候補でも要る確かめを持つ。開発用のmoduleの12個の名前がpackに入らないこと（334行目と343行目）、値のkernelがpackに入ること、25個のfixtureの実行（344〜380行目）である。25個のうち、族5に入るのは5つ（FX01〜04とFX06）で、残りの20個も、候補では、298行目で止まるために動かない。
- 論点8の答え：PK03が持つ12個の名前のうち、組イの2つが読む3つのmoduleの名前は、packに入らないことの確かめに使われている。組イの2つが読むのは、リポジトリの `dist` で、packではない。組イの「変えない」の根拠は、変わらない。
- 論点9の材料：`package-http-classification.mjs` を、[friend試験の保証レビュー](BEST_PRACTICE_RELEASE_FRIEND_TEST_GUARANTEE_REVIEW.md)§4はPK02と呼び、`compiled-release-time-handoff.mjs` をPK03と呼ぶ。本書と個別承認票は、同じスクリプトをPK03と呼ぶ。対象は同じで、名前だけが違う。本書は、本節の初めの呼び方（PK03）を使う。
- 論点7の材料：FX01は、旧rootのexportが4つであることを見る。LM03のexportは、2つの入口だけと決まっている（[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)§4.6）。族4の#636（①-移行）と、同じ形の改め方になる。
- 確かめていないこと：「落ちる所」は、読んだ範囲である。PK01とPK03は `m1` で①（exit 1）と記録されているが、今回は動かしていない。3つの試験分離設計は、Statusと§4だけを読んだ。U3の確定の記録は、HDDにある記録の側では探していない。
- この承認で、8つの処遇、U3の確定、期待の変更、3つの試験分離設計の切替、専用buildと独立した正解（BG03・BG04）、族4のファイルの扱い、fixtureを動かすこと、実装は、決まらない。ソース、試験、fixture、期待値は、変えていない。

2026-12-10の追記（U3の確定）：上の表のPK01（1）とFX05（3）の解く条件のうち、U3の確定は、同じ日に済んだ（[PK01／FX05の試験分離設計](BEST_PRACTICE_RELEASE_AP05_PK01_FX05_VERIFICATION_SPLIT_DESIGN.md)§7。2026-12-10承認。非提供として確定）。上の材料の「U3（fake I/Oの同梱）の確定の記録は、…見つからない」は、書いた時点のことである。PK01とFX05の処遇は、①-保留のままで、ほかの解く条件（10行目の期待を変える承認、行き先と動かす入口など）は、残っている。上の表と箇条は、変えていない。

### 3つの試験分離設計の切替の形（2026-12-10承認）

2026-12-10、ユーザーが3つの試験分離設計の切替の判定表をおすすめ案で承認した。決まったのは、切替の形（方針）と、実装の前に揃える条件である。切替の実施は、決めていない。候補の木は、変えていない。材料は、読むだけの照らし合わせである（HEAD `78cc696`。3つの試験分離設計の§1〜§4、PK01・PK03の本文、`tests/candidate/` の検査器の先頭の説明、`package.json` の `scripts` とCIの設定、本書§2と上の「組ウ」の項）。スクリプトもfixtureも、動かしていない。

- 切替の前に要るもの（3つの設計の§4）：
  - [PK01／FX05](BEST_PRACTICE_RELEASE_AP05_PK01_FX05_VERIFICATION_SPLIT_DESIGN.md)は、対象のrevision、もとのassertion、候補のmanifestと正負の試験、残差の持ち主、AP01・AP04の判断、AP05の試験の処遇と承認を、同じ票に結ぶとしている。子processの終了と時間枠、梱包と設定の変更は、別の承認である。「旧期待値を反転・skipする」ことは、不可としている。
  - [PK03／FX06](BEST_PRACTICE_RELEASE_AP05_PK03_FX06_VERIFICATION_SPLIT_DESIGN.md)は、AP01・AP04、AP05、B-03（隔離・終了確認）の判定までは、旧試験と今の梱包の条件を保ち、「配布物の不在を根拠に旧試験を削除しない」としている。
  - [PK02／FX03・04](BEST_PRACTICE_RELEASE_AP05_PK02_FX03_FX04_VERIFICATION_SPLIT_DESIGN.md)は、AP01・04の保証差とAP05の切替・旧試験の処遇が未承認の間は「旧期待値・試験・梱包設定を維持する」としている。
- 4つの区分の今：Hは、固定版の経路 `32a24ae` に残っている。PとNは、候補検証のslotになっていて、`f1` で合格と検出が記録されている（G03§25・§26）。Dは、作っていない。
- PK01とPK03は、`package.json` の `test`・`prepublishOnly` と、CIの設定からは、呼ばれない。呼ばれるのは、`package-worker.mjs`（PK04）だけである。
- 候補の検査器（`tests/candidate/`）は、mainにあり、候補 `9ad7d6d` の木には、ない。PとNは、候補を外から見る形である。
- PK01（23行）の、fixtureを動かす行は、14・18・21・22行目である。22行目が、FX05である。10行目は、`review-canonical-budget`・`review-canonical-bootstrap-budget`・`review-composition-fake-io` の3つの名前について、4つずつのファイルを求める。
- PK03の、族5のfixtureを動かす行は、351行目（FX04）、352行目（FX01）、353行目（FX02）、354行目（FX03）、361行目（FX06）である。
- PK03の298行目より後ろ：299〜333行目は、sessionの宣言に私有の名前が出ないこと、値kernelの6つのmodule・source値kernel・construction kernelがpackに入ることと、その中身の静的な確かめである。334〜343行目は、開発用の12個の名前、`tests/`、開発用の文字列が、packに入らないことの確かめである。
- 候補の検査器のSL21は、`tests/` と、`dist/review/abort-scope-evidence` で始まるファイルが、payloadにないことを見る。12個の名前は、どれもこの接頭辞である。336〜343行目の、中身の文字列の確かめに当たる検査は、読んだ範囲では、見つかっていない。
- 処遇の区分（本書§2）は、①-移行、①-削除、①-保留の3つである。「直して残す」に当たる区分は、ない。
- 根拠になる確定は、U3（2026-12-10）、U2（2026-12-02）、ED02・ED03・ED06（2026-11-27）である。どれも、旧保証を提供しないことの確定で、試験の切替ではない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | この票で決める範囲 | 案A。切替の形（方針）と、実装の前に揃える条件だけを決める。候補の木は、変えない |
| 2 | PK01の形 | 案A。直して残す。10行目の名前の一覧から `review-composition-fake-io` を外し、22行目（FX05の実行）を外す。期待は外すだけで、反転はしない |
| 3 | PK03の298行目 | 案A。外す。不在は、候補の検査器（SL20）が外から見る |
| 4 | PK03の299〜343行目 | 案A。残す。実装の前に、候補で通るかを、読むだけで1行ずつ照らし合わせる |
| 5 | FX03・FX04の実行の行（PK03の354・351行目） | 案A。外す。fixtureの処遇は、①-保留のままとする |
| 6 | FX01・FX02の実行の行（PK03の352・353行目） | 案A。外すのは、LM03の実装と、専用buildの入口ができる段と、同じにする |
| 7 | FX06の前半と後半 | 案A。分ける。前半（値の確かめ）を残し、後半（`synthetic_io`）を外す。もとのassertionとの対応を書く |
| 8 | FX05（PK01の22行目を外した後） | 案A。①-保留のままとする。行き先は、専用buildの票で扱う |
| 9 | D（開発側の補完） | 案A。切替の条件にしない。残差として書き、専用buildの票で扱う |
| 10 | 子processの時間枠と終了確認 | 案A。この切替では、足さない。B-03の票で判定し、その判定を、実装の条件に入れる |
| 11 | 「同じ票に結ぶ」もののうち、未確認の2つ | 案A。実装の前に、読むだけの照らし合わせを2つ行う（AP04の判断、PK02／FX03・04の設計の行ごとの対応表） |
| 12 | PK01・PK03の処遇の欄 | 案A。①-保留のままとする。形が決まったことを、追記で書く。新しい区分は、作らない |
| 13 | 置き場所 | 案A。本節の末尾に置く。3つの試験分離設計と、B-03設計§8に、日付のある追記を足す。承認した表とチェックは、変えない |

対象ごとの切替の形（番号は、上の21の表の番号。処遇は、8つとも①-保留のままである）：

| # | 対象 | 切替の形 | 根拠 |
|---|---|---|---|
| 1 | PK01 | 直して残す。10行目から `review-composition-fake-io` を外す。22行目を外す | U3の確定（PK01／FX05の設計§7） |
| 2 | PK03 | 直して残す。298行目を外す。299〜343行目は残す。351・354行目を外す。352・353行目は、LM03の実装と専用buildの入口の段で外す。361行目は、FX06の前半だけを動かす形にする | U2の確定（NS06§10）。351・354行目は、5と8の行の根拠による |
| 3 | FX05 | PK01からは、動かさない。本体は、そのまま | U3の確定 |
| 4 | FX02 | PK03から外すのは、LM03の実装と専用buildの入口の段。本体は、そのまま | 非提供ではなく、行き先がある（B-03設計§4のFX02の行。LM03） |
| 5 | FX03 | PK03から外す。本体は、そのまま | 取得口の部分は、ED03の確定。正常と故障の部分は、RV06・RV08の票との照らし合わせが要る（下の箇条） |
| 6 | FX01 | FX02と同じ | 非提供ではなく、行き先がある（B-03設計§4のFX01の行。LM02） |
| 7 | FX06 | 前半と後半に分ける。前半を残し、後半を外す | U2の確定 |
| 8 | FX04 | PK03から外す。本体は、そのまま | 取得口の部分は、ED02の確定。正常と拒否の部分は、RV06・RV08の票との照らし合わせが要る（下の箇条） |

- 実装の前に揃える条件：(1) B-03の隔離・終了確認の判定（論点1・10）。(2) PK03の299〜343行目の照らし合わせ（論点4）。(3) AP04の判断の照らし合わせと、PK02／FX03・04の設計の行ごとの対応表（論点11）。(4) FX06を分けるときの、もとのassertionとの対応（論点7）。(5) FX01・FX02については、LM03の実装と、専用buildの入口（論点6）。(6) FX03・FX04については、RV06・RV08の票が、2つのfixtureの正常・拒否・故障の部分を受けているかの、読むだけの照らし合わせ（論点5。下の箇条）。
- FX03・FX04の根拠の範囲：2つのfixtureが見るものは、ED02・ED03の範囲より広い。PK02／FX03・04の設計§1では、FX04は、PKF2-H01（SAの正常）とPKF2-H02（SAの拒否と取得口）で、FX03は、PKF2-H03（NDの正常）とPKF2-H04（NDの故障と取得口）である。個別承認票§3のED02の票は、対象を「旧SA取得・登録・runnerと再取得拒否の保証に限り」としていて、ED03の票も、取得の経路と再取得の拒否に限っている。ED02・ED03が受けるのは、取得口の部分だけである。[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§4のFX03の行は、「旧same_core／same_source／外側closeの実class保証はRV06／08・AP01に未承認の残差として保持」としている。RV06・RV08の処遇は、その後に決まっている（NS01§9・§10・§12）が、その票が、2つのfixtureのcompiledの保証を受けているかは、確かめていない。承認した論点5（外す）は、変えていない。実行の行を外すのは、この照らし合わせの後である。
- 上の「組ウ」の表の解く条件は、変えていない。PK01の「10行目の期待を変える承認」、PK03の「298行目の期待を変える承認」と「298行目より後ろの確かめの扱い」、FX03・FX04・FX06の「設計の切替の承認」は、この承認で、形が決まった。実施の承認は、残っている。
- 確かめていないこと：PK03の299〜343行目が、候補で通るか。PK03が動かすfixtureのうち、族5の外のものが、候補で通るか。AP04の判断が、3つの設計の対象について揃っているか。slotが、設計のPとNの行を1行ずつ満たすか（検査器の本文は、読んでいない）。FX06を分けたときに、前半が、単独で通るか。RV06・RV08の票が、FX03・FX04の保証を受けているか。FX01の行き先が、LM02とLM03のどちらに結ばれるか（上の表の6の行は、形の欄がLM03の段で、根拠の欄がLM02である。B-03設計§4のFX01の行は「UのLM02へ追加併存」とし、上の「組ウ」の項の論点7の材料は、FX01のexportの期待を、LM03の2つの入口に結んでいる。この関係は、整理していない。承認した論点6は、変えていない）。
- この承認で、切替の実施、候補の木の変更、8つの処遇の決め直し、Dの行き先、専用buildと独立した正解（BG03・BG04）、B-03の隔離・終了確認、族5の外のfixtureの扱い、fixtureを動かすこと、実装は、決まらない。ソース、試験、fixture、期待値は、変えていない。

2026-12-11の追記（RV06・RV08の票と、FX03・FX04）：2026-12-11、ユーザーがRV06・RV08とFX03・FX04の判定表をおすすめ案で承認した。上の条件(6)の照らし合わせの結果と、その扱いを決めた。実行の行を外すことの実施は、決めていない。候補の木は、変えていない。材料は、読むだけの照らし合わせである（HEAD `a4b01c8`。[NS01](BEST_PRACTICE_RELEASE_AP01_NS01_BINDING_GUARANTEE_REVIEW.md)§1・§5・§8〜§10、2つのfixtureの全文、もとの試験の名前と入力、PK02／FX03・04の設計§1〜§3、候補の検査器のうち401・403・404を使う所、上の「組ア」の項、[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§4）。何も動かしていない。

- 票の対象：NS01§8〜§10の72件は、sourceの試験（SA・SAB・ND・NDB）である。2つのfixtureは、一覧にない。NS01§5は、compiledの対照を、B-03の「別gateへ残す」としている。
- B-03設計§4：FX03の行の「旧same_core／same_source／外側closeの実class保証はRV06／08・AP01に未承認の残差として保持」は、RV06・RV08の票（2026-12-02）より前の文である。FX03・FX04の移行先の案は、Dと、Pの入口不在の対照に分ける形である。Pの入口不在は、候補の検査器のSL18・SL19にある。Dは、作っていない。表の下の文は、旧fixtureのskip・削除と、「失ったassertionを成功数から省略すること」を禁止している。
- 先例：上の「組ア」の項は、joinのcompiledの確かめ8つを、使う試験と同じ基準で①-削除（条件付き。測っていない）とし、論点9で、compiledの出力についての同じ確かめを失うことを、明示した差分として書いている。行き先のある2つは、①-保留のままで、専用buildの票に回している。
- 候補の `dist` での、通常の動きの確かめ：読んだ範囲では、SL12の403の1か所だけである。404と401は、見つかっていない。mainのcompiledのfixtureにも、通常経路の401・403・404を見るものは、見つかっていない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 条件(6)の結論 | 案A。動きの面は、満たしたとする。compiledの層は、別の論点として書く |
| 2 | 閉じたlaneだけの部分（SA-01・SA-05・ND-02に当たる所）の、compiledの層 | 案A。同じ受け入れで外せるとし、失う確かめを、明示した差分として書く（下の箇条） |
| 3 | 条件付きの部分（ND-03〜07に当たる所）の、compiledの層 | 案C。外すが、残差として書き、行き先の候補を、専用buildの票に載せる（下の箇条） |
| 4 | 実行の行を外す時期 | 案A。族3・族4とRV12の、条件付きの確かめ（根拠の試験が、候補で合格すること）と同じ段にし、確かめの後に外す |
| 5 | 失う確かめの書き方 | 案A。fixtureの部分ごとに、当たる旧caseと処遇を表にして、記録に残す（下の表） |
| 6 | 突き合わせの粒度 | 案A。名前と入力での突き合わせであることを書き、確かめ1つずつの照合は、実装の段で行う |
| 7 | fixtureの処遇 | 案A。①-保留のままとする（上の論点5のとおり） |
| 8 | B-03設計§4のFX03の行の「未承認の残差」 | 案A。行は変えず、B-03設計§8に、日付のある追記で、RV06・RV08の票が決まったことを書く |
| 9 | NS01 | 案A。変えない |
| 10 | 置き場所 | 案A。本項の後ろに、日付のある追記と表を置く。PK02／FX03・04の設計§6と、B-03設計§8に、追記を足す。承認した表は、変えない |

fixtureの部分と、当たる旧caseと、票の処遇（突き合わせは、名前と入力による。作業側の読みである）：

| fixture | 部分 | 設計の行 | 当たる旧case | 票の処遇 |
|---|---|---|---|---|
| FX04 | 403・`cancelled` の正常（閉じたgateの受理、消費1、close前の受理、fallbackとPermitなし、会計、fetch 0） | PKF2-H01 | SA-01 | ①-削除（NS01§9） |
| FX04 | 404・`unconfirmed` の拒否 | PKF2-H02の前半 | SA-05 | ①-削除（NS01§9） |
| FX04 | classに名前がないことと、再取得の拒否 | PKF2-H02の後半 | SA-26 | ED02の確定（個別承認票§9） |
| FX03 | 403・404と、本文あり・なしの、4つの形の正常（Permitなし、会計、消費1） | PKF2-H03 | ND-03〜06 | ①-削除（条件付き。NS01§10）。RV12の部分も、①-削除（条件付き。RV12の審査§4.8） |
| FX03 | same_core・same_source、nativeの消費1、上位の封印 | PKF2-H03 | ND-02 | ①-削除（NS01§10）。RV12の部分は、①-削除（条件付き。RV12の審査§4.8） |
| FX03 | 401と、cancelの中の同期throw（認証失敗、cleanup未確認、発行0） | PKF2-H04の前半 | ND-07 | ①-削除（条件付き。NS01§10）。拒否を診断として残す部分は、閉じたlane・RV12。RV12の部分は、①-削除（条件付き。RV12の審査§4.8） |
| FX03 | classに名前がないことと、再取得の拒否 | PKF2-H04の後半 | ND-30 | ED03の確定（個別承認票§9） |

- 論点1：動きの面で、票が受けていない確かめは、読んだ範囲では、見つからなかった。上の条件(6)と、対象ごとの表の5・8の行の「照らし合わせが要る」は、書いた時点のことである。表と箇条は、変えていない。
- 論点2の明示した差分：失うのは、閉じたlaneの動き（SA-01・SA-05・ND-02に当たる所）を、buildした `dist` で確かめることである。失ってよい理由は、sourceの試験の処遇と同じ（RV06・RV08の閉じたlaneの連続性の低下の受け入れ。NS01§9・§10の論点1）で、確かめる先のコード（probeと、sessionの中のrunner）が、候補にないことである。
- 論点3の残差：403・404で公開の判断をしないことと、401で認証失敗とすることは、通常の契約で、候補に残る。条件付きの根拠は、sourceの試験である（NS01§10の一覧）。候補の `dist` でこの3つを確かめるものは、読んだ範囲では、SL12の403の1か所だけである。`dist` での404と401の通常の動きの確かめは、行き先のない残差として、ここに書く。行き先の候補は、専用buildの票に載せる。候補の検査器に足すことは、決めていない。
- 論点4：実行の行（PK03の354・351行目）を外すのは、ND-03〜07の条件付きの確かめと、RV12の条件付きの確かめの後である。上の「実行の行を外すのは、この照らし合わせの後である」は、この追記で、「条件付きの確かめの後」に改まる。
- 確かめていないこと：fixtureの確かめの1つずつ（例えば、FX04の `reserved` や `fake_io`）が、旧caseのどの確かめと同じか。SL12が、403でPermitを出さないことまで見ているか（検査器の説明と1行だけを見た）。条件付きの根拠の試験が、候補で合格するか。B-03設計で、compiledの層の扱いが、§4の表のほかに決まっているか。
- この承認で、実行の行を外すことの実施、候補の木の変更、候補の検査器に確かめを足すこと、専用buildとDの行き先、条件付きの確かめそのもの、ほかの条件（上の(1)〜(5)と、FX01の行き先）は、決まらない。2つのfixtureの処遇は、①-保留のままである。ソース、試験、fixture、期待値は、変えていない。

2026-12-11の追記（PK03の299〜343行目）：2026-12-11、ユーザーがPK03の299〜343行目の判定表をおすすめ案で承認した。上の条件(2)の照らし合わせの結果と、その扱いを決めた。PK03を直すことの実施は、決めていない。候補の木は、変えていない。材料は、読むだけの照らし合わせである（HEAD `50a41f8`。PK03の1〜12行目と294〜343行目の全文、候補 `9ad7d6d` のソース、候補・main・固定版の経路 `32a24ae` の `package.json` の `files` と `tsconfig.json`、[PK03／FX06の設計](BEST_PRACTICE_RELEASE_AP05_PK03_FX06_VERIFICATION_SPLIT_DESIGN.md)§1・§3）。候補の木は、切り替えずに読んだ。buildも、スクリプトも、動かしていない。

- 土台：PK03の中身は、mainと候補で同じである。`src` の下で、mainと候補が違うのは、5つのファイルだけである（なくなったのが、NDの旧root、SAのprobe、fake I/Oの3つ。変わったのが、`bounded-read.ts` と `bounded-source.ts` の2つ）。`src/servicenow/review-kernel/` の8つのファイルは、mainと候補で同じである。`package.json` の `files` と、`tsconfig.json` は、main・候補・`32a24ae` で同じである。`.npmignore` は、候補にない。`src` とPK03は、`32a24ae` とmainでも同じである。
- 設計のHの行：PK03／FX06の設計§1のPKF3-H01は、値kernelの6つの同梱、sessionの宣言に旧い私有の名前が出ないこと、旧 `stop` から `#clearReleaseComparison` への直結の確かめを、1つの行にまとめている。同じ行は、「旧stopの直結は旧Hの正対照として残し、候補Pの通常stopと一つの期待値にしない」としている。
- 行のつながり：294行目は、宣言の文面を読み、299〜300行目の確かめが使う（使うのは、300行目である）。295行目は、sessionの構文の木を読み、296行目だけが使う。296行目は、classを取り出し、297行目だけが使う。297行目は、`stop` の本体を取り出し、298行目だけが使う。295〜297行目は、どれも、298行目のためにある。
- 古い出力：3つの試験分離設計のNの行は、古い出力（stale）の残りを、検出の対象にしている（PK03／FX06の設計§3のPKF3-N02の「stale JS・宣言・各mapの混入を別コピーで検出する」など）。PK03は、リポジトリの `dist` を読む。buildの前に `dist` を消すかどうかは、PK03には書かれていない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 条件(2)の結論 | 案A。読みの上では、満たしたとする。動かしての確かめは、実装の段の条件として残す |
| 2 | 296〜297行目 | 案A。298行目と一緒に外す（3行で1組）。294〜295行目は、残す |
| 3 | 299〜300行目の扱い | 案A。変えずに残す。9つの名前の一覧も、そのままとする |
| 4 | PKF3-H01の中の2つの確かめを分けること | 案A。記録に、分け方を書く（直結は外す。宣言と同梱は残す）。設計の行は、変えない |
| 5 | 実装の段の確かめの手順 | 案A。`dist` を消してからbuildし、その `dist` でPK03を動かすことを、手順に入れる |
| 6 | 「通る見込み」の書き方 | 案A。行ごとの表と根拠を、記録に残す（下の表）。ソースの読みであることと、確かめていないことを書く |
| 7 | 1〜297行目と、344行目より後ろ | 案A。この票では、扱わない。確かめていないことに書く |
| 8 | SL20との重なり | 案A。材料として書くだけとする。PK03を残す形は、変えない |
| 9 | 置き場所 | 案A。本項の後ろに、日付のある追記と表を置く。PK03／FX06の設計§6に、追記を足す。承認した表は、変えない |

行ごとの見込み（ソースの読みである。buildした `dist` と、`npm pack` の一覧は、見ていない）：

| 行 | 確かめの中身 | 候補での見込み | 根拠 |
|---|---|---|---|
| 299〜300 | sessionの宣言（`.d.ts`）に、9つの私有の名前が出ないこと | 通る | 候補の `bounded-read.ts` に、9つの名前は、1つも出てこない（mainでは、2〜8か所ずつある） |
| 301〜320 | 値kernelの6つのmoduleが、4つずつpackに入ること。importが、許された先だけであること。時計・通信・timerを使わないこと | 通る | 6つのソースは、mainと同じである。`files` と `tsconfig.json` も同じである |
| 321〜327 | source値kernelがpackに入り、importが `zod` だけであること | 通る | 同上 |
| 328〜333 | construction kernelがpackに入り、何もimportしないこと | 通る | 同上 |
| 334 | 開発用の12個の名前が、`dist/review/` の下で、packに入らないこと | 通る | `files` の `!dist/review/abort-scope-evidence*` が、12個とも除く。12個のうち2つは、候補では、ソースもない |
| 335 | `tests/` が、packに入らないこと | 通る | `files` に、`tests/` はない |
| 336〜342 | packの中の `dist` のファイルに、開発用の12個の文字列がないこと | 通る | 候補の `src` を探すと、11個は、どこにもない。1個（`consumeSourceCleanupProof`）は、`abort-scope-evidence-status-cleanup.ts` にだけあり、packから除かれる。mainと同じ形である |
| 343 | packの中の `dist` の `.js` に、12個のmoduleの名前がないこと | 通る | packに入る側のソースで、12個の名前を書いているものは、候補にも、mainにも、ない |

- 論点1：落ちる所は、読んだ範囲では、見つからなかった。上の条件(2)は、読みの上では満たした。上の「確かめていないこと」の「PK03の299〜343行目が、候補で通るか。」は、動かしての確かめとして、実装の段に残る。
- 論点2・3・4：PKF3-H01の確かめのうち、候補で外すのは、旧 `stop` の直結（296〜298行目）だけである。宣言に旧い私有の名前が出ないこと（299〜300行目）と、値kernelの同梱と依存の境界（301〜320行目）は、残す。299行目の一覧には `clearReleaseComparison` があるが、298行目は「呼ぶこと」、299行目は「宣言に出ないこと」で、向きが違う。上の対象ごとの表の2の行の「298行目を外す」は、この追記で、「296〜298行目を外す」に改まる。表は、変えていない。
- 295行目について：承認した論点2は、判定表のとおりに、「296〜297行目」を298行目と一緒に外し、「294〜295行目」を残すとしている。判定表の材料は、295行目を、299行目も使う行としていたが、変数の使われ方を数えると、295行目を使うのは、296行目だけである。295行目を残しても、PK03は落ちない（使わない変数が1つ残るだけである）。295行目を、296〜298行目と一緒に外すかどうかは、PK03を直す実装の票で、決め直す。承認した表は、変えていない。
- 論点5：実装の段では、`dist` を消してからbuildし、その `dist` でPK03を動かす。古い `dist` が残ると、なくなったソースの古い出力が残りうるためである。今は、動かしていない。
- 論点8の材料：候補の検査器のSL20は、値kernelの6つが入っていることと、旧い私有の名前がないことを、候補の外から見る。299〜320行目と、向きが重なる。
- 確かめていないこと：buildした `dist` の `.d.ts` と `.js` の中身（型だけのimportが消えることなどは、mainと同じソースなので同じ結果になる、という読みによる）。`npm pack` の一覧（`files` の読みによる）。古い `dist` が残っている場合の結果。1〜297行目が、候補で通るか（298行目まで届くことは、前の読みのままである）。344行目より後ろ（族5の外のfixtureの実行）。
- この承認で、PK03を直すことの実施、候補の木の変更、buildとスクリプトの実行、1〜297行目と344行目より後ろの扱い、ほかの条件（上の(1)・(3)〜(5)と、FX01の行き先）は、決まらない。ソース、試験、fixture、期待値は、変えていない。

2026-12-11の追記（PK02／FX03・04の行ごとの対応表）：2026-12-11、ユーザーがPK02／FX03・04の行ごとの対応表の判定表をおすすめ案で承認した。上の条件(3)のうち、行ごとの対応表の半分は、満たしたとする。対応表と、残差の表は、[PK02／FX03・04の設計](BEST_PRACTICE_RELEASE_AP05_PK02_FX03_FX04_VERIFICATION_SPLIT_DESIGN.md)§6の、2026-12-11の追記（行ごとの対応表）に置いた。材料は、読むだけの照らし合わせである（HEAD `ef018d0`）。試験、build、スクリプトは、動かしていない。

- 設計の7行（PKF2-P01〜P03、PKF2-N01〜N04）は、どれも、当たるslotがある（SL08、SL09、SL10、SL17、SL18、SL19、SL21）。当たる変異の行は、MT13〜MT32の20行である。結果は、`f1` の記録（G03§26）による。
- 行の文にあって、検査器に見当たらなかった細かい条件が、7つある。残差として書いた。検査器は、変えない。
- 変異の行のない理由（SAに4つ、NDに7つ、両方に共通のものが1つ）は、今のままとする。変異の行を足すことは、別の票である。
- 条件(3)の残りの半分（AP04の判断の照らし合わせ）は、行っていない。次の照らし合わせにする。
- この承認で、検査器と変異の一覧の変更、切替の実施、候補の木の変更、ほかの条件（上の(1)・(4)・(5)と、FX01の行き先）は、決まらない。上の条件(3)の文と、対象ごとの表は、変えていない。ソース、試験、fixture、期待値は、変えていない。

2026-12-11の追記（AP04の判断）：2026-12-11、ユーザーがAP04の判断の判定表をおすすめ案で承認した。上の条件(3)の残りの半分（AP04の判断の照らし合わせ）は、満たしたとする。これで、条件(3)は済みである。切替の実施は、決めていない。候補の木は、変えていない。材料は、読むだけの照らし合わせである（HEAD `cfacc22`。[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5・§10、[G02](BEST_PRACTICE_RELEASE_AP05_G02_OLD_ASSERTION_RECOVERY_DESIGN.md)§5・§6、[保証回復・互換変更レビュー案](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)§5・§6、3つの試験分離設計の§4。PK01・PK03と族5の6つのfixtureは、語の数えと、該当の行の確かめによる）。試験、build、スクリプトは、動かしていない。封印した原記録は、読んでいない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 条件(3)の残りの半分 | 案A。照らし合わせを記録し、満たしたとする。条件(3)は済みとする |
| 2 | U2・U3と、個別承認票§10の受容 | 案A。§10は変えない。U2・U3は、ED06の差分で失われるもので、§10の条件が指す外部向けの文案（個別承認票§5）に入っていることを、追記で書く |
| 3 | 「旧試験の期待値を緩めない」の、切替の後の確かめ方 | 案A。切替の後は、固定版の経路 `32a24ae` で、旧試験が変わっていないことで確かめる。PK01・PK03の変更は、承認した処遇に基づく切替で、緩めることには数えない |
| 4 | 論点3の読みの印 | 案A。作業側の読みではなく、この票の承認として書く |
| 5 | AP04のチェック欄と、設計§4の文 | 案A。チェックは付けない。切替に要るAP04の部分（3件の結果差の受容と、3つの定めの確かめ）は、済んでいるとする |
| 6 | 定め1の、compiledでの確かめがなくなること | 案A。残差として書く。確かめ1つずつの照合は、実装の段で行う |
| 7 | 定め2（unknown／mismatched） | 案A。切替は触れないことを、材料として書く |
| 8 | §10の確かめのやり直し | 案A。今のHEADでも同じだったことを書く |
| 9 | 置き場所 | 案A。本節に追記を置く。個別承認票§10の末尾と、3つの試験分離設計に、短い追記を足す |
| 10 | 保証回復レビュー§6のAP04の注記 | 案A。変えない |

- AP04で決まっていること（個別承認票§10、2026-11-27）：受け入れた結果差は、ED02・ED03・ED06の3件である。守る定めは、3つである（値のdraftを昇格しない。通常のadapterのunknown／mismatchedの結果は、今の契約のまま。旧試験の期待値を緩めない）。Dの結果は、回復に数えない。
- 切替の形との突き合わせ：FX04とFX03の取得口の部分（ED02・ED03）と、`synthetic_io` を使うFX05の実行とFX06の後半（ED06）は、受け入れた3件の中である。FX03・FX04の正常・拒否・故障の部分は、AP04の外で、RV06・RV08の票の側である（上の2026-12-11の追記）。FX01・FX02は、行き先があり、非提供ではない。Dを切替の条件にしないこと（論点9）は、「Dの結果は回復に数えない」と合っている。切替の形は、3つの定めと、ぶつかっていない。
- U2・U3（論点2）：PK01の10行目（U3）と、PK03の296〜298行目（U2）の根拠は、§10の表に、名前がない。U2・U3は、ED06のAP02の差分で失われるもので、非提供の確定は、別の票で済んでいる（NS06§10、PK01／FX05の設計§7）。§10の受容の条件は、外部向けの文案を、公開のときにCHANGELOGとREADMEに書くことで、その文案（個別承認票§5）には、fake I/Oのmoduleと、sessionのsyntheticな時刻の継続を取り除く行があり、末尾に「(U3, U2)」とある。U2・U3の結果差の受容を、別の票としては求めない。
- 定め3（論点3・4）：G02§5の論点7は「旧試験（H）は維持する。mainの旧試験・fixture・期待値は変えず」とし、G02§6（2026-11-28承認）は「Hは固定版の経路（`32a24ae`）で維持し」としている。切替の形（上の論点2）は、PK01について「期待は外すだけで、反転はしない」としている。切替の後は、「旧試験の期待値を緩めない」を、固定版の経路 `32a24ae` で旧試験が変わっていないことで確かめる。PK01・PK03の変更は、承認した処遇に基づく切替で、緩めることには数えない。これは、作業側の読みではなく、今回の承認である。
- §10の確かめのやり直し（論点8）：今のHEADで、mainの `tests` は、`32a24ae` に比べて、足したファイルが19あるだけで、変えたファイルと消したファイルはない。候補 `9ad7d6d` の `tests` は、足した2ファイルだけである。切替の前の今は、§10の③の形のまま、守られている。
- 定め2（論点7）：PK01、PK03と、族5の6つのfixtureに、`unknown`・`mismatched`・`withheld` の語はない。切替は、この確かめに触れない。候補の側の確かめの範囲は、§10の②のとおりである（SL12）。
- 定め1の残差（論点6）：FX03とFX04には、値のdraftを昇格しないことに当たる、buildした `dist` での確かめがある（FX04の `release_permit` が `unavailable`、`fallback` と `evidence_issuance` が `disabled`。FX03の `draft.release_permit` が `unavailable`）。実行の行を外すと、この確かめはなくなる。候補には、draftそのものがない（§10の①。SL23が合格、MT63を検出）。昇格しないことの確かめが、draftがないことの確かめに置き換わる（作業側の読み）。残差として書く。確かめ1つずつと、候補の検査器との照合は、実装の段で行う。検査器は、変えない。
- AP04のチェック欄（論点5）：保証回復レビュー§6のAP04の欄は、チェックがないままである。PK02／FX03・04の設計§4は「旧期待値・試験・梱包設定を維持する」の前提を、AP01・AP04の保証差とAP05の切替・旧試験の処遇が未承認の間としている。切替に要るAP04の部分は、済んでいるとする。AP04全体の承認ではない。AP01とAP05の欄も、チェックのないまま、処遇と対応表の承認が進んでいる。
- この承認で、AP04全体の承認とチェック、公開のときの文案の見直し（AP06）、外部利用（Unknown）、切替の実施、候補の木の変更、ほかの条件（上の(1)・(4)・(5)と、FX01の行き先）は、決まらない。上の条件(3)の文、対象ごとの表、個別承認票§10の表は、変えていない。ソース、試験、fixture、期待値は、変えていない。

2026-12-11の追記（FX06の分け方）：2026-12-11、ユーザーがFX06の分け方の判定表をおすすめ案で承認した。上の条件(4)は、満たしたとする。行ごとの表と、確かめ10個の対応表は、[PK03／FX06の設計](BEST_PRACTICE_RELEASE_AP05_PK03_FX06_VERIFICATION_SPLIT_DESIGN.md)§6の、2026-12-11の追記（FX06の分け方）に置いた。材料は、読むだけの照らし合わせである（HEAD `dbc973a`）。試験、build、スクリプトは、動かしていない。

- FX06（17行）は、前半（2行目と4〜10行目。確かめ4つ）と、後半（3行目と11〜16行目。確かめ6つ）に分かれる。変数は、またがっていない。
- 前半だけの新しいファイルを作り、PK03の361行目の行き先を変える。もとのFX06は、そのまま置く。新しいファイルは、もとの行を写すだけで、確かめは、足さず、変えない。上の表の「FX06の前半だけを動かす形にする」は、この形である。
- 前半の確かめ4つは、SL11の `pure_handoff` に、同じ形である。前半は、リポジトリの `dist` での確かめとして残す。
- 後半の確かめ6つは、候補では動かない。4つは、SL08に近い確かめがあるが、別の契約である。会計と、5つの語が出ないことの2つは、行き先のない残差として書いた。根拠は、U2の確定である。
- 前半を、候補の `dist` で動かす確かめは、実装の段に回す。
- この承認で、新しいファイルを作ること、PK03を直すことの実施、名前と表示の文、FX06の処遇（①-保留のまま）、ほかの条件（上の(1)・(5)と、FX01の行き先）は、決まらない。上の条件(4)の文と、対象ごとの表は、変えていない。ソース、試験、fixture、期待値は、変えていない。

2026-12-11の追記（B-03の隔離・終了確認）：2026-12-11、ユーザーがB-03の隔離・終了確認の判定表をおすすめ案で承認した。上の条件(1)は、満たしたとする。判定と表は、[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§8の、追記（15個目）に置いた。何も動かしていない。

- 切替の後のPK01・PK03は、スクリプトの外側の契約（H02〜H05の形。r2と同じ方式）で動かす。PK01・PK03に、timeoutは足さない（上の論点10のとおり）。
- 時間枠は、PK01が2分、PK03が5分、cleanupの予約が5分を、出発点とする。値の確定は、動かす前の固定物の票で行う。
- 同じprocessの中の非干渉（I）は、切替の条件にしない。専用buildの票に残す。
- B-03設計§8のチェックは、付けていない。
- 実装の前に揃える条件のうち、読むだけの照らし合わせと判定で済むもの（(1)〜(4)と(6)）は、これで済んだ。残るのは、(5)（LM03の実装と、専用buildの入口）と、FX01の行き先である。(2)と(6)は、読みの上でのことで、動かしての確かめは、実装の段に残る。
- この承認で、時間枠の値の確定、動かす許可、切替の実施、候補の木の変更は、決まらない。上の条件(1)の文と、対象ごとの表は、変えていない。ソース、試験、fixture、期待値は、変えていない。

2026-12-11の追記（FX01の行き先）：2026-12-11、ユーザーがFX01の行き先の判定表をおすすめ案で承認した。FX01の行き先は、LM02である。352行目は、FX02と切り離して、351・354行目と同じ段で外す。決めたのは、行き先と、外す時期である。外すことの実施は、決めていない。材料は、読むだけの照らし合わせである（HEAD `7a6ddab`。FX01の全文、[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§2〜§4・§8、旧rootのexportの行、LM02の入力の検査、正解の `checkCase`、`compiled-native-diagnostic-pure.mjs`、`native-diagnostic-pure.test.ts` の冒頭、FX02のimportの行）。何も動かしていない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | FX01の行き先 | 案A。LM02とする（B-03設計§4のFX01の行のとおり） |
| 2 | 3行目の、exportが4つという確かめ | 案A。4つの名前の行き先を書く。4つちょうどという確かめは、切替の後は持たない |
| 3 | 352行目を外す時期 | 案A。FX02と切り離す。351・354行目と同じ段で外す |
| 4 | 承認済みの論点6の扱い | 案A。表は変えず、この追記で、FX01の分だけ改める |
| 5 | 外した後の、`dist` の段の確かめ | 案A。`compiled-native-diagnostic-pure.mjs` の入口は、承認のとおり、専用buildの票で決める。それまで、`dist` の段の確かめは、動く所がない。明示した差分として書く |
| 6 | 外した後の、ソースの段の確かめ | 案A。`native-diagnostic-pure.test.ts` の、残る試験で受ける |
| 7 | 外す前の確かめ | 案A。実装の段で、候補で、`native-diagnostic-pure.test.ts` の残る試験が合格することを確かめてから、外す |
| 8 | FX01の本体と処遇 | 案A。本体は、そのまま。処遇は、①-保留のまま |
| 9 | 対象ごとの表の6の行と、「組ウ」の論点7の材料 | 案A。変えない。この追記で、読み方を書く |
| 10 | 条件(5)の文 | 案A。変えない。FX01は、条件(5)から外れ、残るのは、FX02だけである |
| 11 | FX02（353行目） | 案A。この票では、決めない。FX02の中身を読む照らし合わせを、別に行う |
| 12 | 置き場所 | 案A。本節と、B-03設計§8の追記（16個目） |

- FX01（21行）の中身：2行目は、旧root（`dist/review/abort-scope-evidence-native-diagnostic.js`）をimportする。3行目は、そのexportが4つちょうどであることを確かめる。4〜20行目は、`runSyntheticNativeDiagnosticFixture` を8つのscenarioで呼ぶ確かめである。旧rootのこの名前は、LM02（`abort-scope-evidence-native-diagnostic-pure-fixture`）からの再exportで（旧rootの1717行目）、4〜20行目が呼ぶのは、LM02の関数そのものである。LM02のソースは、候補 `9ad7d6d` と `32a24ae` で同じである。
- 4つの名前の行き先（論点2）：`runSyntheticNativeDiagnosticFixture` は、LM02に残る（LM02のexportが1つちょうどであることは、`compiled-native-diagnostic-pure.mjs` が確かめる）。`createInjectedNativeDiagnosticWorkflow` と `runNativeDiagnosticFaultFixture` は、LM03の2つの入口である（まだ実装していない）。`probeNativeStatusComposition` は、なくなる（ED03。不在は、SL19が外から見る）。旧rootがなくなるので、4つを1か所で見る相手はない。同じ面を見るソースの試験は、①-削除と決まっている（§7。族4の一覧の#30の1件で、`native-diagnostic-pure.test.ts` では、54行目からの試験である）。
- 4〜20行目と、LM02の側の確かめ：どの確かめも、正解（`native-diagnostic-pure-oracle.mjs`）の `checkCase` に、同じか、より厳しい形である。8つのscenarioは、正解の43件に入っている。結果を入力として渡し直すと拒否されることは、77行目が、43件すべてで比べる。`PRIVATE` が出ないことは、76行目が確かめる。この正解を、ソースの段では `native-diagnostic-pure.test.ts` が、`dist` の段では `compiled-native-diagnostic-pure.mjs` が使う。2つとも、候補と `32a24ae` で同じファイルである。`native-diagnostic-pure.test.ts` の試験は、50件である（`it` が8つで、うち1つが、正解の43件に広がる。§7の数と合う）。
- 外す時期（論点3・4）：候補には旧rootがなく、FX01は、2行目のimportで落ちる。LM03ができても、ファイルの名前が違うので、FX01は、そのままでは動かない。FX01は、LM03を使わない。352行目は、351・354行目と同じ段で外す。上の表の論点6（「外すのは、LM03の実装と、専用buildの入口ができる段と、同じにする」）は、FX01の分だけ、この追記で改まる。FX02の分は、そのままである。
- 外した後（論点5・6・7）：ソースの段は、`native-diagnostic-pure.test.ts` の残る試験が受ける。`dist` の段の `compiled-native-diagnostic-pure.mjs` は、どこからも呼ばれておらず、入口は、専用build（BG04）を決めるときに決める（上の「組ア」の論点6・7と、「組イ」の論点4・5）。その承認は、変えない。352行目を外してから、入口が決まるまで、`dist` の段でLM02を確かめる所は、ない。明示した差分である。外す前に、実装の段で、候補で、`native-diagnostic-pure.test.ts` の残る試験が合格することを確かめる。
- 表と材料の読み方（論点9・10）：対象ごとの表の6の行（形が「FX02と同じ」、根拠がLM02）は、形の欄が、この追記で、351・354行目と同じ段に改まる。上の「組ウ」の論点7の「FX01の、exportが4つという期待が、LM03では2つになる」は、4つの名前のうち、2つについての文である。上の「確かめていないこと」の、FX01の行き先の文は、書いた時点のことである。条件(5)は、FX02だけの条件になる。
- FX02（論点11）：FX02（353行目）も、同じ旧rootをimportする。353行目は、候補では動かない。それより前の、族5の外のfixtureの行（344〜350行目）が、候補で通るかは、確かめていない。FX02は、importの行しか読んでいない。外す時期と行き先は、別の照らし合わせの後で決める。それまで、候補のPK03は、通らない。
- 確かめていないこと：`native-diagnostic-pure.test.ts` と `compiled-native-diagnostic-pure.mjs` を、候補で動かすこと。FX02の中身。
- この承認で、FX02を外す時期と行き先、`compiled-native-diagnostic-pure.mjs` の入口、FX01の処遇の決め直し、切替の実施、候補の木の変更は、決まらない。上の表と、条件の文は、変えていない。ソース、試験、fixture、期待値は、変えていない。

2026-12-11の追記（FX02の行き先）：2026-12-11、ユーザーがFX02の行き先の判定表をおすすめ案で承認した。FX02の行き先は、LM03である。353行目は、切替の段で、importの先をLM03に替えた新しいファイルを動かす形にする。決めたのは、行き先と、353行目の形である。新しいファイルを作ることと、LM03の実装の実施は、決めていない。材料は、読むだけの照らし合わせである（HEAD `937c4a1`。FX02の全文、[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§4・§5、[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)§4.2・§4.4・§4.6、UNの試験の13〜48行目・81〜86行目・184〜188行目、候補の `package.json` と `tsconfig.json`、PK03の9行目・334行目・343行目）。何も動かしていない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | FX02の行き先 | 案A。LM03とする（B-03設計§4のFX02の行のとおり） |
| 2 | 353行目の扱い | 案A。切替の段で、importの先をLM03に替えた新しいファイルを作り、353行目の行き先を変える |
| 3 | 新しいファイルの中身 | 案A。もとのFX02を写し、3行目のimportの先だけを替える。確かめは、足さず、変えない |
| 4 | Uの条件との関係 | 案A。新しいファイルは、Uの条件（専用build、独立した正解、FA01〜24）を満たすものではない。B-03設計§4の「UのLM03へ追加併存」は、専用buildの票に残す |
| 5 | 承認済みの論点6の扱い | 案A。表は変えず、この追記で、FX02の分も改まる（外すのではなく、行き先を替える） |
| 6 | 替える前の確かめ | 案A。実装の段で、候補で、importを替えたUNの62件が合格することを確かめてから、353行目の行き先を替える |
| 7 | 新しいファイルが、候補で通らなかったとき | 案A。止めて報告する。期待は、変えない |
| 8 | 新しいファイルの名前と、表示の文 | 案A。実装の票で決める |
| 9 | もとのFX02の本体と処遇 | 案A。本体は、そのまま。処遇は、①-保留のまま |
| 10 | PK03の334行目の、名前の一覧 | 案A。変えない。一覧に足すかは、実装の票で決める |
| 11 | 条件(5)の文 | 案A。変えない。切替に要るのは、LM03の実装だけになり、専用buildの入口は、切替の条件から外れる |
| 12 | 置き場所 | 案A。本節、B-03設計§8の追記（17個目）、LM03の作り替えの差分設計の追記 |

- FX02（26行）の中身：3行目は、旧root（`dist/review/abort-scope-evidence-native-diagnostic.js`）から、`createInjectedNativeDiagnosticWorkflow` と `runNativeDiagnosticFaultFixture` をimportする。この2つは、LM03のexportの2つと同じ名前である（LM03の作り替えの差分設計§4.6の論点2）。FX02は、`probeNativeStatusComposition` も、`bounded-read` も、使わない。確かめは、3つの組である。正常の4つの形（403・404と、本文あり・なし。6〜16行目）、4つの故障（17〜21行目）、401と、cancelの中の同期throw（22〜25行目）である。
- ソースの段の試験（UN。`native-diagnostic-workflow.test.ts`）：3つの組は、どれも、UNに、同じか、より厳しい形である。正常の4つの形は、13行目からの試験と、28行目からの試験にある。使った後の、もう一度の実行の拒否は、81行目からの試験にある。4つの故障は、184行目からの試験にある。401と、cancelの中のthrowは、43行目からの試験にある。UNの62件は、LM03への①-移行と決まっている（同§4.6の論点7）。UNは、ソースを読む試験で、buildした `dist` の段の確かめは、UNでは受けられない。
- 353行目（論点2・3・5）：候補には旧rootがなく、FX02は、3行目のimportで動かない。LM03は、旧試験の切替の実装と同じ新しい段階で、候補に入る（同§4.6の論点3）。LM03は、その段で新しく入るコードで、`dist` の段で確かめる所を、空けない形にした。候補の `tsconfig.json` は、`src` の全部を `dist` に出すので、LM03は、ふつうのbuildで `dist/review/` に出る見込みである。新しいファイルは、もとのFX02を写し、3行目のimportの先だけを替える。もとのFX02は、そのまま置く。上の表の論点6（「外すのは、LM03の実装と、専用buildの入口ができる段と、同じにする」）は、FX02の分も、この追記で改まる。FX01は外し、FX02は行き先を替える。
- Uではないこと（論点4）：新しいファイルの期待は、もとのFX02の写しである。B-03設計§4は、FX02について、FA01〜24をcompiledで確かめるとし、「旧4faultだけでUN62全条件の移行完了としない」としている。新しいファイルは、Uとしての移行ではない。UNの移行を、importの先を替えた今の形で行い、専用buildと独立した正解を条件にしない、とした承認（LM03の作り替えの差分設計§4.6の論点6）と、同じ形である。弱くなる点も、同じである（期待が、独立した正解にならない）。
- 替える前の確かめと、通らなかったとき（論点6・7）：実装の段で、候補で、importを替えたUNの62件が合格することを確かめてから、353行目の行き先を替える。新しいファイルが、候補で通らなかったときは、止めて報告する。期待は、変えない。LM03の作り替えで、結果が変わっていないかの確かめにもなる。
- 配布物（論点10）：候補の `package.json` の `files` は、`dist/review/abort-scope-evidence*` を除く。LM03の名前（`abort-scope-evidence-native-diagnostic-injected`）は、この接頭辞で始まるので、配布物には入らない見込みである。開発用のmoduleの名前の一覧（12個）は、PK03の9行目にあり、使う行は、2つである。334行目は、その名前のファイルが、配布物にないことを確かめる。343行目は、配布物の `dist` のJSの中に、その名前の文字列が出ないことを確かめる。この一覧に、LM03の名前はない。一覧にLM03の名前を足すと、2つの行の確かめが、どちらもLM03の名前に広がる。上の表の論点10の「334行目の、名前の一覧」は、この9行目の一覧のことである。一覧は、変えない（299〜343行目は、変えずに残す、という承認のとおり）。足すかは、実装の票で決める。
- 条件(5)（論点11）：FX01は、上の追記（FX01の行き先）で、条件(5)から外れた。FX02について、切替に要るのは、LM03の実装だけになる。専用buildの入口は、切替の条件から外れ、Uとしての移行の条件として残る。
- 確かめていないこと：LM03は、まだない。importを替えたFX02が通るかは、見込みである。UNの62件のうち、読んだのは、上に挙げた行だけである。候補の検査器（SL19など）が、`dist` に足したLM03を、旧い部品の残りと見なさないかは、検査器の本文と照らしていない。FX02の確かめ1つずつと、FA01〜24の行との照合は、していない。
- この承認で、新しいファイルを作ること、PK03を直すこと、LM03の実装の実施、名前と表示の文、Uとしての移行、もとのFX02の処遇、PK03の名前の一覧に足すかは、決まらない。上の表と、条件の文は、変えていない。ソース、試験、fixture、期待値は、変えていない。

2026-12-12の追記（切替の実装の前に決めた名前など）：2026-12-12、ユーザーが、切替の実装の前の5つの点の判定表をおすすめ案で承認した。決めたのは、名前と、PK03の2つの行の扱いである。固定物、branchの作成とpin、動かす許可は、決めていない。切替の実装に進むかどうかも、決めていない。材料は、読むだけである（HEAD `8611dd0`。`eslint.config.js` と `package.json` の `lint`、PK03の9行目と294〜300行目、FX06とFX02の表示の行、fixtureの名前の一覧、[LM03の作り替えの差分設計](BEST_PRACTICE_RELEASE_B03_LM03_RESHAPE_DIFF_DESIGN.md)§4.2・§4.5、本書§9）。何も動かしていない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 固定物の票（枠の値、スクリプト、置き場所の名前） | 案A。今は決めない。切替の実装の中身が固まってから、固定物の票を作る。出発点（PK01が2分、PK03が5分、cleanupが5分）は、そのまま持つ |
| 2 | 置き場所の名前 | 案A。先例の形を、案として持つ（`/Volumes/HD/ServiceNow-MCP-ap05-switch/candidate-<commit>/<実行日>-<系列>/`）。確定は、固定物の票 |
| 3 | 候補用のbranchの名前 | 案A。`candidate/switch-ap05-stage-g`。worktreeは、`../ServiceNow-MCP-cand-switch` |
| 4 | branchの作成とpinの時期 | 案A。今は作らない。作成は、実装の票の承認の後。pinは、実装のcommitができてから、G03の手順で行う |
| 5 | FX06の前半の新しいファイルの名前 | 案A。`compiled-release-time-handoff-kernel.mjs` |
| 6 | FX06の前半の表示の文 | 案A。`TB-B compiled fixed handoff: normal cleanup/discard PASS` |
| 7 | FX02の写しのファイルの名前 | 案A。`compiled-native-diagnostic-injected-workflow.mjs` |
| 8 | FX02の写しの表示の文 | 案A。もとの文のまま |
| 9 | PK03の295行目 | 案A。296〜298行目と一緒に外す |
| 10 | 承認済みの「294〜295行目は、残す」の扱い | 案A。表は変えず、この追記で、295行目は外すと決め直した。294行目は、300行目が使うので、残す |
| 11 | PK03の9行目の一覧に、LM03の名前を足すか | 案A。足さない |
| 12 | 論点11の確かめの持ち方 | 案A。実装の段で、`npm pack` の一覧に、LM03の4つのファイルがないことを、読んで確かめる。検査器に足すかは、変異の一覧の票で扱う |
| 13 | LM03のerrorのclassの名前 | 案A。`NativeDiagnosticRefusal` |
| 14 | 動かす許可と、依存の取得の許可 | 案A。この票では、扱わない。固定物の票の承認の後に、その都度受ける |
| 15 | 置き場所 | 案A。本節。PK03／FX06の設計§6、LM03の作り替えの差分設計§4.6、B-03設計§8に、短い追記を置く |

- 実装の時期：族1の実装は「保留を全部解いてから、まとめて実装する」（§9の論点4）。LM03のソースの変更も、族1の実装と同じ時である。保留は、まだ残っている（変異の一覧、族4の条件付きの確かめなど）。この承認は、実装の時期を変えない。
- 固定物とbranch（論点1〜4）：スクリプトは、動かす段（build、vitest、PK01、PK03）が決まらないと、書けない。置き場所の名前は、commitが決まらないと、決まらない。branchの名前は、先例（`candidate/ed06-ap02-stage-a`、`candidate/ed02-ap02-stage-b`、`candidate/ed03-ap02-stage-c`、`candidate/s02-ap02-stage-full`）の形にそろえた。段の字の `g` は、作業側の案を、承認したものである。今のbranchの一覧に、この名前はない。branchは、作っていない。
- 新しいファイルの名前と表示（論点5〜8）：先例の名前は、`compiled-<対象>.mjs` の形である。FX06の前半は、値kernel（`release-time-handoff.js`）だけの確かめなので、`-kernel` を付けた。表示の文は、もとの文（`TB-B compiled fixed handoff + class fake I/O: normal cleanup/discard, no public time/issuance authority PASS`）から、後半を言う部分（`+ class fake I/O` と `, no public time/issuance authority`）を除いたものである。FX02の写しは、LM03のファイルの名前（`…-native-diagnostic-injected`）と、もとの名前（`…-workflow`）をつないだ。表示の文は、もとのFX02のままである。2つの名前は、mainと候補 `9ad7d6d` の `tests/review/fixtures/` に、ない。
- PK03の295行目（論点9・10）：295行目の変数（`sessionAst`）を使うのは、296行目だけである。296〜298行目を外すと、使われない変数になる。lintは `eslint src tests` で、規則は、設定の `.ts` の組にだけある。PK03（`.mjs`）に、使われない変数の規則は、当たらない。残しても、lintでは落ちない見込みである（lintは、動かしていない。ESLintが `.mjs` を読むかどうかは、確かめていない）。使われない行を残さない形にした。上の2026-12-11の追記（PK03の299〜343行目）の論点2の「294〜295行目は、残す」は、295行目の分だけ、この追記で改まる。同じ追記の箇条が、PK03を直す実装の票で決め直すとしていた点を、この票で決めた。294行目の変数（`sessionDeclarations`）は、300行目が使うので、残す。旧 `stop` の直結の確かめとして外す行は、295〜298行目になる。
- PK03の9行目の一覧（論点11・12）：299〜343行目は、変えずに残す、と承認されている。一覧に足すと、334行目と343行目の確かめが、LM03の名前に広がり、旧い期待にない確かめが、PK03に増える。足さない。LM03が配布物に入らないことは、候補の `package.json` の `files` の接頭辞（`!dist/review/abort-scope-evidence*`）による。実装の段で、`npm pack` の一覧に、LM03の4つのファイル（`.js`、`.js.map`、`.d.ts`、`.d.ts.map`）がないことを、読んで確かめる。
- LM03のerrorのclass（論点13）：LM03の中に、exportしない小さなclassを、名前を変えて置くことは、決まっている（LM03の作り替えの差分設計§4.5の論点3）。名前は、同§4.2が例に挙げた `NativeDiagnosticRefusal` とした。この名前は、mainと候補 `9ad7d6d` の `src` と `tests` に、ない。
- 確かめていないこと：295行目を外したPK03が、候補で通るか。候補の検査器（SL21）が、LM03の名前のファイルを、実際に不合格にできるか（除く接頭辞の正規表現は読んだ。動かしていない）。
- この承認で、時間枠の値の確定、スクリプト、置き場所の名前の確定、branchの作成、pin、系列の実行、動かす許可、依存の取得の許可、切替の実装に進むかどうかとその時期、変異の一覧は、決まらない。上の表は、変えていない。ソース、試験、fixture、期待値は、変えていない。

2026-12-14の追記（PK03の344行目より後ろ）：2026-12-14、ユーザーがPK03の344行目より後ろの判定表をおすすめ案で承認した。上の2026-12-11の追記（PK03の299〜343行目）の表の論点7と、2026-12-11の追記（FX01の行き先）の箇条が、扱わない・確かめていない、としていた所である。上の文は、変えていない。決めたのは、族5の外の行を、そのまま残すことである。材料は、読むだけの照らし合わせである（HEAD `76ad78f`。候補 `9ad7d6d` のPK03の326〜381行、族5の外のfixtureの20個のimportの行、`compiled-construction-transaction.mjs` と `compiled-construction-kernel.mjs` の全部、`src/servicenow/bounded-read.ts` の86〜112行、176〜300行、385〜396行、`review-kernel/construction-state.ts` の全部）。行の番号と、木の間の同じ・違うは、スクリプトで確かめた。何も動かしていない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 族5の外の20個の行 | 案A。そのまま残す |
| 2 | 364〜367行目と、370〜376行目の検査 | 案A。そのまま残す |
| 3 | 368行目と、381行目の表示の文 | 案A。変えない |
| 4 | 356・357行目の読みの書き方 | 案A。突き合わせと、かかる違いの5か所を書く（下の箇条） |
| 5 | 言い方 | 案A。読んだ範囲では、通る見込み、と書く |
| 6 | 動かして確かめる時期 | 案A。実装の段（build、pack、隔離の値、動かす許可が決まった後） |
| 7 | 旧経路 `32a24ae` で、20個が通っているか | 案A。確かめていないことに書く。実装の段で、切替の前後を比べる |
| 8 | 1〜297行目 | 案A。この票では、扱わない。確かめていないことに残す |
| 9 | これまでの、確かめていない、と書いた文 | 案A。文は残し、この追記を足す |
| 10 | 置き場所 | 案B。本節だけ。ほかの文書には、写さない |
| 11 | 実装の前の条件への響き | 案A。344行目より後ろの保留は、読みで解いた、と書く。動かす確かめは、残す |

- 344行目より後ろにあるもの：PK03（381行）は、候補 `9ad7d6d`、main、H（`32a24ae`）で、同じである。fixtureを実行する行は、25個である（344〜363行目の20、369行目の1、377〜380行目の4）。25個のfixtureのファイルも、3つの木で、同じである。族5の5つは、351（FX04）、352（FX01）、353（FX02）、354（FX03）、361（FX06）行目で、扱いは、上の追記で決まっている。族5の外は、344〜350行目（7）、355〜360行目（6）、362・363行目（2）、369行目（1）、377〜380行目（4）の、20個である。364〜367行目は、packに、組み立て用の偽物の名前が入らないことの検査、370〜376行目は、fixtureの `.ts` を文字として読む検査、368行目と381行目は、表示の文である。
- 20個の読む先（論点1）：候補とHの `src` の違いは、5つのファイルだけである（消えた3つと、変わった `bounded-source.ts`、`bounded-read.ts`）。20個のうち、この5つのどれかを直接読むのは、356行目（`compiled-construction-transaction.mjs`、31行）と、357行目（`compiled-construction-kernel.mjs`、28行）の2個で、読むのは `dist/servicenow/bounded-read.js` である。344〜350行目と355行目の8個が読む、開発用のmoduleの7つのファイルと、その先の `review-canonical-budget.ts`、`review-evidence-lifecycle.ts` は、候補とHで、同じである。358〜360行目の3個が読む、値のkernelの4つのファイルも、同じである。362・363・369・377〜380行目の7個は、`dist` を読まず、その場でTypeScriptを変換して動かす。読む先の `tests/support`、`tests/review/fixtures`、`examples`、`package.json`、`tsconfig.json` は、候補とHで、違いがない。
- 356・357行目の突き合わせ（論点4）：2個が使うのは、`BoundedReadSession.create`（97〜106行）、`constructionStatus()`（107行）、`reviewRunStatus()`（309行）、`close()` である。候補に、全部ある。旧い組み立ての入口（`synthetic_io`）は、使っていない。356行目のfixtureの期待（時計が例外を投げると、段が `clock` の `internal_review_error` で、片付けは `confirmed`、admissionは `absent`。通った後に閉じると、admissionの解放が1回。渡したsnapshotは変わらない。次の `create` が通る）は、候補の201〜203行、263〜267行、273〜292行、388〜392行と、読んだ範囲で合う。357行目のfixtureの前半は、`construction-state.ts` だけを使う（候補とHで、同じ）。後半（取消の後も、組み立ての記録の最初の理由が空のままで、runの側は `cancelled`）は、候補の250行、259行、344〜356行と、読んだ範囲で合う。runの側の理由は、`review-evidence-lifecycle.ts` による（候補とHで、同じ）。
- かかる違いの5か所（論点4）：候補とHの `bounded-read.ts` の違い（足した行が12、削った行が335）のうち、2個のfixtureが通る所にかかるのは、次の5つである。releaseの入力の出どころを持つ1行の削除（候補の217行の後）。片付けの初めの4行を、`release('source_transport',undefined)` の1行にしたこと（281行。この資源は、2個の道では取らないので、何もしない）。止める処理から、`#clearReleaseComparison()` の呼び出しを除いたこと（354行の後）。同じ止める処理から、`this.#compositionRevoke?.();` の1行を除いたこと（355行の後。Hの676行）。357行目のfixtureは、取消で、止める処理を通る。閉じる処理から、`source_transport` を記録する1行を除いたこと（390行の後）。どれも、旧い組み立ての経路でだけ働く処理である。組み立ての殻（65行）と、`create`、構築と片付けのほかの行には、違いがない。
- 表示の文（論点3）：368行目と381行目の文は、族5の中身を、名指ししていない。変える理由は、読んだ範囲では、見当たらない。
- 実装の前の条件（論点6・11）：344行目より後ろの、読むだけでできる確かめは、済んだ。動かす確かめは、実装の段に残る。それまで、通ることの証拠は、ない。
- 確かめていないこと：20個が、候補で実際に通るか。Hで、20個が通っているか（記録も、読んでいない）。`review-evidence-lifecycle.ts` の中の道（1行ずつは、読んでいない）。364〜367行目の検査の結果（packは、作っていない）。1〜297行目が、候補で通るか。buildした `dist` の中身。
- この承認で、PK03を直すことの実施、branchの作成、buildとpackとスクリプトの実行、動かす許可、1〜297行目の扱い、`native-join-generation` の12件目、族1〜3のファイルの扱い、族4の条件付きの確かめ、切替の実装に進むかどうかとその時期は、決まらない。ソース、試験、fixture、期待値は、変えていない。

## 9 残りの進め方（2026-11-28承認）

2026-11-28、ユーザーが残りの進め方の判定表をおすすめ案で承認した。判定表の材料は次のとおり。

- 族1〜5の対応表で、①-移行が2件（ED01・ED04）、①-削除が9件（ED02・ED03・ED06、FR-01〜06）、候補でも合格して変えないものが2件（ED05・ED07）、①-保留が約800件（族2の82件、族3の35件、族4の655件、族5のPK01・PK03とfixture 19）。G02§6の測れていない229件は範囲の外。
- [保証回復・互換変更レビュー案](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)§3は、RV06・RV07・RV08・RV11を「限定公開では延期候補」とし、RV09を「fake専用連続性は延期候補、通常clock契約は維持」、RV10を「fake専用連続性は延期候補、純粋契約は補完」とし、RV12を「D／純粋側の保証回復を先行」「単体保証まで一括放棄しない」とする。[私的case移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)§6の5は、B-03の順（B-03準備→保証低下レビュー→EF-03C／D）を定める。
- main（`32a24ae` 以降）には、まだ公開していない開発の中の部品が入っている。PK01は旧版で、packにfake I/Oのmodule（U3で非提供としたもの）があることを確かめて合格しているので、今のmainから公開するとfake I/Oがpackに入る。公開済みのタグ（v1.15.1〜v1.16.2）のソースには入っていない（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5）。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 次のリリースの目的 | 案A。先に決める。次のリリースにmainの何を入れる必要があり、開発の中の部品を除くことがどこまで要るかを、判定表で確かめる（論点2の選び方が、目的によって変わるため） |
| 2 | 保留を解く道 | 案B。laneごとに一度のAP01の審査とする。RV06〜RV11（閉じたfake・statusのlane）は、lane全体のcoverageの低下を受け入れるかを1枚の票で決め、1件ごとの一覧（本書§5〜§7と族4の一覧）を付ける。Hは `32a24ae` に残す。RV09・RV10の票で受け入れを決めるのは、fake専用連続性の部分だけで、通常clock契約（RV09）と純粋契約（RV10）は受け入れの対象にしない。RV12と族5は、B-03（純粋の側で先に回復）で扱い、RV12は1件ずつのまま残す |
| 3 | 案Bの順番 | RV07（32件）→ RV09（24件）→ RV10（20件）→ RV11（6件）→ RV06・RV08（族3の35件と、ND・NDBの37件）。並行して、台帳の外の556件のlaneの割り振り（下ごしらえ）と、B-03の準備を進める。RV07で票の形を固めてから、ほかに写す |
| 4 | 族1の実装の時期 | 案A。保留を全部解いてから、まとめて実装する |
| 5 | AP06の準備 | 論点1の結果を待ち、決まるまではAP06の判定表を作らない |

この承認で、各laneの中身、B-03の中身、AP02の取り込みの時期、AP06、外部利用（Unknown）は決まらない。

### 次のリリースの目的（2026-11-28承認）

2026-11-28、ユーザーが次のリリースの目的の判定表をおすすめ案で承認した。承認の前に、gitの記録を読むだけで次を確かめた。

- 公開済みの最新はv1.16.2（`5b393b9`）。1.16.0（`0929c6f`）から枝分かれした線で、その後のcommitは4つだけ（依存の脆弱性の直し2つと、1.16.1・1.16.2のrelease）。1.16.1は、開発branchのファイルを誤って含んだため非推奨にした。
- main（`src` と `package.json` は `32a24ae` のまま、版は1.16.2のまま）には、`32a24ae` までに1.16.0からのcommitが760あり、v1.16.2の線には入っていない（題名にreviewを含むものが668。`32a24ae` の後は文書の変更だけ）。`src` の差は79ファイル（足したもの64、変えたもの15）・約1万1,600行で、`src/review/` が58ファイル、`src/servicenow/review-*`・`review-kernel/` が19ファイル（足したもの18、変えたもの1。`review-release-config.ts`）、`src/servicenow/bounded-read.ts` が約700行、`src/tools/best-practice.ts` は説明の文の3行。`package.json` の差は `files` に `!dist/review/abort-scope-evidence*` を足しただけで、lockは同じ（依存の直しはmainにも入っている）。
- `files` は `dist/review/` の一部を除くが、`dist/servicenow/review-*`（fake I/Oの `review-composition-fake-io` を含む）は除いていないので、今のmainから公開すると、まだ公開していないreviewの部品がpackに入る。
- 通常経路は切り替えておらず、正式発行口は閉じ、全体の受付は無効のまま。`bounded-read` の約700行のうち、どれが通常経路の直しかは、まだ仕分けていない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 今、新しいリリースが要るか | 案A（理由が挙がらない限り）。今は要らない。v1.16.2のままにし、AP02の取り込みと旧試験の切替は、公開を急がない開発の作業として進める |
| 2 | 出すとしたら、どの道か | 案B（出す理由が少数の直しなら）。v1.16.2の線から、要る直しだけを選んでpatchとして出す（mainのreviewの部品は入らない）。案A（mainからAP02を取り込んで出す）は保留の解消が先に要り、案C（mainのままpackから除く）は配布物の検証をやり直すことになる |
| 3 | 先に棚卸しをするか | する。mainの `bounded-read.ts` と `best-practice.ts` の差のうち、通常経路（利用者に届く読み取り）の変更を、読むだけで仕分け、論点1の判断の材料にする |
| 4 | AP02と切替の扱い | 論点1が案Aのあいだは、§9の残りの進め方をそのまま続ける。公開の期限には結び付けない |
| 5 | 記録とAP06 | 本節に記録する。AP06の判定表は、論点1が「要る」になってから作る |

この承認で、棚卸しの結果、patchの中身と版の番号、AP06、外部利用（Unknown）は決まらない。

### 通常経路の変更の棚卸しと、リリースの要否の判断し直し（2026-11-28）

2026-11-28、上の論点3のとおり、v1.16.2と `32a24ae` の差を、gitの記録・CHANGELOG・commitを読むだけで棚卸しした。上の材料の「利用者の目に見えて変わるのは、toolの説明の文と、`bounded-read` の直し（もしあれば）くらい」という見込みは誤りで、mainには利用者に届く変更が次のとおりあった。

| # | 変更 | 中身 | commit |
|---|---|---|---|
| 1 | 新しい規則6つ（どれも明示のopt-in） | `AU-CL-002`（lookup）、`AU-CL-008`（onChangeの読み込み中）、`AU-CL-003`（onLoadのデータの時機）、`AU-CL-007`（DOMのlookup）、`AU-CL-005`（`setValue`）、`AU-QRY-002`（BRの全文検索の条件）。公開の結果のschema（v2・v3）も変える | `e396f4d`〜`b58a47c`（2026-10-25）。1.16.0の後の最初の6つのsourceのcommit |
| 2 | `AU-BR-005` の直し | `current.setAbortAction` を間接に使う書き方を「abortの呼び出しなし」とせず未解決にし、レビューが誤って問題なしで終わらないようにする | `9b7d92f`（2026-10-26）。直す相手の `scope-analysis.ts` は、その前の内部のcommit（`8b47028`）も変えている |
| 3 | 認証に失敗したsessionを止める | 最初の認証に失敗したらsessionを止める（CHANGELOGに「Review outcomes are unchanged」） | 記録は `ae761e1`（2026-10-27）。コードは `bounded-read.ts` の2026-10-27までのcommitのどれかで、特定していない |
| 4 | toolの説明の文 | 上の6つの規則を説明に足す | 1と一緒 |

`bounded-read.ts` の差（約700行・27 commit）は、3を除けば、閉じたreviewの部品の結合だった。CHANGELOGのUnreleased（約188 KB）の大部分も、package-excluded・synthetic-onlyのreviewの部品の記録だった。

同日、ユーザーがリリースの要否を判断し直す判定表をおすすめ案で承認した。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | リリースが要るか | 案A。要る。上の1〜3は利用者が受け取るもので、2と3はレビューを安全な側に倒す直し。新しい規則はopt-inで、既定の振る舞いは変わらない（上の論点1の判断を改める） |
| 2 | どの道で出すか | 案A。v1.16.2からrelease用のbranchを切り、1〜3を選んで持っていく |
| 3 | 先に試し当てをするか | する。別のworktree（release用の作業のbranch）で、v1.16.2から1〜3のcommitを順にcherry-pickし、当たるかどうかと競合の場所だけを確かめる。試験は動かさない。pushも公開もしない。結果を報告し、作業のbranchは残す（消すときは確認する） |
| 4 | 出す中身 | 案A。試し当ての結果を見てから決める。2と3を持っていけない場合の扱いも、そのときに決める |
| 5 | 版の番号と変更の記録 | 規則が増え公開の結果のschemaが変わるので、minor（1.17.0）が見込み。CHANGELOG・README・schemaの扱いは、AP06の判定表で決める |
| 6 | AP04の条件との関係 | AP04で受け入れた条件（ED02・ED03・ED06の結果差をCHANGELOG・READMEに書く）は、AP02の撤去を含めて公開するときの条件で、v1.16.2の線にはその部品がないので、このreleaseには当てはまらない。その扱いをAP06の判定表で確かめる |
| 7 | AP02と旧試験の切替 | 続けるが、このreleaseとは切り離す |

この承認で、試し当ての結果、出す中身、版の番号、releaseの検証のしかた（AP06の最終検証）、公開は決まらない。

2026-11-28、上の論点3の試し当てを行い、ユーザーがその結果を踏まえた進め方の判定表をおすすめ案で承認した。試し当ての結果と進め方は、[リリース1.17.0の記録](BEST_PRACTICE_RELEASE_1_17_0_RECORD.md)に置く（releaseの話は、旧試験の切替とは別の流れとして、そこで続ける）。

2026-11-28、リリース1.17.0のAP06（版は1.17.0、検証はhost、合格の基準、公開はユーザーが行う）を承認した（[リリース1.17.0の記録](BEST_PRACTICE_RELEASE_1_17_0_RECORD.md)§4）。

2026-11-28、ユーザーがreleaseのworktreeから1.17.0を公開し、tag `v1.17.0` と `release/1.17.0` をpushした（[リリース1.17.0の記録](BEST_PRACTICE_RELEASE_1_17_0_RECORD.md)§8）。旧試験の切替とAP02の撤去は、この公開に含まれていない。
