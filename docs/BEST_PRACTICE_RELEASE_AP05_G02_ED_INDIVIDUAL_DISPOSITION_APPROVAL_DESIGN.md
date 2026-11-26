# AP05 G02：ED01〜07の個別処遇案・承認票

Version: release-ap05-g02-ed-individual-disposition-approval-draft-0.72 / Date: 2026-11-20。

Status: **審査案のみ。7件とも個別処遇を選択・承認済み：ED02・ED03・ED06は非提供案（ED06は2026-11-22、ED03は2026-11-23に回復先行案から変更）、ED01・04・05・07は回復先行案（2026-11-21）。回復と、ED02・ED03・ED06の分離はいずれも未確認で、処遇の確定は個別再審査まで行わない。項目1は、ED06・ED02を§5に、ED03（受入れの条件と証拠の対応）を§6に記入した（2026-11-23）。ED03の項目2〜4は§5に記入した（2026-11-23）。ED01・04・05・07の項目1は、直した検査の系列（p3・pd5・pd6）の照会の合格の後に、1件ずつ§6に記入した（2026-11-25。進め方、対応表の枠・検査の設計、4件の案と不足の扱いも同日に承認）。4件とも、部分的な点と候補で回復しない点などが残り、その時点では個別再審査は行っていない。個別再審査の進め方と、共通の不足の横断の票は2026-11-26に承認した（§8。再審査は、下のとおりED04だけを行った）。手順2のag・ajの検査器の設計も同日に承認し、実装した（候補では動かしていない。追加の系列p4・pd7・pd8の案は同日に承認し、p4・pd7・pd8は同日に動かして期待どおり、どれも照会は合格。ED01の行4・ED04の行9・10・ED07の行2は同日に見直し、ag・ajは埋まった。件数は変わらない）。回復先行案の個別再審査は、2026-11-26にED04を、正式のAP05候補検証とAP05の方針案Aの文言の承認を条件に処遇（回復先行案）を確定した（§8。部分的な点と、候補で回復しない点は受け入れた。回復の認定ではない）。ED05・ED01・ED07は再審査していない。非提供案3件の個別再審査は、2026-11-24に進め方（1件ずつ、段階 `full` の候補での再確認を条件に確定）を承認し、ED02・ED03・ED06の3件を条件付きで確定した（§7）。AP04の結果差の受容は別の審査に残す。G02は未充足。段階AではSL01〜SL04を事前固定として実行済み（2026-11-21、ユーザーの指示。G01・G02は未充足のまま）。P+とP0（15本）とPΔの37行を2026-11-22に事前実行として動かし、P+とP0はすべて合格、PΔはすべてで意図した失敗を検出した（SL12を直した検査器`35356d7`での系列p4・pd3・pd4。G03§9）。SL22は起動0。候補の指定は段階Aの`7ea1102`、tarballのSHA-256は固定済み（G03§6）。G03・G04の段階Aの値は承認済み。** 静的照合基準 `8bf7fb5` とAP03採用記録の `53eff59` は文書根拠であり、製品候補ではない。

draft-0.72のレビュー修正：レビュー修正の基準HEADは`beebf10`（修正時のHEADは`beebf10`）。§8のED04の再審査票の3か所を直した。(1) uの欄の行の範囲に、SL23の行（MT67）と、ED04の項目1が使わないSL17の行（MT74）が入り、SL12の行が「など」だけだったため、SL17の27行とSL12の4行を列挙した（変異manifestの行のslotによる）。(2) 部分的な点の欄の§4の引用が文言どおりでなく、§4の文言はs・adにも当たるため、文言どおりに引き、s・adも同じく§8の論点3で受け入れたことを書いた。判断は変えていない。(3) Hの欄で、ACK-34の合格の出典をG01§8としていたが、G01§8は旧試験が残り同じ内容であることの静的な確認だけのため、合格は `32a24ae-20261121-r2` の記録（`vitest.json` で「cannot retrieve a consumer or adopt an existing session with a guessed construction key」が `passed`）に、同じ内容であることをG01§8に分けた。

draft-0.71の決裁記録：記録時のHEADは`a89a295`。2026-11-26、ユーザーがED04の再審査票（おすすめ案。論点1〜4とも案A）を承認したため、§8の末尾にED04の再審査を加え、§3のED04の行と、§5の外部向けの説明の文案（ED04の行）と、Statusを改めた。[ED04の受入れの条件](BEST_PRACTICE_RELEASE_AP05_G02_ED04_ACK34_RECOVERY_ACCEPTANCE_DESIGN.md)の§4にも追記した。§6の表・件数・補足と、§1・§2・§4・§7、§8の表は変更していない。ED05・ED01・ED07の処遇は確定していない。

draft-0.70の決裁記録：記録時のHEADは`3a5507f`。2026-11-26、ユーザーがED01の行4・ED04の行9・10・ED07の行2の見直しの判定表（おすすめ案。論点1〜4とも案A）を承認したため、§6にED04・ED01・ED07の項目1の見直しを加え、§8の横断の票の下に、手順2が終わったことを加え、Statusを改めた。§6の項目1の表・件数・補足と、§1〜§5・§7、§8の表は変更していない。処遇は確定していない。

draft-0.69の決裁記録：記録時のHEADは`5a15685`。2026-11-26、段階 `full` の候補 `9ad7d6d` のpd8系列を動かし、ユーザーが照会を合格と判断したため、§8の末尾に経過を加え、Statusを改めた。§1〜§7と、§8の表は変更していない。

draft-0.68の決裁記録：記録時のHEADは`58c71de`。2026-11-26、段階 `full` の候補 `9ad7d6d` のpd7系列を動かし、ユーザーが照会を合格と判断したため、§8の末尾に経過を加え、Statusを改めた。§1〜§7と、§8の表は変更していない。pd8は、まだ動かしていない。

draft-0.67の決裁記録：記録時のHEADは`8ecd51d`。2026-11-26、段階 `full` の候補 `9ad7d6d` のp4系列を動かし、ユーザーが照会を合格と判断したため、§8の末尾に経過を加え、Statusを改めた。§1〜§7と、§8の表は変更していない。pd7・pd8は、まだ動かしていない。

draft-0.66の決裁記録：記録時のHEADは`7bc62ff`。2026-11-26、ユーザーが追加の系列の案（p4・pd7・pd8。おすすめ案、論点1〜4とも案A）を承認したため、§8の末尾に経過を加え、Statusを改めた。§1〜§7と、§8の表は変更していない。どの系列も動かしていない。

draft-0.65のレビュー修正：レビュー修正の基準HEADは`1850515`（修正時のHEADは`1850515`）。`1850515` で加えたdraft-0.64の記録を「経過記録」としていたが、同じ実装の変異manifestの記録と、前の実装（`8921ad2`）の記録はどれも「決裁記録」のため、見出しを「決裁記録」に改めた。記録の文言、Status、§1〜§8は変更していない。

draft-0.64の決裁記録：記録時のHEADは`da3d571`。2026-11-26、ユーザーの指示でag・ajの検査器の設計を実装したため（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§15）、§8の末尾に経過を加え、Statusを改めた。§1〜§7と、§8の表は変更していない。

draft-0.63の決裁記録：記録時のHEADは`423c73a`。2026-11-26、ユーザーが§8の手順2のag・ajの検査器の設計を承認したため（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§15）、§8の末尾に経過を加え、Statusを改めた。§1〜§7と、§8の表は変更していない。

draft-0.62のレビュー修正：レビュー修正の基準HEADは`3f41b35`（修正時のHEADは`3f41b35`）。2026-11-26、ユーザーの指示により、§8の「共通の不足の横断の票」を2か所改めた。論点3の承認した案で、AP05の方針案Aの文言の承認を確定の条件に加えるEDをED01・ED05・ED07としていたが、理由（正式の候補検証でSL12・SL17の行を動かせるかはAP05の条件による）はED04にも当てはまるため、ED04を加えた（承認した案の範囲を広げるもので、ユーザーが修正の指示で承認した）。sとafの残る責任の名前をED01の受入れの条件の文書に合わせて書いていたため、各EDの§4の名前を書き加えた。論点1・2・4・5、ほかの行、Status、§1〜§7、§8の進め方の表は変更していない。

draft-0.61の決裁記録：記録時のHEADは`8aa2b98`。2026-11-26、ユーザーが共通の不足（s・t・u・y・af・ag）の横断の票（おすすめ案。論点1〜5とも案A）を承認したため、§8に「共通の不足の横断の票」を加え、Statusを改めた。§1〜§7と、§8の進め方の表は変更していない。再審査は行っていない。

draft-0.60のレビュー修正：レビュー修正の基準HEADは`d43d135`（修正時のHEADは`d43d135`）。§8の論点2の承認した案で、同じ位置の保証が要る場合の保留を4件とも受入れの条件の文書§4の定めとしていたが、その定めがあるのはED01・ED07の§4だけのため、根拠の書き方を改めた（ED04・ED05は§8で同じ扱いにする）。扱い、論点1・3〜5、Status、§1〜§7は変更していない。

draft-0.59のレビュー修正：レビュー修正の基準HEADは`f7bada1`（修正時のHEADは`f7bada1`）。§8の論点2の承認した案に、同じ位置の保証が要ると判断した場合は受入れの条件の文書§4のとおり回復先を示すまで保留することを、論点3の承認した案に、ED05の行2の未確認（v）も部分的な点と同じに扱うこと（「ED05の項目1の記入」の論点2のとおり）を書き加えた。承認した方向、論点1・4・5、Status、§1〜§7は変更していない。

draft-0.58の決裁記録：記録時のHEADは`17269fb`。2026-11-26、ユーザーがED01・04・05・07の個別再審査の進め方の比較表（おすすめ案。論点1〜5とも、比較表のおすすめ）を承認したため、§8として加え、Statusを改めた。§1〜§7は変更していない。再審査は行っていない。

draft-0.57のレビュー修正：レビュー修正の基準HEADは`8f7399b`（修正時のHEADは`8f7399b`）。§6の「ED07の項目1の記入」の行17の証拠を、p3・pd5・pd6だけでなく、この表で使う結果のすべてについて書き直した（時刻の値が残るのは、行2で使うp2のSL12だけ）。判定、件数、Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.56の決裁記録：記録時のHEADは`810e34b`。2026-11-25、ユーザーがED07の項目1の判定表（おすすめ案。論点1は案イ、論点2〜4は案ア）を承認したため、§6に「ED07の項目1の記入」を加え、その中に新しい不足（ah・ai・aj）を書き、「ED05の項目1の記入」のafの関係するEDに07を加え、Status、§3のED07の票と記入欄の記述を改めた。ED01・ED04・ED05の判定と件数、§1・§2・§4・§5・§7と、§3・§6のほかの記述（§6の「ED07（CR04）の案」と不足o〜acの表を含む）は変更していない。

draft-0.55のレビュー修正：レビュー修正の基準HEADは`00a585a`（修正時のHEADは`00a585a`）。§6の「ED04の項目1の記入」の件数の段落に、oを直して分けたBのrunでは拒否の結果を記録・判定していないこと（ag）を書いた。判定、件数、Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.54の決裁記録：記録時のHEADは`7c3ee18`。2026-11-25、ユーザーがED01の項目1の判定表（おすすめ案。論点1は案イ、論点2は案ア）を承認したため、§6に「ED01の項目1の記入」を加え、その中に新しい不足（ag）を書き、「ED04の項目1の記入」の行9・10と再審査の点にagを、「ED05の項目1の記入」のafの関係するEDに01を加え、Status、§3のED01の票と記入欄の記述を改めた。ED04・ED05の判定と件数、§1・§2・§4・§5・§7と、§3・§6のほかの記述（§6の「ED01（SA-25）の案」と不足o〜acの表を含む）は変更していない。

draft-0.53のレビュー修正：レビュー修正の基準HEADは`d695c85`（修正時のHEADは`d695c85`）。§6の「ED05の項目1の記入」の行13の証拠に、抜けていたSL17の14行（変異したコードの実行、許容した理由を伴う10行）とMT32を書いた。判定、ほかの行、Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.52の決裁記録：記録時のHEADは`d75d85c`。2026-11-25、ユーザーがED05の項目1の判定表（おすすめ案。論点1は案イ、論点2・3は案ア）を承認したため、§6に「ED05の項目1の記入」を加え、その中に新しい不足（af）を書き、Status、§3のED05の票と記入欄の記述を改めた。§1・§2・§4・§5・§7と、§3・§6のほかの記述（§6の「ED05（ACK-35）の案」・不足o〜acの表・「ED04の項目1の記入」を含む）は変更していない。

draft-0.51のレビュー修正：レビュー修正の基準HEADは`891bf9e`（修正時のHEADは`891bf9e`）。§6の「ED04の項目1の記入」の行14の判定に、PΔのMT12が確かめるのは部品の欠落だけで、SL05の会計・予約の値を壊す行がないことを書いた。合格の判定、ほかの行、Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.50のレビュー修正：レビュー修正の基準HEADは`d829f54`（修正時のHEADは`d829f54`）。2026-11-25、ユーザーがレビューの指摘の案（K01の行を加える、MT69・MT73を加える、届いた引数の個数の限界を書く案ア）を承認したため、§6の「ED04の項目1の記入」で、対応表の枠にあるのに抜けていた通常の単一会計（K01）の行14を加え（合格は9になる）、行2〜4のPΔにMT69・MT73を加え、行2〜4・7の判定に限界を書き、証拠の前書きと判断した点を合わせた。ほかの行の判定、Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.49の決裁記録：記録時のHEADは`1ab3a07`。2026-11-25、ユーザーがED04の項目1の判定表（おすすめ案。論点1〜3はどれも案ア）を承認したため、§6に「ED04の項目1の記入」を加え、その中に新しい不足（ad・ae）を書き、Status、§3のED04の票と記入欄の記述を改めた。§1・§2・§4・§5・§7と、§3・§6のほかの記述（§6の「ED04（ACK-34）の案」と不足o〜acの表を含む）は変更していない。

draft-0.48の決裁記録：記録時のHEADは`8cc5b2b`。2026-11-25、段階 `full` の候補 `9ad7d6d` のpd6系列を動かし、ユーザーが照会を合格と判断したため、§6の「項目1の案と、不足の扱い」の末尾を改めた。Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.47の決裁記録：記録時のHEADは`72ceb32`。2026-11-25、段階 `full` の候補 `9ad7d6d` のpd5系列を動かし、ユーザーがその記録を照会して合格と判断したため、§6の「項目1の案と、不足の扱い」の末尾を改めた。Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.46の決裁記録：記録時のHEADは`c9a54b5`。2026-11-25、段階 `full` の候補 `9ad7d6d` のp3系列を動かし、ユーザーが照会を合格と判断したため、§6の「項目1の案と、不足の扱い」の末尾を改めた。Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.45の決裁記録：記録時のHEADは`d330d7e`。2026-11-25、ユーザーが追加の系列の案（p3・pd5・pd6）を承認したため、§6の「項目1の案と、不足の扱い」の末尾を改めた。Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.44の決裁記録：記録時のHEADは`a1df2ae`。2026-11-25、ユーザーが不足o〜r・w・aa・abの検査の設計を承認し、実装したため、§6の「項目1の案と、不足の扱い」の末尾を改めた。Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.43のレビュー修正：レビュー修正の基準HEADは`a396dfb`（修正時のHEADは`a396dfb`）。§6の「変異したartifactの実行とAP05の条件」の表で、MT45の変異はmapの欠落でコードは変わらないため、「変異したコードを実行する」を「変異した複製のコードを動かす」に改めた。行の数、Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.42のレビュー修正：レビュー修正の基準HEADは`ef3906b`（修正時のHEADは`ef3906b`）。§6に「変異したartifactの実行とAP05の条件」を加え、uの扱いの言い方を改めた（2026-11-25、ユーザーが、案Aの方針と追記の言い方の直しを承認）。Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.41のレビュー修正：レビュー修正の基準HEADは`dcaf4c3`（修正時のHEADは`dcaf4c3`）。§6の「項目1の案と、不足の扱い」で、次を直した（2026-11-25、ユーザーが承認）。ED04の「第3引数の…」「4引数以上」の2行にwを当てたことが承認した案になかったため、同じ判定を使うので当てたままにし、その旨を注記した。uに、ED02・ED03の受入れの文書にも同じ条件があることと、ED06の文書には負対照についての条件があることを加えた。ED07の「記録」に、探した範囲を書いた。判定の付け方、ほかの扱い、Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.40の決裁記録：記録時のHEADは`3005e44`。2026-11-25、ユーザーがED04・05・01・07の項目1の案の判定の付け方と、書いているときに見つかった不足o〜acの扱い、検査器を直してから記入する進め方を承認したため、§6に加え、Statusを改めた。対応表の枠の「候補で回復しない点」のED05・ED07が「―」だったのを訂正した（ac）。§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.39の決裁記録：記録時のHEADは`c9f96ad`。2026-11-25、ユーザーが追加の系列の案（p2・pd3・pd4、案2）を承認したため、§6の「承認に含まれないもの」の段落の、入口の確かめの順番と検査器の依存の扱いを改めた。Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.38の決裁記録：記録時のHEADは`a8aa913`。2026-11-25、ユーザーがG01のED01・04・05・07の行の照合の範囲と実行を承認し、照合したため、§6の「承認に含まれないもの」の前に結果への参照を加え、照合の範囲をその列挙から除いた。Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.37のレビュー修正：レビュー修正の基準HEADは`eb7b767`（修正時のHEADは`eb7b767`）。§6の「呼出しが別々の判定」のcallbackの数を、旧creationの型にある `rejectStatus` を加えて7つに改めた（2026-11-25、ユーザーが承認）。Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.36の決裁記録：記録時のHEADは`c776d4a`。2026-11-25、ユーザーがED01・04・05・07の対応表の枠と検査の設計（dの残り、変異の行、系列の期待を含む）を承認したため、§6の「ED01・04・05・07の項目1の進め方」に対応表の枠を加え、dとgの扱い、承認に含まれないもの、Statusを改めた。あわせて、`c776d4a` のレビューの指摘（fの「ほかの分岐は足さず」が、後に承認したnの `mismatched` と食い違う）を直した。§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.35のレビュー修正：レビュー修正の基準HEADは`3c5c5e5`（修正時のHEADは`3c5c5e5`）。§6の「ED01・04・05・07の項目1の進め方」の表で、jの「SL23がclassの中で見るのは、3つの `#composition…` だけ」が、SL23の見る範囲（`static {}` での登録、sourceのconstructorの引数、観測のcallback）と食い違っていたため改めた。kの、未解決の動的な辺の別の判定にSL21を加え、SL20の範囲を書いた。扱いは変えていない。Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.34のレビュー修正：レビュー修正の基準HEADは`99e1527`（修正時のHEADは`99e1527`）。§6の「ED01・04・05・07の項目1の進め方」で、表のdに、承認した扱いにない「停止・診断」を足して書き、条件にある「予約」を書いていなかったため、承認した範囲と条件だけの範囲に分けた。表のaの対象のED、hのSL20の範囲、iの理由（見込み）の書き方を改めた。表が足りない点をすべて挙げたように読めたため、網羅でないことを書いた。あわせて、レビューで見つかった不足j〜nと、新しい行の作り方の扱いを、2026-11-25にユーザーが承認したため加えた。Status、§1〜§5・§7と、§6のほかの記述は変更していない。

draft-0.33の決裁記録：記録時のHEADは`c6b07a7`。2026-11-25、ユーザーがED01・04・05・07の項目1の進め方（条件と証拠の対応、足りない検査を先に決めてから書く案C）を承認したため、§6の末尾に加え、Statusを改めた。§1〜§5・§7と、§6のそれまでの記述は変更していない。

draft-0.32の決裁記録：記録時のHEADは`9e3c69f`。2026-11-24、ユーザーがED06の再審査票（AP04の結果差は別の審査に残す、Unknownは確定を止める条件にしない）を承認したため、§7に加えた。あわせて、§3のED06の票の「項目1は段階Aの候補検証の結果待ち」が§5の記入と食い違っていたため改め、Statusを改めた。§1・§2・§4〜§6と、ほかのEDの票は変更していない。

draft-0.31の決裁記録：記録時のHEADは`7a660f7`。2026-11-24、ユーザーがED03の再審査票（部分的な点は受け入れる）を承認したため、§7に加えた。あわせて、§3のED03の票、§6の判断点2、Statusを改めた。§1・§2・§4・§5と、ほかのEDの票は変更していない。

draft-0.30の決裁記録：記録時のHEADは`7542dd2`。2026-11-24、ユーザーが非提供案3件の個別再審査の進め方（1件ずつ、ED02・ED03・ED06の順、段階 `full` の候補での再確認を条件に確定）と、ED02の再審査票（部分的な点は受け入れる）を承認したため、§7として加えた。あわせて、§3のED02の票の「項目1は次の段階の候補検証の結果待ち」が§5の記入と食い違っていたため改め、Statusを改めた。§1・§2・§4〜§6と、ほかのEDの票は変更していない。

draft-0.29の決裁記録：記録時のHEADは`65e239c`。2026-11-23、ユーザーがED03の処遇を回復先行案から非提供案へ変更することを承認した（比較した案：回復先行案のまま、非提供案に見直す、維持案に戻す）。§2のED03の行、§3のED03の票、§4のA1-P07〜08の欄と現状、Statusを改め、§5に「ED03の項目2〜4」と外部向けの文案の1行を加え、§6の判断点1に結果を書き足した。§1と、ほかのEDの票は変更していない。

