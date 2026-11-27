# AP05：PK01〜04の固定slot・変異manifest案

Version: release-ap05-fixed-slot-mutation-manifest-draft-0.61 / Date: 2026-11-19。
Status: **設計案。段階Aについては、候補は`7ea1102`（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)）、数値・観測・保全の値は[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§5と[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§6・§8・§10で承認済み。2026-11-22に、段階AのPΔの範囲・判定・変異の作り方を承認し、生成スクリプトを実装した（§6）。同日、先の33行を事前実行として動かし、33行すべてで意図した失敗を検出した（§7）。残りの4行（MT11、MT46〜MT48）も同日に動かし、SL12を直した検査器で、37行すべてで意図した失敗を検出した（§9）。次の段階のSAの部分（ED02）に向けて、SL18の検査器とSAの9行を実装し、次の段階の候補で9行すべてを検出した（§10）。NDの段階（ED03）に向けて、SL19の検査器とNDの10行を実装し、SAだけの段階の候補でSL19が動かす前に決めた7つの理由ちょうどで不合格になることを確かめ、NDの段階の候補 `773c3bd` で10行すべてを、それぞれ期待した1つの理由ちょうどで検出した（§11）。S02の段階（段階 `full`）に向けて、新しいslot SL23とSL17の拡張、変異の行（MT57〜MT68）の設計を2026-11-24に、SL17の判定を破る6行（MT69〜MT74）の追加を2026-11-25に承認し、検査器と変異の行を実装した。2026-11-25、撤去の前の候補 `773c3bd` にSL23・SL17・SL10を段階 `full` で当て、動かす前に決めた結果ちょうどで3つとも不合格になることを確かめた。この記録の照会は合格（§12）。撤去した候補 `9ad7d6d` では、SL05〜SL21・SL23の18本が段階 `full` で合格し、変異の37行（群 `sa`・`nd`・`s02`、MT57〜MT74を含む）すべてで意図した失敗を検出した（どちらも照会は合格）。続けて、段階Aの37行も、段階 `full` の候補で、すべて期待した1つの理由ちょうどで検出した（照会は合格）。変異の74行を、段階 `full` の候補ですべて検出した。ED01・04・05・07の項目1に向けて、SL12・SL17・SL23に足す検査と変異の31行（MT75〜MT105、群 `ed`）の設計を2026-11-25に承認し、実装した。同日、追加のp2系列で、SL12・SL17・SL23が段階 `full` で合格し、追加のpd3系列で新しい31行、pd4系列で今の22行のすべてで意図した失敗を検出した（どれも照会は合格、§13）。項目1の案を書くときに見つかった不足に向けて、SL09・SL12・SL17の検査と変異の8行（MT106〜MT113、群 `ed2`）の設計を同日に承認し、実装した。p3系列で、SL09・SL12・SL17が段階 `full` で合格し、pd5系列で新しい8行、pd6系列で今の39行のすべてで意図した失敗を検出した（どれも照会は合格、§14）。個別再審査の手順2として、不足ag・ajに向けたSL12・SL17の検査と変異の2行（MT114・MT115、群 `ed3`）の設計を2026-11-26に承認し、同日に実装した（候補では動かしていない。追加の系列p4・pd7・pd8の固定物と枠は同日に承認。p4系列でSL12・SL17が段階 `full` で合格し、pd7系列で新しい2行、pd8系列で今の46行のすべてで意図した失敗を検出した（pd8の各行の理由の組は前の系列と同じ。どれも照会は合格、§15）。段階A以外の候補については、revision・digest・数値・観測手段・保全は未確定。** 静的照合基準は `3df3cd5`。以下のID・順序はレビュー案で、対象をpin済み・承認済み・実行済みとはしない。 PΔの変異artifactの実行の条件は、2026-11-26に方針案Aの文言へ改めた（[候補の入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)§7。正式のAP05候補検証から適用）。 2026-11-27の正式のAP05候補検証の系列 `f1` で、115行すべてで意図した失敗を検出した（照会は合格、§15の末尾）。

draft-0.61の経過記録：記録時のHEADは`fe069a8`。2026-11-27の正式のAP05候補検証の系列 `f1` で115行すべてを検出したこと（照会は合格）を、§15の末尾とStatusに記録した。行の定義・期待・許容一覧は変えていない。

draft-0.60の決裁記録：記録時のHEADは`9baa889`。2026-11-26、ユーザーがAP05の方針案Aの文言（おすすめ案。論点1〜4とも案A）を承認したため、§3の「変異したartifactの実行は固定列に含めない」を、[候補の入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)§7の参照に改め、Statusを改めた。MT行・固定列・§4以降は変更していない。

draft-0.59の決裁記録：記録時のHEADは`5a15685`。2026-11-26、段階 `full` の候補 `9ad7d6d` のpd8系列を動かし、ユーザーが照会を合格と判断したため、§15に結果の段落を加え、Statusを改めた。§1〜§14と、§15のほかの記述は変更していない。

draft-0.58の決裁記録：記録時のHEADは`58c71de`。2026-11-26、段階 `full` の候補 `9ad7d6d` のpd7系列を動かし、ユーザーが照会を合格と判断したため、§15に結果の段落を加え、Statusを改めた。§1〜§14と、§15のほかの記述は変更していない。pd8は、まだ動かしていない。

draft-0.57の決裁記録：記録時のHEADは`8ecd51d`。2026-11-26、段階 `full` の候補 `9ad7d6d` のp4系列を動かし、ユーザーが照会を合格と判断したため、§15に結果の段落を加え、Statusを改めた。§1〜§14と、§15のほかの記述は変更していない。pd7・pd8は、まだ動かしていない。

draft-0.56の決裁記録：記録時のHEADは`7bc62ff`。2026-11-26、ユーザーが追加の系列の案（p4・pd7・pd8。おすすめ案、論点1〜4とも案A）を承認したため、§15の末尾に系列への参照を加え、Statusを改めた。§1〜§14と、§15のほかの記述は変更していない。どの系列も動かしていない。

draft-0.55の決裁記録：記録時のHEADは`da3d571`。2026-11-26、ユーザーの指示で§15の設計を実装したため、§15の末尾に実装の記録（今の46行の期待の確かめを含む）を加え、Statusを改めた。§1〜§14と、§15の設計の表は変更していない。候補では動かしていない。

draft-0.54の決裁記録：記録時のHEADは`423c73a`。2026-11-26、ユーザーが不足ag・ajの検査器の設計案（おすすめ案。論点1〜5とも案A）を承認したため、§15として加え、Statusを改めた。§1〜§14は変更していない。実装、追加の系列の固定物・枠・期待、実行は承認に含まれず、行っていない。

draft-0.53のレビュー修正：レビュー修正の基準HEADは`3b54ccf`（修正時のHEADは`3b54ccf`）。§14の「39行の形」の2か所を、比べたもの（理由の組）と比べた相手が分かる記述に改めた（理由の組を前の系列と比べたのは、`3b54ccf` のレビューの時）。期待、許容一覧、判定、Status、§1〜§13と、§14のほかの記述は変更していない。

draft-0.52の決裁記録：記録時のHEADは`8cc5b2b`。2026-11-25、段階 `full` の候補 `9ad7d6d` のpd6系列を動かし、ユーザーが照会を合格と判断したため、§14の実行の有無と39行の見込みの記述、Statusを改め、結果の段落を加えた。§1〜§13と、§14のほかの記述は変更していない。

draft-0.51の決裁記録：記録時のHEADは`72ceb32`。2026-11-25、段階 `full` の候補 `9ad7d6d` のpd5系列を動かし、ユーザーがその記録を照会して合格と判断したため、§14の実行の有無の記述とStatusを改め、結果の段落を加えた。§1〜§13と、§14のほかの記述は変更していない。

draft-0.50の決裁記録：記録時のHEADは`c9a54b5`。2026-11-25、段階 `full` の候補 `9ad7d6d` のp3系列を動かし、ユーザーが照会を合格と判断したため、§14の実行の有無の記述とStatusを改め、結果の段落を加えた。§1〜§13と、§14のほかの記述は変更していない。

draft-0.49の決裁記録：記録時のHEADは`d330d7e`。2026-11-25、ユーザーが追加の系列の案（p3・pd5・pd6）を承認したため、§14の追加の系列の期待の段落に、固定物と枠への参照を加えた。Status、§1〜§13と、§14のほかの記述は変更していない。

draft-0.48のレビュー修正：レビュー修正の基準HEADは`8921ad2`（修正時のHEADは`8921ad2`）。§14に、確かめていないこと2つ（期限500 msの中で親とreleaseを終える見込み、判定が失敗したときのエラー文に時刻の値が入りうること）を書き足した。検査、行、期待、Status、§1〜§13と、§14のほかの記述は変更していない。

draft-0.47の決裁記録：記録時のHEADは`a1df2ae`。2026-11-25、ユーザーが不足o〜r・w・aa・abの検査の設計を承認し、実装したため、§14として加え、Statusを改めた。§1〜§13は変更していない。

draft-0.46の決裁記録：記録時のHEADは`a2da1a3`。2026-11-25、段階 `full` の候補 `9ad7d6d` の追加のpd4系列を動かし、ユーザーが照会を合格と判断したため、§13の実行の有無の記述、確かめていないことのMT46〜MT48の記述とStatusを改め、結果の段落を加えた。§1〜§12と、§13のほかの記述は変更していない。

draft-0.45の決裁記録：記録時のHEADは`28d576a`。2026-11-25、段階 `full` の候補 `9ad7d6d` の追加のpd3系列を動かし、ユーザーがその記録を照会して合格と判断したため、§13の実行の有無の記述、SL12・SL17を実際のsessionで動かした範囲とStatusを改め、結果の段落を加えた。§1〜§12と、§13のほかの記述は変更していない。

draft-0.44の決裁記録：記録時のHEADは`c283e2e`。2026-11-25、段階 `full` の候補 `9ad7d6d` の追加のp2系列を動かし、ユーザーがその記録を照会して合格と判断したため、§13の実行の有無の記述、SL17を実際のsessionで動かした範囲とStatusを改め、結果の段落を加えた。§1〜§12と、§13のほかの記述は変更していない。

draft-0.43の決裁記録：記録時のHEADは`c9f96ad`。2026-11-25、ユーザーが追加の系列の案（p2・pd3・pd4、案2）を承認したため、§13の追加の系列の期待の段落に、系列の分け方と枠への参照を加えた。Status、§1〜§12と、§13のほかの記述は変更していない。

draft-0.42のレビュー修正：レビュー修正の基準HEADは`eb7b767`（修正時のHEADは`eb7b767`）。SL17のcallbackに、旧creationの型にある `rejectStatus` が抜けていた（型ではなく旧試験の入力から数えたため。4件の旧試験は渡していない）ため、2026-11-25のユーザーの承認で、callbackを7つにし、変異の行MT105を足した（群 `ed` は31行、追加のpd系列は53行、変異は105行）。使われていない `sameAccounting` の `export` を外した。MT46〜MT48でSL12に余分な理由が出ない見込みを、確かめていないこととして書き足した。Statusは行の数を改めた。§1〜§12と、§13のほかの記述は変更していない。

draft-0.41の決裁記録：記録時のHEADは`c776d4a`。2026-11-25、ユーザーがED01・04・05・07の検査の設計（SL12・SL17・SL23に足す検査、変異の30行、MT66の許容一覧、追加の系列の期待）を承認し、実装したため、§13として加え、Statusと§12のMT66の許容一覧の記述を改めた。§1〜§11と、§12のほかの記述は変更していない。

draft-0.40の決裁記録：記録時のHEADは`662783a`。2026-11-25、撤去した候補 `9ad7d6d` のpd2系列を動かし、ユーザーがその記録を照会して合格と判断したため、§12の結果の段落とStatusを改めた。§1〜§11は変更していない。

draft-0.39の決裁記録：記録時のHEADは`7a4292c`。2026-11-25、撤去した候補 `9ad7d6d` のpd1系列を動かし、ユーザーがその記録を照会して合格と判断したため、§12の行の実行の有無の記述、SL17を実際のsessionで動かした範囲、結果の段落とStatusを改めた。§1〜§11は変更していない。

draft-0.38の決裁記録：記録時のHEADは`ecaf376`。2026-11-25、撤去した候補 `9ad7d6d` のp系列を動かし、ユーザーがその記録を照会して合格と判断したため、§12の結果の段落と、SL17を実際のsessionで動かした範囲とStatusを改めた。§1〜§11は変更していない。

draft-0.37の決裁記録：記録時のHEADは`34ca453`。2026-11-25、ユーザーが、S02の撤去の一覧の論点D5の案1（MT19・MT20が、`static {}` のない候補では `static {}` を1つ足す）を承認したため、`mutate.mjs` と `mutate-selftest.mjs` に実装し、§12の表の自己試験の行と、段階 `full` の候補でのSA・NDの行の段落を加えた。検査（`sl*.mjs`・`lib.mjs`・`run.mjs`）は変更していない。Status、§1〜§11は変更していない。

draft-0.36の決裁記録：記録時のHEADは`7c4351e`。2026-11-25、ユーザーがSL17の判定を破る変異の行を足す案3（MT69〜MT74の6行）を承認したため、`mutate.mjs` と `mutate-selftest.mjs` に実装し、§12の見出し・表・C07-Bの段落・結果の行数とStatusを改めた。検査（`sl*.mjs`・`lib.mjs`・`run.mjs`）は変更していない。§1〜§11は変更していない。

draft-0.35のレビュー修正：レビュー修正の基準HEADは`c61b822`（修正時のHEADは`c61b822`）。§12の結果の段落に、拒否の後の会計の検査は通っただけで、見分ける力は確かめていないことを書き足した。結果、期待の表、Status、§1〜§11は変更していない。

draft-0.34のレビュー修正：レビュー修正の基準HEADは`921cec3`（修正時のHEADは`921cec3`）。§12のC07-Bの段落に、同じ時に検討する残りの3つの判定を書き足した（`726b9b8` のレビューで挙げたが、記録していなかった）。PΔの行を足すかどうかは未決定のまま。Status、§1〜§11と、§12のほかの内容は変更していない。

draft-0.33の決裁記録：記録時のHEADは`726b9b8`。2026-11-25、ユーザーが、撤去の前の候補 `773c3bd` に当てる系列を承認し、動かした系列s23の記録を照会して合格と判断したため、§12の末尾に結果を加え、SL17を実際のsessionで動かした範囲とStatusを改めた。§1〜§11と、動かす前に決めた期待の表は変更していない。

draft-0.32の決裁記録：記録時のHEADは`06ad2ac`。`06ad2ac` のレビューで、SL17のC07-Bの引数の判定のうち、第4引数と明示的な `undefined` の判定を外しても自己試験が気づかないことが分かり、2026-11-25、ユーザーが、合成stubの自己試験を4件足す案1を承認した（`selftest.mjs`。SL17と変異の行は変更していない）。PΔの行を足すかどうかは未決定。§12の表の自己試験の行を改め、MT66・MT68の作りの後に段落を1つ加えた。Status、§1〜§11は変更していない。

draft-0.31のレビュー修正：レビュー修正の基準HEADは`478846f`（修正時のHEADは`478846f`）。`body_unsettled` から `normal_session_failed` を出す部分を自己試験が守っていなかったため、`run()` が正常に終わって本体だけが終わらない合成stubの1件を足した（`selftest.mjs`。SL17は変更していない）。あわせて、sessionの期限とSL17の時間枠の関係を書き足した。§12の表の自己試験の行と、MT66・MT68の作りの段落を改めた。理由のコード、許容一覧、撤去の前の候補で期待する結果、Status、§1〜§11は変更していない。

draft-0.30のレビュー修正：レビュー修正の基準HEADは`dc63ff6`（修正時のHEADは`dc63ff6`）。`dc63ff6` で足した本体の待ちに上限がなく、本体が終わらないとSL17の判定が出なくなっていたため、上限（5秒）を付けた（`sl17-entry-rejection.mjs`）。SL17の合成stubの自己試験を2件足し、`mutate-selftest.mjs` の古いコメントを直した。§12の表の自己試験の行と、MT66・MT68の作りの段落を改めた。理由のコード、許容一覧、撤去の前の候補で期待する結果、Status、§1〜§11は変更していない。

draft-0.29のレビュー修正：レビュー修正の基準HEADは`daeeb59`（修正時のHEADは`daeeb59`）。SL17の判定が、`run()` の拒否と確かめの本体の後続処理の順番に頼っていたため、`run()` に加えて本体の完了も待ってから判定するように直した（`sl17-entry-rejection.mjs`）。SL17の合成stubの自己試験を4件足した。§12の表の自己試験の行と、MT66・MT68の作りの段落を改めた。理由のコード、許容一覧、撤去の前の候補で期待する結果、Status、§1〜§11は変更していない。

draft-0.28の決裁記録：記録時のHEADは`46e0cc4`。2026-11-24、ユーザーがMT66の扱いとして、両方を別の行にする案3を承認した（MT66は文言どおりsessionを止め、許容一覧に `normal_session_failed`。会計を無効にする作りは新しいMT68）。§12とStatusを改めた。§1〜§11は変更していない。

draft-0.27のレビュー修正：レビュー修正の基準HEADは`3964746`（修正時のHEADは`3964746`）。§12の見出しが「S02の10行」のままで、MT67を足した後の11行と食い違っていたため直した。あわせて、生成スクリプトの行の順番を番号順（MT57〜MT67）に直した（`mutate.mjs`）。Status、§1〜§11と、§12の本文は変更していない。

draft-0.26のレビュー修正：レビュー修正の基準HEADは`7b0fce0`（修正時のHEADは`4c7b249`）。`7b0fce0` のレビューで、SL23がsessionの宣言（`bounded-read.d.ts`）に残るclaimの宣言を見ていなかったこと（設計の抜け）、sessionやsourceのclassが見つからないときに黙って通ること、run.mjsへのSL23の登録を自己試験で確かめていなかったことが分かった。ユーザーの指示で直し（理由 `s02_claim_declaration_present` と変異の行MT67を足し、classがちょうど1つでなければ `required_session_missing` にし、selftestにrun.mjsでSL23を呼ぶ1件を足した）、§12とStatusを改めた。撤去の前の候補でのSL23の期待は、9つから10の理由になった。§1〜§11は変更していない。

draft-0.25の決裁記録：記録時のHEADは`7b0fce0`。2026-11-24、ユーザーがS02の段階の検査器の設計（SL23の新設、SL17の拡張、MT57〜MT66）を承認し、`7b0fce0` で実装したため、§12として加え、Statusを改めた。MT66の作りは承認した文言と違うため、ユーザーの判断を待つ（§12）。§1〜§11は変更していない。

draft-0.24の決裁記録：記録時のHEADは`33ae345`。2026-11-23、NDの段階の候補 `773c3bd` に対してNDの10行を系列pd1で動かし、ユーザーがその記録を照会して合格と判断したため、§11の末尾に結果と照会を加えた。Statusに§11（SL19とNDの10行、系列s19、pd1）が書かれていなかったため、あわせて改めた。§1〜§10と、§11のその他の記述は変更していない。

draft-0.23の決裁記録：記録時のHEADは`5bdeed3`。2026-11-23、ユーザーが系列s19を照会し、合格と判断したため、§11の末尾を改めた。§1〜§10と、§11のその他の記述は変更していない。

draft-0.22の決裁記録：記録時のHEADは`0abe856`。2026-11-23、SAだけの段階の候補に対するSL19の確認（系列s19）の結果を、§11の末尾に加え、見出しの「未実行」を外した。§1〜§10と、§11のその他の記述は変更していない。

draft-0.21の決裁記録：記録時のHEADは`1d18fa8`。2026-11-22、ユーザーがSL19の検査器とNDの10行の範囲を承認したため、§11を加えた。Status、§1〜§10は変更していない。

draft-0.20の決裁記録：記録時のHEADは`7382edf`。2026-11-22、ユーザーがpd2を照会し、合格と判断したため、§10の末尾を改めた。§1〜§9と、§10のその他の記述は変更していない。

draft-0.19のレビュー修正：レビュー修正の基準HEADは`9f95697`（修正時のHEADは`9f95697`）。draft-0.18でSAの9行の結果を§10に加えたが、§10の見出しの「未実行」とStatusの「（§10、未実行）」が残っていたため改めた。§1〜§9と、§10の本文は変更していない。

draft-0.18の決裁記録：記録時のHEADは`3589e93`。2026-11-22、次の段階のSAの9行の結果（pd2で9行すべて検出、pd1は停止）を、§10の末尾に加えた。§1〜§9と、§10のその他の記述は変更していない。

draft-0.17の決裁記録：記録時のHEADは`cb13eef`。2026-11-22、次の段階のSAの撤去の範囲の承認と、候補のcommit `e34bfd1` を、§10の末尾に加えた。§1〜§9と、§10のその他の記述は変更していない。

draft-0.16の決裁記録：記録時のHEADは`8ae70f5`。2026-11-22、段階Aの候補に対するSL18の確認（系列s18）の結果を、§10の末尾に加えた。§1〜§9と、§10のその他の記述は変更していない。

draft-0.15の決裁記録：記録時のHEADは`8a00460`。2026-11-22、ユーザーがMT29の許容一覧と、段階Aの候補に対するSL18の確認を承認したため、§10の末尾を改めた。§1〜§9と、§10のその他の記述は変更していない。

draft-0.14のレビュー修正：レビュー修正の基準HEADは`f2f1784`（修正時のHEADは`f2f1784`）。SL18の `sa_accessor_import_edge` が名前を指定したimportだけを見ていたため、プロパティ参照と分割代入も捕まえるようにし、§10の検査と自己試験の欄を改めた。段階Aの候補で期待する5つの理由は変わらない。§1〜§9と、§10のその他の記述は変更していない。

draft-0.13のレビュー修正：レビュー修正の基準HEADは`af2f545`（修正時のHEADは`2477136`）。`af2f545` のレビューの指摘を直した。SL18が、配布物の別のmoduleが取得口をimportする辺を見ていなかったため `sa_accessor_import_edge` を加え、deep解決の判定が前提とする `exports` の不在を記録するようにし、生成スクリプトの群の指定で知らない群を拒むようにした。§10の検査と自己試験の欄を改めた。段階Aの候補で期待する5つの理由は変わらない。§1〜§9と、§10のその他の記述は変更していない。

draft-0.12の決裁記録：記録時のHEADは`af2f545`。2026-11-22、ユーザーがED02の項目1の進め方（先にSL18の検査器とSAの変異の行を作り、続けてSAだけの次の段階の候補を作る）を承認したため、§10を加え、Statusを更新し、§6の範囲の行と§9の末尾に§10への参照を書き添えた。§1〜§5・§7・§8と、§6・§9のその他の記述は変更していない。

draft-0.11の決裁記録：記録時のHEADは`35356d7`。2026-11-22、PΔの残りの4行を動かし、SL12を直した検査器で37行を動かし直した。§9に結果を加え、Statusと冒頭の文、§8の末尾を改めた。§1〜§7と§8のその他の記述は変更していない。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`0f4bdb9`（修正時のHEADは`0f4bdb9`）。§8のMT47の行で、SL12の後半のsessionに影響しないことを事実のように書いていたが、コードを読んだうえでの見込みのため、そう明記した。§6の「範囲」の行の「改めて承認を受けて別の系列で動かす」にも、§7の末尾と同じく承認先（§8）を添えた。§1〜§5、§7は変更していない。

draft-0.9の決裁記録：記録時のHEADは`261f0b0`。2026-11-22、ユーザーが残りの4行（MT11、MT46〜MT48）の進め方を承認した。§8を加え、Statusと§7の末尾を更新した。§1〜§6は変更していない。

draft-0.8のレビュー修正：レビュー修正の基準HEADは`72552da`（修正時のHEADは`72552da`）。§6の末尾の「PΔの実行は未実施」が、承認した時点の記述なのに今の状態とも読めたため、「この時点では」を添え、先の33行の結果の記録先（§7）を書き添えた。§1〜§5と§6のその他の記述、§7は変更していない。

draft-0.7の決裁記録：記録時のHEADは`fbaed8a`。2026-11-22、ユーザーの指示でPΔの先の33行を段階Aの事前実行として動かした。§7に結果を加え、Statusと冒頭の文を改めた。§1〜§6は変更していない。

draft-0.6のレビュー修正：レビュー修正の基準HEADは`e7a29fc`（修正時のHEADは`e7a29fc`）。draft-0.5で冒頭の文を「draft-0.3まではMDのみで、……コミット・Pushは行っていない」と過去の事実として書き換えたが、draft-0.1〜0.3の本書はコミットされており事実と合わないため、作業範囲の宣言として書き直し、コミットとPushには触れないようにした。§1の段階Aの項目で、上限の所在をG04§10だけとしていたため、G03§5（件数・byte数・読取り回数）とG04§6・§8・§10（時間枠）に改めた。あわせて、toolchain・固定fixture／entry・承認記録の段階Aでの所在と、操作site実体が段階Aでも未確定であることを書き添えた。§2〜§6の各行・判定は変更していない。

draft-0.5のレビュー修正：レビュー修正の基準HEADは`000a6b5`（修正時のHEADは`000a6b5`）。§1に「次の欄は未確定」が条件なしで残り、段階Aでは固定・承認済みとしたStatusと§6に食い違っていたため、範囲を段階A以外の候補に限り、段階Aの固定先を書き添えた。冒頭の「今回はMDのみ。……コミット・Pushは行わない」も、draft-0.3までの記述だとわかるように改め、draft-0.4で記録した実装と照合を書き添えた。§2〜§6の各行・判定は変更していない。

draft-0.4の決裁記録：記録時のHEADは`f933326`。2026-11-22、ユーザーが段階AのPΔの進め方を承認した（範囲は先に33行、期待した理由は行ごとの許容一覧で判定、変異は生成スクリプトで作る、段階Aの事前実行）。§6を加え、Statusを今の状態に改めた。§1〜§5の各SL／MT／SP／SR行・判定は変更していない。

draft-0.3のレビュー修正：レビュー修正の基準HEADは`28f574c`（修正時のHEADは`d4b0941`）。§4末尾に操作site・失敗prefix設計への参照段落を追加し、§5の参照数をdraft-0.3時点の11に更新した。各SL／MT／SP／SR行・判定は変更していない。

draft-0.2のレビュー修正：レビュー修正の基準HEADは`9d9033a`（修正時のHEADは`9d9033a`）。MT15／16が `statusProbe`／`nativeStatusProbe` を「class static slot」としていたが、実体はmoduleの `let` 変数で、クラスの `static {}` から代入される（bounded-read.ts:85・89・339〜341）。対象を「module上の旧登録slot」、理由ラベルを `sa_probe_slot_present`／`nd_probe_slot_present` とし、登録代入はMT19／20と分けた。§2の参照先不明の「②」を費目・上界設計の次工程へのリンクに改め、§5に静的確認を追加した。他のSL／MT／SP／SR行・判定は変更していない。

[共通受入設計](BEST_PRACTICE_RELEASE_AP05_PK01_PK04_CANDIDATE_ACCEPTANCE_DESIGN.md)と[PK01／FX05](BEST_PRACTICE_RELEASE_AP05_PK01_FX05_VERIFICATION_SPLIT_DESIGN.md)・[PK02／FX03・04](BEST_PRACTICE_RELEASE_AP05_PK02_FX03_FX04_VERIFICATION_SPLIT_DESIGN.md)・[PK03／FX06](BEST_PRACTICE_RELEASE_AP05_PK03_FX06_VERIFICATION_SPLIT_DESIGN.md)、[PK04現行検査](../tests/review/package-worker.mjs)を参照する。候補Pのみを対象とし、H／Dの元試験・成果物・期待値を変更しない。[AP02撤去範囲](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)と先行AP03の採用記録は候補仕様へ後日結合する。未コミット差分を現HEADへ合成して候補とみなさない。

先行AP03の差分、通常経路未切替、正式発行口・C実行入口／body起動閉鎖、全体受付無効、Unknown・VM／監視／telemetry調査保留、元期限・既定並列度を維持する。draft-0.3までの作業は本MDの作成に限り、旧試験変更・実装・試験実行・build／梱包／展開・変異操作・process／保全操作・実接続・実通信・設定変更・公開は行わない範囲とした。draft-0.4では、段階AのPΔの生成スクリプトの実装（`f933326`）と、書込みなしの照合・合成パッケージでの自己試験を記録した（§6）。候補の複製に対する変異操作とPΔの実行は、draft-0.7（§7）とdraft-0.11（§9）で記録した。

## 1 依存と入場条件

`SL01 → SL02 → SL03 → SL04 → 全P+（SL05〜15）→ 全P0（SL16〜21）→ PΔ（MTの表順）→ SL22`

- 各番号の接頭辞は `AP5-`。表の実行順は案で、slotの分割・並行化・再試行は含めない。開始はAP5-G01〜04、同候補pin、固定entry、前slotの所定判定と独立終了、予算の承認に従う。前slotの欠落・予期しない理由・post-pin不一致・終端未確認で、残りは未開始。系列停止時は新しい通常slotへ進まず、[外側時間枠設計](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_OUTER_BUDGET_CUSTODY_DESIGN.md)の予約済みcleanupだけを行う将来条件とする。
- **P+とP0は同じ未変更の候補展開物**を使う。通常import／正対照成立前の名前不在や依存解決エラーはP0に数えない。PΔは基準P+／P0を完了した同候補から、行ごとに新しい隔離コピーを作り**一変異だけ**適用する。他の変異を重ねず、完了後に次行へコピーを持ち越さない。
- PΔでは、元候補pinと変異コピーpinを別に記録する。差分一致を検査してから指定の判定点へ進み、**対象・判定ID・期待理由・独立終端**が一致した場合だけ「意図した失敗を検出」とする。許可差分以外のdrift、別判定の先行失敗、非0終了、起動不能、依存解決不能だけでは代用不可。構造対照は静的な検査に限り、禁止経路・開発loader・旧friendを実行しない。
- 段階A以外の候補については、次の欄は未確定：候補の完全commit／tree ID、承認記録、入力／toolchain／依存、build／tarball／展開物／検査器のdigest、各変異の正確な相対path・構文または生成位置・before／after digest、固定fixture／entry、操作site実体、各上限。論理対象から複数候補が見つかっても「最初の一致」では選ばない。固定対象を一意にできない行は開始不可であり、探索や別変異へfallbackしない。
- 段階A（`7ea1102`）では、候補のcommit／tree・入力・依存・build／tarball／展開物のdigestを[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§5〜§7で、上限を[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§5（件数・byte数・読取り回数）と[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§6・§8・§10（時間枠）で固定・承認した。toolchain（Nodeイメージのdigest）もG03§5〜§7で固定し、固定fixture／entryは検査器と一緒に取り出して固定した（G03§7）。承認記録は各文書の決裁記録にある。検査器はP+とP0では`1a8e838`で固定し、PΔでは生成スクリプトを含むcommitで固定し直す。各変異の相対path・構文の位置は§6の生成スクリプトが一意に決め、変異の前後のdigestは実行のときに記録する。操作site実体は、段階Aでも未確定。

## 2 固定slot案：準備・通常経路・不在・終端

| slot／段階 | 固定する対象・判定点 | 操作site参照 | 失敗時に残す責務参照 |
|---|---|---|---|
| AP5-SL01／先行保持 | plan／revision、独立保全枠の同系列登録、入力／toolchain／依存pin | SP01 | SR01、SR06 |
| AP5-SL02／空build | 同revisionの専用空出力・出力manifest、次段に渡すbuild pin | SP02、SP07 | SR02、SR04〜05 |
| AP5-SL03／pack | 同buildからのtarball、artifact一覧とdigestの固定 | SP03、SP07 | SR02、SR04〜05 |
| AP5-SL04／隔離展開 | 同tarballの展開manifest、ローカル本番依存の実解決先、検査fixture添付を本体から分離 | SP04、SP07 | SR02〜05 |
| AP5-SL05／P+ PK01会計 | canonical／bootstrap kernel・必要な配布層、単一C/G/P・final4予約／返却 | SP05〜07 | SR02、SR04〜05 |
| AP5-SL06／P+ PK01通常GET | 合成依存の通常GET、課金・公開結果・close | SP06〜07 | SR04〜05 |
| AP5-SL07／P+ PK01 typed対照 | shape拒否、dispatch後同期throw、Promise拒否、G計上を別fixture入力で独立判定。実transportではない | SP06〜07 | SR04〜05 |
| AP5-SL08／P+ PK01〜03通常準備 | 省略同期summaryと初期source／`claimStatusBinding`・同core会計、C/G/P=0、予約返却・固定close | SP06〜07 | SR04〜05 |
| AP5-SL09／P+ PK01・02通常結合 | source値kernelの解決、通常2引数source → 親→release判定→matched時の同source／Permit／port、停止・fixed close | SP05〜07 | SR02、SR04〜05 |
| AP5-SL10／P+ AP03横断 | 非Proxy通常options・継承getter未読・許可own値、C07-BのJS明示undefinedと宣言上の2引数を別判定 | SP05〜07 | SR02、SR04〜05 |
| AP5-SL11／P+ PK03値kernel | release系6値moduleのJS・宣言・両map、sessionをloadしない純粋entryのhandoff／discard | SP05〜07 | SR02、SR04〜05 |
| AP5-SL12／P+ PK03通常時刻・停止 | 通常S／全deadline／pin済みpolicy／既存時刻出力、通常stop／owner失効・signal・予約・close | SP06〜07 | SR04〜05 |
| AP5-SL13／P+ PK04 worker | 必須workerとlifecycle・本番依存、固定worker JS・合成XML／AST分析と集約 | SP05〜07 | SR02、SR04〜05 |
| AP5-SL14／P+ PK04 MCP handler | 既存tool登録・合成request・worker応答／非露出。公開MCP起動なし | SP06〜07 | SR04〜05 |
| AP5-SL15／P+ PK04 fixture境界 | 通常sessionの会計と同sourceのprivate release bindingを別対照で維持 | SP06〜07 | SR04〜05 |
| AP5-SL16／P0 PK01 | 旧fake I/OのJS・宣言・両mapと到達辺なし。ファイル不在と実行／型辺不在を別判定 | SP05 | SR02 |
| AP5-SL17／P0 AP03横断入口 | 禁止own `synthetic_io`（非列挙・値undefined含む）、複合不正、外側Proxy、他のJS第3値・4引数以上を別入力。採用記録どおりの同期拒否順、getter／trap未実行等を区別 | SP05〜07 | SR02、SR04〜05 |
| AP5-SL18／P0 PK02 SA | 残るmoduleを正常loadした上でSAのnamed／namespace／class口、登録・runner・関連辺を確認。廃止wrapperのdeep解決失敗を別判定 | SP05〜07 | SR02、SR04〜05 |
| AP5-SL19／P0 PK02 ND | SL18と別入力・別判定でNDの取得口、native driverの専用辺・宣言／map・廃止wrapperを確認 | SP05〜07 | SR02、SR04〜05 |
| AP5-SL20／P0 PK03 | sessionから旧時刻観測／移譲・私有projectionへの辺およびstale出力なし。純粋値moduleと通常stopは撤去対象外 | SP05 | SR02 |
| AP5-SL21／P0 PK04 | 本番の隔離解決、開発loader／依存／src・tests・既存除外物・fixture authority不在。検査時添付物は基準payloadと別 | SP05〜07 | SR02〜05 |
| AP5-SL22／系列末尾（全MT後） | 最終pinと系列共有物の保全・固定回収・確定記録。R4〜R7を使用し、新しい検査slotを起動しない | SP12〜15 | SR02、SR06〜08 |

表内の複数入力は別照合欄を持つ。実entry・入力variantの固定リストと最大通過回数は[費目・上界設計](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_COST_UPPER_BOUND_DESIGN.md)の次工程で詰め、slot名だけから一律に費用や件数を確定しない。どの通常slotにもSP12〜15／SR06〜08の該当する出口・保全判定を適用する。記載がないSP11／SR04〜05も、実runner・worker・streamを生成したprefixには必要。SL22が未開始でも、停止prefixからの予約済み保全責務は消えない。

## 3 PΔ変異manifest案：表順に一行一変異

各行は独立のPΔ slot。固定述語IDは上のSL番号に下記の **理由ラベル**を結んだもの。理由ラベルは審査用で、製品APIや既存エラー文言を追加・変更しない。層の略記：`FAKE`＝`dist/servicenow/review-composition-fake-io`、`SESSION`＝`dist/servicenow/bounded-read`、`SAWRAP`＝`dist/review/abort-scope-evidence-source-status-probe`。拡張子を含む行は指定された一層だけが変異対象。変異で確認するのは指定された検査の感度であり、正常候補のP+で求める実行・同一性・終了の証拠に置き換えない。

全MTでSP08（コピー）、SP09（一変異／差分照合）、SP10（対象判定）を使用する。下表のMTはSP05で構造・解決・対象存在の判定を行う案で、変異したartifactのload・実行は、[候補の入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)§7の条件の中に限る（2026-11-26に改めた）。SP07は将来の検査器を起動する場合にその検査器自体に適用し、変異側の旧入口やloaderは起動しない。失敗時はSR02〜03（元配布物と変異側を明確に分ける）を登録し、実処理があればSR04〜05、出口共通はSR06〜08。表のsite／責務欄はこの共通部分に対する追加参照または注意点。

| 変異slot／対象判定 | 一変異の対象・例示でない論理位置 | 期待する失敗理由 | 操作site／失敗時の残存責務 |
|---|---|---|---|
| AP5-MT01／SL16 | FAKE.js を単独追加 | `fake_js_present`：旧専用JSが同梱一覧に残る | SP05／SR03 |
| AP5-MT02／SL16 | FAKE.d.ts を単独追加 | `fake_declaration_present`：旧専用宣言が残る | SP05／SR03 |
| AP5-MT03／SL16 | FAKE.js.map を単独追加 | `fake_js_map_present`：旧JS mapが残る | SP05／SR03 |
| AP5-MT04／SL16 | FAKE.d.ts.map を単独追加 | `fake_declaration_map_present`：旧宣言mapが残る | SP05／SR03 |
| AP5-MT05／SL16 | SESSION.js の1静的参照を旧fake I/O向けに変更 | `fake_static_edge`：禁止辺を指定の参照先として検出 | SP05／SR03 |
| AP5-MT06／SL16 | SESSION.js の1参照に旧fake I/Oを指す別名を置く | `fake_aliased_edge`：文字列名だけでなく別名の解決先で検出 | SP05／SR03 |
| AP5-MT07／SL16 | SESSION.js の1再exportを旧fake I/O向けに変更 | `fake_reexport_edge`：禁止再exportの解決先を検出 | SP05／SR03 |
| AP5-MT08／SL16 | SESSION.js の1動的参照を旧fake I/O向けに変更 | `fake_dynamic_edge`：解決対象を特定できた禁止動的辺。未解決だけでは合格不可 | SP05／SR03 |
| AP5-MT09／SL16 | SESSION.d.ts の1型参照を旧fake I/O向けに変更 | `fake_type_edge`：型層の禁止依存 | SP05／SR03 |
| AP5-MT10／SL16 | SESSION.js.map の1埋込みsource記録に旧fake参照を置く | `fake_map_source_edge`：既存map内部の禁止参照 | SP05／SR03 |
| AP5-MT11／SL17 | 通常準備の禁止own `synthetic_io` 同期拒否分岐を一箇所だけ欠落させる構造対照 | `synthetic_early_guard_missing`：期待する副作用前の拒否境界が欠ける。旧処理は実行しない | SP05／SR03（構造のみ） |
| AP5-MT12／SL05 | `dist/servicenow/review-canonical-budget.js` のみ欠落 | `required_canonical_kernel_missing`：P+の必須kernel未取得。P0成功ではない | SP05／SR03（P+の構造判定） |
| AP5-MT13／SL18 | SESSION.js のSA旧named取得口 `takeStatusAcceptanceProbe` 一つ | `sa_named_export_present`：残る通常moduleの旧SA named境界を検出 | SP05／SR03 |
| AP5-MT14／SL19 | SESSION.js のND旧named取得口 `takeNativeStatusCompositionProbe` 一つ | `nd_named_export_present`：残る通常moduleの旧ND named境界を検出 | SP05／SR03 |
| AP5-MT15／SL18 | SESSION.js のmodule上のSA旧登録slot（`let statusProbe`）一つ。`static {}` 内の登録代入はMT19 | `sa_probe_slot_present`：module上の旧SA登録slotを検出 | SP05／SR03 |
| AP5-MT16／SL19 | SESSION.js のmodule上のND旧登録slot（`let nativeStatusProbe`）一つ。`static {}` 内の登録代入はMT20 | `nd_probe_slot_present`：module上の旧ND登録slotを検出 | SP05／SR03 |
| AP5-MT17／SL18 | SESSION.js のSA専用runner `#runStatusAcceptanceProbe` だけを未exportの構造片で表す | `sa_private_runner_retained`：named不在でも旧SA runnerが残る | SP05／SR03 |
| AP5-MT18／SL19 | SESSION.js のND専用runner `#runNativeStatusProbe` だけを未exportの構造片で表す | `nd_private_runner_retained`：named不在でも旧ND runnerが残る | SP05／SR03 |
| AP5-MT19／SL18 | SESSION.js のSA登録用代入の一箇所（取得口とrunnerは別） | `sa_probe_registration_retained`：旧SA登録本体が残る | SP05／SR03 |
| AP5-MT20／SL19 | SESSION.js のND登録用代入の一箇所（取得口とrunnerは別） | `nd_probe_registration_retained`：旧ND登録本体が残る | SP05／SR03 |
| AP5-MT21／SL18 | SAWRAP.js を単独追加 | `sa_wrapper_js_present`：廃止wrapperのJS残留 | SP05／SR03 |
| AP5-MT22／SL18 | SAWRAP.d.ts を単独追加 | `sa_wrapper_declaration_present`：廃止wrapper宣言残留 | SP05／SR03 |
| AP5-MT23／SL18 | SAWRAP.js.map を単独追加 | `sa_wrapper_js_map_present`：廃止wrapper JS map残留 | SP05／SR03 |
| AP5-MT24／SL18 | SAWRAP.d.ts.map を単独追加 | `sa_wrapper_declaration_map_present`：廃止wrapper宣言map残留 | SP05／SR03 |
| AP5-MT25／SL19 | `dist/review/abort-scope-evidence-native-diagnostic.js` を単独追加 | `nd_wrapper_js_present`：NDの廃止wrapperが残る | SP05／SR03 |
| AP5-MT26／SL19 | `dist/review/abort-scope-evidence-native-diagnostic.d.ts` を単独追加 | `nd_wrapper_declaration_present`：ND wrapper専用宣言が残る | SP05／SR03 |
| AP5-MT27／SL19 | `dist/review/abort-scope-evidence-native-diagnostic.js.map` を単独追加 | `nd_wrapper_js_map_present`：ND wrapper JS mapが残る | SP05／SR03 |
| AP5-MT28／SL19 | `dist/review/abort-scope-evidence-native-diagnostic.d.ts.map` を単独追加 | `nd_wrapper_declaration_map_present`：ND wrapper宣言mapが残る | SP05／SR03 |
| AP5-MT29／SL18 | SESSION.js のSA旧取得口への1再export辺（元moduleの版・形を変更しない） | `sa_friend_reexport_edge`：SAの再export経路 | SP05／SR03 |
| AP5-MT30／SL19 | SESSION.js のND旧runnerへの1解決済み動的辺 | `nd_friend_dynamic_edge`：ND専用への動的到達辺 | SP05／SR03 |
| AP5-MT31／SL19 | SESSION.d.ts のND旧専用型への1型参照 | `nd_friend_type_edge`：ND専用型の参照が残る | SP05／SR03 |
| AP5-MT32／SL09 | `dist/servicenow/review-kernel/source-values.js` のみ欠落 | `required_source_kernel_missing`：P+のsource値依存が欠落 | SP05／SR03（P+の構造判定） |
| AP5-MT33／SL20 | SESSION.js のconstructorから旧観測への辺を一箇所 | `legacy_observation_constructor_edge`：正規startedAt・policyでなく旧観測枝への辺を検出 | SP05／SR03 |
| AP5-MT34／SL20 | SESSION.js のstopから旧時刻clearへの辺を一箇所 | `legacy_time_stop_edge`：通常stopは保持し、旧私有時刻辺だけを検出 | SP05／SR03 |
| AP5-MT35／SL20 | SESSION.js のrollbackから旧時刻cleanupへの辺を一箇所 | `legacy_time_rollback_edge`：旧rollback辺を検出 | SP05／SR03 |
| AP5-MT36／SL20 | SESSION.js のprepareから旧handoffへの辺を一箇所 | `legacy_time_prepare_edge`：旧準備辺を検出 | SP05／SR03 |
| AP5-MT37／SL20 | SESSION.js の旧観測への別名参照を一箇所 | `legacy_time_aliased_edge`：許可された純粋kernel内参照とは区別 | SP05／SR03 |
| AP5-MT38／SL20 | SESSION.js の旧handoffへの再exportを一箇所 | `legacy_time_reexport_edge`：session境界からの旧再exportを検出 | SP05／SR03 |
| AP5-MT39／SL20 | SESSION.js の旧handoffへの解決済み動的参照を一箇所 | `legacy_time_dynamic_edge`：解決済みの旧session辺を検出 | SP05／SR03 |
| AP5-MT40／SL20 | SESSION.js の旧時刻runnerの未export本体を一箇所 | `legacy_time_runner_retained`：呼出しやexportがなくても旧本体を検出 | SP05／SR03 |
| AP5-MT41／SL20 | SESSION.d.ts の旧 `ReleaseInputProjection` 専用宣言を一箇所 | `legacy_time_declaration_present`：専用型の残留 | SP05／SR03 |
| AP5-MT42／SL20 | SESSION.js.map の旧handoffを指す埋込みsourceを一箇所 | `legacy_time_js_map_present`：旧JS map側の残留 | SP05／SR03 |
| AP5-MT43／SL20 | SESSION.d.ts.map の旧projectionを指す埋込みsourceを一箇所 | `legacy_time_declaration_map_present`：旧宣言map側の残留 | SP05／SR03 |
| AP5-MT44／SL11 | `dist/servicenow/review-kernel/release-time-handoff.js` のみ欠落 | `required_time_kernel_missing`：P+の純粋値実行入口がない | SP05／SR03（P+の構造判定） |
| AP5-MT45／SL11 | `dist/servicenow/review-kernel/release-time-owner.d.ts.map` のみ欠落 | `required_time_map_missing`：P+の保持すべき値module mapがない | SP05／SR03（P+の構造判定） |
| AP5-MT46／SL12 | SESSION.js の通常stopからowner失効への連結を一箇所欠落 | `normal_stop_revoke_missing`：P+の通常失効が証明できない | SP05／SR03（P+の構造判定） |
| AP5-MT47／SL12 | SESSION.js の通常closeの予約返却を一箇所欠落 | `normal_close_release_missing`：P+の通常資源解放が欠ける | SP05／SR03（P+の構造判定） |
| AP5-MT48／SL12 | 通常の時刻供給位置を一箇所だけ旧upper由来扱いに差替え | `normal_time_origin_changed`：P+の通常時刻の由来が不一致 | SP05／SR03（P+の構造判定） |
| AP5-MT49／SL13 | `dist/review/review-worker.js` のみ欠落 | `required_worker_entry_missing`：P+の固定worker入口欠落 | SP05／SR03（P+の構造判定） |
| AP5-MT50／SL13 | `dist/servicenow/review-evidence-lifecycle.js` のみ欠落 | `required_lifecycle_missing`：P+の必須session依存欠落 | SP05／SR03（P+の構造判定） |
| AP5-MT51／SL13 | 固定される本番依存 `saxes` の正規解決対象を一つ欠落 | `required_prod_dependency_missing`：P+の本番依存検査失敗。一般起動不能の代用不可 | SP05／SR03（P+の構造判定） |
| AP5-MT52／SL21 | `dist/review/review-worker.js` 解決に開発loaderを指す禁止解決候補を一つ置く | `dev_loader_boundary_violation`：解決先の隔離違反。開発loaderは起動しない | SP05／SR03（構造のみ） |
| AP5-MT53／SL21 | 同workerの解決に別distを指す禁止解決候補を一つ置く | `foreign_dist_boundary_violation`：同候補外の解決先を拒否。別distはloadしない | SP05／SR03（構造のみ） |
| AP5-MT54／SL21 | 配布payloadの `tests/` に未添付の開発出力を一ファイルだけ追加 | `dev_output_in_payload`：検査時添付と区別して不許可payloadを検出 | SP05／SR03 |
| AP5-MT55／SL21 | 配布payloadに `dist/review/dev-worker-bootstrap.mjs` を一ファイル追加 | `dev_bootstrap_in_payload`：dev bootstrap不許可 | SP05／SR03 |
| AP5-MT56／SL21 | `dist/servicenow/review-evidence-lifecycle.js` に旧fixture authority `registerPreparedFixtureSource` 一口 | `fixture_authority_retained`：既存不在対象が復活。取得・登録は実行しない | SP05／SR03（構造のみ） |

同一変異から複数の観測が変わる場合（ESMのnamedとnamespaceなど）は、期待する一次判定を先に選び、他判定の先行失敗で代用しない。許可されたdelta以外をpinで止める早期判定と、許可した一変異を所定理由で検出する判定を分ける。追加・欠落・差替えは一つの論理位置に限り、付随ファイルやexport・mapをまとめて変えない。禁止辺では正規化された参照先と型を一意に照合する。未解決の文字列や一般のmodule解決エラーだけを禁止辺検出とせず、参照先の成立に別ファイルの追加が要る行は未確定のまま止める。欠落対照は対象ファイル／解決位置の検査で先に所定のP+失敗を確定し、不在検査を続けない。SAだけ／NDだけの失敗、各出力層、実行辺と型／map辺、archive内と試験添付を混同しない。

## 4 操作site参照欄と失敗時の残存責務欄

[費目台帳](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_OBSERVATION_COST_LEDGER_DESIGN.md)のL01〜11と[費目・上界設計](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_COST_UPPER_BOUND_DESIGN.md)へ渡す中継IDであり、実呼出しsiteや実行操作の確定ではない。

| site範囲 | 次工程で実siteを結ぶ境界 | 対応費目 |
|---|---|---|
| AP5-SP01 | 上位枠登録・応答照合、入場、入力／依存pre-pin | L01 |
| AP5-SP02／SP03／SP04 | 空buildと出力pin／packとtarball pin／隔離展開・依存解決・添付分離 | L02／L02／L03 |
| AP5-SP05／SP06／SP07 | manifest・構文・解決または拒否の観測点／固定合成入力と個別assert／runner・子worker・streamの生成／通常退出観測 | L04中心、L01〜03／L04／L06〜07 |
| AP5-SP08／SP09／SP10 | 一変異コピー生成と原本確認／単独差分の適用・照合／指定の一次判定と理由照合 | L04、必要なpost-pinはL08 |
| AP5-SP11／SP12 | 閉鎖・承認された停止と残りの退出／stdio観測／post-pinと残存棚卸し | L05〜07／L08 |
| AP5-SP13／SP14／SP15 | 同枠の一度限り受理と同票照会／固定discardと独立空確認／最初の理由と四軸・残存責務の期限内封印 | L09／L10／L11 |

| 責務ID | 初期ownerと失敗位置 | 保持・次の扱い |
|---|---|---|
| AP5-SR01 | 系列側：枠登録・入力pinの不達、起動前の失敗 | 登録の未知状態・同枠参照・未確定pinを保持。作り直さず起動0 |
| AP5-SR02 | 系列側：build／pack／展開の途中・候補pin不一致 | 既知の生成prefixと共有候補base・manifestを保持。未確認物には触れず、共有物を借用slotから削除しない |
| AP5-SR03 | slot側：コピー／変異途中、想定外の判定 | 元候補とは別の部分コピー・適用済み差分・理由を保持。変異を次行へ持ち越さず、半端なコピーを再利用しない |
| AP5-SR04 | slot側：runner・子workerの生成／退出／回収不明 | 同attempt・generationの既知prefix、未受領handle・未登録tail・未joinを保持。exitだけで終了を補わない |
| AP5-SR05 | slot側：stdio未終端・欠落・切詰め | stdout／stderr、所有stdin、通過／保持の確認を分ける。未終端の領域を勝手に回収しない |
| AP5-SR06 | slot側／上位：受理応答不明・同票不一致 | 同枠で読取照会のみ。再移譲せず、旧ownerへ処理権を戻さず、未確認なら削除なし |
| AP5-SR07 | 唯一の処理owner／上位：discardが未着手・途中・結果不明 | 未解決対象を同slotで保持。許可されない削除や二度目を行わず、空確認と削除結果を分ける |
| AP5-SR08 | 系列／上位：期限・時計・記録不達 | 先行理由・既知prefixと四軸／未確認を保持。遅い確認は別記録、元判定と次slot閉鎖を戻さない |

次工程の各行に、`slot_id／subcheck_id／predicate_id`、`site_ref／実行主体・相対位置・操作／L行`、`失敗prefix／最後に確定したsite／消費済み・未到達・未確認`、`residual_ref／対象ID・owner世代・受理票・次の権限` を設ける。原本／借用／コピー、生成試行／実体受領、受理／削除／空確認は別欄。候補pinと除外理由にも未確定値を明示し、上限・観測・保全の不足を零で補わない。通常slotの終了費は `W_i`、失敗後と共有物の後始末は一度だけの系列cleanup予約。方式や数値の決定・候補起動は別承認で、数値・観測手段・保全方式・保全先、候補revision・digestは確定しない。

[操作site・失敗prefix設計 draft-0.2](BEST_PRACTICE_RELEASE_AP05_OPERATION_SITE_FAILURE_PREFIX_DESIGN.md)で、SP01〜15を小操作の順序siteへ展開し、消費・到達・結果確認・保持責務の区別と、失敗prefix FP01〜12からSR01〜08・`W_i`／`R1〜R7` への引渡しを定義した。実site・係数・数値は未確定のまま。

## 5 静的確認

基準`9d9033a`で、bounded-read.tsの `takeStatusAcceptanceProbe`／`takeNativeStatusCompositionProbe`、module上の `statusProbe`／`nativeStatusProbe`（85・89行）と `static {}` 内の登録代入（339〜341行）、`#runStatusAcceptanceProbe`／`#runNativeStatusProbe`、`ReleaseInputProjection`、変異対象（FAKE／SESSION／SAWRAP、native-diagnostic、review-canonical-budget、source-values、release-time-handoff／owner、review-worker、review-evidence-lifecycle、dev-worker-bootstrap）の元srcの存在、PK04（package-worker）の本番依存3件（acorn／saxes／zod）・`registerPreparedFixtureSource`・dev-worker-bootstrap除外の検査、欠落対照がP+ slot、混入対照がP0 slotに結ぶこと、SP行と費目台帳L01〜11・SL22と `R4〜R7` の対応を静的に照合した。本書のID92行（SL22／MT56／SP6／SR8、SL・MTは欠番なし）が他文書のIDと衝突しないこと、表4・ローカル参照11（draft-0.3時点。`9d9033a`時点の9に費目・上界設計と操作site設計への各1件を加えたもの）・明示anchor0、参照先・表列数・末尾改行・差分空白を確認した。製品・試験・設定の差分はなく、実行・build／pack・変異・process／保全操作は行っていない。

## 6 段階AのPΔ（2026-11-22承認）

2026-11-22、ユーザーが段階A（`7ea1102`）のPΔについて、次の方針を承認した。位置づけはP+とP0と同じ段階Aの事前実行で、G01・G02は未充足のまま。AP05の候補検証の入場ではない。

| 項目 | 承認した内容 |
|---|---|
| 範囲 | 先に33行：MT01〜MT10、MT12、MT32〜MT45、MT49〜MT56。実行時のコードの書き換えの4行（MT11、MT46〜MT48）は、書き換える位置を固定してから、改めて承認を受けて別の系列で動かす（位置と値は§8で承認）。SAとND（SL18・SL19）の行MT13〜MT31は、検査器がないため範囲外（SAの9行は、次の段階の行として後に§10で実装） |
| 期待した理由の判定 | 検査器が `fail` で、期待した理由を含み、それ以外の理由が行ごとに事前に固定した許容一覧の中にある場合だけ「意図した失敗を検出」とする。許容一覧は、33行すべてで空とした（各変異が検査器の規則を1つだけ踏むように作った） |
| 変異の作り方 | 生成スクリプト `tests/candidate/mutate.mjs`。各行の対象をパスと構文の位置で特定し、1か所に決まらなければ、その行は書き込まずに開始不可（`target_missing`／`target_not_unique`）。変異の前後のSHA-256を記録する |
| 複製 | 行ごとに新しい複製を作り、変異を1つだけ入れ、判定の後に消す。変異の前後のmanifestと差分はHDDに保全する |
| 時間枠 | [G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§10 |

§3の各行の記述のうち、段階Aの候補に合わせて、次のように具体化した。

- **既存の構文がない行は、追加で表す。** 段階Aの `bounded-read.js` には、再exportと動的importがない。このため、MT07（再export）、MT08（動的参照）、MT06とMT37（別名）、MT38・MT39は、該当する構文を1つ加える形にした。既存の静的importがあるMT05と、`.d.ts` のMT09は、既存の `./review-release-config.js` への参照を1つだけ書き換える。
- **mapの埋込みsource（MT10、MT42、MT43）：** 段階Aのmapは `sourcesContent` を持たないため、唯一のsourceに対応する埋込みsourceを1つ加える。
- **MT33：** constructorの先頭に、旧観測のメンバー `releaseObservation` への代入を1つ置く。フィールドの宣言は加えないため、`legacy_time_runner_retained` は出ない。
- **MT40：** session classに、旧時刻runnerの未exportの本体 `#prepareCompositionIO` を1つ加える。
- **MT51：** 本番依存 `saxes` の解決対象として、`node_modules/saxes/package.json` を1つ消す。

生成スクリプトの書込みなしの照合（`plan`）で、固定した段階Aの候補（系列p2のroot）について、33行すべての対象がそれぞれ1か所に決まることを確かめた。合成パッケージによる自己試験（`tests/candidate/mutate-selftest.mjs`）は49件すべて期待どおりだった：変異のない場合の3件、33行（MT45は、合成のkernelでは値の検査が動かないため、期待した理由を含むことだけを確かめる）、対象がない・重複する場合の拒否8件、判定5件。この時点では、PΔの実行は未実施（先の33行の結果は§7）。

## 7 段階AのPΔの結果（先の33行、2026-11-22）

§6の33行を、系列pd1として動かした。値は[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§10、詳細は[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§8。**33行すべてで、意図した失敗を検出した。** どの行も、検査器の判定は `fail` で、理由は§3の期待した理由1つだけだった（許容一覧は空のまま）。変わったのは各行の対象1つだけで、生成スクリプトが記録した変異の前後のSHA-256とも一致した。対象が1か所に決まらずに止まった行はなかった。

これにより、段階Aの候補に対して、P0（SL16・SL20・SL21）の不在の確認と、P+（SL05・SL09・SL11・SL13）の必須物の確認が、該当する変異を所定の理由で検出できることを確かめた。残りの4行（MT11、MT46〜MT48）は、書き換える位置を固定してから、改めて承認を受けて動かす（位置と値は§8で承認）。

## 8 段階AのPΔの残りの4行（2026-11-22承認）

2026-11-22、ユーザーが残りの4行について、次の方針を承認した。位置づけは先の33行と同じ段階Aの事前実行で、元の候補は系列p2で固定したもの。

| 項目 | 承認した内容 |
|---|---|
| 範囲と順序 | 4行を1つの系列で、表の順（MT11 → MT46 → MT47 → MT48）に動かす。MT11が先頭なので、MT46で止まってもMT11の結果は得られる |
| 書き換える位置 | 4行とも狭い変更。対象の文字列が、ファイルの中でも、指定したsessionのメンバーの中でも、ちょうど1回現れることを確かめてから書き換える |
| 判定 | 先の33行と同じ。期待した理由を含み、ほかの理由は許容一覧（4行とも空）の中にあるときだけ検出とする。期待した理由が出ない、またはほかの理由が出たら、その行で止めて報告する。結果を見てから許容一覧を決めることはしない |
| 時間枠 | [G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§12 |

| 行 | 判定するslotと期待した理由 | 書き換え（`dist/servicenow/bounded-read.js`） |
|---|---|---|
| MT11 | SL17、`synthetic_early_guard_missing` | 静的メソッド `prepareNewReviewComposition` の、許可するキーの条件 `(k !== 'signal' && k !== 'limits')` に `&& k !== 'synthetic_io'` を加え、`synthetic_io` だけを通す。ほかのキーやアクセサを拒否する動きは残る |
| MT46 | SL12、`normal_stop_revoke_missing` | `stop()` の通常の側の `this.#runOwner.revoke(this.stopCode);` を消す。生成中の側の失効は残る |
| MT47 | SL12、`normal_close_release_missing` | `#rollbackConstruction()` の `release('core', …)` を消す。`admission` の返却は残すので、SL12の後半で同じclientから作るsessionには影響しない見込み（コードを読んだうえでの見込みで、未確認） |
| MT48 | SL12、`normal_time_origin_changed` | constructorの `this.startedAt = new Date().toISOString();` を、1時間前の時刻 `new Date(Date.now() - 3600000).toISOString()` に差し替える |

生成スクリプト（`261f0b0`）に4行を `runtime` の群として加えた。書込みなしの照合で、固定した段階Aの候補について37行すべての対象がそれぞれ1か所に決まり、4行の変異を入れた後の `bounded-read.js` もJSとして読めることを確かめた。自己試験は56件すべて期待どおりだった（4行は、判定するslotが実際のsessionを要するため、意図した書き換えが1か所だけ入ることと、読めることを確かめる。拒否の例を3件加えた）。MT46は、stopで予算の停止と `controller.abort()` も動くため、SL12が失効の欠落を見分けられるかは動かすまで確かではない。この時点では、PΔの残りの4行の実行は未実施（結果は§9）。

## 9 段階AのPΔの結果（37行、SL12を直した検査器、2026-11-22）

§8の4行を最初に系列pd2として動かしたところ、MT11は検出したが、MT46はSL12が `pass` を返して検出できず、承認どおりその場で止めた。SL12は、stopの後の失効を、session自身の停止の確認やcloseでの失効でも満たされる形でしか見ていなかった。ユーザーの承認で、SL12にstopの直後・closeの前のownerの状態の確認を加え（`35356d7`）、P+とP0、PΔの37行を、新しい検査器で動かし直した。詳細は[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§9、値は[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§10・§12。

**37行すべてで、意図した失敗を検出した**（先の33行は系列pd3、4行は系列pd4）。どの行も、検査器の判定は `fail` で、理由は§3の期待した理由1つだけだった（許容一覧は空のまま）。変わったのは各行の対象1つだけで、対象が1か所に決まらずに止まった行はなかった。§7の結果（検査器 `fbaed8a`）は持ち越さない。

これにより、段階Aの候補に対して、P0（SL16・SL17・SL20・SL21）の不在と拒否の確認、P+（SL05・SL09・SL11・SL12・SL13）の必須物と通常の時刻・停止・資源解放の確認が、該当する変異を所定の理由で検出できることを確かめた。MT46の経過は、検査器が候補の何重もの守りの外側だけを見ていると、変異を見逃しうることを示した。SAとNDの行（MT13〜MT31）は、段階Aでは範囲外のまま（SAの9行は§10）。

## 10 次の段階のSAの9行とSL18（2026-11-22承認）

2026-11-22、ユーザーがED02の項目1の進め方を承認した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5）。まず、SL18の検査器と、SL18で判定するSAの変異の行を作る。続けて、AP02のS01・S06のうちSAの部分だけを段階Aの候補の上で撤去した、次の段階の候補を作る。NDの部分（ED03、回復先行案）は、この段階では撤去しない。

検査器と生成スクリプトは `af2f545` で実装した。

| 項目 | 内容 |
|---|---|
| SL18の検査 | `tests/candidate/sl18-sa-absence.mjs`。§3のSL18の定義どおり、残るsessionのmoduleを正常にloadした上で、SAのnamed・namespace・classの口、module上の登録slot、専用runner、`static {}` の中の登録、旧wrapperへの再exportなどの辺、配布物の別のmoduleが取得口に名前で届く辺（名前を指定したimport、namespace importなどからのプロパティ参照、動的importなどからの分割代入。`sa_accessor_import_edge`、MTの行はない）、wrapperのJS・宣言・mapの残留を確かめる。廃止wrapperはimportしない（SP07）。そのdeep解決は、`package.json` に `exports` がないことを前提に、配布物にファイルがあるかどうかだけで判定し、理由とは別に記録する。`exports` があるときは、判定できないと記録する |
| SAの行 | MT13・MT15・MT17・MT19・MT21〜MT24・MT29の9行（生成スクリプトの群 `sa`）。SAを撤去した候補に、旧SAの部品を1つずつ戻す。MT19の登録は、呼ばれない関数の中の代入として入れ、moduleのloadは妨げない |
| 許容一覧 | 8行は空。MT29は、配布物にない旧wrapperから再exportするので、sessionのmoduleがloadできなくなる。そのため、`required_session_load_failed` だけを許容一覧に入れた。この許容一覧は、どの行も動かす前に決めたもの |
| NDの行 | MT14・MT16・MT18・MT20・MT25〜MT28・MT30・MT31は、この段階の範囲外 |
| 自己試験 | `tests/candidate/mutate-selftest.mjs` を77件に広げ、すべて期待どおりだった（取得口に届く辺の3つの形、`exports` がある場合、群の指定を含む）。SAを撤去した形の合成sessionではSL18が合格し、段階Aの形（SAが残る）の合成sessionでは、下の5つの理由で不合格になった。9行はどれもPΔの判定を満たした |

段階Aの候補（`7ea1102`、SAが残っている）に対してSL18を動かしたときに期待する理由は、動かす前に次の5つと決めた。`sa_named_declaration_present`、`sa_named_export_present`、`sa_private_runner_retained`、`sa_probe_registration_retained`、`sa_probe_slot_present`。SAのwrapperは段階Aの配布物にもないので（`package.json` の `files` で除外）、wrapperの理由は期待しない。2026-11-22、ユーザーが、MT29の許容一覧と、この確認の実行（[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§16）を承認した。同日、系列s18で動かし、SL18は動かす前に決めた5つの理由ちょうどで不合格になった（[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§16、照会は未実施）。SAの撤去の範囲、次の段階の候補のpin（G03）と時間枠（G04）は、まだ承認を受けていない。

2026-11-22、ユーザーが、次の段階のSAの撤去の範囲として、案B（SL18の対象とbuildに要る最小限に、SA専用の型の削除を加える）を承認した。段階Aの候補 `7ea1102` の上に、新しいbranch `candidate/ed02-ap02-stage-b` を作り、commit `e34bfd1aa223d5dedbecc29301c2a4543535a101`（tree `eee8771deb2567587018e3bd39f6231f9a10ba83`）として積んだ。段階Aの候補用branchは変えていない。消したものは、`bounded-read.ts` のSAの取得口 `takeStatusAcceptanceProbe`、module上のslot `statusProbe` と `static {}` の中のSAの代入、private runner `#runStatusAcceptanceProbe`、SA専用の偽の入力の固定 `pinStatusProbeFake`（とそれだけが使う2つの補助）、exportしている型 `StatusAcceptanceProbe`・`StatusAcceptanceSummary`、配布物から外していた旧wrapperのソース `src/review/abort-scope-evidence-source-status-probe.ts`（取得口をimportしていたため）。NDの経路（ED03、回復先行案）は変えていない。NDと共有する `#probeStatusAcceptance` は残し、その中のSAの分岐と `StatusProbeFake` 型は、呼ぶ側のない状態で残る。これはNDの段階で共有のmethodを整理するときの残りとする。型の確認（`tsc --noEmit`、段階Aの候補用worktreeと同じlockの依存を一時的に借りた）は通った。消したSAの振る舞いを確かめる旧試験は変えず、このbranchでは失敗する前提で、固定版の経路（`32a24ae`）に残す（段階Aと同じ扱い）。新しい候補のpin（G03）・時間枠（G04）と、事前実行（SL01〜SL04、SL08・SL18、SAの9行）は、まだ承認を受けていない。（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5）

2026-11-22、次の段階の候補 `e34bfd1` に対して、SAの9行を系列pd2で動かし、9行すべてで意図した失敗を検出した（SL18、段階 `B`。MT29は許容一覧の `required_session_load_failed` を含む）。最初の系列pd1は、HDDの読み書きが遅くMT24の判定が枠を超えて止まったため、結果を持ち越さずに動かし直した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§12、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§17）。pd2の照会は、同日にユーザーが行い、合格と判断した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§12）。

## 11 NDの段階のNDの10行とSL19（2026-11-22承認）

2026-11-22、ユーザーが、NDの段階（ED03）の最初の作業として、SL19の検査器とNDの変異の10行を作ることと、SL19の範囲を承認した（[AP02の撤去範囲](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)§5）。範囲は、SL18と同じ形に、native driverの専用辺の確かめを加えたもの（§3のSL19の定義「native driverの専用辺」と、[ED03の回復の受入れ](BEST_PRACTICE_RELEASE_AP05_G02_ED03_ND30_RECOVERY_ACCEPTANCE_DESIGN.md)のP0の行「native driver・bridge・型の辺」から、結果を見る前に決めた）。検査器と生成スクリプトは `1d18fa8` で実装した。

| 項目 | 内容 |
|---|---|
| SL19の検査 | `tests/candidate/sl19-nd-absence.mjs`。SL18とは別のファイル・別の判定。残るsessionのmoduleを正常にloadした上で、NDのnamed・namespace・classの口、module上の登録slot、専用runner、`static {}` の中の登録、旧ND rootへの辺（静的・再export・解決済みの動的・宣言の型参照）、配布物の別のmoduleがNDの取得口に名前で届く辺、旧ND rootのJS・宣言・mapの残留を確かめる。加えて、driverを受け付ける共有のprivate method `#probeStatusAcceptance`（理由 `nd_driver_probe_retained`）と、sessionの宣言のND専用の型 `NativeStatusProbeScope`・`NativeStatusCompositionResult`・`NativeStatusDriver`・`NativeStatusProbe`（理由 `nd_driver_type_present`）が残っていないことも確かめる。この2つと `nd_accessor_import_edge` にはMTの行はない。旧ND rootはimportしない（SP07） |
| NDの行 | MT14・MT16・MT18・MT20・MT25〜MT28・MT30・MT31の10行（生成スクリプトの群 `nd`）。NDを撤去した候補に、旧NDの部品を1つずつ戻す。MT20は呼ばれない関数の中の代入、MT30は呼ばれない動的import、MT31は宣言だけの型参照で、どれもmoduleのloadを妨げない |
| 許容一覧 | 10行とも空 |
| 自己試験 | `tests/candidate/mutate-selftest.mjs` を90件に広げ、すべて期待どおりだった。SAとNDを撤去した形の合成sessionではSL19が合格し、SAだけの段階の形（NDと共有のdriverのmethodが残る）の合成sessionでは、下の7つの理由で不合格になった。10行はどれもPΔの判定を満たした |

SAだけの段階の候補（`e34bfd1`、NDが残る）に対してSL19を動かしたときに期待する理由は、動かす前に次の7つと決めた。`nd_driver_probe_retained`、`nd_driver_type_present`、`nd_named_declaration_present`、`nd_named_export_present`、`nd_private_runner_retained`、`nd_probe_registration_retained`、`nd_probe_slot_present`。旧ND rootは配布物にない（`package.json` の `files` で除外）ので、wrapperの理由は期待しない。この確認は、2026-11-22に承認を受け（[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§18）、2026-11-23に系列s19で動かし、SL19は動かす前に決めた7つの理由ちょうどで不合格になった（この記録の照会は、同日にユーザーが行い、合格）。NDの撤去の範囲、NDの段階の候補のpin（G03）と時間枠（G04）は、まだ承認を受けていない。

2026-11-23、NDの段階の候補 `773c3bd` に対して、NDの10行を系列pd1で動かし、10行すべてで意図した失敗を検出した（SL19、段階 `C`、検査器 `1f90886`）。どの行も、判定は `fail`、理由は期待した1つちょうどで、許容一覧（空）の外の理由は出なかった（MT14が `nd_named_export_present`、MT16が `nd_probe_slot_present`、MT18が `nd_private_runner_retained`、MT20が `nd_probe_registration_retained`、MT25が `nd_wrapper_js_present`、MT26が `nd_wrapper_declaration_present`、MT27が `nd_wrapper_js_map_present`、MT28が `nd_wrapper_declaration_map_present`、MT30が `nd_friend_dynamic_edge`、MT31が `nd_friend_type_edge`）。結果の詳細は[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§15、時間枠は[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§20。同日、ユーザーがこの記録を照会し、合格と判断した。

## 12 S02の段階のSL23・SL17の拡張と、S02の18行（12行は2026-11-24、6行は2026-11-25に承認）

2026-11-24、ユーザーが、S02の撤去の範囲（S02とS07の残りを一緒に撤去し、段階 `full` の候補にする案B）と、その検査器の設計を承認した。固定slotの表のSL01〜SL22には、S02の辺の不在と、拒否の後の同じsessionの会計（ED04）を受け持つslotがなかったため、slotを1つ新しく足し、SL17を広げた。実装は `7b0fce0`。

| 項目 | 内容 |
|---|---|
| SL23（新設、P0） | `tests/candidate/sl23-s02-absence.mjs`。残るsessionとsourceのmoduleを正常にloadした上で、次を確かめる。claimのexport（`s02_claim_export_present`）、sessionの宣言の中のclaim（`s02_claim_declaration_present`、レビューで追加）、module上のclaimのslot（`s02_claim_slot_present`）、`static {}` の中のclaimの登録（`s02_claim_registration_retained`）、配布物のmoduleが名前でclaimに届くこと（`s02_claim_import_edge`）、sourceのconstructorの引数が2つでないこと（JSと宣言、`s02_creation_parameter_retained`）、宣言の `CompositionSourceConstruction`（`s02_creation_type_present`）と `StatusAcceptanceDraft`（`s02_status_draft_type_present`）、観測callback（`s02_observe_callback_retained`）、sessionの `#compositionKey`・`#compositionSource`・`#compositionRevoke`（`s02_composition_field_retained`）。sessionとsourceのclassがちょうど1つでなければ `required_session_missing`（レビューで追加）。段階を使わない。旧creationの入口は起動しない |
| SL17の拡張 | 段階 `full` で、C07-Bの拒否の後に、同じsessionで `chargePayload('x')` がpayloadを1 byteちょうど増やすこと（`post_rejection_accounting_lost`、ED04）。段階Aでは範囲外のまま |
| S02の行 | MT57〜MT65とMT67（SL23、旧い部品を1つずつ戻す。MT67はレビューで追加）と、MT66・MT68（SL17）、MT69〜MT74（SL17、2026-11-25に追加）。生成スクリプトの群 `s02` の18行。許容一覧は、MT66が `normal_session_failed`、ほかの17行は空（MT66は2026-11-25に `rejection_state_changed` を加えた。§13） |
| 自己試験 | `tests/candidate/mutate-selftest.mjs` を147件に広げ（MT69〜MT74と、段階 `full` の形でのSA・NDの19行の後）、すべて期待どおりだった。段階 `full` の形の合成パッケージではSL23が合格し、段階Cの形では下の10の理由ちょうどで不合格になった。SL23の10行はどれもPΔの判定を満たした。sourceのclassがない場合と2つある場合は `required_session_missing` になった。MT66・MT68〜MT73はsourceのconstructorの中の、MT74は通常の準備の中の、1か所だけが変わり、構文として読めることを確かめ、MT69〜MT74はSL17の合成stubでも、それぞれ期待した1つの理由ちょうどで不合格になることを確かめ（変えないstubは合格）、MT66の許容一覧の判定も確かめた（SL17は実際のsessionが要る）。`tests/candidate/selftest.mjs` は62件すべて期待どおり（run.mjsでSL23を呼ぶ1件と、SL17を段階 `full` の合成stubで動かす11件を含む。stubは実際のsessionではない） |

MT66・MT68の作り（2026-11-24、ユーザーが案3を承認）：SL17はconstructorの確かめを `session.run()` の中で行うため、sessionを止めると `run()` も拒否され、`post_rejection_accounting_lost` に加えて必ず `normal_session_failed` が出る。MT66は承認した文言どおり、拒否の後にsessionを止める変異とし、許容一覧に `normal_session_failed` を入れた（`run()` の作りから、動かす前に決めた。MT29と同じ形）。止めるのは、SL17が最後に行う拒否（第4引数）のときだけにした。最初の拒否で止めると、`run()` が先に終わり、後に続く確かめの結果がそろう前にSL17が判定に進むおそれがあるため。`daeeb59` のレビューで、第4引数のときだけ止めても、判定が後続処理の順番のわずかな差に頼っていることが分かったため、SL17は `run()` に加えて確かめの本体の完了も待ってから判定するように直した。止める時点は、承認のとおり第4引数のときだけのまま。直す前のSL17は、最初の拒否で止めて `run()` がすぐ拒否される合成stubで、余分な `source_extra_argument_accepted` を出し、直した後は出さない。`run()` が終わった後に本体を待つ時間は5秒までとし、超えたら `normal_session_failed` を出して `body_unsettled` を記録する（`dc63ff6` のレビューで追加。待ちに上限がない間は、本体が終わらない合成stubでSL17の判定が出なかった）。このとき、書かれていない結果の理由も一緒に出る。`run()` 自体が終わらない場合は、この上限の対象ではない。実際のsessionには60秒の期限（`773c3bd` の `BOUNDED_LIMITS.deadlineMs`、SL17は値を指定しない）があるため、sessionを止めずに本体が終わらなくなると、`run()` は60秒後に拒否される。段階Aで承認したSL17の枠は1分（G04§8）で、S02の段階の枠は未承認だが、同じ1分なら、枠を超えて判定が出ない見込み（合格にはならない）。枠は延ばさない。この見込みはsourceを読んだだけで、動かして確かめたものではない。実際のsessionでは、系列s23と `9ad7d6d` のp系列で、sessionが止まらない場合だけを動かした。止まる場合は、pd1系列のMT66で動かした（2026-11-25、結果がそろってから判定された）。本体が終わらない場合は、まだ動かしていない。MT68は、sessionを止めずに、拒否された第3引数・第4引数のときにそのsessionの `chargePayload` を何もしない関数に差し替える変異で、許容一覧は空。MT66は拒否でsessionが使えなくなる壊れ方を、MT68は会計が黙って効かなくなる壊れ方を確かめる。

C07-Bの引数の判定（objectの第3引数、nullの第3引数、第4引数、明示的な `undefined`）は、合成stubで1つずつ破り、どれもSL17が期待した1つの理由ちょうどで不合格になることを、自己試験で確かめた。2026-11-25、ユーザーが、これらを候補で1つずつ破る変異の行と、自己試験が気づかない判定のうち2つ（引数の拒否の理由が `invalid_input` であること、外側のProxyの拒否）を破る行を足す案3を承認した。通常の準備の成功を破る行は足さない（SL17が最初に失敗して終わり、通常の準備の失敗はSL08・SL10の側で見えるため）。行は次の6つで、期待する理由は動かす前に決めた。許容一覧は6行とも空で、ほかの理由が出たら、許容一覧を広げずに止めて報告する。

| 行 | 破る判定 | 変える場所 | 期待する理由（1つちょうど） |
|---|---|---|---|
| MT69 | objectの第3引数の拒否 | sourceのconstructorの先頭 | `source_extra_argument_accepted` |
| MT70 | nullの第3引数の拒否 | 同上 | `source_extra_argument_accepted` |
| MT71 | 第4引数の拒否 | 同上 | `source_extra_argument_accepted` |
| MT72 | 明示的な `undefined` の受け付け | 同上 | `explicit_undefined_rejected` |
| MT73 | 拒否の理由が `invalid_input` であること（別の例外にする） | 同上 | `source_extra_argument_accepted` |
| MT74 | 外側のProxyの拒否 | 通常の準備の `types.isProxy(options)`（1か所でなければ生成スクリプトは止まる） | `outer_proxy_not_rejected` |

どの行も、2026-11-25のpd1系列で、撤去した候補 `9ad7d6d` で期待した1つの理由ちょうどで検出した。検査（`sl*.mjs`・`lib.mjs`・`run.mjs`）は変えていないので、系列s23はやり直さない（2026-11-25、ユーザーが承認）。C07-Bの引数の判定のうち第3引数の2つと第4引数は理由の名前が同じなので、撤去の前の候補での結果は、`checks` の中身（`null_third` と `fourth_argument`）も見て読む。

撤去の前の候補（`773c3bd`、段階 `C`。S02は残る）に段階 `full` で当てたときに期待する結果は、動かす前に次のとおりと決めた（設計の承認のとき）。

| slot | 期待 |
|---|---|
| SL23 | `fail`。理由は次の10ちょうど（レビューで `s02_claim_declaration_present` を追加）：`s02_claim_declaration_present`、`s02_claim_export_present`、`s02_claim_import_edge`、`s02_claim_registration_retained`、`s02_claim_slot_present`、`s02_composition_field_retained`、`s02_creation_parameter_retained`、`s02_creation_type_present`、`s02_observe_callback_retained`、`s02_status_draft_type_present` |
| SL17 | `fail`。理由は `source_extra_argument_accepted` だけ（nullの第3引数と第4引数が通る。objectの第3引数はclaimが `false` のため `invalid_input` で拒否される。拒否の後の会計は通る見込み） |
| SL10 | `fail`。理由は `source_declared_arity_mismatch` だけ（宣言の引数が3つ） |

この確認の系列（撤去の前の候補に当てる系列）は、2026-11-25にユーザーが承認し、同日に系列 `candidate-773c3bd/20261125-s23` として検査器 `726b9b8` で動かした。3つとも、上の表の期待ちょうどだった。SL17の `checks` では、nullの第3引数と第4引数が通り、objectの第3引数は `invalid_input` で拒否され、明示的な `undefined` は受け付けられ、拒否の後の会計は1 byteちょうど増えた。SL10では、宣言の引数が3つで、ほかの確かめは通った。SL23では、JSと宣言の引数がどちらも3つで、`#compositionKey`・`#compositionSource`・`#compositionRevoke` の3つが残っていた。結果の詳細は[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§16、時間枠と入口の確かめは[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§21。同日、ユーザーがこの記録を照会し、合格と判断した。

段階 `full` の候補でのSA・NDの行（2026-11-25、ユーザーがD5の案1を承認、[AP02の範囲基準](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)§6）：MT19・MT20は、sessionのただ1つの `static {}` の中に書き足す変異だが、S02の撤去で、登録だけを持つ `static {}` がなくなる。そこで、`static {}` がないときは、変異の文を持つ `static {}` を1つ足す。1つあるときは従来どおりで、2つ以上なら `target_not_unique` で止まる。段階A・B・Cの候補での動きは変わらない。合成パッケージの段階 `full` の形（`static {}` なし）で、SAの9行とNDの10行が、許容一覧を含めて期待どおりに検出されることを自己試験で確かめた。2026-11-25のpd1系列で、撤去した候補 `9ad7d6d` でも、SAの9行とNDの10行をすべて検出した（MT19・MT20を含む）。

これが示すのは、撤去の前の候補でSL23・SL17・SL10が旧い部品を見分けたことまでで、s23のときは、撤去した候補での合格と、変異の18行（MT57〜MT74）の検出は確かめていない。SL17が見分けたのは、C07-Bの引数の拒否がないことである。系列s23では、拒否の後の会計の検査（ED04）は正常に動いて通っただけで、壊れた会計を見分ける力は確かめていない。その感度は、合成stubの自己試験と、2026-11-25のpd1系列でMT66・MT68を実際のsessionで検出したことが受け持つ。

撤去した候補 `9ad7d6d` では、2026-11-25にp系列（系列 `candidate-9ad7d6d/20261125-p1`、検査器 `43cd35a`）で、SL05〜SL21・SL23の18本が段階 `full` ですべて合格した（照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§17）。SL23では旧い部品が0件、SL17では、objectの第3引数・nullの第3引数・第4引数が拒否され、明示的な `undefined` が受け付けられ、拒否の後の会計が1 byteちょうど増えた。続けて、同日のpd1系列（系列 `candidate-9ad7d6d/20261125-pd1`）で、群 `sa`・`nd`・`s02` の37行すべてで意図した失敗を検出した（照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§17）。MT66は、期待した `post_rejection_accounting_lost` と、許容した `normal_session_failed` の2つで、ほかの理由は出なかった。続けて、同日のpd2系列（系列 `candidate-9ad7d6d/20261125-pd2`）で、段階Aの37行を、すべて期待した1つの理由ちょうどで検出した（照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§17）。

AP05の候補検証の系列には、SL23がSL22の前に加わる（SL22は系列の末尾のまま）。

## 13 ED01・04・05・07の検査と、変異の31行（2026-11-25承認）

2026-11-25、ユーザーが、ED01・04・05・07の項目1に向けて、受入れの条件のうちまだ候補で観測していない点（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6の表a〜n）を、SL12・SL17・SL23に足す設計と、変異の行、追加の系列の期待を承認した（30行。`eb7b767` のレビューで、同日にMT105の1行を加えることを承認した）。検査器・生成スクリプト・自己試験に実装した。候補では、p2系列で検査を、pd3系列で新しい31行を、pd4系列で今の22行を動かした（下の結果）。

| slot | 足した判定 | 理由 |
|---|---|---|
| SL17（段階 `full` だけ） | 拒否する第3引数に、旧creation object（`key` が空object・`undefined`・`null`、旧creationの型にある7つのcallback付き）と `false`・`0`・空文字を加え、objectと `null` を含めてそれぞれ直接のnewと `Reflect.construct` で渡す。4引数も両方で渡す | `source_extra_argument_accepted` |
| 〃 | 明示の `undefined` を、直接のnewと `Reflect.construct` の両方で受け付ける | `explicit_undefined_rejected` |
| 〃 | 読むと数えるgetterのobjectとProxyを、読まずに拒否する | `source_creation_read` |
| 〃 | `check`・`take`・`takeStatus`・`rejectStatus`・`capture`・`observeReleaseUtc`・`acceptReleaseObservation` を呼ばない | `source_callback_invoked` |
| 〃 | 先に2 byteを計上し、拒否の前後でC・G・Pが同じ（`requests` と `received_bytes` は0、Pは2） | `rejection_accounting_changed` |
| 〃 | 拒否の前後で、外から読める状態（予算を除く `reviewRunStatus` と、`constructionStatus`）が同じ。読めないときも不合格 | `rejection_state_changed` |
| SL12 | 通常の `matched` の `observed_at` が、その回の `resolveRelease` の前後の間にある（f1） | `normal_observed_at_mismatch` |
| 〃 | 観測Australia・設定Brazilで、競合の `unknown`、Permitなし、metadataへ進まない（f2） | `normal_conflict_judgement_mismatch` |
| 〃 | 観測が403で有効な設定があるとき、`operator_config` の `matched` で `observed_at` を付けず、同じPermitでmetadataへ進む（f3） | `normal_fallback_judgement_mismatch` |
| 〃 | `build_name` が空の行を含むとき、`observation_incomplete`、Permitなし、metadataへ進まない（f4） | `normal_incomplete_judgement_mismatch` |
| 〃 | 観測Brazil・設定なしで `mismatched`、Permitなし、metadataへ進まない（n） | `normal_mismatched_judgement_mismatch` |
| 〃 | 第3引数に明示の `undefined` を渡したsourceで、親→`matched`→同じPermitのmetadataまで進む（l） | `explicit_undefined_not_normal` |
| 〃 | 通常の `limits` で期限を300 msにしたsessionが、2秒かかる本体を待たずに `deadline_exceeded` で終わる（g）。既定の期限とslotの枠は変えない | `normal_deadline_stop_missing` |
| SL23 | sessionとsourceのclassのstatic・prototypeに `claimPrivateCompositionSource`・`claimCompositionSource` がない（構文と、loadしたclassの両方） | `s02_class_surface_present` |
| 〃 | 配布物のJSに、行き先の分からない動的importがない | `unresolved_dynamic_edge` |
| 〃 | 配布物のすべてのmapの `sources`・`names`・埋め込みsourceに、S02の旧名がない | `s02_js_map_present`、`s02_declaration_map_present` |

変異の行（群 `ed`。許容一覧は、書いていないものは空）：

| 行 | slot | 変える場所と中身 | 期待する理由 | 許容 |
|---|---|---|---|---|
| MT75 | SL17 | sourceのconstructorの先頭で、objectの第3引数の `key` を読む | `source_creation_read` | |
| MT76〜MT78 | SL17 | 同、`capture`・`observeReleaseUtc`・`acceptReleaseObservation` を1つずつ呼ぶ | `source_callback_invoked` | `source_creation_read` |
| MT79 | SL17 | 同、拒否する引数のとき1 byte計上する | `rejection_accounting_changed` | |
| MT80 | SL17 | 同、objectの第3引数のときsessionを止める | `rejection_state_changed` | `post_rejection_accounting_lost`、`normal_session_failed` |
| MT81〜MT83 | SL17 | 同、`false`・`0`・空文字を1つずつ受け付ける | `source_extra_argument_accepted` | |
| MT84〜MT86 | SL17 | 同、`key` がobject・`undefined`・`null` のものを1つずつ受け付ける | `source_extra_argument_accepted` | `source_creation_read` |
| MT87 | SL12 | 観測した証拠の `observed_at` を1時間前にする | `normal_observed_at_mismatch` | |
| MT88 | SL12 | 観測と設定の食い違いの判定を外す | `normal_conflict_judgement_mismatch` | |
| MT89・MT90 | SL12 | 設定による `matched` を出さない／`observed_at` を付ける | `normal_fallback_judgement_mismatch` | |
| MT91 | SL12 | 不完全な行の判定を外す | `normal_incomplete_judgement_mismatch` | |
| MT92 | SL12 | sessionの期限のtimerから停止を外す | `normal_deadline_stop_missing` | |
| MT93・MT94 | SL23 | sessionのJSのmap／sourceの宣言のmapに旧名を埋め込む | `s02_js_map_present`／`s02_declaration_map_present` | |
| MT95・MT96 | SL23 | sessionのclassに、staticの `claimPrivateCompositionSource`／prototypeの `claimCompositionSource` を足す | `s02_class_surface_present` | |
| MT97 | SL23 | sessionに、行き先の分からない動的import（呼ばれない）を足す | `unresolved_dynamic_edge` | |
| MT98 | SL12 | sourceのconstructorの先頭で、明示の `undefined` のときだけ入力を別のものにする | `explicit_undefined_not_normal` | |
| MT99 | SL12 | `mismatched` でもPermitを作る | `normal_mismatched_judgement_mismatch` | |
| MT100〜MT102 | SL17 | MT76と同じ形で、`check`・`take`・`takeStatus` を1つずつ呼ぶ | `source_callback_invoked` | `source_creation_read` |
| MT103・MT104 | SL17 | 拒否する引数の後、`stats()` が見せるC／Gを1つずつ増やす | `rejection_accounting_changed` | |
| MT105 | SL17 | MT76と同じ形で、`rejectStatus` を呼ぶ（`eb7b767` のレビューで追加） | `source_callback_invoked` | `source_creation_read` |

- MT76〜MT78・MT84〜MT86・MT100〜MT102・MT105は、旧creationの中を見ないと動けないため、数えるgetterやProxyも読む。許容一覧の `source_creation_read` は、この形から動かす前に決めた。MT80の許容は、MT66と同じ理由による。
- MT66の許容一覧に `rejection_state_changed` を加えた。MT66はsessionを止める変異で、SL17が拒否の前後の状態を比べるようになったため、動かす前に形から決めた。ほかの既存の行の期待と許容一覧は変えていない。2026-11-25のpd1系列でのMT66の結果は、検査器 `43cd35a` と、そのときの許容一覧によるもの。
- MT87〜MT92・MT98・MT99は、文字列でなく構文で場所を探し、1か所でなければ止まる（MT98はsourceのconstructorの先頭）。MT103・MT104は、sourceからC・Gを直接増やす口がないため `stats()` の値を変える形で、示せるのは検査がC・Gの違いを見分けることまで。
- 直接のnewと転送の違いは、constructorからは見分けられないため、合成stubで、同じ値の1回目と2回目を別々に壊して確かめた。

自己試験：`mutate-selftest.mjs` は229件、`selftest.mjs` は104件で、すべて期待どおりだった（件数の表示は、足し算から数えた数に改めた）。SL17とSL23の新しい行はそれぞれの検査で、SL12の新しい行は、通常の判定の形をしたsourceと期限のtimerを持つsessionの合成stubで、期待した理由になることを確かめた。stubは実際のsessionではない。足した判定や入力を1つずつ外した検査器の写し84通りで、どれも自己試験のどちらかが失敗することを確かめた（最初は76通りのうち13通りを見逃し、自己試験を足し、働いていない条件2つを検査から除いて動かし直した。次は84通りのうち2通りを見逃し、自己試験を足して、その2通りも失敗することを確かめた。`rejectStatus` を足した後は、それを外した写しで、両方の自己試験が失敗することを確かめた）。mainの開発用のsource（候補ではない。S02の旧い部品が残る）では、SL12に足した判定がすべて通ることと、群 `ed` のJSを変える29行が1か所ずつ見つかることを、`tsx` と1ファイルずつの変換で確かめた。候補 `9ad7d6d` のsourceとの差は、読んで確かめただけで、候補の展開物には触れていない。

追加の系列の期待（動かす前に固定。実行の許可は系列ごと）：p系列はSL12・SL17・SL23が段階 `full` で `pass`。pd系列は、これらのslotの今の22行（MT11、MT46〜MT48、MT57〜MT74）と新しい31行の、計53行すべてで、判定が `fail`、期待した理由を含み、ほかの理由は許容一覧の中だけ。検査が変わったので、これらのslotの前の結果は使い回さない。ほかのslotの検査は `43cd35a` と同じ（SL11はSL12と同じファイルにあるが、変えていない）。変異は105行になり、AP05の候補検証の行数も変わる。系列は、p2（3本）、pd3（新しい31行）、pd4（今の22行）の3つに分ける（2026-11-25承認、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§18、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§23。3つとも動かして、照会も合格）。

確かめていないこと（MT46〜MT48でSL12の新しい判定の理由が余分に出ないことは、動かす前は見込みだったが、pd4系列で余分な理由が出ないことを確かめた）：SL17・SL12の新しい判定と変異の行は、p2系列とpd3系列で、実際のsessionで動かした。SL12・SL17の今の行は、pd4系列で動かした。読まないこと・呼ばないことは、用意した入力の範囲だけ。`rejection_state_changed` は外から読める診断だけで、予約は見ていない。SL12の判定は決めた入力だけで、legacy判断の全分岐ではない。mapに埋め込みsourceがない場合、mapの判定が示すのは `sources` と `names` に旧名がないことまでで、埋め込みの有無は結果に記録する（`tsconfig.json` に埋め込みの設定はない）。撤去の前の候補での対照（s23）はやり直さず、新しい判定の感度は変異の行で見る。

2026-11-25のp2系列（系列 `candidate-9ad7d6d/20261125-p2`、検査器 `a8aa913`、段階 `full`）で、SL12・SL17・SL23がすべて `pass`・理由なしだった（照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§18、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§23）。これが示すのは、撤去した候補で足した判定が通ったことまでで、壊れたときに見分ける力は、変異の行（pd3・pd4）が受け持つ。mapには埋め込みsourceがなかった（216個のうち0個）。

2026-11-25のpd3系列（系列 `candidate-9ad7d6d/20261125-pd3`、検査器 `a8aa913`、段階 `full`）で、新しい31行すべてで意図した失敗を検出した（20行は期待した1つの理由ちょうど、11行は許容した理由を伴った。照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§18、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§23）。狙った箇所で壊れたことは、結果の中身でも確かめた。MT103・MT104が示すのは、検査がC・Gの違いを見分けることまで。

2026-11-25のpd4系列（系列 `candidate-9ad7d6d/20261125-pd4`、検査器 `a8aa913`、段階 `full`）で、今の22行すべてで意図した失敗を検出した（21行は期待した1つの理由ちょうど、MT66は許容した2つの理由を伴った。MT46〜MT48でSL12の新しい判定の理由は出なかった。照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§18、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§23）。これで、SL12・SL17・SL23の53行を、検査器 `a8aa913` ですべて検出した。

## 14 不足o〜r・w・aa・abの検査と、変異の8行（2026-11-25承認）

2026-11-25、ユーザーが、ED01・04・05・07の項目1の案を書くときに見つかった不足（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6のo〜ac）のうち、検査に足すもの（o〜r・w・aa・ab）の設計と、変異の行、追加の系列の期待を承認した。検査器・生成スクリプト・自己試験に実装した。候補では、p3系列で検査を、pd5系列で新しい8行を、pd6系列で今の39行を動かした（下の結果）。

| slot | 変えた点 | 理由 |
|---|---|---|
| SL17（段階 `full` だけ） | sessionを3つに分け、C（健全）→ A（引数の判定）→ B（会計）の順に、別のtokenで動かす。Aでは会計を見ない（o） | ― |
| 〃 | C：`chargePayload('ab')` の後の `chargePayload('x')` で、C・G・Pの増え方が0・0・1（p） | `healthy_accounting_mismatch` |
| 〃 | B：Cと同じ始まり（0・0・2）から22通りの拒否をし、前後でC・G・Pと外から読める状態が同じ（o） | `rejection_accounting_changed`、`rejection_state_changed`（今の理由） |
| 〃 | B：拒否の後の `chargePayload('x')` の増え方が0・0・1（C・Gも増えない。p・q） | `post_rejection_accounting_lost`（今の理由） |
| 〃 | BとCのrunの後、`constructionStatus` が `closed`、teardownが `confirmed`、登録owner・core・admissionが解放され、classの `chargePayload` が拒否される（r） | `post_rejection_close_incomplete` |
| 〃 | codeが `invalid_input` の拒否は、候補の `BoundedReadError` のinstance（w） | `source_rejection_class_mismatch` |
| SL12 | 期限500 msのsessionで、`matched` の後のmetadataの取得中に期限を迎える。今の期限の判定が通ったときだけ見る（MT92の形を変えない）（aa） | ― |
| 〃 | 期限のとき `stopped`・`deadline_exceeded`、その後に同じPermitが拒否される | `normal_stop_revoke_missing`（今の理由） |
| 〃 | 取得中のsignalが中断される | `normal_stop_signal_missing`（今の理由） |
| 〃 | runの後、`closed`・`confirmed`・解放 | `normal_close_release_missing`（今の理由） |
| SL12 | 記録に `started_at` と期限の値を残さず、範囲内か・正の整数かだけを残す（ab） | ― |
| SL09 | 記録から `budget.remaining_ms` を外す（ab） | ― |

設計の承認から変えた点：Bは、終わりの値（0・0・3）ではなく、拒否の後の計上の増え方（0・0・1）を見る。終わりの値で見ると、拒否のときに値が増えるMT79・MT103・MT104に余分な理由が出て、「今の行の期待を変えない」と両立しないため（始まりの値はCと同じことを見る）。

| 行 | slot | 変える中身 | 期待する理由 | 許容 |
|---|---|---|---|---|
| MT106 | SL17 | 拒否を、codeだけ `invalid_input` のほかのErrorにする | `source_rejection_class_mismatch` | |
| MT107・MT108 | SL17 | 拒否の後、次の計上のときに `stats()` が見せるC／Gも1つ増やす | `post_rejection_accounting_lost` | |
| MT109 | SL17 | 拒否のとき `session.close` を何もしない関数にする | `post_rejection_close_incomplete` | |
| MT110 | SL17 | sessionの `chargePayload` で `'x'` を計上しない | `healthy_accounting_mismatch` | `post_rejection_accounting_lost` |
| MT111 | SL12 | 期限のtimerの停止の理由を `cancelled` にする | `normal_deadline_stop_missing` | |
| MT112 | SL12 | 要求ごとの中断の受け渡し（`onStop`）を外す | `normal_stop_signal_missing` | |
| MT113 | SL12 | 期限のときだけ `close` を何もしない関数にする | `normal_close_release_missing` | |

- 期限のときの失効だけが抜けた壊れ方は、状態を読むこと自体が期限切れのrunを失効させるため、外から見分けられない（mainの開発用sourceの写しで確かめた）。その行は作らない。取消の側の失効はMT46で検出している。
- 期限のsignalは、要求ごとのtimerと期限がほぼ同時のため、どちらが中断したかは分けられない。MT112は、取消の側で見分ける。
- 今の39行（SL09が1行、SL12が11行、SL17が27行）の期待と許容一覧は変えていない。形が変わらないことは、動かす前の見込み。pd6系列で、理由の組が各行の直前の系列（pd2〜pd4）と同じことを確かめた。
- SL12の期限の流れは、期限500 ms（承認した値）の中で親とreleaseを終え、metadataの要求に進む作り。環境が遅く、その前に期限が来ると、候補が壊れていなくても不合格になる。mainの開発用sourceの写しでは、期限の前にmetadataの要求まで進むことを確かめたが、かかった時間は測っていない。そうなったら、期限も期待も変えずに、止めて報告する。
- 時刻の値を外したのは、判定が通ったときの記録。判定が失敗したときのエラー文には、比べた値（`startedAt` など）が入りうる。決めた行の失敗では出ない作りだが、予定しない失敗では残りうる。

自己試験：`mutate-selftest.mjs` は256件、`selftest.mjs` は133件で、すべて期待どおりだった。変えた判定や入力を1つずつ外した検査器の写しで、自己試験のどちらかが失敗することを確かめた。最初は52通りのうち9通りを見逃したため、自己試験を足し、最終のファイルで71通り（前の52通りと、SL17の入力を外す19通り）を動かし直して、すべてで失敗した。mainの開発用のsource（候補ではない）では、SL12に足した判定がすべて通ることと、群 `ed`・`ed2` のJSを変える37行が1か所ずつ見つかることを確かめた。期限・停止・closeの振る舞いも、mainの開発用sourceの写しで確かめた。候補の展開物には触れていない。

追加の系列の期待（動かす前に固定。固定物と枠は2026-11-25に承認、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§19、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§24。実行の許可は系列ごと。3つとも動かして、照会も合格）：p3はSL09・SL12・SL17が段階 `full` で `pass`・理由なし。pd5は新しい8行すべてで検出し、許容を伴ってよいのはMT110だけ。pd6は今の39行すべてで、今の期待と許容一覧のまま検出。検査が変わったので、この3つのslotの前の結果は使い回さない。SL11はSL12と同じファイルにあるが変えていない。変異は113行になる。新しい実行時の行（8行）は、変異した複製のコードを動かす行で、AP05での扱いは[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6の「変異したartifactの実行とAP05の条件」による。

2026-11-25のp3系列（系列 `candidate-9ad7d6d/20261125-p3`、検査器 `8921ad2`、段階 `full`）で、SL09・SL12・SL17がすべて `pass`・理由なしだった（照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§19、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§24）。SL12の期限の流れは、期限の前にmetadataの要求まで進んだ。これが示すのは、撤去した候補で足した判定が通ったことまでで、壊れたときに見分ける力は、変異の行（pd5・pd6）が受け持つ。

2026-11-25のpd5系列（系列 `candidate-9ad7d6d/20261125-pd5`、検査器 `8921ad2`、段階 `full`）で、新しい8行すべてで意図した失敗を検出した（7行は期待した1つの理由ちょうど、MT110は許容した理由を伴った。照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§19、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§24）。8行の結果に、時刻の値はなかった（MT111〜MT113のエラー文を含む）。

2026-11-25のpd6系列（系列 `candidate-9ad7d6d/20261125-pd6`、検査器 `8921ad2`、段階 `full`）で、今の39行すべてで意図した失敗を検出した（27行は期待した1つの理由ちょうど、12行は許容した理由を伴った。照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§19、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§24）。39行の理由の組は、各行の直前の系列（pd2〜pd4）と同じだった（記録の細かい中身は比べていない）。MT46で期限の側の失効の判定が `ok` だったことは、期限のときの失効だけの壊れ方が外から見分けられないという上の限界と合う。これで、SL09・SL12・SL17の47行を、検査器 `8921ad2` ですべて検出した。

## 15 不足ag・ajの検査と、変異の2行（2026-11-26、設計を承認）

2026-11-26、ユーザーが、[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§8の手順2として、不足ag（拒否をまたいだ会計）とaj（全 `deadlineMs` の維持）を埋める検査器の設計を承認した。承認したのは設計だけで、検査器・生成スクリプト・自己試験の実装、追加の系列の固定物・枠・期待、実行は、それぞれ別に承認を受ける。SL09は変えない。

今の検査器（`8921ad2`）で足りない点：SL17のBのrunは、22通りの拒否を呼ぶが、その結果を捨てている。callback・getter・Proxyの数はAとBで共有で、AはBの前に写しを取るため、Bの数は記録も判定もしない（ag）。SL12は、`limits` を渡さないsessionの `deadlineMs` を、正の整数で、runの間変わらないことまでしか見ていない（aj。[ED07の受入れの条件](BEST_PRACTICE_RELEASE_AP05_G02_ED07_CR04_RECOVERY_ACCEPTANCE_DESIGN.md)§3は「開始時点の全 `deadlineMs` を維持する」）。

| slot | 変える点 | 理由 |
|---|---|---|
| SL17（段階 `full` だけ） | runごとに数を分ける（`rejectionsIn` が数の入れ物を受け取る） | ― |
| 〃 | B：拒否ごとの結果（codeと、候補のclassかどうか）を残し、Aと同じに判定する（`invalid_input`、候補の `BoundedReadError`） | `source_extra_argument_accepted`、`source_rejection_class_mismatch`（Aと同じ理由） |
| 〃 | B：callbackの呼出し、getterの読み取り、trapの呼出しを別に数え、0であることを判定する | `source_callback_invoked`、`source_creation_read`（Aと同じ理由） |
| 〃 | 記録：`checks.accounting.rejections`（拒否ごとのcodeとclassの真偽）、`checks.accounting.callbacks`、`checks.accounting.creation_reads` | ― |
| SL12 | `limits` を渡さないsessionで、`session.deadlineMs` が60000であることを判定する。期待の値は、候補のsource（`src/servicenow/bounded-read.ts` の既定の `deadlineMs: 60000`）と上限（`review-canonical-budget.ts` の `deadlineMs: 60000`）から、実行の前に検査器の定数として決める。候補の定数を実行時に読まない（変えた定数でも通ってしまうため） | `normal_deadline_not_full`（新しい理由） |
| 〃 | 記録：`checks.deadline_full`（真偽だけ。abのとおり、値は残さない） | ― |

| 行 | slot | 変える中身 | 期待する理由 | 許容 |
|---|---|---|---|---|
| MT114 | SL17 | sourceのconstructorの拒否を、そのsessionがpayloadを計上した後に限り、codeだけ `invalid_input` のほかのErrorにする。Aのsessionは計上しないため通り、Bのsessionだけが落ちる | `source_rejection_class_mismatch` | なし（1つの理由ちょうど） |
| MT115 | SL12 | `dist/servicenow/bounded-read.js` の既定の `deadlineMs: 60000` を59999にする | `normal_deadline_not_full` | なし（1つの理由ちょうど） |

| 論点 | 承認した案 | 比べた案 |
|---|---|---|
| 1 Bの理由 | Aと同じ理由を使う（1つにまとまる）。拒否を両方のrunで壊す行は理由が1つのままで、今のSL12・SL17の46行の期待は変わらない見込み | Bに別の理由（たとえば `rejection_result_changed`）を作る |
| 2 Bの判定を示す方法 | 計上の後だけ落ちる変異の行（MT114）を足し、自己試験にも足す | 偽のclassを使う自己試験だけで示す |
| 3 ajの期待の出どころ | 検査器の定数（60000。sourceと上限を根拠にする） | 実行時に `dist` の候補の定数を読む |
| 4 ajの理由 | 新しい `normal_deadline_not_full` | `normal_time_origin_changed` を使う |
| 5 今の行の期待 | 実行の前に、行ごとに、変異と新しい検査器のコードを読んで、理由が増えるかを書く。許容は、コードから増えると分かった行だけ変える | 期待を変えずに、結果を見る |

この設計で埋めないもの：d（予約）、ad（P=0から始める対照）、ae（ownerとcoreの同一性）は、承認のとおり部分的のまま。埋めた後の見直しは、ED01の行4の限界、ED04の行9・10のagの部分（d・ad・aeが残るため、部分的のまま）、ED07の行2の補う証拠（p2の記録が要らなくなる）。追加の系列は、SL12・SL17のp系列と、新しい検査器での今の46行（SL12が14行、SL17が32行）と新しい2行のpd系列を見込む（固定物・枠・期待は、実装とレビューの後に承認を受ける）。

2026-11-26、ユーザーの指示で、この設計を検査器・生成スクリプト・自己試験に実装した。候補では動かしていない。

| 実装した点 | 内容 |
|---|---|
| SL17 | `rejectionsIn` が数の入れ物（`counters()`）を受け取り、AとBで別の数を使う。Bは拒否ごとに `checks.accounting.rejections` へcodeとclassの真偽を残し、`checks.accounting.callbacks`・`checks.accounting.creation_reads` を残す。判定は、AとBに同じ規則を当てる（届かなかった拒否は拒否としない、を含む） |
| SL12 | 定数 `FULL_DEADLINE_MS = 60000` と `deadlineFull` を加え、`limits` を渡さないsessionで `checks.deadline_full` を残し、偽なら `normal_deadline_not_full` |
| 生成スクリプト | MT114・MT115（群 `ed3`）。MT115は `deadlineMs: 60000, requestTimeoutMs` の1か所を `59999` に変える（固定したtarballの `package/dist/servicenow/bounded-read.js` には、`deadlineMs: 60000` がちょうど1か所ある。`tar` で読んだだけで、動かしていない） |
| 検査器の自己試験 | SL17のstubで、計上の後だけ現れる壊れ方6つ（classの違い、引数を受け入れる（全部・1つの値）、callbackの呼出し、getterの読み取り、Proxyの読み取り）がそれぞれの理由で見つかる。`deadlineFull` を6つの値で確かめる |
| 生成スクリプトの自己試験 | 群 `ed3` が2行。MT114は、SL17のstubで期待した理由ちょうど。MT115は、stubのsessionの既定の期限だけを変える（変えた後は全ての期限でない）。SL12全体は本物のsessionが要るため、ここでは判定しない |

自己試験の結果：検査器の自己試験は145件、生成スクリプトの自己試験は258件、すべて期待どおり。今のSL17の `ed`・`ed2` の行も、stubで期待どおりのまま。

実装で変わった自己試験の期待が1つある：「first charge refused」（Bの最初の `chargePayload('ab')` が拒否され、拒否の前で本体が終わる）に、`source_extra_argument_accepted` が加わった。Aと同じ規則（届かなかった拒否は拒否としない）をBに当てた帰結で、設計の論点1のとおり。

今の46行の期待（論点5）：実行の前に、変異と新しい検査器のコードを読んで確かめた。どの行も理由は増えない見込みで、期待と許容は変えない。

| 行 | 読んだこと | 増える理由 |
|---|---|---|
| SL17の32行（MT11、MT66・MT68〜MT74、MT75〜MT86、MT100〜MT110） | 候補のsourceのconstructorは、最初の文で、sessionを読まずに `invalid_input` の `BoundedReadError` をthrowする。変異は、constructorの最初に引数だけを条件とする文を足すか（拒否・callback・読み取り）、sessionの計上・停止・close・準備を変える（MT11・MT66・MT68・MT74・MT79・MT80・MT103・MT104・MT107〜MT110）もので、どれもsessionの状態で拒否の結果を変えない。そのためBの拒否・callback・読み取りの結果はAと同じで、同じ理由は1つにまとまる。Bの本体が拒否の前で終わる行はない（最初の `chargePayload('ab')` を変える行はなく、MT110は `'x'` だけ、MT80・MT66は停止の後も本体が続く） | なし |
| SL12の14行（MT46〜MT48、MT87〜MT92、MT98、MT99、MT111〜MT113） | どの行も、`BOUNDED_LIMITS` と `deadlineMs` のgetterを変えない（MT48は `startedAt`、MT92・MT111・MT113は期限のtimerの停止、ほかは停止・解放・sourceの判断） | なし |

追加の系列（2026-11-26に固定物と枠を承認。[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§20、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§25。実行の許可は系列ごと。まだ動かしていない）：p4はSL12・SL17、pd7は新しい2行、pd8は今の46行。

2026-11-26のp4系列（系列 `candidate-9ad7d6d/20261126-p4`、検査器 `1850515`、段階 `full`）で、SL12・SL17がどちらも `pass`・理由なしだった。SL12の `deadline_full` は `true`、SL17のBの22通りの拒否はすべて `invalid_input` で候補のclass、Bのcallbackと読み取りは0（照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§20、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§25）。変異の行（pd7・pd8）は、まだ動かしていない。

2026-11-26のpd7系列（系列 `candidate-9ad7d6d/20261126-pd7`、検査器 `1850515`、段階 `full`）で、新しい2行どちらでも意図した失敗を検出した（MT114は `source_rejection_class_mismatch`、MT115は `normal_deadline_not_full` の、それぞれ1つの理由ちょうど。照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§20、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§25）。今の46行（pd8）は、まだ動かしていない。

2026-11-26のpd8系列（系列 `candidate-9ad7d6d/20261126-pd8`、検査器 `1850515`、段階 `full`）で、今の46行すべてで意図した失敗を検出した（33行は期待した1つの理由ちょうど、13行は許容した理由を伴った。照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§20、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§25）。46行すべてで、理由の組は前の系列（pd5・pd6）と同じで、論点5の見込み（今の46行の期待は変わらない）のとおりだった。

2026-11-27の正式のAP05候補検証（系列 `candidate-9ad7d6d/20261127-f1`、検査器 `1850515`、段階 `full`）で、MT01〜MT115の115行すべてで意図した失敗を検出した（101行は期待した1つの理由ちょうど、許容一覧のある14行は許容した理由を伴った。各行の理由の組は直前の系列と同じ。照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§26）。固定した生成器の表は、この文書から手で書き起こした期待の表（行ごとの理由が書いていないMT57〜MT65・MT67・MT68の11行は、§12と決裁記録から推定した）と一致した。P+とP0の18本も、同じ系列で段階 `full` で `pass` だった。