draft-0.28の決裁記録：記録時のHEADは`33fc1d8`。2026-11-23、ユーザーがED03の項目1（受入れの条件と証拠の対応表）を承認したため、§6として加えた。あわせて、Statusと§4のA1-P07〜08の欄の「切り離しの説明（項目1）…は未記入」が、§5のED06・ED02の項目1の記入と食い違っていたため改めた。§1〜§3、§4のそのほかの欄、§5は変更していない。

draft-0.27のレビュー修正：レビュー修正の基準HEADは`65d095a`（修正時のHEADは`65d095a`）。§5のED02の項目1の表で、撤去の前の数を「2・7・2か所」としていたが、名前を部分一致で探して行を数えたもので、`StatusAcceptanceProbe` の7は取得口・runnerの名前を含む行まで数えていた。単語として数え直し、2・3・2か所と、数え方を明記した。e34bfd1で0か所であることは変わらない。Status、§1〜§4と、§5のその他の記述は変更していない。

draft-0.26の決裁記録：記録時のHEADは`e8293a8`。2026-11-22、ユーザーがED02の項目1の対応表（承認済みの文言のSL18・SL08に、段階Aとの対照と、SL18の対象外の部品の静的な確認を加えた案）を承認したため、§5の末尾にED02の項目1の記入を加え、§5の表のED02の項目1の欄と、未記入とした文を改めた。Status、§1〜§4と、§5のその他の記述は変更していない。

draft-0.25の決裁記録：記録時のHEADは`cb13eef`。2026-11-22、ユーザーが次の段階のSAの撤去の範囲（案B）を承認し、候補のcommit `e34bfd1` を作ったため、§5の末尾に記録した。Status、§1〜§4と、§5のその他の記述は変更していない。

draft-0.24の決裁記録：記録時のHEADは`af2f545`。2026-11-22、ユーザーがED02の項目1の進め方を承認したため、§5の末尾に記録した。Status、§1〜§4と、§5のその他の記述は変更していない。

draft-0.23のレビュー修正：レビュー修正の基準HEADは`4bde728`（修正時のHEADは`4bde728`）。ED06の表の前置きで、draft-0.22で加えた「ただし、……SL12に対応させたのは……」の一文が、受ける文（対応の承認）との間に処遇の確定の文を挟んでいたため、対応の承認の文の直後に移した。文言と、Status、§1〜§4、§5のその他の記述は変更していない。

draft-0.22のレビュー修正：レビュー修正の基準HEADは`0a8d96a`（修正時のHEADは`0a8d96a`）。ED06の表の前置きは「対応は結果を見る前に定義から決めた」としていたが、失効後の条件をSL12に対応させたのは結果を見た後のレビューによるため、その経緯と根拠を前置きに書き添えた。また、draft-0.21の注記でMT46を「この確認を外すMT46」としていたが、MT46は製品側の `stop()` から通常の失効を消す変異のため、「通常のstopの失効を消すMT46」と改めた。Status、§1〜§4と、§5のその他の記述は変更していない。

draft-0.21のレビュー修正：レビュー修正の基準HEADは`a0f847c`（修正時のHEADは`a0f847c`）。draft-0.20で、近い通常の対照のうち失効後の条件を「SL09では別に確かめておらず、段階Aでは未確認」とし、残りとしたが、誤りだった。SL12の検査器は、通常のstopによる失効の後（closeの前）に同じPermitで `listMetadata` を呼び、`resolved` にならず要求の数が増えないことを確かめており（`normal_stop_revoke_missing`）、p4で合格、通常のstopの失効を消すMT46はpd4で検出している。2026-11-22、ユーザーの承認で、近い通常の対照の対応に、失効後の条件としてSL12を加えた（slot表のSL12の定義「通常stop／owner失効」と検査器のコードから決めたもの）。§5の末尾の表の行と、§5の表のED06の項目1の欄を改め、表の後の「残りとする」の文を消した。Status、§1〜§4と、§5のその他の記述は変更していない。

draft-0.20のレビュー修正：レビュー修正の基準HEADは`56a87e6`（修正時のHEADは`56a87e6`）。§5の末尾のED06の項目1の表で、近い通常の対照を「別のsessionのPermitで取得へ進まない、close後に使えない」の2つで書き、「SL09の合格に含まれる」としていたが、この対照の定義（[経過記録](BEST_PRACTICE_RELEASE_AP05_G02_RELEASE_ADVANCE_AND_APPROVAL_HANDOFF.md)§3、ED06の処遇の変更の項目）は「別sourceのPermit・close後・失効後」の3つで、SL09の検査器は失効後を別に確かめていない。対応表を作るときに定義の3つ目と照らし合わせていなかった見落としのため、表の行に3つの条件と、失効後は段階Aでは未確認であることを書き、表の後にその扱いを加えた。Status、§1〜§4と、§5のその他の記述は変更していない。

draft-0.19の決裁記録：記録時のHEADは`fec2dec`。2026-11-22、ユーザーが項目1の証拠の対応表（定義どおりの案）を承認したため、§5の末尾にED06の項目1の記入を加え、§5の表のED06の項目1の欄の「近い通常の対照（残りのP+で実装）」を、SL09の検査の中で実装済み（`2e0e51a`）と改め、§5の末尾の段落の未実施の記述を改めた。Status、§1〜§4と、§5の文案は変更していない。

draft-0.18の決裁記録：記録時のHEADは`4089ae3`。2026-11-22、ユーザーがED06・U2・U3の項目1の書き方（段階Aの事前実行の結果で書き、処遇の確定はAP05の候補検証の後）を承認したため、§5の末尾に記録した。Status、§1〜§4と、§5の表・文案は変更していない。

draft-0.17の決裁記録：記録時のHEADは`35356d7`。2026-11-22、ユーザーの承認でSL12を直した検査器（`35356d7`）により、P+とP0、PΔの37行を事前実行として動かし直し、すべて合格・検出したため、今の状態を書いた箇所の「P+とP0……PΔも先の33行……残りの4行とSL22は起動0」を改めた。G01照合表への版の表記もdraft-0.13に改めた。その他の記述は変更していない。

draft-0.16のレビュー修正：レビュー修正の基準HEADは`72552da`（修正時のHEADは`72552da`）。draft-0.15の決裁記録で、G01照合表への版の表記をdraft-0.12に改めたことを記録していなかったため、ここに記録する。その他の記述は変更していない。

draft-0.15の決裁記録：記録時のHEADは`fbaed8a`。2026-11-22、ユーザーの指示でPΔの先の33行を段階Aの事前実行として動かし、33行すべてで意図した失敗を検出したため、今の状態を書いた箇所の「PΔ以降は起動0」を改めた。その他の記述は変更していない。

draft-0.14のレビュー修正：レビュー修正の基準HEADは`d2cff27`（修正時のHEADは`d2cff27`）。Statusと本文の今の状態を書いた箇所に「P+以降は起動0」が残っていたため、2026-11-22のP+とP0の事前実行の結果（15本すべて合格。G01・G02は未充足のままで、AP05の候補検証の入場ではない）に改めた。G01照合表への版の表記も、今の版のdraft-0.11に改めた。その他の記述は変更していない。

draft-0.13のレビュー修正：レビュー修正の基準HEADは`e5ec210`（修正時のHEADは`e5ec210`）。§5のCHANGELOGの文案で、旧版のPromiseが「内部の故障のときだけ `internal_review_error` で拒否された」と書いていたが、旧版は `BoundedReadError` ならそのcode（`invalid_input`、`invalid_response` など）で拒否し、それ以外の例外だけを `internal_review_error` にしていたため、「拒否され得た。例えば結合が欠けたときは `internal_review_error`」に改めた。他の記載は変更していない。

draft-0.12のレビュー修正：レビュー修正の基準HEADは`72bad35`（修正時のHEADは`72bad35`）。§5のCHANGELOGの文案で、旧版の挙動を「いつも後でPromiseが拒否された」ように書いていたため、`synthetic_io` を受け付けてprepared summaryのPromiseを返し、内部の故障のときだけ `internal_review_error` で拒否されたことに改めた。§3のED02・ED06の票に「責務先・外部説明・将来の回復条件は未記入」が残り§5と食い違っていたため、方針は§5に記入済みで項目1だけが候補検証の結果待ちであることに改めた。他の票と各案の条件は変更していない。

draft-0.11の決裁記録：記録時のHEADは`b88c104`。2026-11-22、ユーザーがED02・ED06・U2・U3の非提供案の4項目の方針を承認した。ED02・ED06について§5に記入し、記入欄のA1-P07〜08の行を更新した。公開済みのリリースのソースに、取り除く口が入っていないことも§5に記録した。各票の処遇・承認欄と各案の条件は変更していない。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`c711859`（修正時のHEADは`c711859`）。§2のED06行の審査順の欄が「最優先で回復先行案を審査する」で始まり、今の方針と読み違えるおそれがあったため、時系列が分かる書き方に改めた。あわせて、§3のED06票の「失敗するとその場で例外になる」を、`resolveRelease` が非同期の関数であることに合わせて「失敗すると `resolveRelease` は拒否され、Permitは呼出し元に返らない」に改めた。他の票と各案の条件は変更していない。

draft-0.9の決裁記録：記録時のHEADは`0b584df`。2026-11-22、ユーザーがED06の処遇を回復先行案から非提供案へ変更することを承認した。候補で負対照（登録結合だけの欠失）を作る適格な方式が見つからず、[対照がない場合の処遇審査](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_NO_CONTROL_DISPOSITION_REVIEW_DESIGN.md)の案③（個別の非提供）を選んだ。Status、§2のED06行の審査順の欄、§3のED06票（処遇・承認日・除外）、記入欄のA1-P07〜08の行、§4の現状を更新した。他の票と各案の条件は変更していない。

draft-0.8のレビュー修正：レビュー修正の基準HEADは`64e72b0`（修正時のHEADは`64e72b0`）。draft-0.7の決裁記録は「SL01は起動0」を改めたことだけを書いていたが、実際にはStatusの「候補revision・digestは未確定。数値・観測手段・保全方式・保全先は未承認」も、候補の指定（段階Aの`7ea1102`）・tarballのSHA-256の固定・G03・G04の段階Aの値の承認に合わせて改めていたため、そのことをここに記録する。本文は変更していない。

draft-0.7の決裁記録：記録時のHEADは`4d7ba89`。2026-11-21、ユーザーの指示で段階AのSL01〜SL04を実行した。G03§2ではSL01の入口に「G01／G02の審査と許可」を求めているが、G01・G02は未充足のままで、実行はユーザーの指示による事前固定として承認された（AP05の候補検証の入場ではない）。今の状態を書いた箇所の「SL01は起動0」を、この事実に合わせて改めた。他の記載は変更していない。

draft-0.6のレビュー修正：レビュー修正の基準HEADは`6e6c8ac`（修正時のHEADは`6e6c8ac`）。draft-0.5でED03票の処遇欄に「B-03の引受先が決まった後に非提供案を別に審査することは妨げない」と記入したが、ユーザーの承認は回復先行案の選択だけで、将来の案の変更を含まないため削除した。別案への変更には新たな個別承認が要る。他の票・各案の条件・審査順は変更していない。

draft-0.5の決裁記録：記録時のHEADは`1358b0e`。2026-11-21、ユーザーがチャットでED01・ED03・ED04・ED05・ED07の処遇を**回復先行案**、ED02の処遇を**非提供案**とすることを承認した。§3の6票に承認者・承認日・対象assertion・除外を記入し、Status、§2の各行の審査順の欄、§3の見出し、§4の現状を更新した。ED06の承認時から残っていた§3の記入欄のA1-P07〜10の行の「未記入」「未承認」も、7票の現状に改めた。§1・§2の各案の条件と審査順は変更していない。

draft-0.4のレビュー修正：レビュー修正の基準HEADは`7eadf37`（修正時のHEADは`7eadf37`）。draft-0.3でED06の承認を記録した際、§2のED06行の審査順の欄に「処遇は未選択」が残り、Status・§3と食い違っていたため、承認済みの記載に改めた。他の行・各案の条件は変更していない。

draft-0.3の決裁記録：記録時のHEADは`7a0cfc4`。2026-11-21、ユーザーがチャットでED06／ACK-36の処遇を**回復先行案**とすることを承認した。§3のED06票と本書のStatus・§4の現状を更新した。他の6票、審査順、§1・§2の各案の条件は変更していない。

draft-0.2のレビュー修正：レビュー修正の基準HEADは`781c9b6`（修正時のHEADは`32a24ae`）。本書の後に追加された横断審査表とED01〜07の回復先行案へ、本書から到達できなかったため、§3の記入欄の後に横断審査表への参照を加えた（各回復先行案へは同表の§2から参照する）。各票の処遇・承認欄と審査順は変更していない。

[G02旧assertion・回復条件](BEST_PRACTICE_RELEASE_AP05_G02_OLD_ASSERTION_RECOVERY_DESIGN.md)の7行を、[AP01残差台帳](BEST_PRACTICE_RELEASE_AP01_INDIVIDUAL_APPROVAL_RESIDUAL_LEDGER.md)のA1-I02／P01〜10に結び、処遇の比較と一件ずつ採否を決めるための欄を設ける。[G01照合表 draft-0.15](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)の採用方針は入力・型／import境界の根拠に限り、切る／残す辺の未確認、旧保証の未代替、実行許可を埋めない。旧caseの正規分類は7件とも未対応のまま。

通常経路・旧試験と期待値・故障位置・既存fixtureを維持する。通常経路未切替、正式発行口・C実行入口／body起動閉鎖、全体受付無効、Unknown・VM／監視／telemetry調査保留、元期限・既定並列度を維持する。今回は本MDのみ。実装・実測・試験実行・build／梱包／展開・実接続・実通信・設定変更・公開・コミット・Pushは行わない。

## 1 処遇の選び方

- **維持案**：対象の旧保証を引き続き要求し、元の観測位置・期待値・故障条件を変えない。現在の旧試験（H）の保持は全案共通。その保持を根拠に、候補配布物（P）でも当該保証が維持されたとは言わない。維持にPでの旧friend存続が必要なら、それを配布して通すのではなく候補を止める。
- **回復先行案**：未代替保証を残差として保持し、元位置・同一性・結果を判別できる正負対照と、必要なcompiled／配布物・終了確認を別承認で揃え、個別再審査まで処遇を確定しない。Pの通常経路維持はどの案でも必須。Pでの不在や開発側（D）の値／別root対照は、元保証の回復とは別欄に置く。
- **非提供案**：限定公開で提供しない旧専用経路と、失われ得る旧保証を一件ずつ明示し、責務先・外部説明・将来の回復条件を付けて個別承認を求める。通常K、旧試験、共有責務、外部影響のUnknownは除外・弱化しない。分離不能・許容できない影響・責務先不明なら受容不可として停止し、別案へ自動移行しない。

## 2 ED01〜07の個別審査

| ED／旧case・根拠 | 維持案：残す直接観測 | 回復先行案：未代替と再審査条件 | 非提供案：切り出せる範囲・除外 | 責務先と今回の審査順（案） |
|---|---|---|---|---|
| ED01／SA-25・A1-X01 | 通常生成した実sessionへの推測keyでclaim=false、creation付きsourceの同期 `invalid_input` を含むthrow、capture未呼出し、requests=0 | 同実classのclaim／constructor位置で4点を判別。候補の通常2引数・許容されるJS明示undefined・初期結合／通常Permitを別の正対照にする。DR-20、型エラー、requests=0だけで代替しない | 旧外部status consumer／creationの採用経路と元位置での拒否保証だけを非提供候補とする。通常source・`claimStatusBinding`・会計・Permitを除外できなければ受容不可 | source／session owner、AP02 S02とAP03 C07／C06、AP05 H。初期結合を先に保護し、ED04／05と同時照合するが承認票は独立。2026-11-21に回復先行案で承認済み（回復は未確認） |
| ED02／SA-26・A1-X02 | SA wrapperを先に読み込んだ後のclass own名不在と、同SA slotの再取得時の同期throw。初回取得を直接assertした扱いにせず、HのFX04のcode検査は保持 | 同じSA slot・import順で旧2点を分離し、Pでは通常classの正常loadと、SAの旧named／namespace／専用wrapper・登録／runnerの不在を独立確認。不在で再取得拒否を回復したとはしない | 旧SA取得・登録・runnerと再取得拒否保証を非提供候補にできるのは、通常factory／close／lifecycleに依存がないと説明できる場合だけ。SAの結果でNDを扱わない | SA slot／wrapper ownerと配布審査、AP02 S01／06、AP05 FX04／PK02。分離が示せれば非提供案を先に審査、未証明なら停止。2026-11-21に非提供案で承認済み（分離は未確認） |
| ED03／ND-30・A1-X03 | ND wrapperの先行import後のclass own名不在とND固有slotの再取得時の同期throw。HのFX03の正規表現検査はSAのcode検査へ揃えない | ND固有のslot・import順・元2点を保持。Pでは通常loadを正対照に、ND driver／登録／runnerと旧名・専用wrapperを独立確認。Dのnative連続やSAの証拠は流用しない | 旧ND friend取得から専用driverへの経路と再取得拒否保証に限定。通常lifecycle、共有診断・resource所有／無bridge、B-03／UN62を非提供に含めない | ND slot／driver／wrapper owner・配布審査、B-03の共有責務、AP05 FX03／PK02。共有診断・回収の境界を先に確認し、非提供案は条件成立後に別審査。当初は回復先行案で承認した（2026-11-21）。候補で再取得の同期拒否を受ける回復先が見つからず、2026-11-23に非提供案へ変更した（分離は未確認） |
| ED04／ACK-34・N2-X07 | creation内keyのobject／undefined／nullでclaim=false・同期 `invalid_input`、capture未呼出し、拒否後の同sessionの `chargePayload('x')` 後にpayload=1 | 3入力・元拒否位置・同sessionの後続計上を一組で判別し、PでJSの直接new／転送・第3値そのものが明示undefinedの場合を別対照。payload=1を全状態不変としない | 非提供候補は旧creation／私有claimとその元位置での拒否のみ。同sessionの通常会計・正規source／Permit・拒否後の既存session利用は対象外。判別できなければ受容不可 | source／session・canonical accounting owner、AP02 S02、AP03 C07／C06、AP05旧ACK。通常会計を守る確認を先行。2026-11-21に回復先行案で承認済み（回復は未確認） |
| ED05／ACK-35・N2-X08 | テストが成功を返すstatic verifierを設置しても旧creationが同期 `invalid_input`、capture未呼出し。設置名を現行APIとせず、設置関数の呼出し数は追加しない | 同注入位置・拒否・captureを保持し、Pの通常初期source／ownerが実参照で結合すること、外部の成功値で代替できないこと、旧採用口の再露出・別名不在を独立に確認 | 元の外部verifier注入を使った旧creation境界の保証に限る。通常の実照合を弱めたり、公開verifierや新friendで代用したりする案は受容不可 | 固定rootのsource／session owner、AP02 S02、AP03 C06／C07。ED06とは注入位置・未代替保証を分け、通常照合の根拠を先に審査。2026-11-21に回復先行案で承認済み（回復は未確認） |
| ED06／ACK-36・N2-R11 | `bindReviewReleaseSource` をno-opにしたsynthetic runのPromiseが `code: internal_review_error` で拒否。cleanup完了・副作用数・内部停止理由は元assertionに追加しない | 後段の同faultとPromise拒否をHで保持し、Pの通常matched経路で同source／Permit／port／登録owner・readyの実結合と、結合欠失時は進まないことを独立に確認。案Pの同期 `invalid_input`、Dのunknown／withheld、他FX05の成功は非同等 | 旧synthetic後段の返却・故障検出だけを非提供候補にする。通常bindの実結合や停止／rollback／closeに影響がないこと、旧Promise利用者への結果差の扱いが示せなければ受容不可 | session／source／Permit／port／登録ready owner、AP02 S03／05／07、AP04、AP05旧fault。当初は回復先行案を最優先で審査した（2026-11-21に承認）。候補で負対照を作る方式が見つからず、2026-11-22に非提供案へ変更した（分離は未確認）。候補の入口拒否で後段保証を処理済みにしない |
| ED07／CR04・N5-C04 | 実sourceの推測key付きconstructorが同期 `invalid_input`、capture／`observeReleaseUtc`／`acceptReleaseObservation` がすべて未呼出し | 元位置で3 callback非実行と拒否を判別し、Pで外部観測hook非採用と通常の実観測日時・pin済みpolicy・legacy判定・停止を別確認。固定OやDのschema拒否を同時刻位置の代替にしない | 旧外部観測receiverとその元位置での検査に限定。通常観測・時計／policy・共有stop／解放を切らない。候補で分離不明なら回復先行または停止 | 同source／sessionの観測・receipt owner、AP02 S02／04／07、AP03 C07／C06、NS05／AP05。共有writer・解放の境界確認を先行。2026-11-21に回復先行案で承認済み（回復は未確認） |

審査順は実行順でも処遇の選択でもない。先にED06の後段実結合、ED04／05／01の既存session・通常初期結合、ED07の通常観測への影響を確認し、ED02／03は独立した専用閉包の分離可否を別々に検討する。出力・時刻・会計・診断・終了の観測を別軸で扱い、通常KがUnknownなら非提供案を先に確定しない。

## 3 個別承認票（7票とも記入）

1旧caseにつき1票とし、同一の章・fixture・共有ownerを参照しても票を束ねない。票のキーは既存ED／正規旧caseで、新しいruntime IDや権限を発行しない。「未記入」は未承認を意味し、合意なしの推奨順・旧試験保持・ドキュメントのコミットを決裁に数えない。

| 票／旧case | この票で選ぶ対象と必要な独立確認 | 処遇の選択（A1-P07） | 承認（A1-P09） |
|---|---|---|---|
| ED01／SA-25 | 旧status consumer拒否。元4観測と通常source／Permitの正対照 | **回復先行案**。根拠は§1・§2のED01行と[ED01回復先行案・受入条件](BEST_PRACTICE_RELEASE_AP05_G02_ED01_SA25_RECOVERY_ACCEPTANCE_DESIGN.md)。旧保証は未代替のまま保持し、処遇の確定は受入条件の証拠が揃った後の個別再審査で行う。受入れの条件と証拠の対応（項目1）は§6に記入済み（2026-11-25。部分的な点が残る） | 承認者：ユーザー（チャットでの承認）。承認日：2026-11-21。対象assertion：[旧SA-25](../tests/review/source-status-binding.test.ts#L69)。対象の候補revision・digestは未確定。除外：保証回復の認定、G02充足、AP02実装、AP05候補検証・旧試験切替、G03／G04の数値・観測手段・保全、AP06公開は含まない |
| ED02／SA-26 | SA再取得拒否＋class非露出。FX04／SA固有の不在と通常load | **非提供案**。根拠は§1・§2のED02行。対象は旧SA取得・登録・runnerと再取得拒否の保証に限り、旧試験は保持する。責務先・外部説明・将来の回復条件の方針は§5に記入済み（2026-11-22）。通常factory／close／lifecycleに依存がない説明（項目1）は§5に記入済み（2026-11-22）。2026-11-24の個別再審査で、段階 `full` の候補での再確認を条件に処遇を確定した（§7）。説明できなければ受容不可・停止とし、別案へ自動移行しない | 承認者：ユーザー（チャットでの承認）。承認日：2026-11-21。対象assertion：[旧SA-26](../tests/review/source-status-binding.test.ts#L76)。対象の候補revision・digestは未確定。除外：通常経路との分離の認定、保証低下の受容（A1-P08）、外部説明の確定・公開、G02充足、AP02実装／friend撤去、AP05候補検証・旧試験切替、G03／G04の数値・観測手段・保全、AP06公開は含まない |
| ED03／ND-30 | ND再取得拒否＋class非露出。FX03／ND固有の不在・共有責務 | **非提供案**（2026-11-23に回復先行案から変更）。対象は、旧ND friendの取得から専用driverへの経路と、同じslotの再取得の同期拒否の保証に限る。通常lifecycle、共有診断・resource所有・無bridgeの注入、B-03／UN62は含めない。候補には取得口そのものがなく、再取得の同期拒否を受ける回復先は、必ずthrowする取得口を残す形しかなく、AP02-S06の「新friend…で代替しない」とSL19に反するため選ばなかった（§6）。旧保証は[ED03の受入れの条件](BEST_PRACTICE_RELEASE_AP05_G02_ED03_ND30_RECOVERY_ACCEPTANCE_DESIGN.md)のH（固定版の経路の旧試験）で保持する。通常経路から切り離せることの説明（項目1）は§6、責務先・外部説明・将来の回復条件（項目2〜4）は§5に記入済み（2026-11-23）。2026-11-24の個別再審査で、段階 `full` の候補での再確認を条件に処遇を確定した（§7）。説明できなければ受容不可・停止とし、別案へ自動移行しない | 承認者：ユーザー（チャットでの承認）。承認日：2026-11-21（回復先行案）、2026-11-23（非提供案へ変更）。対象assertion：[旧ND-30](../tests/review/native-session-composition.test.ts#L113)。対象の候補revision・digestは未確定。除外：保証回復の認定、G02充足、AP02実装、AP05候補検証・旧試験切替、G03／G04の数値・観測手段・保全、AP06公開は含まない |
| ED04／ACK-34 | 3 key variant・同session後続会計。creation内keyと第3値の差 | **回復先行案**。根拠は§1・§2のED04行と[ED04回復先行案・受入条件](BEST_PRACTICE_RELEASE_AP05_G02_ED04_ACK34_RECOVERY_ACCEPTANCE_DESIGN.md)。旧保証は未代替のまま保持し、処遇の確定は受入条件の証拠が揃った後の個別再審査で行う。受入れの条件と証拠の対応（項目1）は§6に記入済み（2026-11-25。部分的な点が残る）。2026-11-26の個別再審査で、正式のAP05候補検証とAP05の方針案Aの文言の承認を条件に処遇を確定した（§8） | 承認者：ユーザー（チャットでの承認）。承認日：2026-11-21。対象assertion：[旧ACK-34](../tests/review/private-composition-ack.test.ts#L77)。対象の候補revision・digestは未確定。除外：保証回復の認定、G02充足、AP02実装、AP05候補検証・旧試験切替、G03／G04の数値・観測手段・保全、AP06公開は含まない |
| ED05／ACK-35 | 成功風static非採用・元capture未呼出しと通常の同owner実照合 | **回復先行案**。根拠は§1・§2のED05行と[ED05回復先行案・受入条件](BEST_PRACTICE_RELEASE_AP05_G02_ED05_ACK35_RECOVERY_ACCEPTANCE_DESIGN.md)。旧保証は未代替のまま保持し、処遇の確定は受入条件の証拠が揃った後の個別再審査で行う。受入れの条件と証拠の対応（項目1）は§6に記入済み（2026-11-25。部分的な点と未確認の点が残る） | 承認者：ユーザー（チャットでの承認）。承認日：2026-11-21。対象assertion：[旧ACK-35](../tests/review/private-composition-ack.test.ts#L86)。対象の候補revision・digestは未確定。除外：保証回復の認定、G02充足、AP02実装、AP05候補検証・旧試験切替、G03／G04の数値・観測手段・保全、AP06公開は含まない |
| ED06／ACK-36 | no-op bind後の旧Promise拒否と通常の実bind／欠失対照。AP04結果差 | **非提供案**（2026-11-22に回復先行案から変更）。対象は、旧synthetic経路の後段で、登録結合のないrunの返すPromiseが `internal_review_error` で拒否される保証に限る。候補では結合が `resolveRelease` の中で同期的に行われ、失敗すると `resolveRelease` は拒否され、Permitは呼出し元に返らないため、結合のないPermitが通常の入口からmetadataの取得に届かない（[G01照合表](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§5）。負対照を作る適格な方式は見つからなかった（[対照がない場合の処遇審査](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_NO_CONTROL_DISPOSITION_REVIEW_DESIGN.md)の案③）。責務先・外部説明（AP04の結果差を含む）・将来の回復条件の方針は§5に記入済み（2026-11-22）。通常K02〜04の維持の根拠（項目1）は§5に記入済み（2026-11-22）。2026-11-24の個別再審査で、段階 `full` の候補での再確認を条件に処遇を確定した（§7）。AP04の結果差の受容は別の審査に残す。説明できなければ受容不可・停止とし、別案へ自動移行しない。旧試験（H）は独立経路で保持する | 承認者：ユーザー（チャットでの承認）。承認日：2026-11-21（回復先行案）、2026-11-22（非提供案へ変更）。対象assertion：[旧ACK-36](../tests/review/private-composition-ack.test.ts#L92)。対象の候補revision・digestは未確定。除外：保証回復の認定、通常経路との分離の認定、保証低下の受容（A1-P08）、外部説明の確定・公開、G02充足、AP02実装、AP05候補検証・旧試験切替、AP04結果差の受容、外部資料の指定・閲覧、G03／G04の数値・観測手段・保全、AP06公開は含まない |
| ED07／CR04 | 元constructorで3 hook非実行と、通常観測／legacy判断の維持 | **回復先行案**。根拠は§1・§2のED07行と[ED07回復先行案・受入条件](BEST_PRACTICE_RELEASE_AP05_G02_ED07_CR04_RECOVERY_ACCEPTANCE_DESIGN.md)。旧保証は未代替のまま保持し、処遇の確定は受入条件の証拠が揃った後の個別再審査で行う。受入れの条件と証拠の対応（項目1）は§6に記入済み（2026-11-25。部分的な点が残る） | 承認者：ユーザー（チャットでの承認）。承認日：2026-11-21。対象assertion：[旧CR04](../tests/review/release-comparison-receipt-session.test.ts#L25)。対象の候補revision・digestは未確定。除外：保証回復の認定、G02充足、AP02実装、AP05候補検証・旧試験切替、G03／G04の数値・観測手段・保全、AP06公開は含まない |

各票を審査に渡す際の記入欄：

| AP01の欄 | 各票に記入する内容・現時点の境界 |
|---|---|
| A1-P01〜04：識別・維持・喪失・残差 | 旧revision／元case・入力variant・注入／停止位置・直接assertion・元artifact、通常Kと影響しない根拠、候補の対象範囲、代替根拠との差。候補の対象revision／digest・実行証拠は未記入 |
| A1-P05〜06：所有・回復 | §2の役割を基に引受担当、診断／停止／失効／未確認cleanupの保持先、同位置・同一性・正負対照・compiled／配布物・終了確認、再レビュー条件。人の担当・期限、観測や保全の方式・保全先・数値は未承認／未確定 |
| A1-P07〜08：処遇と受容条件 | 維持／回復先行／非提供の個別審査／受容不可・停止のいずれか。非提供案を選ぶ場合は外部説明案・未代替保証・通常Kと許容しない影響・将来回復条件を明示。選択と根拠の参照は7票とも記入済み。ED02・ED06の責務先・外部説明・将来回復条件の方針は§5に記入済み（2026-11-22）。ED03は2026-11-23に非提供案へ変更し、同じ方針を§5に記入済み。項目1は、ED06（段階A）とED02（次の段階）の切り離しの説明を§5に、ED03（2026-11-23）とED01・04・05・07（2026-11-25）の受入れの条件と証拠の対応を§6に記入済み。保証低下の受容は未記入 |
| A1-P09〜10：決裁・他の承認 | 承認者・承認日・採否と根拠・対象revision／assertion・除外条件・他の許可への参照。個別処遇の選択は7票とも承認済みで、処遇の確定は個別再審査で行う。AP02実装、AP05候補検証、AP05旧試験切替、AP04の結果差、AP06公開は別判断 |

7票へ渡す共通正対照・各票固有の不足は[ED01〜07回復先行案の横断審査表](BEST_PRACTICE_RELEASE_AP05_G02_ED_RECOVERY_CROSS_REVIEW_DESIGN.md)で整理し、各EDの回復先行案は同表§2から参照する。同表は処遇の選択・承認ではなく、上の欄を埋めない。

## 4 G02への受渡しと停止条件

- [候補入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)へ渡すのは各票の処遇、旧試験を残した検証範囲、通常経路を維持する根拠、未代替項目と引受先、当該段階の承認。必要な欄や許可が欠ける、共有owner・通常K・回復条件にUnknownが残る場合は、行を保留し候補Pを起動しない。
- **AP02実装・AP05候補検証・旧試験切替は別の承認記録。** 旧試験切替を承認しなくても、旧試験を維持する別の候補検証を将来審査できるが、個別処遇・候補検証の許可やG01／G03／G04は省略しない。Pの不在、Dの成功や[AP04の結果差](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)を根拠に、旧assertionを削除・skip・弱化しない。
- 現状は**7票とも処遇を承認済み（ED02・ED03・ED06は非提供案、他の4票は回復先行案。ED03は2026-11-23に変更）。回復と、ED02・ED03・ED06の分離は未確認、G02未充足。段階AではSL01〜SL04を事前固定として実行済み（2026-11-21、ユーザーの指示。G01・G02は未充足のまま）。P+とP0（15本）とPΔの37行を2026-11-22に事前実行として動かし、P+とP0はすべて合格、PΔはすべてで意図した失敗を検出した（SL12を直した検査器`35356d7`での系列p4・pd3・pd4。G03§9）。SL22は起動0**。候補の入場、受入、保証回復、旧試験切替、公開は互いに代替しない。文書案によって閉鎖条件・Unknown・調査保留を解除しない。

## 5 非提供案の4項目（ED02・ED06、2026-11-22）

2026-11-22、ユーザーが、非提供案のED02・ED06・U2・U3の4項目の方針を承認した。U2は[NS06](BEST_PRACTICE_RELEASE_AP01_NS06_TIME_HANDOFF_GUARANTEE_REVIEW.md)§8、U3は[PK01／FX05の試験分離](BEST_PRACTICE_RELEASE_AP05_PK01_FX05_VERIFICATION_SPLIT_DESIGN.md)§6に記入した。処遇の確定は、項目1の証拠が揃った後の個別再審査で行う。

| 項目 | ED02／SA-26 | ED06／ACK-36 |
|---|---|---|
| 1 通常経路から切り離せることの説明 | 次の段階（AP02のS01・S06）の候補検証で説明する。使う証拠は、SAの専用経路がないこと（SL18）と、通常のfactory・close・lifecycleが正しいこと（SL08）。段階Aでは揃わない。記入は§5の末尾（次の段階の事前実行の結果） | 段階A（`7ea1102`）の候補検証（P+とP0）の結果で説明する。使う証拠は、結合が `resolveRelease` の中で同期的に行われること（[G01照合表](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§5）、SL09の正対照、SL17の入口での拒否、近い通常の対照（SL09の検査の中で実装、`2e0e51a`。失効後の条件はSL12）、PΔのguardの位置。記入は§5の末尾（段階Aの事前実行の結果） |
| 2 責任の持ち主 | 役割：SAのslotとwrapperの持ち主、配布審査。人としての責任の持ち主はユーザー（担当はほかにいない）。 | 役割：session・source・Permit・port・登録readyの持ち主、AP04の結果差の担当、旧fixture（H）の担当。人としての責任の持ち主はユーザー（担当はほかにいない）。 |
| 3 外部向けの説明 | 公開するときに、CHANGELOGとREADMEに書く（下の文案）。版の番号は公開の判断（AP06）で決める | 同左。ED06の結果差（後段のPromise拒否から、入口の同期の `invalid_input` へ）を書く |
| 4 将来の回復条件 | 外部利用が分かった場合（利用者の申し出、ED06の外部資料の確認で見つかった場合など）は、審査を開き直す。その場合も旧friendや旧専用の口は戻さず、通常経路の上で同等の保証を提供する設計を新しく審査する。期限は付けない。 | 同左 |

外部向けの説明の前提：公開済みのリリースのソース（タグ v1.15.1、v1.16.0、v1.16.1、v1.16.2）には、SAの取得口 `takeStatusAcceptanceProbe`、`synthetic_io`、`review-composition-fake-io` のどれも入っていない。外部から触れた可能性があるのは、開発branchのファイルを誤って含み非推奨にした1.16.1のtarballだけで、それも `exports` の指定がないために内部のパスを直接importした場合に限る。外部利用の実態はUnknownのまま。

外部向けの説明の文案（ED02・ED06・U2・U3の4件共通。ED03の行は2026-11-23に、ED04の行は2026-11-26に加えた。未公開。CHANGELOGの記法に合わせて英語）：

```text
### Removed

- **Development-only review internals are not shipped.** These were never part of a published release; apart from the deprecated 1.16.1 tarball, which accidentally contained development-branch files, no published version included them, and they were reachable only by importing internal paths.
  - `BoundedReadSession.prepareNewReviewComposition` no longer accepts the `synthetic_io` option. An own `synthetic_io` (enumerable or not, including `undefined`) or a Proxy as the options object is rejected synchronously with `invalid_input`; development builds accepted it and returned a Promise of a prepared summary, which could reject — for example with `internal_review_error` when the release binding was missing. (ED06)
  - The fake I/O module `dist/servicenow/review-composition-fake-io.*` and the session's synthetic time continuation are removed; the release value modules under `dist/servicenow/review-kernel/` remain. (U3, U2)
  - (With the AP02 S01/S06 stage) the status acceptance probe accessor `takeStatusAcceptanceProbe` is no longer exported. (ED02)
  - (With the AP02 S01/S06 ND stage) the native status composition probe accessor `takeNativeStatusCompositionProbe` is no longer exported. (ED03)
  - (With the AP02 S02 stage) `BoundedUpdateSetSource` no longer accepts a creation object as its third argument, and `claimPrivateCompositionSource` is removed; a third argument other than an explicit `undefined`, or more than three arguments, is rejected synchronously with `invalid_input` without being read. (ED04)
```

この文案は、公開の判断（AP06）のときに見直して使う。`package.json` に `exports` を足して内部のパスを閉じる案は、影響がこの4件より広いため、AP06で別に審査する。

2026-11-22、ユーザーが項目1の書き方を承認した。項目1（通常経路から切り離せることの説明）のうち、ED06・U2・U3の3件は、段階Aの事前実行の結果（系列p4・pd3・pd4。2026-11-22にユーザーの照会で合格、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§13）で書く。説明には、事前実行に基づくことを明記する。処遇の確定（個別再審査）は、G01・G02を満たした後のAP05の候補検証の結果で行う。書く前に、各件の証拠の行（ED06の5つ、U2のP01〜P04とN01〜N03、U3のP01〜P03とN01〜N04）とslot・PΔの行の対応を、slot表・試験分離の文書・検査器の定義だけから決め、ユーザーの承認を受ける。結果を見てから対応を選ぶことはしない。対応表は同日に承認し、項目1を記入した（ED06は下の表、U2は[NS06](BEST_PRACTICE_RELEASE_AP01_NS06_TIME_HANDOFF_GUARANTEE_REVIEW.md)§8、U3は[PK01／FX05の試験分離](BEST_PRACTICE_RELEASE_AP05_PK01_FX05_VERIFICATION_SPLIT_DESIGN.md)§6）。

### ED06の項目1の記入（2026-11-22、段階Aの事前実行）

段階Aの事前実行の結果（候補 `7ea1102`、検査器 `35356d7`、P+とP0は系列p4、PΔは系列pd3・pd4。2026-11-22にユーザーの照会で合格、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§13・§15、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§9）。G01・G02は未充足で、AP05の候補検証の入場ではない。slotの「合格」はp4で `pass`、PΔの「検出」は、判定が `fail` で理由が期待した1つだけ（許容一覧は空）だったことを指す（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§9）。証拠の行とslot・PΔの行の対応は、2026-11-22にユーザーが、試験分離の文書・slot表・検査器の定義から結果を見る前に決めたものを承認した。ただし、近い通常の対照の失効後の条件をSL12に対応させたのは、結果を見た後のレビューで見落としが分かったためで、slot表のSL12の定義（通常stop／owner失効）と検査器のコードから決めた（2026-11-22承認）。処遇の確定は、AP05の候補検証の結果で、個別再審査として行う。

| 証拠 | 対応するもの | 結果 | 対応するPΔの行 | 結果 |
|---|---|---|---|---|
| 結合が `resolveRelease` の中で同期的に行われる | [G01照合表](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§5（静的な照合、slotなし） | 2026-11-21に照合済み | — | — |
| SL09の正対照 | SL09 | 合格 | MT32（SL09） | 検出 |
| SL17の入口での拒否 | SL17 | 合格 | MT11（SL17） | 検出 |
| 近い通常の対照（別sourceのPermit・close後・失効後に取得へ進まない） | 別source・close後はSL09の検査の中の対照（`tests/candidate/sl09-normal-binding.mjs`）。失効後はSL12（`tests/candidate/sl11-sl12-pk03.mjs`） | 別のsessionのPermitで取得へ進まないこと（metadataの要求が出ない）と、close後に同じPermitが `closed` で拒否されることは、SL09の合格に含まれる。失効後（closeを伴わない、通常のstopによる失効の後）に同じPermitで取得へ進まないこと（`listMetadata` が `resolved` にならず、要求の数が増えない）は、SL12の合格に含まれる | MT46（SL12） | 検出 |
| PΔのguardの位置 | MT11（`prepareNewReviewComposition` の許可するキーの条件） | — | MT11（SL17） | 検出 |

Hの旧Promise拒否と開発側のprototypeのno-opは、段階Aの候補検証の結果ではないため、項目1には入れない。処遇審査の補助の材料として、[対照がない場合の処遇審査](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_NO_CONTROL_DISPOSITION_REVIEW_DESIGN.md)に残る。

2026-11-22、ユーザーがED02の項目1の進め方を承認した。先に、SL18の検査器と、SAの変異の9行（MT13・MT15・MT17・MT19・MT21〜MT24・MT29）を作り、段階Aの候補（SAが残る）に対してSL18が期待した理由で不合格になることを確かめる。続けて、AP02のS01・S06のうちSAの部分だけを撤去した次の段階の候補を作り、SL01〜SL04、SL08・SL18とSAの9行を事前実行する。NDの部分（ED03）は撤去しない。検査器と変異の行は `af2f545` で実装した（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§10）。ED02の項目1は、次の段階の事前実行の後に記入した（§5の末尾）。

2026-11-22、ユーザーが、次の段階のSAの撤去の範囲として、案B（SL18の対象とbuildに要る最小限に、SA専用の型の削除を加える）を承認した。段階Aの候補 `7ea1102` の上に、新しいbranch `candidate/ed02-ap02-stage-b` を作り、commit `e34bfd1aa223d5dedbecc29301c2a4543535a101`（tree `eee8771deb2567587018e3bd39f6231f9a10ba83`）として積んだ。段階Aの候補用branchは変えていない。消したものは、`bounded-read.ts` のSAの取得口 `takeStatusAcceptanceProbe`、module上のslot `statusProbe` と `static {}` の中のSAの代入、private runner `#runStatusAcceptanceProbe`、SA専用の偽の入力の固定 `pinStatusProbeFake`（とそれだけが使う2つの補助）、exportしている型 `StatusAcceptanceProbe`・`StatusAcceptanceSummary`、配布物から外していた旧wrapperのソース `src/review/abort-scope-evidence-source-status-probe.ts`（取得口をimportしていたため）。NDの経路（ED03、回復先行案）は変えていない。NDと共有する `#probeStatusAcceptance` は残し、その中のSAの分岐と `StatusProbeFake` 型は、呼ぶ側のない状態で残る。これはNDの段階で共有のmethodを整理するときの残りとする。型の確認（`tsc --noEmit`、段階Aの候補用worktreeと同じlockの依存を一時的に借りた）は通った。消したSAの振る舞いを確かめる旧試験は変えず、このbranchでは失敗する前提で、固定版の経路（`32a24ae`）に残す（段階Aと同じ扱い）。新しい候補のpin（G03）・時間枠（G04）と、事前実行（SL01〜SL04、SL08・SL18、SAの9行）は、まだ承認を受けていない。（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§10）

### ED02の項目1の記入（2026-11-22、次の段階の事前実行）

次の段階の事前実行の結果（候補 `e34bfd1`：段階Aの候補 `7ea1102` の上に、AP02のS01・S06のうちSAの部分だけを撤去したもの。検査器 `041c29d`、段階 `B`。SL01〜SL04はe34bfd1のr1、SL08・SL18はe34bfd1のp1、SAの9行はe34bfd1のpd2。どの系列もユーザーの照会で合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§11・§12、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§17）。G01・G02は未充足で、AP05の候補検証の入場ではない。slotの「合格」は `pass`、PΔの「検出」は、判定が `fail` で、期待した理由を含み、ほかの理由は許容一覧（MT29だけが `required_session_load_failed`）の中だけだったことを指す（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§10）。証拠とslot・PΔの行の対応は、2026-11-22にユーザーが、承認済みの文言・slot表・変異manifestの定義から結果を見る前に決めたものを承認した。処遇の確定は、AP05の候補検証の結果で、個別再審査として行う。

| 証拠 | 対応するもの | 結果 | 対応するPΔの行 | 結果 |
|---|---|---|---|---|
| SAの専用経路がないこと | SL18（段階 `B`、e34bfd1のp1） | 合格 | MT13・MT15・MT17・MT19・MT21〜MT24・MT29（e34bfd1のpd2） | 9行とも検出（MT29は許容一覧の理由を含む） |
| 通常のfactory・close・lifecycleが正しいこと | SL08（段階 `B`、e34bfd1のp1） | 合格 | ― | ― |
| 撤去の前と後の差（対照） | SL18（段階Aの候補 `7ea1102`、系列s18、段階Aの事前実行） | 動かす前に決めた5つの理由ちょうどで不合格（`sa_named_declaration_present`・`sa_named_export_present`・`sa_private_runner_retained`・`sa_probe_registration_retained`・`sa_probe_slot_present`） | ― | ― |
| SL18の対象外の部品（`pinStatusProbeFake`、exportしていたSAの型 `StatusAcceptanceProbe`・`StatusAcceptanceSummary`） | 候補のcommit `e34bfd1` の差分（静的な確認で、slotの結果ではない） | 差分で消してあり、e34bfd1のソース（`src/`）には、この3つの名前も、取得口・runnerの名前も残っていない（撤去の前の `7ea1102` では、単語として数えて、`pinStatusProbeFake` 2か所・`StatusAcceptanceProbe` 3か所・`StatusAcceptanceSummary` 2か所。どれも `src/servicenow/bounded-read.ts` の行の数） | ― | ― |

撤去の前と後の差は、段階Aの候補での結果を対照として使ったもので、次の段階の結果とは別の系列・候補である。NDと共有する `#probeStatusAcceptance` の中のSAの分岐と `StatusProbeFake` 型は、呼ぶ側のない状態で残っており、NDの段階で整理する残り（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§10）。

### ED03の項目2〜4（2026-11-23、非提供案へ変更）

2026-11-23、ユーザーがED03の処遇を非提供案へ変更することを承認した（§3）。項目1（通常経路から切り離せることの説明）は§6の対応表。項目2〜4は、ED02と同じ方針で次のとおりとする。

| 項目 | ED03／ND-30 |
|---|---|
| 2 責任の持ち主 | 役割：NDのslot・driver・wrapperの持ち主、配布審査、旧fixture（H：ND-30・FX03）の担当。共有の診断・resourceの所有・無bridgeの注入はB-03の担当で、ED03には含めない。人としての責任の持ち主はユーザー（担当はほかにいない）。 |
| 3 外部向けの説明 | ED02と同じく、公開するときにCHANGELOGとREADMEに書く（上の文案のED03の行）。版の番号は公開の判断（AP06）で決める |
| 4 将来の回復条件 | ED02と同じ。外部利用が分かった場合は審査を開き直す。その場合も旧friendや旧専用の口は戻さず、通常経路の上で同等の保証を提供する設計を新しく審査する。期限は付けない。 |

外部向けの説明の前提：公開済みのリリースのソース（タグ v1.15.1、v1.16.0、v1.16.1、v1.16.2）には、NDの取得口 `takeNativeStatusCompositionProbe`、`probeNativeStatusComposition`、ND旧root（`src/review/abort-scope-evidence-native-diagnostic.ts`）のどれも入っていない（2026-11-23に確かめた）。非推奨にした1.16.1のtarballに含まれていたかは確かめていない（取得はしていない）。外部利用の実態はUnknownのまま。

## 6 回復先行案の項目1：受入れの条件と証拠の対応

回復先行案の項目1は、各EDの回復の受入れの文書が求める条件（H・P+・P0・PΔ）を1つずつ並べ、事前実行の証拠と突き合わせる表とする。処遇の確定は、この表を材料にした個別再審査で行う。表は回復の確認そのものではない。

### ED03の項目1の記入（2026-11-23、NDの段階の事前実行）

2026-11-23、ユーザーがこの表を承認した。根拠は[ED03の受入れの条件](BEST_PRACTICE_RELEASE_AP05_G02_ED03_ND30_RECOVERY_ACCEPTANCE_DESIGN.md)§1〜§4。証拠はNDの段階の事前実行の結果（候補 `773c3bd`：SAだけの段階の候補 `e34bfd1` の上に、AP02のS01・S06のND側を撤去したもの。検査器 `1f90886`、段階 `C`。SL01〜SL04は773c3bdのr1、SL08・SL09・SL18・SL19は773c3bdのp1、NDの10行は773c3bdのpd1。どの系列もユーザーの照会で合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§15、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§20）。G01・G02は未充足で、AP05の候補検証の入場ではない。

| 層 | 受入れの条件が求めること | 対応する証拠 | 判定 |
|---|---|---|---|
| H | 旧ND-30（classにown名がないこと、同じslotの再取得が同期で拒否されること）とFX03を、元の位置のまま保つ | 固定した旧経路 `32a24ae` の正式な再実行（2026-11-21、記録はHDDの `ServiceNow-MCP-old-route/32a24ae-20261121-r2/`）。ND-30（`native-session-composition.test.ts` の「keeps the entry out of the runtime class and consumes the fresh-fake friend only once」）は合格。FX03（`compiled-native-session-composition.mjs`）は旧版の `package-http-classification.mjs` から実行され、PK03はexit 0。旧試験・期待値は変えていない | 保持している（旧版の記録で、候補の証拠ではない） |
| P+ K04 | pre-I/Oの、同じownerによる初期結合（`prepareNewReviewComposition`、固定close） | SL08（段階 `C`、773c3bdのp1） | 合格 |
| P+ K02 | 通常の2引数のsourceで、親→release→matched→同じsource・Permit・portの結合と固定close | SL09（段階 `C`、773c3bdのp1） | 合格 |
| P+ K01 | 通常のmoduleと実class（load、通常のconstructor、固定factory、期限・取消・同じcoreの会計、通常の停止、固定close、先行診断） | loadはSL18・SL19の正常なload、factoryとcloseはSL08・SL09で確かめた。期限・取消・同じcoreの会計（SL05〜SL07）は段階 `C` では動かしていない（段階Aの候補 `7ea1102` の系列p4では合格） | 部分的 |
| P0 取得口・class | 取得口のnamed exportがないこと（静的なimportはlink時に失敗）、namespaceにもclassのstatic・prototypeにも旧名がないこと | SL19で `nd_named_export_present`・`nd_named_declaration_present`・`nd_class_surface_present` が出ない。PΔはMT14で検出。実際にimportさせてlinkの失敗を観測してはいない（exportがないことからの帰結） | 合格（link時の失敗は帰結で、直接の観測ではない） |
| P0 slot・登録・runner | `nativeStatusProbe` の宣言、static blockでの登録、`#runNativeStatusProbe` をそれぞれ確かめる | SL19で該当する3つの理由が出ない。PΔはMT16・MT20・MT18で検出 | 合格 |
| P0 driver・bridge・型 | wrapperの評価時の取得、`probeNativeStatusComposition`、driverの受付、`#probeStatusAcceptance` の `native.begin`／`native.run`、別名・再export・動的な辺、`NativeStatus*` の型 | SL19で `nd_driver_probe_retained`・`nd_driver_type_present`・`nd_accessor_import_edge`・`nd_friend_reexport_edge`・`nd_friend_dynamic_edge`・`nd_friend_type_edge`・`unresolved_dynamic_edge` が出ない。PΔはMT30・MT31で検出（driver・型・名前のimport・再exportにはMTの行がない）。補足として、候補のソース（`src/`）にこれらの名前とND旧rootへのimportは残っていない（`773c3bd` の差分、静的な確認） | 合格（一部はPΔの行がない） |
| P0 wrapperと配布層 | ND wrapperへの深いimportが解決に失敗すること。JS・宣言・JSのmap・宣言のmap（埋め込みのsourceを含む）を別々に確かめる。古い出力やshimがないこと | SL19で4つのファイルの理由が出ない（PΔはMT25〜MT28で検出）。深い解決は記録の上で `not_found` だが、理由ではなく、実際のimportも試していない（SP07で旧入口は起動しない）。古い出力については、r1のSL02が空の出力先からbuildした。ほかのmapに旧NDのsourceが埋め込まれていないかは見ていない | 部分的 |
| PΔ | 検査器の感度 | NDの10行（773c3bdのpd1）が、それぞれ期待した1つの理由ちょうどで検出 | 合格 |
| 撤去の前と後の差（対照） | ― | 撤去の前の `e34bfd1` では、SL19が動かす前に決めた7つの理由ちょうどで不合格（系列s19） | 対照あり |
| 共有の責務 | 共有の診断、resourceの所有、bridgeなしの注入は、ED03の判断に含めない | ND旧rootと一緒に候補から外し、B-03が引き受ける（AP02-S06）。ED03の判定には使っていない | 範囲の外 |

個別再審査で判断が要る点（この表では決めない）：

1. 「同じslotの再取得が同期で拒否される」保証は、候補では回復していない。受入れの条件§4のとおり、旧slotが候補にないことは、二度目を実際に呼んだときの拒否の回復ではない。Hは旧経路で保っているが、候補でこの保証を受ける回復先はまだ示せていない。SAで同じ形のED02（SA-26）では非提供案を選んだ。ED03を回復先行案のまま続けるか、処遇を見直すかは、個別再審査で決める。→ 2026-11-23、ユーザーが非提供案への変更を承認した（§3、項目2〜4は§5）。処遇の確定は個別再審査で行う。
2. 部分的とした2か所を、追加の検査で埋めるかどうか。→ 2026-11-24の個別再審査で、追加の検査を確定の条件にせず、受け入れた（§7）。K01は段階 `C` でSL05〜SL07を動かすこと、wrapperと配布層は、ほかのmapの埋め込みsourceに旧NDの名前がないかを確かめること。どちらも、行う場合は期待する結果を先に決め、系列の承認を受けてからにする。

### ED01・04・05・07の項目1の進め方（2026-11-25、承認）

2026-11-25、ユーザーが、ED01・04・05・07の項目1は、条件と証拠の対応と、足りない検査を先に決めてから書く案（案C）を承認した（比較した案：今の証拠だけで書く案A、足りないところをすべて検査で埋めてから書く案B）。書くのは1件ずつで、順番は記録済みの審査順に合わせて、ED04、ED05、ED01、ED07とする。

段階 `full` の候補 `9ad7d6d` の系列（r1・p1・pd1・pd2。どれも照会は合格）の結果は、この進め方を決める前に分かっていた。そのため、証拠の欄は、受入れの条件の文書とslotの定義だけから決める。Hは、固定した旧経路 `32a24ae` の正式な再実行の記録（`32a24ae-20261121-r2` の `vitest.json`）で、4件の旧試験（SA-25・ACK-34・ACK-35・CR04）がどれも合格していることを読んで確かめた（全145件合格、失敗0）。

受入れの条件のうち、検査器（`43cd35a`）を読んで、まだ候補で観測していないと分かった点と、その扱い（a〜iは最初に挙げた点、j〜nは `99e1527` のレビューで見つかった点。条件をすべて網羅したものではない。対応表を書くときに見つかった不足は、そのときに示して判断を受ける）：

| # | 条件 | 今の検査 | 扱い |
|---|---|---|---|
| a | 旧creation objectの拒否（`key` が空objectのものは4件すべて、`undefined`・`null` のものはED04） | SL17の第3引数は、空の `{}` と `null` だけ | SL17に足す |
| b | `capture` などのcallbackの未呼出し（4件すべて。ED07は3つのhook） | 見ていない | SL17に足す |
| c | 拒否の後の `requests=0`（ED01） | 見ていない | SL17に足す |
| d | 拒否の前後のC・G・P、P≠0からの開始（ED04） | 拒否の後のPの+1だけ | SL17に足す。条件にある停止・診断の前後の照合は、外から読める状態（`reviewRunStatus` と `constructionStatus`）を比べる形でSL17に足す（2026-11-25承認）。予約は部分的とし、個別再審査で判断する（予約は準備の経路の中だけで取り、SL17の通常のsessionには比べるものがない） |
| e | 第3引数の `false`・`0`・空文字、直接のnewと転送（ED04） | 第3引数は直接のnew、4引数は転送だけ | SL17に足す |
| f | 通常の観測日時とlegacy判断（ED07） | SL09・SL12は `matched` の正常系だけで、`observed_at` は見ていない | SL12に4つだけ足す（`matched` の `observed_at`、観測と設定の食い違い、観測できないときの設定による `matched`、不完全な行）。これとnの `mismatched` のほかの分岐は足さず、候補の差分が通常の判定を変えないことをG01の照合で確かめる |
| g | 期限による停止（ED07） | SL12は取消だけ | 検査の設計のときに、既定の期限と枠を変えずに作れる場合だけSL12に足す。作れなければ部分的とし、個別再審査で判断する → 通常の `limits` で期限を短くしたsessionで作れるため、SL12に足す（2026-11-25承認） |
| h | 旧claimなどのmapへの残留（ED01・05） | SL23はmapを見ていない（SL20が見ているのは、sessionのmapの時刻側の名前だけ） | SL23に足す |
| i | 初期結合の参照の同一性（ED01・05、ED04の通常の維持） | SL08はsummaryの値だけ | G01のsourceの照合で補う。実行で参照そのものを見るには新しい公開の口が要る見込みで、新しいfriend・公開getterを作ることは条件で認めていない |
| j | class static・prototypeに旧claimの口がないこと（ED05） | SL23は、sessionの `static {}` での登録と3つの `#composition…`、sourceのconstructorの引数と観測のcallbackを見ているが、static・prototypeの旧claimの口は見ていない | SL23に足す |
| k | 再export・動的な辺を通った到達（ED01・05） | SL23は名前による到達だけで、未解決の動的な辺は見ていない（SL16・18・19・20・21に別の判定がある。SL20はsessionのmoduleだけ） | 未解決の動的な辺をSL23に足す |
| l | 明示の `undefined` で作ったsourceが、その後も通常どおり使えること（ED04） | SL10・SL17は、作れることだけ | SL12に足す |
| m | 途中まで作ったときのrollbackの解放（ED07） | SL12は、完成したsessionの停止とcloseだけ | 部分的とし、個別再審査で判断する。S02の撤去で変えたかどうかは、G01の照合で確かめる |
| n | `mismatched` でPermitを作らないこと（ED07） | 見ていない | SL12に足す |

作業の順番は、対応表の枠と検査の設計の承認、検査器と自己試験の実装とレビュー、G01の4行の照合（実装と並行できる）、追加のp系列（SL12・SL17・SL23）、追加のpd系列（これらのslotの今の22行と、新しい行）、照会の合格の後の項目1の記入、個別再審査とする。候補 `9ad7d6d` は変えない。新しい行は、足した判定が少なくとも1つずつ壊れるように作る。呼出しが別々の判定（旧creationの型にある7つのcallbackのそれぞれ、C・G・Pのそれぞれ）には1つずつ行を作る。直接のnewと転送の違いは、同じ理由のコードの中の入力の違いとして、合成stubの自己試験で守る（2026-11-25承認）。新しい検査で不合格が出たら、期待は変えず、止めて報告する。

対応表の枠（2026-11-25承認。証拠の欄は、受入れの条件の文書とslotの定義から決めた）：

| 層・条件 | ED04 | ED05 | ED01 | ED07 |
|---|---|---|---|---|
| H（旧試験） | ACK-34 | ACK-35 | SA-25 | CR04 |
| P0 入口の拒否 | SL17（a・e）、SL10 | SL17 | SL17 | SL17 |
| P0 callbackの未呼出し | SL17（b） | SL17（b） | SL17（b） | SL17（b、3つのhook） |
| P0 会計 | SL17（c・d、拒否の後の+1。予約は部分的） | ― | SL17（c） | ― |
| P0 S02の辺、map、classの口、動的な辺 | ― | SL23（h・j・k） | SL23（h・j・k） | SL23（h） |
| P0 時刻の辺 | ― | ― | ― | SL20 |
| P+ K04 | SL08、G01（i） | SL08、G01（i） | SL08、G01（i） | ― |
| P+ K02 | SL09、SL12（l） | SL09 | SL09 | SL09、SL12（f・n） |
| P+ K01・K03 | SL05・SL06（通常の会計） | ― | ― | SL12（停止、g）。途中のrollback（m）は部分的、G01 |
| PΔ | SL17の行（MT66・MT68〜MT73とSL17の新しい行）、MT98 | SL23の行（MT57〜MT65・MT67とSL23の新しい行）、SL17の新しい行 | SL17・SL23の行 | MT33〜MT48、SL23の行、SL12の新しい行（MT98を除く）、SL17の新しい行 |
| 候補で回復しない点（ED05・ED07は2026-11-25に訂正） | 旧claimが `false` を返す | 拒否の位置が入口に変わる（条件に明記はない） | 旧claimが `false` を返す | 旧key照合の位置での拒否、NS05の同時刻・receipt・旧handoffの保証 |

ED05の「試験がclassのstaticに成功関数を設置する」入力は、Hだけの条件で、候補では再現しない（ED05の受入れの条件§2・§3）。検査の中身（理由のコード、変異の行、許容一覧）と追加の系列の期待は、同日に承認し、実装した（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§13）。

G01の4行のsourceの照合は、2026-11-25にユーザーが範囲と実行を承認して行い、切る辺はすべて0、残す辺は残り、期待と違う点はなかった（[G01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§8）。表のi、fの「ほかの分岐」、mの「S02の撤去で変えたかどうか」は、この照合で確かめた（mは部分的のまま）。

この承認に含まれないもの：追加の系列の実行。追加の系列（p2・pd3・pd4）の固定物・枠・期待と、入口の確かめの順番、検査器の依存の使い回しは、2026-11-25に改めて承認した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§18、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§23）。実行の許可は、系列ごとに別に受ける。ED01とED04の「旧claimが `false` を返す」は、候補にclaimがないため回復せず、扱いは個別再審査で決める。項目1を書いても、回復の認定やG02の充足にはならない。

### ED01・04・05・07の項目1の案と、不足の扱い（2026-11-25、承認）

2026-11-25、ユーザーが、4件の項目1の案（下の4つの表の判定の付け方）と、書いているときに見つかった不足o〜acの扱いを承認した。進め方は、4件の案をそろえてから不足をまとめて判断する案3（比較した案：今の証拠で書いて部分的とする案1、すぐにSL17を直す案2）で、そのうえで、**検査器を直してから項目1を記入する**。下の表は、直す前の証拠による案で、項目1の記入そのものではない。直した検査の系列の照会が合格した後に、判定を改めて1件ずつ記入する。

証拠は、候補 `9ad7d6d`、段階 `full` の事前実行（r1・p1・pd2は検査器 `43cd35a`、p2・pd3・pd4は `a8aa913`。SL05〜SL11とSL13〜SL16・SL18〜SL21の検査はこの2つで同じ。どの系列も照会は合格）。

#### ED04（ACK-34）の案

| 層 | 受入れの条件が求めること | 対応する証拠 | 判定 |
|---|---|---|---|
| H | ACK-34を元の位置のまま保つ | `32a24ae` の正式な再実行で合格。旧試験はmainでも同じ内容（[G01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§8） | 保持している（旧版の記録で、候補の証拠ではない） |
| P0 旧creationの3つの `key` | 直接のnewと転送で、中を読まずに同期 `BoundedReadError`（`invalid_input`） | p2のSL17：6通りすべて拒否、読み取り0。PΔはMT84〜MT86・MT75 | 部分的（w） |
| P0 第3引数の `null`・`false`・`0`・空文字 | 固定の同期拒否 | p2のSL17：8通りすべて拒否。PΔはMT70・MT81〜MT83 | 部分的（w） |
| P0 4引数以上 | 個数で拒否し、第4の値を判定に使わない | p2のSL17：2通り拒否（第4は `undefined` だけ）。第4の値を使わないことはG01のR6。PΔはMT71 | 部分的（w。第4のほかの値はsourceの照合だけ） |
| P0 callback・getter・trap | 参照も採用もしない | p2のSL17：7つのcallbackは0、getterとProxyは0。PΔはMT75〜MT78・MT100〜MT102・MT105 | 合格（用意した入力の範囲） |
| P0 C06 | 旧claim・専用型の不在と、通常moduleの正常なload | p2のSL23、G01のC1〜C4。PΔはMT57〜MT65・MT67・MT93〜MT97 | 合格（mapは `sources` と `names` まで） |
| P+ 明示の `undefined` | JSで3個の引数を受け入れ、通常どおり。宣言は2引数 | p2のSL17（直接・転送）・SL12（親→`matched`→metadata）、p1のSL10、p2のSL23（宣言）。PΔはMT72・MT98 | 合格（SL10にPΔの行はない） |
| P+ 2引数 | 実sessionへの結合、Permit、後続の利用、停止・close | p1のSL08・SL09、p2のSL12、G01のR2・R3。PΔはMT32・MT46〜MT48 | 部分的（s。参照の同一性はsourceの照合だけ） |
| 会計 拒否の前後 | 同じsessionで、後続の計上の前に、C・G・P・予約・停止・診断が同じ。P≠0からの開始。別run | p2のSL17：0・0・2のまま、外から読める状態も同じ。PΔはMT79・MT80・MT103・MT104 | 部分的（予約は見ていない。o） |
| 会計 後続の計上 | 同じsessionで `chargePayload('x')` が1 byteだけ。C・Gは増えない | p2のSL17：Pは+1。PΔはMT66・MT68 | 部分的（q） |
| 会計 健全な別run | 拒否なしの別runで、条件をそろえて同じ計上が成立 | p1のSL06（GETの後に `chargePayload('日本')` で6 byte） | 部分的（p） |
| 会計 終わり | そのrunのclose・解放を別の証拠に結ぶ | 系列の記録（属性の一致、残った処理なし）。SL09・SL12はそれぞれ自分のsessionのcloseを見る | 部分的（r） |
| 候補で回復しない点 | 3つの `key` で旧claimが `false` を返す | 候補にclaimがない | 回復しない（個別再審査で扱う） |

wを「3つの `key`」の行だけでなく、「第3引数の…」「4引数以上」の2行にも当てた。承認した案では「3つの `key`」の行だけだったが、どれも同じ判定を使うため、2026-11-25のレビューの承認で当てたままにした。

#### ED05（ACK-35）の案

| 層 | 受入れの条件が求めること | 対応する証拠 | 判定 |
|---|---|---|---|
| H | 成功を返すstaticを設置しても、旧creationが同期 `invalid_input`、capture未呼出し | `32a24ae` の正式な再実行で合格。旧試験はmainでも同じ内容（[G01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§8） | 保持している（旧版の記録で、候補の証拠ではない） |
| H（別欄） | 設置・close・除去の確認 | 旧試験は `finally` で行うが、確かめるassertionはなく、再実行でも別には確かめていない | 未確認（v） |
| P+ K04 | 同じsession・snapshot・core・lease・ownerで初期結合と会計接続。同期summary、予約返却、固定close、dispatch不可 | p1のSL08（summary、予約0、C/G/P=0、`unavailable`、`closed`）。参照の同一性はG01のR3 | 部分的（s） |
| P+ K02 | 2引数のsourceから、同じPermit・port・owner・readyの照合、同じPermitで次の操作 | p1のSL09（metadataまで進み、別sourceのPermitは `release_not_admitted`。close後は使えない）。PΔはMT32 | 合格 |
| P+ 共通 | K04とK02を別run、未変更の候補、合成入力、Hのstaticを持ち込まない | SL08とSL09は別のコンテナ。同じ展開物。staticは設置していない | 合格 |
| P+ 境界 | 正式発行・本文非露出を弱めない | SL08・SL09とも発行は `disabled`。SL08は認証情報が出ない | 合格（本文非露出は見た範囲だけ） |
| P0 拒否 | 旧creationを信頼しない（拒否、callback未呼出し） | p2のSL17。PΔはMT69・MT76〜MT78・MT84〜MT86・MT100〜MT102・MT105 | 合格 |
| P0 定義・登録 | class static・prototype、moduleの旧named・namespace、claim・slot・登録 | p2のSL23：すべて0件。PΔはMT57〜MT59・MT95・MT96 | 合格 |
| P0 到達 | 別名・再export・shim・解決済みの動的な辺 | p2のSL23：名前による到達0件、行き先の分からない動的import 0件。G01のC1。PΔはMT60・MT97 | 部分的（t・y） |
| P0 旧creation・capture側の呼出し | 残っていない | p2のSL23（引数2つ、観測callback 0件。PΔはMT61・MT64）、G01のC3、SL17の動き | 合格（`capture` などの呼出しは、sourceの照合と動きで確認） |
| P0 宣言・map・古い出力 | 専用の宣言、JSと宣言のmap、stale出力がない | p2のSL23、r1のSL02・SL04。PΔはMT62・MT63・MT67・MT93・MT94 | 合格（mapは `sources` と `names` まで） |
| P0 正常なload | 通常moduleが正常にloadできる | p2のSL23、p1のSL16〜SL21 | 合格 |
| PΔ | 一変異ごとの別copyで、指定の箇所・理由が一致。変異したartifactを実行しない | SL23の15行は、p2の後に隔離copyで、どれも期待した1つちょうど | 部分的（u） |
| 候補で回復しない点 | 拒否の位置が、旧key照合から入口に変わる | 候補の拒否は入口（C07-B） | 条件に明記はない（ac。個別再審査で扱う） |

#### ED01（SA-25）の案

| 層 | 受入れの条件が求めること | 対応する証拠 | 判定 |
|---|---|---|---|
| H | 4つの直接assertion（claimが `false`、同期 `invalid_input`、capture未呼出し、`requests=0`）を元の位置で保つ | `32a24ae` の正式な再実行で合格。旧試験はmainでも同じ内容（[G01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§8） | 保持している（旧版の記録で、候補の証拠ではない） |
| P0 拒否 | 通常生成したsessionと正規入力に旧creationを渡し、中を読まずに同期 `BoundedReadError`（`invalid_input`） | p2のSL17：旧creation（`key` が空object）を直接と転送で拒否、読み取り0。拒否の位置はG01のR6。PΔはMT69・MT73・MT75・MT84 | 部分的（w） |
| P0 capture | 未呼出し | p2のSL17：7つのcallbackは0。PΔはMT76〜MT78・MT100〜MT102・MT105 | 合格 |
| P0 会計 | 同じsessionで `requests=0` | p2のSL17：拒否の前後でC・G・Pが0・0・2のまま。PΔはMT103・MT104・MT79 | 合格 |
| P0 外部採用辺 | 旧claim・登録、creation・callback、宣言・JSの公開境界がない | p2のSL23：すべて0件。G01のC1〜C6。PΔはMT57〜MT65・MT67・MT95・MT96 | 合格 |
| P0 到達 | named・namespace、別名・再export・deep import・転送から届かない。名前検索だけ・未解決の動的な辺は不在としない | p2のSL23：namespaceに旧名なし、名前の到達0件、行き先の分からない動的import 0件、moduleはpathで正常にload。転送はSL17。PΔはMT60・MT97 | 部分的（t・y） |
| P0 宣言・map・登録 | 別欄で確かめる | p2のSL23（宣言0件、map 216個で旧名0件、登録0件）。PΔはMT59・MT62・MT63・MT67・MT93・MT94 | 合格（mapは `sources` と `names` まで） |
| P0 正対照 | 残す通常moduleのload | p2のSL23、p1のSL16〜SL21 | 合格 |
| P+ K04 | 同じsession・sourceの初期結合と会計、`constructor_bound`、auth=false・ready世代0、C/G/P=0、予約返却・固定close、発行無効 | p1のSL08。参照の同一性はG01のR3 | 部分的（s・x） |
| P+ K02 | 親 → release → matched → 同じPermit・portを同じowner・readyへ → 同じPermitでmetadata | p1のSL09（ready世代1、`claimed`、別sourceのPermitは `release_not_admitted`、close後は使えない）。PΔはMT32 | 合格 |
| P+ 内部呼出し | 省略時も2引数 | G01のR2 | 合格（sourceの照合） |
| P+ C07の互換 | 2引数の宣言と、明示の `undefined` を別に確かめる | p1のSL10、p2のSL17・SL12・SL23。PΔはMT61・MT72・MT98 | 合格（SL10にPΔの行はない） |
| PΔ | 一変異ごとの構造対照で、変異したartifactを実行しない | 上の各行 | 部分的（u） |
| 記録 | Permit・lease・認証情報を記録に出さない | p1・p2の結果・log・記録を探し、合成の認証情報の値は0件 | 合格（探した名前の範囲） |
| 終端・pin | 終了四軸、段階別のpin | 系列の記録（終了、両方のEOF、残った処理なし、属性の一致） | 合格 |
| 候補で回復しない点 | 通常sessionへの推測keyで、旧claimが `false` を返す | 候補にclaimがない。条件も「不在で埋めない」としている | 回復しない（個別再審査で扱う） |

#### ED07（CR04）の案

| 層 | 受入れの条件が求めること | 対応する証拠 | 判定 |
|---|---|---|---|
| H | 同期 `invalid_input` と、3つのcallbackの未呼出しを元の位置で保つ | `32a24ae` の正式な再実行で合格。旧試験はmainでも同じ内容（[G01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§8） | 保持している（旧版の記録で、候補の証拠ではない） |
| P+ 観測日時 | 通常の `#observeRelease`、pin済みpolicy、`startedAt`・全 `deadlineMs`、通常clockの `observed_at` | p2のSL12：開始時刻・期限（60000）・policyはrunの間同じ、`observed_at` は呼出しの前後の間。PΔはMT48・MT87 | 合格（開始時刻と同じミリ秒の場合は区別できない） |
| P+ 判断 | 成功、競合、空・観測不可とfallbackの可否、不完全・上限超過を別入力 | p2のSL12：成功・競合・403＋設定・不完全・`mismatched` の5入力。ほかの分岐はG01のR4。PΔはMT88〜MT91・MT99 | 部分的（z） |
| P+ Permit | `unknown`・`mismatched` にPermitを作らず、条件を満たす `matched` は妨げない。`operator_config` に時刻を足さない | p2のSL12。PΔはMT90・MT99 | 合格 |
| P+ 同じPermit | Permit・port・owner・readyの結合と、同じPermitで後続metadata | p1のSL09。PΔはMT32 | 合格 |
| P+ 停止（取消） | 一次理由、ownerの失効、signal、close・解放、失効後の継続拒否 | p2のSL12：`stopped`・`cancelled`、signal中断、資源は解放、Permit拒否。PΔはMT46・MT47 | 合格 |
| P+ 停止（期限） | 同じ項目を期限でも | p2のSL12：`deadline_exceeded` で本体を待たずに終わる。PΔはMT92 | 部分的（aa） |
| P+ rollback | 部分生成のrollbackの解放 | G01のR5（経路が変わっていない） | 部分的（m） |
| P0 拒否 | 3 hook付きの旧creationを、中を読まずに同期 `BoundedReadError` | p2のSL17。PΔはMT69・MT73・MT84〜MT86 | 部分的（w） |
| P0 callback | 3つとも未呼出し | p2のSL17：7つとも0。PΔはMT76〜MT78・MT100〜MT102・MT105 | 合格 |
| P0 C07の区別 | 2引数、明示の `undefined`、ほかの第3値、4引数を別判定 | p1のSL10、p2のSL17・SL12。PΔはMT70〜MT72・MT81〜MT83・MT98 | 合格 |
| P0 S02の受け口 | 型・第3引数・claim側の採用辺・3 hookの接続、宣言2引数、到達辺 | p2のSL23、G01のC1〜C5。PΔはMT57〜MT65・MT67・MT95〜MT97 | 部分的（t・y） |
| P0 時刻の辺 | 旧時刻の接続が、sessionのJS・宣言・両mapにない | p1のSL20、G01のC7。PΔはMT33〜MT43 | 合格（mapの判定は `sources` と埋め込みだけ） |
| P0 純粋値module | 同梱は接続と数えず、通常側の停止・解放は残る | p1のSL11、G01のR7・R5。PΔはMT44・MT45 | 合格 |
| P0 正常なload・分離 | 同じ展開物から正常にload、開発loaderへのfallbackなし | p1のSL16〜SL21、p2のSL23。PΔはMT52〜MT55 | 合格 |
| PΔ | 一変異ずつ、指定理由で検出。変異したartifactを実行しない | 上の各行 | 部分的（u） |
| 記録 | clock・Permit・receiptの実体、認証情報、本文を出さない | p1・p2・pd2・pd3・pd4の結果・log・記録を探し、合成の認証情報の値は0件 | 部分的（ab） |
| 候補で回復しない点 | 旧key照合の位置での拒否。NS05の同時刻・receipt・旧handoffの保証 | 候補の拒否は入口（C07-B） | 回復しない（ac。個別再審査で扱う） |

#### 見つかった不足と扱い

| # | 条件 | 今の検査 | 関係するED | 扱い（承認） |
|---|---|---|---|---|
| o | 会計の対照は、拒否の判定や明示の `undefined` の正対照と別run | SL17は、どれも1つのsessionの1回のrun | 04 | SL17に足す |
| p | 健全なrunは、開始状態・入力・期限・会計条件をそろえる | SL06は入力も開始状態も違う | 04 | SL17に足す |
| q | 後続の計上でC・Gが増えない | SL17はPの+1だけ | 04 | SL17に足す |
| r | そのrunのcloseと解放 | SL17は、自分のsessionのcloseの後を見ていない | 04 | SL17に足す |
| s | K04の実参照の結合（summaryの `bound` だけでは不可） | SL08はsummaryだけで、参照の同一性はsourceの照合 | 01・04・05 | 部分的とし、個別再審査で判断 |
| t | 別名・再export・動的な辺の到達 | SL23は2つの旧名を名前で追う。別の名前の口、`export *`、変数に入れた名前での到達は見ていない（候補には旧claimの定義がない） | 01・05・07 | 部分的とし、個別再審査で判断 |
| u | PΔで変異したartifactを実行しない | SL23は変異したmoduleをloadし、SL12・SL17の行は変異したコードを動かす（後の承認による。[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§8・§12・§13） | 01・05・07（同じ条件は02・03にもある。06は負対照についての条件） | 受入れの条件の文書に、事前実行では条件と違う形で動かしたことを追記する（ED02・ED03・ED06にも）。条件とAP05候補検証での扱いは変えない（下の「変異したartifactの実行とAP05の条件」） |
| v | Hの設置・close・除去を別欄で確かめる | 旧試験の `finally` だけ | 05 | 部分的とし、個別再審査で判断 |
| w | 拒否が同期の `BoundedReadError` であること | SL17は `code` だけで、classは見ていない（sourceでは `BoundedReadError`） | 01・04・07 | SL17に足す |
| x | K04で `auth=false` | SL08はsummaryの `auth_ready` を見ていない | 01 | 部分的とし、個別再審査で判断（SL08は変えない） |
| y | named importの失敗、deep importの解決 | SL23は実際の静的なnamed importを試していない（exportがないことからの帰結） | 01・05・07 | 部分的とし、個別再審査で判断 |
| z | 空の行、fallbackできない場合、上限超過 | 実行では見ておらず、G01のR4だけ（fの承認のとおり） | 07 | 部分的とし、個別再審査で判断 |
| aa | 期限の停止でも、一次理由・失効・signal・解放 | SL12は、終わりの理由と本体を待たないことだけ | 07 | SL12に足す |
| ab | clockの実体を記録に出さない | SL12は `started_at` の値を、SL09は残り時間を記録する | 07 | 記録の形を直す（SL12は範囲内かだけを残し、SL09は残り時間を落とす） |
| ac | 拒否の位置が変わること（旧key照合 → 入口） | 対応表の枠で、ED05・ED07の「候補で回復しない点」を「―」としていた | 05・07 | 枠を訂正する |

予約（d）と途中のrollback（m）は、前の承認のとおり部分的のまま。直す検査はSL09・SL12・SL17の3本で、系列のやり直しは、p系列3本と、今の変異の行39行（SL09が1行、SL12が11行、SL17が27行）、新しい行（設計で決める）になる（チャットの案では、SL17を28行、合計を40行と書いていたが、数え直した）。検査の中身（新しい変異の8行、系列の期待を含む）は2026-11-25に承認し、実装した（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§14）。系列（p3・pd5・pd6）の固定物と枠も同日に承認した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§19、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§24。実行の許可は系列ごと。p3は同日に動かして3本とも合格、pd5（新しい8行）とpd6（今の39行）も同日に動かしてすべて検出し、どれも照会は合格）。新しい8行は、どれも変異した複製のコードを動かす行で、下の「変異したartifactの実行とAP05の条件」の表の105行には入っていない。

### 変異したartifactの実行とAP05の条件（2026-11-25、方針を承認）

「変異したartifactは実行しない」は、EDの受入れの文書だけでなく、AP05の文書（[候補の入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)のPΔの条件、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)と[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)のPΔの行、[未解決証拠の受入れ](BEST_PRACTICE_RELEASE_AP05_UNRESOLVED_EVIDENCE_ACCEPTANCE_DESIGN.md)、[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§3など）にもある。これまでの系列での実行は、事前実行としての承認で、これらの条件を変える承認ではない。検査器を読んで分けた、今の105行の形：

| 形 | 行 |
|---|---|
| 変異した複製のコードを動かす（39行） | SL12の11行、SL17の27行、SL11のMT45（値moduleの関数を動かす。変異は宣言のmapの欠落で、コードは変わらない） |
| 変異したmoduleをloadし、関数は呼ばない（34行） | SL18の9行、SL19の10行、SL23の15行 |
| 静的な検査だけ（26行） | SL16の10行、SL20の11行、SL21の5行 |
| 対象がないことで、moduleをloadする前に終わる（6行） | MT12（SL05）、MT32（SL09）、MT44（SL11）、MT49〜MT51（SL13） |

2026-11-25、ユーザーが、AP05の条件を「通信のない隔離コンテナの中に限り、変異したコードの実行を許す」に改める案Aの方針を承認した（比較した案：案Bは実行を伴う行を事前実行だけにしてAP05では静的な行だけを動かす、案Cは構文だけで見分ける検査に作り直す）。AP05の文書の条件の文言は、まだ変えていない。変える文言と範囲は、AP05の案を作るときに示して承認を受ける。

### ED04の項目1の記入（2026-11-25、段階 `full` の候補の事前実行）

2026-11-25、ユーザーがこの表を承認した。根拠は[ED04の受入れの条件](BEST_PRACTICE_RELEASE_AP05_G02_ED04_ACK34_RECOVERY_ACCEPTANCE_DESIGN.md)§1〜§4。証拠は段階 `full` の候補 `9ad7d6d` の事前実行の結果（どの系列もユーザーの照会で合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§17〜§19、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§22〜§24）。SL09・SL12・SL17はp3（検査器 `8921ad2`）、SL23はp2（`a8aa913`。`8921ad2` でも同じファイル）、SL05・SL06・SL08・SL10はp1（`43cd35a`。`8921ad2` でも、これらの検査と共通部分の `lib.mjs`・`run.mjs` は同じ）。PΔは、SL09・SL12・SL17の行がpd5・pd6（`8921ad2`）、SL23の行がpd3・pd4（`a8aa913`）、SL05のMT12がpd2（`43cd35a`）。G01・G02は未充足で、AP05の候補検証の入場ではない。上の「ED04（ACK-34）の案」は、検査器を直す前の証拠による案で、その時点の記録としてそのまま残す。

| # | 層 | 受入れの条件が求めること | 対応する証拠 | 判定 |
|---|---|---|---|---|
| 1 | H | ACK-34を元の位置のまま保つ | `32a24ae` の正式な再実行で合格。旧試験はmainでも同じ内容（[G01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§8） | 保持している（旧版の記録で、候補の証拠ではない） |
| 2 | P0 旧creationの3つの `key` | 直接のnewと転送で、中を読まずに同期 `BoundedReadError`（`invalid_input`） | SL17：6通りすべて `invalid_input` で、候補の `BoundedReadError` のinstance。getterとProxyの読み取りは0。PΔはMT69・MT73・MT75・MT84〜MT86・MT106 | 合格（読み取りは、getterとProxyの別の入力で見た。届いた引数の個数は記録しておらず、包みのない呼出しの形による） |
| 3 | P0 第3引数の `null`・`false`・`0`・空文字 | 固定の同期拒否 | SL17：8通りすべて同上。PΔはMT70・MT73・MT81〜MT83・MT106 | 合格（届いた引数の個数は記録しておらず、包みのない呼出しの形による） |
| 4 | P0 4引数以上 | 個数で拒否し、第4の値を判定に使わない | SL17：2通りとも同上（第4は `undefined` だけ）。第4の値を使わないことはG01のR6。PΔはMT71・MT73・MT106 | 合格（第4のほかの値はsourceの照合だけ。届いた引数の個数は記録しておらず、包みのない呼出しの形による） |
| 5 | P0 callback・getter・trap | 参照も採用もしない | SL17：7つのcallback、getter、Proxyはすべて0。PΔはMT75〜MT78・MT100〜MT102・MT105 | 合格（用意した入力の範囲） |
| 6 | P0 C06 | 旧claim・専用型の不在と、通常moduleの正常なload | SL23、G01のC1〜C4。PΔはMT57〜MT65・MT67・MT93〜MT97 | 合格（mapは `sources` と `names` まで） |
| 7 | P+ 明示の `undefined` | JSで3個の引数を受け入れ、通常どおり。宣言は2引数 | SL17（直接・転送）、SL12（親→`matched`→metadata）、SL10・SL23（宣言）。PΔはMT72・MT98 | 合格（SL10にPΔの行はない。届いた引数の個数は記録しておらず、包みのない呼出しの形による） |
| 8 | P+ 2引数 | 実sessionへの結合、Permit、後続の利用、停止・close | SL08・SL09・SL12、G01のR2・R3。PΔはMT32・MT46〜MT48 | 部分的（s。参照の同一性はsourceの照合だけ） |
| 9 | 会計 拒否の前後 | 同じsessionで、後続の計上の前に、C・G・P・予約・停止・診断が同じ。P≠0からの開始。別run | SL17のBのrun：0・0・2のまま、外から読める状態も同じ。引数の判定（A）とは別のsession。PΔはMT79・MT80・MT103・MT104 | 部分的（予約は見ていない（d）。ownerとcoreの同一性はsourceの照合だけ（ae）。Bのrunでは拒否の結果を記録・判定していない（ag）） |
| 10 | 会計 後続の計上 | 同じsessionで `chargePayload('x')` が1 byteだけ。C・Gは増えない。P≠0は別の継続対照 | SL17のBのrun：増え方が0・0・1。PΔはMT66・MT68・MT107・MT108 | 部分的（P=0から始まる対照がない（ad）。ownerとcoreの同一性はsourceの照合だけ（ae）。Bのrunでは拒否の結果を記録・判定していない（ag）） |
| 11 | 会計 健全な別run | 拒否なしの別runで、条件をそろえて同じ計上が成立 | SL17のCのrun：Bと同じ0・0・2から0・0・1。期限などの設定も同じ。PΔはMT110 | 合格 |
| 12 | 会計 終わり | そのrunの停止／close・解放を、別の証拠に結ぶ | SL17：B・Cとも `closed`・`confirmed`、登録owner・core・admissionが解放、その後の計上は拒否。post-pinは系列の記録（属性の一致、残った処理なし）。PΔはMT109（Bの側） | 合格（停止の操作は、SL12の別のsessionで見た） |
| 13 | 候補で回復しない点 | 3つの `key` で旧claimが `false` を返す | 候補にclaimがない | 回復しない（個別再審査で扱う） |
| 14 | P+ K01 | 通常の単一会計（条件§3の末尾） | SL05（純粋な会計、同じcoreの予約）、SL06（通常のGETのC・G・Pとclose）、[G01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§8のR1。PΔはMT12（SL05） | 合格（PΔはSL05の部品の欠落だけ。SL05の会計・予約の値とSL06にPΔの行はない） |

保持している1、合格9、部分的3、回復しない1（直す前の案は、1・3・8・1。行14は、記入のときに抜けていたものを `d829f54` のレビューで加えた。行の番号を変えないため、末尾に置いた）。直した検査で、o（別run）・p（健全なrun）・q（C・G）・r（closeと解放）・w（拒否のclass）は埋まった。ただし、oを直して分けたBのrunでは、拒否の結果を記録・判定していない（ag。下の「ED01の項目1の記入」）。分ける前のp2のSL17は、同じsessionで判定していた（classを除く）。

判断した点（2026-11-25、ユーザーがおすすめ案を承認）：

1. 行4の第4引数：実行で試した第4の値は `undefined` だけ。条件の中心の「個数で拒否」は実行で見ているため、合格とし、限界を書く（比べた案：sourceの照合だけの点を部分的とした行8に合わせて、部分的とする）。
2. 行10の新しい不足ad：部分的とし、個別再審査で判断する（比べた案：SL17に足す、条件を読み替えて合格とする）。
3. 行9・10の新しい不足ae：sと同じく部分的とし、個別再審査で判断する（比べた案：「通常利用で結ぶ」を満たすとみて、限界だけを書く）。チャットの表の行10は「adだけ残る」としていたが、論点3で行9・10としたaeも当たるため、両方を書いた。
4. 届いた引数の個数と第3引数の種別の照合（条件§2。`d829f54` のレビューで挙がった点）：SL17は、引数をその場で書いた直接のnewと `Reflect.construct` で呼び、間に包みを置かない。constructorに届いた個数は記録していない。合格のまま限界を書く（比べた案：新しい不足として部分的とする）。

新しい不足（上の「見つかった不足と扱い」のo〜acの後に、この記入で見つかったもの）：

| # | 条件 | 今の検査 | 関係するED | 扱い（承認） |
|---|---|---|---|---|
| ad | P≠0から始める対照は、別の継続対照 | SL17のBのrunは、P=2から始まる1本だけ。3つの `key` を拒否した後に、Pが0から1になるrunはない。p1のSL17（`43cd35a`）は、計上する前から始めて+1を見ているが、3つの `key` を使わず、明示の `undefined` と同じrun | 04 | 部分的とし、個別再審査で判断 |
| ae | `stats()` が同じ値でも、ownerとcoreが同じものだとは言えない。許可された観測と通常の利用で結ぶ | 同じsession・同じ状態・解放まで。参照の同一性はsourceの照合（G01のR1）だけ。実行で見るには新しい公開の口が要る見込みで、条件はそれを認めていない | 04 | 部分的とし、個別再審査で判断 |

個別再審査で判断が要る点（この表では決めない）：旧claimが `false` を返す保証（行13）と、部分的とした点（s・d・ad・ae・ag）。agは、ED01の項目1の判定表を作るときに見つかり、後から加えた（下の「ED01の項目1の記入」）。

この記入は、回復の認定、G02の充足、処遇の確定ではない。変異した複製のコードの実行は、上の「変異したartifactの実行とAP05の条件」のとおり、事前実行としての承認による。旧試験、受入れの条件、期待、候補は変えていない。

### ED04の項目1の見直し（2026-11-26、ag）

2026-11-26、ユーザーが、手順2の系列（p4・pd7・pd8、検査器 `1850515`。[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§20）の照会の合格を受けた見直しを承認した（論点1〜4とも案A）。上の表の行・件数・補足は、記録として書き換えない。見直しは次のとおりで、事前実行の結果に基づく。

| 行 | 前の判定 | 新しい証拠 | 見直した判定 | 残る点 |
|---|---|---|---|---|
| 9 会計 拒否の前後 | 部分的（d・ae・ag） | p4のSL17のBのrun（同じsessionで、22通りの拒否がすべて `invalid_input` で候補の `BoundedReadError`、7つのcallbackは0、getterの読み取りとtrapは0、C・G・Pは拒否の前後で0・0・2のまま）。PΔはMT114（pd7。Bでだけ現れる壊れ方を検出）。pd8で今の46行の理由の組は前の系列と同じ | 部分的（agの部分は埋まった） | d（予約）、ae（ownerとcoreの同一性はsourceの照合だけ） |
| 10 会計 後続の計上 | 部分的（ad・ae・ag） | 同上。後の計上の増え方0・0・1は、拒否を判定した同じsessionで | 部分的（agの部分は埋まった） | ad（P=0から始まる対照）、ae |

件数は変わらない（保持している1、合格9、部分的3、回復しない1）。回復の認定でも、処遇の確定でもない。

### ED05の項目1の記入（2026-11-25、段階 `full` の候補の事前実行）

2026-11-25、ユーザーがこの表を承認した。根拠は[ED05の受入れの条件](BEST_PRACTICE_RELEASE_AP05_G02_ED05_ACK35_RECOVERY_ACCEPTANCE_DESIGN.md)§1〜§4。証拠は段階 `full` の候補 `9ad7d6d` の事前実行の結果（どの系列もユーザーの照会で合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§17〜§19、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§22〜§24）。SL01〜SL04はr1、SL09・SL17はp3（検査器 `8921ad2`）、SL23はp2（`a8aa913`。`8921ad2` でも同じファイル）、SL08・SL16・SL18〜SL21はp1（`43cd35a`。`8921ad2` でも、これらの検査と共通部分の `lib.mjs`・`run.mjs` は同じ）。PΔは、SL09・SL17の行がpd5・pd6（`8921ad2`）、SL23の15行がpd3・pd4（`a8aa913`）。G01・G02は未充足で、AP05の候補検証の入場ではない。上の「ED05（ACK-35）の案」は、検査器を直す前の証拠による案で、その時点の記録としてそのまま残す。

| # | 層 | 受入れの条件が求めること | 対応する証拠 | 判定 |
|---|---|---|---|---|
| 1 | H | 成功を返すstaticを設置しても、旧creationが同期 `invalid_input`、capture未呼出し | `32a24ae` の正式な再実行で合格。旧試験はmainでも同じ内容（[G01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§8） | 保持している（旧版の記録で、候補の証拠ではない） |
| 2 | H（別欄） | 設置・close・除去の確認 | 旧試験は `finally` で行うが、確かめるassertionはなく、再実行でも別には確かめていない | 未確認（v。個別再審査で判断） |
| 3 | P+ K04 | 同じsession・snapshot・core・lease・ownerで初期結合と会計接続。同期summary、予約返却、固定close、dispatch不可 | SL08（`bound`、予約0、C/G/P=0、`unavailable`、`closed`）。参照の同一性はG01のR3 | 部分的（s。SL08にPΔの行はない） |
| 4 | P+ K02 | 2引数のsourceから、同じsource・Permit・port・owner・readyの照合、同じPermitで次の操作 | SL09（metadataまで進み、別のsource・sessionのPermitは `release_not_admitted`。close後は使えない）、G01のR2。PΔはMT32 | 部分的（af。portとownerの照合はsourceだけ。PΔは部品の欠落だけ） |
| 5 | P+ 共通 | K04とK02を別run、未変更の候補、合成入力、Hのstaticを持ち込まない | SL08とSL09は別のコンテナ・別の系列。同じ展開物。staticは設置していない | 合格 |
| 6 | P+ 境界 | 正式発行・本文非露出を弱めない | SL08・SL09とも発行は `disabled`。SL08は認証情報が出ない | 合格（本文非露出は見た範囲だけ） |
| 7 | P0 拒否 | 旧creationを信頼しない（拒否、callback未呼出し） | SL17：3つの `key` の6通りすべて `invalid_input` で、候補の `BoundedReadError` のinstance。7つのcallbackは0、getterとProxyの読み取りは0。PΔはMT69・MT73・MT75〜MT78・MT84〜MT86・MT100〜MT102・MT105・MT106 | 合格（用意した入力の範囲） |
| 8 | P0 定義・登録 | class static・prototype、moduleの旧named・namespace、claim・slot・登録 | SL23：すべて0件。G01のC1・C2・C8。PΔはMT57〜MT59・MT67・MT95・MT96 | 合格（SL23が見るnamed・namespace・slotは、sessionのmoduleだけ。ほかのmoduleは、`src` 全体で旧名が0というG01の照合による） |
| 9 | P0 到達 | 別名・再export・shim・解決済みの動的な辺 | SL23：名前による到達0件、行き先の分からない動的import 0件。G01のC1。PΔはMT60・MT97 | 部分的（t・y） |
| 10 | P0 旧creation・capture側の呼出し | 残っていない | SL23（引数2つ、観測callback 0件）、G01のC3、SL17の動き。PΔはMT61・MT64・MT65 | 合格（`capture` などの呼出しは、sourceの照合と動きで確認） |
| 11 | P0 宣言・map・古い出力 | 専用の宣言、JSと宣言のmap、stale出力がない | SL23、r1のSL02・SL04。PΔはMT62・MT63・MT67・MT93・MT94 | 合格（mapは `sources` と `names` まで） |
| 12 | P0 正常なload | 通常moduleが正常にloadできる | SL23、SL16・SL18〜SL21、p3のSL17（通常の準備の成功） | 合格 |
| 13 | PΔ | 一変異ごとの別copyで、指定の箇所・理由が一致。変異したartifactを実行しない | SL23の15行は、p2の後に隔離copyで、どれも期待した1つちょうど（moduleをloadし、関数は呼ばない）。行7のSL17の14行は、p3の後に隔離copyで、変異したコードを実行し、4行が期待した1つちょうど、10行が許容した `source_creation_read` を伴った。行4のMT32は部品の欠落 | 部分的（u） |
| 14 | 候補で回復しない点 | 拒否の位置が、旧key照合から入口に変わる | 候補の拒否は入口（C07-B） | 条件に明記はない（ac。個別再審査で扱う） |

保持している1、合格7、部分的4、未確認1、条件に明記なし1（直す前の案は、1・8・3・1・1。行4を部分的にした）。対応表の枠のED05の欄のPΔは、SL23の15行がすべて行8〜11にある。SL17の新しい行のうち、MT79〜MT83・MT103・MT104・MT107〜MT110（会計と、`false`・`0`・空文字）は、ED05の受入れの条件にないため載せていない。

判断した点（2026-11-25、ユーザーがおすすめ案を承認）：

1. 行4のK02（新しい不足af）：条件§2の「通常の観測範囲で実参照の結合が確認できなければUnknown」はK02にもかかる。Permitは別のsource・sessionのものが拒否されることを実行で見ているが、portとownerの照合はsourceの照合（G01のR2）だけで、SL09のPΔは部品の欠落だけのため、部分的とし、個別再審査で判断する（比べた案：前の案のとおり合格とし、限界を書く）。
2. 行2の呼び方：不足の一覧でのvの扱いは「部分的とし、個別再審査で判断」だが、候補でも再実行でも見ていないため、「未確認」とする（比べた案：一覧に合わせて部分的とする）。扱いは、どちらも個別再審査で変わらない。
3. 行8：SL23は旧名のexportとslotをsessionのmoduleだけで見る。候補の `src` 全体では3つの名前（`claimPrivateCompositionSource`・`sourceConstructionClaim`・`claimCompositionSource`）がどれも0のため、合格とし、限界を書く（比べた案：tに含めて部分的とする）。

チャットの表との違い：行12の「p1のSL16〜SL21」のうち、SL17は、直した検査のp3のもの（通常の準備の成功）に改めた。チャットで「前の案に抜けていた」としたMT65・MT75のほか、MT73とMT106も前の案にはなかった。

新しい不足：

| # | 条件 | 今の検査 | 関係するED | 扱い（承認） |
|---|---|---|---|---|
| af | K02の実参照の結合（source・Permit・port・owner・ready） | 別のsource・sessionのPermitが拒否されることまで。portとownerの照合はsourceの照合（G01のR2）だけ。SL09のPΔはMT32（部品の欠落）だけ | 05・01・07（01は「ED01の項目1の記入」、07は「ED07の項目1の記入」で加えた） | 部分的とし、個別再審査で判断 |

個別再審査で判断が要る点（この表では決めない）：拒否の位置（ac）、Hの設置・close・除去（v）、部分的とした点（s・t・u・y・af）。

この記入は、回復の認定、G02の充足、処遇の確定ではない。変異した複製のコードの実行は、上の「変異したartifactの実行とAP05の条件」のとおり、事前実行としての承認による。旧試験、受入れの条件、期待、候補は変えていない。

### ED01の項目1の記入（2026-11-25、段階 `full` の候補の事前実行）

2026-11-25、ユーザーがこの表を承認した。根拠は[ED01の受入れの条件](BEST_PRACTICE_RELEASE_AP05_G02_ED01_SA25_RECOVERY_ACCEPTANCE_DESIGN.md)§1〜§4。証拠は段階 `full` の候補 `9ad7d6d` の事前実行の結果（どの系列もユーザーの照会で合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§17〜§19、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§22〜§24）。SL09・SL12・SL17はp3（検査器 `8921ad2`）、SL23はp2（`a8aa913`。`8921ad2` でも同じファイル）、SL08・SL10・SL16・SL18〜SL21はp1（`43cd35a`。`8921ad2` でも、これらの検査と共通部分の `lib.mjs`・`run.mjs` は同じ）。行4だけ、p2のSL17（`a8aa913`）も使う。PΔは、SL09・SL12・SL17の行がpd5・pd6（`8921ad2`）、SL23の15行がpd3・pd4（`a8aa913`）。G01・G02は未充足で、AP05の候補検証の入場ではない。上の「ED01（SA-25）の案」は、検査器を直す前の証拠による案で、その時点の記録としてそのまま残す。

| # | 層 | 受入れの条件が求めること | 対応する証拠 | 判定 |
|---|---|---|---|---|
| 1 | H | 4つの直接assertion（claimが `false`、同期 `invalid_input`、capture未呼出し、`requests=0`）を元の位置で保つ | `32a24ae` の正式な再実行で合格。旧試験はmainでも同じ内容（[G01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§8） | 保持している（旧版の記録で、候補の証拠ではない） |
| 2 | P0 拒否 | 通常生成したsessionと正規入力に旧creationを渡し、中を読まずに同期 `BoundedReadError`（`invalid_input`） | SL17：旧creation（`key` が空object）を直接と転送で拒否、候補の `BoundedReadError` のinstance、読み取り0。拒否の位置はG01のR6。PΔはMT69・MT73・MT75・MT84・MT106 | 合格（読み取りは、getterとProxyの別の入力で見た。届いた引数の個数は記録しておらず、包みのない呼出しの形による） |
| 3 | P0 capture | 未呼出し | SL17のAのrun：7つのcallbackは0。PΔはMT76〜MT78・MT100〜MT102・MT105 | 合格（用意した入力の範囲） |
| 4 | P0 会計 | 同じsessionで `requests=0` | SL17のBのrun：拒否の前後でC・G・Pが0・0・2のまま。p2のSL17（`a8aa913`）：同じsessionで、22通りの拒否、callback 0、読み取り0、会計0・0・2のまま。PΔはMT79・MT103・MT104 | 合格（ag：Bのrunでは、拒否の結果・callback・読み取りを記録も判定もしていない。p2は同じsessionで見ているが、classは見ていない） |
| 5 | P0 外部採用辺 | 旧claim・登録、creation・callback、宣言・JSの公開境界がない | SL23：すべて0件。G01のC1〜C6。PΔはMT57〜MT65・MT67・MT95・MT96 | 合格（SL23が見るnamed・namespace・slotは、sessionのmoduleだけ。ほかのmoduleは、`src` 全体で旧名が0というG01の照合による） |
| 6 | P0 到達 | named・namespace、別名・再export・deep import・転送から届かない。名前検索だけ・未解決の動的な辺は不在としない | SL23：namespaceに旧名なし、名前の到達0件、行き先の分からない動的import 0件、moduleはpathで正常にload。転送はSL17。PΔはMT60・MT97 | 部分的（t・y） |
| 7 | P0 宣言・map・登録 | 別欄で確かめる | SL23（宣言0件、map 216個で旧名0件、登録0件）。PΔはMT59・MT62・MT63・MT67・MT93・MT94 | 合格（mapは `sources` と `names` まで） |
| 8 | P0 正対照 | 残す通常moduleのload | SL23、SL16・SL18〜SL21、p3のSL17（通常の準備の成功） | 合格 |
| 9 | P+ K04 | 同じsession・sourceの初期結合と会計、`constructor_bound`、auth=false・ready世代0、C/G/P=0、予約返却・固定close、発行無効 | SL08。参照の同一性はG01のR3 | 部分的（s・x。SL08にPΔの行はない） |
| 10 | P+ K02 | 親 → release → matched → 同じPermit・portを同じowner・readyへ → 同じPermitでmetadata。summary・同値copy・no-opのbindは不可 | SL09（ready世代1、`claimed`、別のsource・sessionのPermitは `release_not_admitted`、close後は使えない）、G01のR2。PΔはMT32 | 部分的（af。portとownerの照合はsourceだけ。PΔは部品の欠落だけ） |
| 11 | P+ 内部呼出し | 省略時も2引数 | G01のR2 | 合格（sourceの照合） |
| 12 | P+ C07の互換 | 2引数の宣言と、明示の `undefined` を別に確かめる。`{key: undefined}`、第3のほかの値、4引数以上は別入力 | SL10・SL12・SL17・SL23。PΔはMT61・MT70〜MT72・MT81〜MT83・MT85・MT98 | 合格（SL10にPΔの行はない） |
| 13 | PΔ | 一変異ごとの構造対照で、変異したartifactを実行しない | SL23の15行は、p2の後に隔離copyで、どれも期待した1つちょうど（moduleをloadし、関数は呼ばない）。SL17の22行（行2〜4・12）は、p3の後に隔離copyで、変異したコードを実行し、13行が期待した1つちょうど、9行が許容した `source_creation_read` を伴った。SL12のMT98は、変異したコードを実行し、期待した1つちょうど。SL09のMT32は部品の欠落 | 部分的（u） |
| 14 | 記録 | Permit・lease・認証情報を記録に出さない | p1〜p3・pd3〜pd6の結果・log・記録から、`CANDIDATE_CHECK_ONLY`・`PRIVATE`・`clientSecret`・`Bearer`・`"permit":`・`"lease":` を探し、0件（manifest、差分の保存、検査器の依存の一覧、実行のスクリプトは除く） | 合格（探した名前の範囲） |
| 15 | 終端・pin | 終了四軸、段階別のpin | 系列の記録（停止なし、終わりの再照合が一致、残ったコンテナ0、終了・両方のEOF・属性の一致） | 合格 |
| 16 | 候補で回復しない点 | 通常sessionへの推測keyで、旧claimが `false` を返す | 候補にclaimがない。条件も「不在で埋めない」としている | 回復しない（個別再審査で扱う） |

保持している1、合格10、部分的4、回復しない1（直す前の案は、1・10・4・1。行2が合格に、行10が部分的になった）。対応表の枠のED01の欄は、すべて表にある。SL17の行のうち、MT66・MT68・MT80・MT86・MT107〜MT110（後続の計上、状態、`key` が `null` の入力、健全なrun、close）は、ED01の受入れの条件にないため載せていない。

判断した点（2026-11-25、ユーザーがおすすめ案を承認）：

1. 行10のK02（af）：ED05と同じく、部分的とし、個別再審査で判断する（比べた案：前の案のとおり合格とする）。候補のsource（`inspectSource`）は、metadataの前にsource・Permit・port・readyの一致を照合しており、SL09がmetadataまで進んだことは、この照合を通ったことになる。ただし、portやownerだけを違えた対照はない。
2. 新しい不足ag（行4と、ED04の行9・10）：行4は、p2のSL17を証拠に加えて合格とし、agを限界として書く。ED04の行9・10（どちらも部分的のまま）に、agを加える。検査は直さない（比べた案：行4も部分的とする、SL17のBで結果を記録・判定するように直す）。

チャットの表との違い：行13のSL17の行を24行、期待した1つちょうどを12行と書いていたが、数え直して22行、13行（許容した理由を伴うのは9行）に改めた。

新しい不足：

| # | 条件 | 今の検査 | 関係するED | 扱い（承認） |
|---|---|---|---|---|
| ag | 拒否をまたいだ会計（ED01は同じsessionの `requests=0`、ED04は別runでの前後の会計） | SL17のBのrunは、22通りの拒否を呼ぶが、その結果（codeとclass）、callback、読み取りを記録も判定もしない。判定は、別のsessionのAで見たもの。補う証拠は、p2のSL17（同じsessionで拒否・callback・読み取り・会計を判定。classは見ていない。明示の `undefined` の対照と同じrun）と、MT79・MT103・MT104でBの値がちょうど22増えたこと（変異したコードでは、Bで22通りの拒否に届いた） | 01・04 | ED01は合格のまま限界を書く。ED04は部分的のまま、個別再審査で判断 |

個別再審査で判断が要る点（この表では決めない）：旧claimが `false` を返す保証（行16）と、部分的とした点（s・t・u・x・y・af）。

この記入は、回復の認定、G02の充足、処遇の確定ではない。変異した複製のコードの実行は、上の「変異したartifactの実行とAP05の条件」のとおり、事前実行としての承認による。旧試験、受入れの条件、期待、候補は変えていない。

### ED01の項目1の見直し（2026-11-26、ag）

2026-11-26、ユーザーが、手順2の系列（p4・pd7・pd8、検査器 `1850515`。[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§20）の照会の合格を受けた見直しを承認した（論点1〜4とも案A）。上の表の行・件数・補足は、記録として書き換えない。見直しは次のとおりで、事前実行の結果に基づく。

| 行 | 前の判定 | 新しい証拠 | 見直した判定 | 残る点 |
|---|---|---|---|---|
| 4 P0 会計 | 合格（ag：Bのrunでは、拒否の結果・callback・読み取りを記録も判定もしていない） | p4のSL17のBのrun（同じsessionで、22通りの拒否がすべて `invalid_input` で候補の `BoundedReadError`、7つのcallbackは0、getterの読み取りとtrapは0、C・G・Pは拒否の前後で0・0・2のまま）。PΔはMT114（pd7。Bでだけ現れる壊れ方を検出）。pd8で今の46行の理由の組は前の系列と同じ。同じsessionで `requests=0` | 合格（agの限界はなくなった） | なし（「読まない」「呼ばない」は用意した入力の範囲、は前のとおり） |

件数は変わらない（保持している1、合格10、部分的4、回復しない1）。不足の表のagの行は、ED01・ED04とも、この見直しで埋まった。回復の認定でも、処遇の確定でもない。

### ED07の項目1の記入（2026-11-25、段階 `full` の候補の事前実行）

2026-11-25、ユーザーがこの表を承認した。根拠は[ED07の受入れの条件](BEST_PRACTICE_RELEASE_AP05_G02_ED07_CR04_RECOVERY_ACCEPTANCE_DESIGN.md)§1〜§4。証拠は段階 `full` の候補 `9ad7d6d` の事前実行の結果（どの系列もユーザーの照会で合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§17〜§19、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§22〜§24）。SL09・SL12・SL17はp3（検査器 `8921ad2`）、SL23はp2（`a8aa913`）、SL10・SL11・SL16・SL18〜SL21はp1（`43cd35a`）。SL23とp1の検査は、共通部分の `lib.mjs`・`run.mjs` を含めて `8921ad2` でも同じ（SL11は、SL12と同じファイルの中のSL11の部分が同じ）。行2だけ、p2のSL12（`a8aa913`）の期限の値も使う。PΔは、SL09・SL12・SL17の行がpd5・pd6（`8921ad2`）、SL23の15行がpd3・pd4（`a8aa913`）、SL11・SL20・SL21の行がpd2（`43cd35a`）。G01・G02は未充足で、AP05の候補検証の入場ではない。上の「ED07（CR04）の案」は、検査器を直す前の証拠による案で、その時点の記録としてそのまま残す。

| # | 層 | 受入れの条件が求めること | 対応する証拠 | 判定 |
|---|---|---|---|---|
| 1 | H | 同期 `invalid_input` と、3つのcallbackの未呼出しを元の位置で保つ | `32a24ae` の正式な再実行で合格。旧試験はmainでも同じ内容（[G01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§8） | 保持している（旧版の記録で、候補の証拠ではない） |
| 2 | P+ 観測日時 | 通常の `#observeRelease`、pin済みpolicy、`startedAt`・全 `deadlineMs`、通常clockの `observed_at` | SL12：開始時刻・期限・policyはrunの間同じ、`observed_at` は呼出しの前後の間。PΔはMT48・MT87 | 合格（開始時刻と同じミリ秒の場合は区別できない。aj：期限の値は、正の整数で変わらないことまで。補う証拠は、p2のSL12の記録の60000と、G01のR5） |
| 3 | P+ 判断 | 成功、競合、空・観測不可とfallbackの可否、不完全・上限超過を別入力 | SL12：成功・競合・403＋設定・不完全・`mismatched` の5入力。ほかの分岐はG01のR4。PΔはMT88〜MT91・MT99 | 部分的（z） |
| 4 | P+ Permit | `unknown`・`mismatched` にPermitを作らず、条件を満たす `matched` は妨げない。`operator_config` に時刻を足さない | SL12。PΔはMT90・MT99 | 合格 |
| 5 | P+ 同じPermit | Permit・port・owner・readyの結合と、同じPermitで後続metadata。no-opのbind・同値copyは不可 | SL09、G01のR2。PΔはMT32 | 部分的（af。portとownerの照合はsourceだけ。PΔは部品の欠落だけ） |
| 6 | P+ 停止（取消） | 一次理由、ownerの失効、signal、予約返却、close・解放、失効後の継続拒否 | SL12：`stopped`・`cancelled`、signal中断、資源は解放、Permit拒否。PΔはMT46・MT47・MT112 | 部分的（ah：停止のときの予約返却は見ていない） |
| 7 | P+ 停止（期限） | 同じ項目を期限でも | SL12：`deadline_exceeded`、signal中断、資源は解放、Permit拒否。PΔはMT92・MT111・MT113 | 部分的（ah。失効だけが抜けた壊れ方と、signalをどちらが中断したかは、期限の側では見分けられない（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§14）） |
| 8 | P+ rollback | 部分生成のrollbackの解放 | G01のR5（経路が変わっていない） | 部分的（m） |
| 9 | P0 拒否 | 3 hook付きの旧creationを、中を読まずに同期 `BoundedReadError` | SL17：3つの `key` の6通りすべて `invalid_input` で、候補の `BoundedReadError` のinstance。getterとProxyの読み取りは0。PΔはMT69・MT73・MT75・MT84〜MT86・MT106 | 合格（読み取りは、getterとProxyの別の入力で見た。届いた引数の個数は記録しておらず、包みのない呼出しの形による） |
| 10 | P0 callback | 3つとも未呼出し | SL17のAのrun：7つとも0。PΔはMT76〜MT78・MT100〜MT102・MT105 | 合格（用意した入力の範囲） |
| 11 | P0 C07の区別 | 2引数、明示の `undefined`、ほかの第3値、4引数を別判定 | SL10・SL12・SL17。PΔはMT70〜MT72・MT81〜MT83・MT98 | 合格（SL10にPΔの行はない） |
| 12 | P0 S02の受け口 | 型・第3引数・claim側の採用辺・3 hookの接続、宣言2引数、到達辺 | SL23、G01のC1〜C5。PΔはMT57〜MT65・MT67・MT93〜MT97 | 部分的（t・y） |
| 13 | P0 時刻の辺 | 旧時刻の接続が、sessionのJS・宣言・両mapにない | SL20、G01のC7。PΔはMT33〜MT43 | 合格（mapの判定は `sources` と埋め込みだけ） |
| 14 | P0 純粋値module | 同梱は接続と数えず、通常側の停止・解放は残る | SL11、G01のR5・R7。PΔはMT44・MT45 | 合格 |
| 15 | P0 正常なload・分離 | 同じ展開物から正常にload、開発loaderへのfallbackなし | SL16・SL18〜SL21、SL23、p3のSL17（通常の準備の成功）。PΔはMT52〜MT55 | 合格 |
| 16 | PΔ | 一変異ずつ、指定理由で検出。変異したartifactを実行しない | 下の「行16の内訳」 | 部分的（u） |
| 17 | 記録 | clock・Permit・receiptの実体、認証情報、本文を出さない | この表で使う結果のうち、時刻の値が残るのは、行2で使うp2のSL12だけ（p3・pd5・pd6の結果と、p1・p2・pd2〜pd4のSL09・SL12以外の結果にはない）。合成の認証情報の値は、p1〜p3・pd2〜pd6の記録で0件（「ED01の項目1の記入」の行14と同じ探し方。pd2は、この記入のときに加えて探した） | 部分的（abは埋まった。ai：SL09の記録に合成のmetadataの行が残る） |
| 18 | 候補で回復しない点 | 旧key照合の位置での拒否。NS05の同時刻・receipt・旧handoffの保証 | 候補の拒否は入口（C07-B） | 回復しない（ac。個別再審査で扱う） |

保持している1、合格8、部分的8、回復しない1（直す前の案は、1・9・7・1。行9が合格に、行5・行6が部分的になった）。対応表の枠のED07の欄とPΔは、すべて表にある。SL17の新しい行のうち、MT79・MT80・MT103・MT104・MT107〜MT110（会計・状態・健全なrun・close）は、ED07の受入れの条件にないため載せていない。

行16の内訳（合わせて67行。どれも、その検査のp系列の後に隔離copyで動かした）：

| 行 | 数 | 動かし方 | 理由 |
|---|---|---|---|
| SL17（行9〜11） | 20 | 変異したコードを実行 | 10行が期待した1つちょうど、10行が許容した `source_creation_read` を伴う |
| SL12（MT46〜MT48・MT87〜MT92・MT98・MT99・MT111〜MT113） | 14 | 変異したコードを実行 | 期待した1つちょうど |
| SL23 | 15 | moduleをloadし、関数は呼ばない | 期待した1つちょうど |
| SL20（MT33〜MT43） | 11 | 静的な検査だけ | 期待した1つちょうど |
| SL21（MT52〜MT55） | 4 | 静的な検査だけ | 期待した1つちょうど |
| SL11（MT44・MT45） | 2 | MT44は部品の欠落で終わる。MT45は値moduleを実行（変異は宣言のmapの欠落で、コードは変わらない） | 期待した1つちょうど |
| SL09（MT32） | 1 | 部品の欠落で終わる | 期待した1つちょうど |

判断した点（2026-11-25、ユーザーがおすすめ案を承認）：

1. 行5（af）：ED01・ED05と同じ証拠のため、部分的とし、個別再審査で判断する（比べた案：前の案のとおり合格とする）。
2. 新しい不足ah（行6・行7）：部分的とし、個別再審査で判断する（比べた案：SL08・SL05で足りるとみて、合格とし限界を書く）。前の案では、条件の「予約返却」を見落としていた。
3. 新しい不足ai（行17）：部分的とし、個別再審査で判断する。記録の形を直すかどうかも、そのときに決める（比べた案：合成値なので合格とし限界を書く、SL09の記録から外す）。
4. 新しい不足aj（行2）：合格とし、限界と補う証拠を書く（比べた案：部分的とする）。条件は「全 `deadlineMs` を維持する」で、runの間変わらないことは判定している。

新しい不足：

| # | 条件 | 今の検査 | 関係するED | 扱い（承認） |
|---|---|---|---|---|
| ah | 停止のときの予約返却 | 予約は準備の経路の中だけで取り、SL12の通常のsessionには比べるものがない。見ているのは、SL08（準備を終えた時の予約0）とSL05（予約の返却そのもの）まで（ED04のdと同じ事情） | 07 | 部分的とし、個別再審査で判断 |
| ai | 記録に本文を出さない | SL09の記録に、合成のmetadataの行（`name`・`type`・`sys_updated_on` など。固定の合成値で、実データではない）が残る | 07 | 部分的とし、個別再審査で判断（記録の形を直すかどうかも） |
| aj | 全 `deadlineMs` を維持する | abを直して記録から期限の値を外したため、p3では、正の整数で、runの間変わらないことまで。既定の値であることを判定する検査はない。補う証拠は、p2のSL12の記録（60000）と、constructorの本文が `773c3bd` と同じこと（G01のR5） | 07 | 合格のまま限界を書く |

補足：コンテナの開始時刻は、実行の仕組みの記録に残っている（候補のclockの値ではない）。p1・p2・pd2〜pd4のSL09・SL12の記録には、直す前の検査による候補の時刻の値が残っている（封印済みで、書き換えない）。この表でその値を使うのは、行2のp2の期限だけ。

個別再審査で判断が要る点（この表では決めない）：旧key照合の位置での拒否とNS05・旧handoffの保証（行18、ac）、部分的とした点（m・t・u・y・z・af・ah・ai）。

この記入は、回復の認定、G02の充足、処遇の確定ではない。変異した複製のコードの実行は、上の「変異したartifactの実行とAP05の条件」のとおり、事前実行としての承認による。旧試験、受入れの条件、期待、候補は変えていない。これで、ED01・04・05・07の4件の項目1の記入がそろった。

### ED07の項目1の見直し（2026-11-26、aj）

2026-11-26、ユーザーが、手順2の系列（p4・pd7・pd8、検査器 `1850515`。[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§20）の照会の合格を受けた見直しを承認した（論点1〜4とも案A）。上の表の行・件数・補足は、記録として書き換えない。見直しは次のとおりで、事前実行の結果に基づく。

| 行 | 前の判定 | 新しい証拠 | 見直した判定 | 残る点 |
|---|---|---|---|---|
| 2 P+ 観測日時 | 合格（aj：期限の値は、正の整数で変わらないことまで。補う証拠は、p2のSL12の記録の60000と、G01のR5） | p4のSL12（`limits` を渡さないsessionで `deadline_full` が `true`。値は、abのとおり記録に残さない）。PΔはMT115（pd7。既定の期限を59999にすると `normal_deadline_not_full` の1つちょうどで検出）。pd8で今のSL12の14行の理由の組は前の系列と同じ。G01のR5は参考として残す | 合格（ajの限界はなくなった。p2の記録は、補う証拠として使わない） | 開始時刻と同じミリ秒の場合は区別できない（前のとおり） |

件数は変わらない（保持している1、合格8、部分的8、回復しない1）。不足の表のajの行は、この見直しで埋まった。行2がp2の記録を使わなくなったため、この表で使う結果には、時刻の値は残っていない（行17と補足の「行2で使うp2のSL12だけ」は、2026-11-25の記録としてそのまま残す）。回復の認定でも、処遇の確定でもない。

## 7 非提供案の個別再審査（条件付きの確定）

2026-11-24、ユーザーが次の進め方を承認した。非提供案の3件（ED02・ED03・ED06）を1件ずつ、ED02、ED03、ED06の順に審査する。どの件も、今の証拠は途中の段階の候補での事前実行なので、段階 `full` の候補でのAP05候補検証で対応する枠が同じ結果になることを条件に、処遇を確定する。違った場合は、その件の確定を開き直す。外部利用などのUnknownは、確定を止める条件にせず、将来の回復条件で受けるかどうかを件ごとに判断する。

### ED02（SA-26）の再審査（2026-11-24、条件付きで確定）

2026-11-24、ユーザーが次の再審査票を承認した。部分的な点は受け入れる。

| 欄 | 内容 | 判断 |
|---|---|---|
| 1 通常経路から切り離せることの認定（項目1） | §5の記入（候補 `e34bfd1`、段階 `B`）のとおり。SAの専用経路がないこと（SL18、e34bfd1のp1で合格）、通常のfactory・close・lifecycle（SL08、同p1で合格）、撤去の前と後の差（撤去の前の `7ea1102` でSL18が5つの理由ちょうどで不合格、系列s18）、PΔ（SAの9行がすべて検出、e34bfd1のpd2）、SL18の対象外の部品（差分で消えていることを確認）。加えて、NDの段階の候補 `773c3bd` でもSL18は段階 `C` で合格した（773c3bdのp1） | 認定する |
| ↳ 部分的な点 | K01のうち期限・取消・同じcoreの会計（SL05〜SL07）は段階 `B`・`C` では動かしていない（段階Aの `7ea1102` の系列p4では合格）。SA wrapperの深い解決は `not_found` の記録だけで、実際のimportは試していない（SP07で旧入口は起動しない）。ほかのmapの埋め込みsourceに旧SAの名前がないかは見ていない | 受け入れる（追加の検査を確定の条件にしない） |
| 2 保証低下の受容（A1-P08） | 候補で提供しなくなる保証は、旧SAの取得口を一度取った後、もう一度取ると同期で `internal_review_error` がthrowされること。候補には取得口そのものがない。classに旧名（`probeNewStatusAcceptance` など）がないことは、候補でもSL18で確かめた。通常のfactory・close・lifecycleは範囲の外（SL08で確かめた） | 受け入れる |
| 3 項目2〜4 | §5のとおり（責任の持ち主はSAのslotとwrapperの持ち主・配布審査、人としてはユーザー。外部向けの説明は公開のときにCHANGELOGとREADMEに書く。将来の回復条件は、外部利用が分かったら審査を開き直し、旧friendは戻さず通常経路の上で同等の保証を新しく審査する。期限は付けない） | 確定する |
| 4 残るUnknown | 外部利用はUnknown。公開済みのリリースのソース（v1.15.1〜v1.16.2）にSAの取得口は入っていない。非推奨にした1.16.1のtarballは確かめていない（取得していない） | 確定を止める条件にせず、将来の回復条件で受ける |
| 5 H（旧試験） | 固定した旧経路 `32a24ae` の正式な再実行（2026-11-21、`32a24ae-20261121-r2`）で、旧SA-26（`source-status-binding.test.ts` の「keeps the probe out of the runtime class and hands the friend out only once」）が合格し、FX04（`compiled-source-status-binding.mjs`）は旧版の `package-http-classification.mjs` から実行され、PK03はexit 0。旧試験は削除・skip・弱化していない | ― |
| 6 確定の条件 | 段階 `full` の候補でのAP05候補検証で、SL18とSL08が合格し、SAの9行がすべて検出されること。違った場合は、ED02の確定を開き直す | この条件で確定する |
| 7 確定しないもの | AP02の撤去のmerge、AP05候補検証、旧試験の切替、外部向けの説明の公開（AP06）、G02の充足は別の承認 | ― |

### ED03（ND-30）の再審査（2026-11-24、条件付きで確定）

2026-11-24、ユーザーが次の再審査票を承認した。部分的な点は受け入れる。

| 欄 | 内容 | 判断 |
|---|---|---|
| 1 通常経路から切り離せることの認定（項目1） | §6の対応表（候補 `773c3bd`、段階 `C`）のとおり。P+はK04をSL08、K02をSL09で合格（773c3bdのp1）。P0はSL19が合格し、取得口・class、slot・登録・runner、driver・bridge・型の辺がない（同p1）。PΔはNDの10行が、それぞれ1つの理由ちょうどで検出（773c3bdのpd1）。撤去の前の `e34bfd1` ではSL19が7つの理由ちょうどで不合格（系列s19）。[G01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§7で、sourceの切る辺がすべて0、残す辺が残ることを確かめた | 認定する |
| ↳ 部分的な点 | K01のうち期限・取消・同じcoreの会計（SL05〜SL07）は段階 `C` では動かしていない（段階Aの `7ea1102` の系列p4では合格）。ND wrapperの深い解決は `not_found` の記録だけで、実際のimportは試していない。ほかのmapの埋め込みsourceに旧NDの名前がないかは見ていない。named importのlink時の失敗は、exportがないことからの帰結で、直接は観測していない。ED02で受け入れたものと同じ種類 | 受け入れる（追加の検査を確定の条件にしない） |
| 2 保証低下の受容（A1-P08） | 候補で提供しなくなる保証は、旧NDの取得口を一度取った後、もう一度取ると同期で `internal_review_error` がthrowされること。候補には取得口そのものがない。classに旧名（`probeNativeStatusComposition`）がないことは、候補でもSL19で確かめた。通常のlifecycle、共有の診断・resourceの所有・bridgeなしの注入（B-03の担当）、UN62は範囲の外 | 受け入れる |
| 3 項目2〜4 | §5の「ED03の項目2〜4」のとおり（責任の持ち主はNDのslot・driver・wrapperの持ち主・配布審査・旧fixtureの担当、共有の責務はB-03でED03に含めない、人としてはユーザー。外部向けの説明は英語の文案のED03の行。将来の回復条件はED02と同じ） | 確定する |
| 4 残るUnknown | 外部利用はUnknown。公開済みのリリースのソース（v1.15.1〜v1.16.2）にNDの取得口とND旧rootは入っていない。非推奨にした1.16.1のtarballは確かめていない（取得していない） | 確定を止める条件にせず、将来の回復条件で受ける |
| 5 H（旧試験） | 固定した旧経路 `32a24ae` の正式な再実行（2026-11-21、`32a24ae-20261121-r2`）で、旧ND-30が合格し、FX03は旧版の `package-http-classification.mjs` から実行され、PK03はexit 0。作業場所 `ServiceNow-MCP-old-32a24ae` に、ND旧root・ND-30・FX03が残る（G01§7） | ― |
| 6 確定の条件 | 段階 `full` の候補でのAP05候補検証で、SL19・SL08・SL09が合格し、NDの10行がすべて、それぞれ1つの理由ちょうどで検出されること。違った場合は、ED03の確定を開き直す | この条件で確定する |
| 7 確定しないもの | AP02の撤去のmerge、AP05候補検証、旧試験の切替、外部向けの説明の公開（AP06）、G02の充足は別の承認 | ― |

### ED06（ACK-36）の再審査（2026-11-24、条件付きで確定）

2026-11-24、ユーザーが次の再審査票を承認した。AP04の結果差の受容は別の審査に残し、残るUnknownは確定を止める条件にしない。

| 欄 | 内容 | 判断 |
|---|---|---|
| 1 通常経路から切り離せることの認定（項目1） | §5の記入（候補 `7ea1102`、段階A、系列p4・pd3・pd4）のとおり。結合が `resolveRelease` の中で同期的に行われる（[G01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§5の静的な照合）、SL09の正対照（合格、PΔはMT32で検出）、SL17の入口での拒否（合格、PΔはMT11で検出）、近い通常の対照（別sourceのPermit・close後・失効後に取得へ進まない。SL09とSL12で合格、PΔはMT46で検出）。加えて、その後の候補 `e34bfd1`・`773c3bd` にもED06の撤去は積まれていて、`773c3bd` のp1でSL09は合格した | 認定する |
| ↳ 注意する点 | 近い通常の対照の「失効後」をSL12に対応させたのは、結果を見た後のレビューで見落としが分かったためで、slotの定義と検査器のコードから決めた（2026-11-22承認、§5）。SL17とSL12は段階A（`7ea1102`）だけで動かしていて、段階 `B`・`C` では動かしていない（SL17は `B`・`C` を拒否する） | 受け入れる |
| 2 保証低下の受容（A1-P08） | 候補で提供しなくなる保証は、旧synthetic経路の後段で、登録の結合がないrunの返すPromiseが `internal_review_error` で拒否されること。候補では結合が `resolveRelease` の中で同期的に行われ、失敗すると `resolveRelease` が拒否され、Permitは呼出し元に返らないため、結合のないPermitは通常の入口からmetadataの取得に届かない。候補で負の対照を作る適格な方式は見つからなかった（[対照がない場合の処遇審査](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_NO_CONTROL_DISPOSITION_REVIEW_DESIGN.md)の案③） | 受け入れる |
| 3 AP04の結果差 | 旧版の後段でのPromiseの拒否が、候補では入口での同期の `invalid_input`（`synthetic_io` の拒否）に変わる。§3の票では「AP04の結果差の受容」を除外にしていて、[AP04](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)のreject・unknown・withheldが同じでないことと公開の制限の項目は開いている | 別の審査に残す。この再審査では、外部向けの説明に結果差を書くことだけを確定する |
| 4 項目2〜4 | §5のとおり（責任の持ち主はsession・source・Permit・port・登録readyの持ち主、AP04の結果差の担当、旧fixture（H）の担当、人としてはユーザー。外部向けの説明は英語の文案の結果差の行。将来の回復条件はED02と同じ） | 確定する |
| 5 残るUnknown | 外部利用はUnknown。ED06の外部資料（段階1）は未指定で、閲覧は0。再開の条件（許可された匿名のメタ情報で、利用側の抜粋と旧版の実際の解決の記録を、同じ呼出し箇所・利用時点に結べること）は満たしていない。公開済みのリリースのソース（v1.15.1〜v1.16.2）に `synthetic_io` は入っていない。非推奨にした1.16.1のtarballは確かめていない（取得していない） | 確定を止める条件にせず、将来の回復条件で受ける |
| 6 H（旧試験） | 固定した旧経路 `32a24ae` の正式な再実行（2026-11-21、`32a24ae-20261121-r2`）で、ACK-36（`private-composition-ack.test.ts` の「requires the actual private source-to-owner binding instead of accepting a successful-looking hook」）を含む37件が合格し、FX05を含むPK01はexit 0。旧試験は削除・skip・弱化していない | ― |
| 7 確定の条件 | 段階 `full` の候補でのAP05候補検証で、SL09・SL17・SL12が合格し、MT11・MT32・MT46が検出されること。違った場合は、ED06の確定を開き直す | この条件で確定する |
| 8 確定しないもの | AP02の撤去のmerge、AP05候補検証、旧試験の切替、外部向けの説明の公開（AP06）、G02の充足、AP04の結果差の受容は別の承認 | ― |

これで、非提供案の3件（ED02・ED03・ED06）は、どれも段階 `full` の候補での再確認を条件に処遇を確定した。回復先行案の4件（ED01・04・05・07）は、S02の段階の後に審査する。

## 8 回復先行案の個別再審査（進め方）

2026-11-26、ユーザーが次の進め方を承認した。対象は回復先行案の4件（ED01・ED04・ED05・ED07）で、材料は§6の項目1の記入（段階 `full` の候補 `9ad7d6d` の事前実行。正式のAP05候補検証ではない）と、受入れの条件の文書§4、§7の先例である。この承認では、どの件も再審査しておらず、処遇も確定していない。

| 論点 | 承認した案 | 比べた案 |
|---|---|---|
| 1 単位と順番 | 先に、2件以上に関係する不足（s：01・04・05、t：01・05・07、u：01・05・07、y：01・05・07、af：05・01・07、ag：01・04）の扱いを横断の票で決め、そのあと1件ずつ、ED04、ED05、ED01、ED07の順に審査する | 1件ずつだけで審査する。4件をまとめて1枚で審査する |
| 2 候補で回復しない点（ED04・ED01・ED07）と、ED05のac | 同じ位置の保証が要らないと判断した理由を票に書いたうえで、保証低下として受け入れ、非提供案と同じ項目2〜4（責任の持ち主、外部向けの説明、将来の回復条件）を付けて、回復先行案のまま確定する。ED05のacは、先に「条件に明記なし」を回復しない点と同じに扱うかを決める。同じ位置の保証が要ると判断した場合は、回復先を示すまで保留する（ED01・ED07は受入れの条件の文書§4のとおり。ED04・ED05の§4にはこの定めがなく、§8で同じ扱いにする） | 処遇全体を非提供案に変える（ED03・ED06の先例）。回復先（通常経路の上の同等の保証）を設計して示すまで保留する |
| 3 部分的な点 | 検査器を直したために生じたag・ajだけを、検査器を直す設計と追加の系列で埋め、ほかの部分的な点は受け入れる（非提供の3件と同じ基準）。ED05の行2の未確認（v）も、部分的な点と同じに扱う（「ED05の項目1の記入」の論点2のとおり） | すべて受け入れる。すべて追加の検査で埋めてから確定する |
| 4 確定の条件 | 正式のAP05候補検証で、対応する枠が同じ結果になることを条件に確定する（§7と同じ形）。違った場合は、その件の確定を開き直す | 事前実行の結果のままで確定する。正式の候補検証まで確定しない |
| 5 u（事前実行で、変異したartifactを条件と違う形で動かしたこと） | 再審査票に欄を設けて違いを明記する。AP05の方針案Aの文言は、AP05の案で別に改める | 再審査の前に、AP05の方針案Aの文言を先に改める。扱わない |

進める順番は次のとおり。どの段も、ユーザーの指示と承認を受けてから始める。

1. 2件以上に関係する不足の横断の票
2. ag・ajを埋める検査器の設計。設計の承認は、実装、追加の系列の固定物・枠・期待、実行の承認を含まない
3. 1件ずつの再審査票（ED04、ED05、ED01、ED07の順）。欄は§7と同じ（項目1、部分的な点、保証低下の受容、項目2〜4、残るUnknown、H、確定の条件、確定しないもの）に、uの欄を加える

どの票でも確定しないもの：AP02の撤去のmerge、AP05候補検証、旧試験の切替、外部向けの説明の公開（AP06）、G02の充足。

### 共通の不足の横断の票（2026-11-26、承認）

2026-11-26、ユーザーが次の横断の票を承認した。対象は、§8の論点1で2件以上に関係するとした不足（s・t・u・y・af・ag）。扱いの方向は§8のとおり（ag・ajだけを検査器の設計で埋め、ほかは受け入れる）で、この票は、不足ごとの受け入れの根拠と残る責任をそろえる。どのEDも再審査しておらず、処遇も確定していない。

| 不足 | 関係するEDと項目1の行 | 確かめていないこと | 今ある補う証拠（項目1の行のとおり） | 扱い | 残る責任 |
|---|---|---|---|---|---|
| s：K04の実参照の結合 | ED04の行8（P+ 2引数）、ED05の行3、ED01の行9（xと共に） | SL08はsummaryの `bound` を見るだけで、初期の参照が同じものだとは示していない | SL08の合格。参照の同一性は、G01のR3（ED04の行8はR2・R3）のsourceの照合 | 受け入れる | 登録owner・会計owner（K04の初期参照と同じcore）。名前は各EDの受入れの条件の文書§4のとおりで、ED04の行8（通常の結合）はsource・session owner、ED05はsource・session・登録owner |
| af：K02の実参照の結合 | ED05の行4、ED01の行10、ED07の行5 | 別のsource・sessionのPermitの拒否までは見ている。portとownerの照合はsourceの照合（G01のR2）だけで、PΔはMT32（部品の欠落）だけ | SL09の合格とMT32の検出。G01のR2 | 受け入れる | source・session owner（通常のK02）。名前は各EDの受入れの条件の文書§4のとおりで、ED05はsource・session・登録owner、ED07の行5（同じPermit）はsession・lifecycle owner |
| t：別名・再export・動的な辺 | ED05の行9、ED01の行6、ED07の行12（どれもyと共に） | 別の名前の口、`export *`、変数に入れた名前での到達 | 候補には旧claimの定義がない。SL23で、名前による到達0件、行き先の分からない動的import 0件。G01のC1（ED05の行9）、C1〜C5（ED07の行12）。転送はSL17（ED01の行6） | 受け入れる | 配布審査側（C06と、解決できない到達の辺） |
| y：named import・deep import | tと同じ3行 | 実際の静的なnamed importを試していない | exportがないことからの帰結（SL23は、JSの構文、loadしたnamespace、宣言で、旧claimのexportがないことを見る） | 受け入れる | 配布審査側 |
| u：変異したartifactの実行 | ED05の行13、ED01の行13、ED07の行16 | 事前実行では、条件と違う形（SL23の行はload、SL12・SL17の行は実行）で動かした | 通信のない隔離コンテナの中で動かした。AP05の方針案Aは承認済みで、文言はまだ変えていない（§6の「変異したartifactの実行とAP05の条件」） | 再審査票のuの欄に書く（§8） | AP05の文書の持ち主（案Aの文言） |
| ag：拒否をまたいだ会計 | ED04の行9・10（部分的）、ED01の行4（合格のまま限界） | SL17のBのrunは、拒否の結果（codeとclass）、callback、読み取りを記録も判定もしない | p2のSL17（同じsession。classは見ていない）。MT79・MT103・MT104でBの値がちょうど22増えたこと | 検査器の設計で埋める（§8の手順2） | 会計の正規のowner |

sとafは「sourceでは照合したが、実際の参照は見ていない」限界で、tとyは「候補にないものへの到達」の限界である。どちらも、なくなる保証ではない。

| 論点 | 承認した案 | 比べた案 |
|---|---|---|
| 1 s・t・y・afを書く場所 | 各再審査票の部分的な点の欄にだけ、この票の根拠と残る責任を書く。外部向けの説明（項目3）には、候補で回復しない点だけを書く | 外部向けの説明にも書く |
| 2 正式のAP05候補検証への持ち越し | 正式の候補検証も同じ検査器を使い、同じ限界を持ち越すことを、各再審査票に書く | 正式の候補検証の前に、検査を足す（足すなら別の承認） |
| 3 uと確定の条件 | ED01・ED04・ED05・ED07の確定の条件に、「AP05の方針案Aの文言の承認」を加える。文言が変わらないままでは、正式の候補検証でSL12・SL17の行を動かせないため（ED04は、受入れの条件の文書にこの条件がないためuの対象ではないが、正式の候補検証でSL12・SL17の行を動かせるかはAP05の条件による。ED04の項目1は、SL17・SL12の変異の行を多く使う） | 加えない（AP05の別の承認に任せる） |
| 4 agの票での書き方 | 「手順2で埋める」と書き、埋めた後に、ED04の行9・10の判定とED01の行4の限界を見直す | 埋める前に、票でagも受け入れる |
| 5 agとED04の票の順番 | agの設計・実装・追加の系列・照会を先に行い、その後にED04の票を作る。ED04の行9・10は、ED04の票の中心であるため | ED04の票を先に作り、agの行を後で足す |

論点5により、進める順番は、§8の手順2（ag・ajの設計、実装、追加の系列、照会。どれもユーザーの承認を受けてから）、そのあとED04、ED05、ED01、ED07の再審査票になる。ajはED07だけの不足で、この票の対象ではないが、手順2の同じ設計で扱う。

追記（2026-11-26）：手順2は終わり、agとajは埋まった（p4・pd7・pd8の照会は合格。§6の「ED04の項目1の見直し」「ED01の項目1の見直し」「ED07の項目1の見直し」）。そのため、ED04の再審査票で部分的な点として扱うのは、行9・10ではd・ad・aeだけになる。次は手順3（ED04、ED05、ED01、ED07の順の再審査票）。

2026-11-26、ユーザーが、手順2のag・ajの検査器の設計を承認した（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§15。SL17のBのrunで拒否の結果・callback・読み取りを判定し、SL12で `limits` を渡さないsessionの `deadlineMs` が60000であることを判定する。変異の行はMT114・MT115）。実装、追加の系列の固定物・枠・期待、実行は、まだ承認を受けておらず、行っていない。

2026-11-26、ユーザーの指示で、この設計を検査器・生成スクリプト・自己試験に実装した（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§15。自己試験はすべて期待どおり。今の46行の期待は、コードから確かめて変えない）。候補では動かしておらず、ag・ajはまだ埋まっていない。追加の系列の固定物・枠・期待と実行は、まだ承認を受けていない。

2026-11-26、ユーザーが追加の系列の案を承認した：p4（SL12・SL17）、pd7（新しい2行）、pd8（今の46行）を、この順に、前の照会が合格してから動かす（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§20、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§25）。実行の許可は系列ごとに別に受け、まだ動かしていない。合格の照会の後に、ED01の行4、ED04の行9・10のagの部分、ED07の行2を見直せるようになる（見直しは別の承認）。

2026-11-26、p4系列（SL12・SL17）を動かし、2本とも `pass`・理由なしで、ユーザーが照会を合格と判断した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§20）。変異の行のpd7・pd8は、まだ動かしていないため、ag・ajはまだ埋まったとしない。

2026-11-26、pd7系列（新しい2行）を動かし、MT114・MT115のどちらでも、期待した1つの理由ちょうどで検出し、ユーザーが照会を合格と判断した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§20）。今の46行のpd8は、まだ動かしていないため、ag・ajはまだ埋まったとしない。

2026-11-26、pd8系列（今の46行）を動かし、46行すべてで検出し、各行の理由の組は前の系列と同じで、ユーザーが照会を合格と判断した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§20）。これで、手順2の系列（p4・pd7・pd8）はすべて終わった。ag・ajに向けた検査の証拠はそろったが、§6のED01の行4、ED04の行9・10のagの部分、ED07の行2の判定は、まだ改めていない。見直しは、別の承認を受けて行う。

### ED04（ACK-34）の再審査（2026-11-26、条件付きで確定）

2026-11-26、ユーザーが次の再審査票を承認した（論点1〜4とも案A）。材料は§6の「ED04の項目1の記入」と「ED04の項目1の見直し」（段階 `full` の候補 `9ad7d6d` の事前実行。正式のAP05候補検証ではない）、上の横断の票、[ED04の受入れの条件](BEST_PRACTICE_RELEASE_AP05_G02_ED04_ACK34_RECOVERY_ACCEPTANCE_DESIGN.md)。処遇は回復先行案のままで、回復の認定ではない。

| 欄 | 内容 | 判断 |
|---|---|---|
| 1 受入れの条件と証拠の対応の認定（項目1） | §6の記入と見直しのとおり（保持している1、合格9、部分的3、回復しない1）。P0（行2〜6）は、3つの `key`、第3引数の4種、4引数以上が、どれも入口で同期の `invalid_input`（候補の `BoundedReadError`）で、callback・getter・trapは0、C06も合格。P+（行7・8）は明示の `undefined` が合格、2引数は部分的。会計（行9〜12）は、拒否をまたいで0・0・2のまま、後の計上の増え方は0・0・1、健全な別runとcloseは合格。K01（行14）は合格 | 認定する |
| ↳ 部分的な点 | s（行8）：K04の参照の同一性はsourceの照合（[G01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)のR2・R3）だけ。残る責任はsource・session owner。d（行9）：予約は見ていない。ae（行9・10）：ownerとcoreの同一性はsourceの照合（G01のR1）だけ。ad（行10）：P=0から始まる継続対照がない。d・ae・adの残る責任は会計の正規のowner。合格のまま限界を書いた点：行2〜4・7の届いた引数の個数は記録していない。行4の第4の値は `undefined` だけ。正式の候補検証も同じ検査器を使い、同じ限界を持ち越す（横断の票の論点2）。aeは受入れの条件§3の「通常owner／会計の同一性が未確認ならUnknown」の文言に当たり、s・d・ad・aeはどれも§4の「3層の証拠のいずれかが不足する、…なら、元保証を回復済みにせず審査保留」の文言に当たるが、§8の論点3により部分的な点として受け入れる（受入れの条件の文書の§4に追記した） | 受け入れる（追加の検査を確定の条件にしない） |
| 2 保証低下の受容 | 候補で提供しなくなる保証は、3つの `key` で旧claimが `false` を返すこと（行13）。候補には `claimPrivateCompositionSource` も、creationを受ける第3引数もなく、入力は中を読む前に入口で拒否される（行2〜5）。拒否の位置は、旧claimの照合から入口へ変わる。claimを呼ぶ経路も、creationを採用する経路も候補にないため、同じ位置の保証は要らないと判断した | 受け入れる |
| 3 項目2〜4 | 責任の持ち主：受入れの条件§4の役割（source・session ownerはC07の境界と通常の結合、canonical accounting ownerは元のsessionの会計・停止・解放、AP05の旧試験の担当は元の位置と期待値の保持）。人としての責任の持ち主はユーザー（担当はほかにいない）。外部向けの説明：§5の英語の文案のED04の行（2026-11-26に加えた）。将来の回復条件：ED02と同じ。外部利用が分かったら審査を開き直し、旧friendは戻さず、通常経路の上で同等の保証を新しく審査する。期限は付けない | 確定する |
| 4 u | ED04の受入れの条件には「変異したartifactを実行しない」の定めがなく、uの対象ではない。ただし項目1は、変異した複製のコードを動かすSL17・SL12の行を多く使う（SL17の27行：MT66、MT68〜MT73、MT75〜MT86、MT100〜MT110、MT114。SL12の4行：MT46〜MT48、MT98）。そのため、確定の条件にAP05の方針案Aの文言の承認を含める（横断の票の論点3） | 違いを明記する |
| 5 残るUnknown | 外部利用はUnknown。公開済みのリリースのソース（v1.15.1〜v1.16.2）に、`claimPrivateCompositionSource` と `bounded-source.ts` のcreationの処理は入っていない（2026-11-26に確かめた。旧経路 `32a24ae` にはある）。非推奨にした1.16.1のtarballは確かめていない（取得していない） | 確定を止める条件にせず、将来の回復条件で受ける |
| 6 H（旧試験） | 固定した旧経路 `32a24ae` の正式な再実行（2026-11-21、`32a24ae-20261121-r2`）で、ACK-34（「cannot retrieve a consumer or adopt an existing session with a guessed construction key」）は合格した（その系列の `vitest.json`）。旧試験と旧い部品は `32a24ae` に残り、旧試験のファイルはmainでも同じ内容（[G01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§8）。旧試験は削除・skip・弱化していない | ― |
| 7 確定の条件 | 正式のAP05候補検証で、SL05・SL06・SL08・SL09・SL10・SL12・SL17・SL23が合格し、項目1が引くPΔの52行（MT12、MT32、MT46〜MT48、MT57〜MT73、MT75〜MT86、MT93〜MT98、MT100〜MT110、MT114）が、事前実行と同じ理由の組で検出されること。加えて、AP05の方針案Aの文言が承認されること。違った場合は、ED04の確定を開き直す | この条件で確定する |
| 8 確定しないもの | AP02の撤去のmerge、AP05候補検証、旧試験の切替、外部向けの説明の公開（AP06）、G02の充足、AP05の方針案Aの文言 | ― |

承認した論点：

1. aeとdと受入れの条件§3・§4：§8の論点3で受け入れ、この票に文言との違いを書き、受入れの条件の文書にも追記する（比べた案：受入れの条件の文書は変えない、aeとdを埋めるまで保留する）。
2. 行13：経路そのものがないため、同じ位置の保証は要らないとして受け入れる（比べた案：回復先を示すまで保留する）。
3. 外部向けの説明：§5の文案にED04の行を加える（比べた案：AP06のときに書く）。
4. 確定の条件：slotとPΔの行を列挙する（比べた案：「項目1のすべての行が同じ結果」とだけ書く）。

次は、ED05、ED01、ED07の順の再審査票（どれもユーザーの指示と承認を受けてから）。
