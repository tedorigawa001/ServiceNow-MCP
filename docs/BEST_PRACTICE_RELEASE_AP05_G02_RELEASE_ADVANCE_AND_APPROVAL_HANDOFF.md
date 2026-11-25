# AP05 G02：限定リリースへの静的照合と最初の実施承認

Version: release-ap05-g02-release-advance-and-approval-handoff-draft-0.93 / Date: 2026-11-20。

Status: **静的照合・承認の経過記録。ED02・ED03・ED06は非提供案、他の4件は回復先行案で承認済み（ED06は2026-11-22、ED03は2026-11-23に回復先行案から変更。回復と、ED02・ED03・ED06の分離は未確認）。非提供案の個別再審査は、ED02・ED03・ED06の3件を2026-11-24に条件付きで確定した（段階 `full` の候補での再確認が条件。AP04の結果差の受容は別の審査）。S02の段階（S02とS07の残り、段階 `full`）の範囲と検査器の設計を2026-11-24に承認し、検査器を実装した。2026-11-25に、撤去の前の候補 `773c3bd` にSL23・SL17・SL10を当て、期待どおり3つとも不合格になることを確かめた（照会は合格）。S02の撤去の一覧と実装を同日に承認し、段階 `full` の候補 `9ad7d6d` を作った（系列のpin・時間枠・期待する結果を同日に承認した。r系列とp系列（18本とも合格）は同日に動かし、どちらも照会は合格。pd1系列（変異の37行）も同日に動かして37行すべてで検出し、照会は合格。pd2系列（段階Aの37行）も同日に動かして37行すべてで検出し、照会は合格。4系列とも期待どおりで、変異の74行を段階 `full` の候補ですべて検出した。AP05候補検証ではない）。ED01・04・05・07の項目1の進め方（案C）を同日に承認した（検査の中身と追加の系列は未承認）。候補の指定は段階Aの`7ea1102`、tarballのSHA-256は固定済み、G03・G04の段階Aの値は承認済み。ED06の外部資料は段階1で未指定、外部利用はUnknown、閲覧0。G02未充足。段階AではSL01〜SL04を事前固定として実行済み（2026-11-21、ユーザーの指示。G01・G02は未充足のまま）。P+とP0も2026-11-22に事前実行として動かし、15本すべて合格した。PΔは先の33行を同日に事前実行として動かし、33行すべてで意図した失敗を検出した。残りの4行（MT11、MT46〜MT48）も同日に動かし、SL12を直した検査器でP+とP0、PΔの37行を動かし直して、すべて合格・検出した。SL22は段階Aでは動かさず、AP05の候補検証の系列に回す（2026-11-22承認）。後の撤去の段階の候補（SAだけの `e34bfd1`、NDの `773c3bd`）は事前実行のためのもので、候補の指定は変えていない。NDの候補には段階の引数 `C` を使う（2026-11-23承認、`1f90886`）。NDの候補のpin・時間枠・期待する結果を2026-11-23に承認し、同日にr系列・p系列・pd系列を動かした（すべて期待どおり、照会は合格）。ED03の項目1（受入れの条件と証拠の対応表）を2026-11-23に記入した。ED03のG01の行も同日にsourceの静的照合で確かめた（G01§7）。公開不可。**

draft-0.93の決裁記録：記録時のHEADは`99e1527`。2026-11-25、`99e1527` のレビューで見つかった不足j〜nと、新しい行の作り方の扱いを、ユーザーが承認したことを、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.92の決裁記録：記録時のHEADは`c6b07a7`。2026-11-25、ユーザーがED01・04・05・07の項目1の進め方を承認したことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.91の決裁記録：記録時のHEADは`662783a`。2026-11-25に、段階 `full` の候補のpd2系列を動かし、ユーザーが照会を合格としたことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.90の決裁記録：記録時のHEADは`7a4292c`。2026-11-25に、段階 `full` の候補のpd1系列を動かし、ユーザーが照会を合格としたことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.89の決裁記録：記録時のHEADは`ecaf376`。2026-11-25に、段階 `full` の候補のp系列を動かし、ユーザーが照会を合格としたことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.88の決裁記録：記録時のHEADは`8997ef5`。2026-11-25に、段階 `full` の候補のr系列を動かし、ユーザーが照会を合格としたことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.87のレビュー修正：レビュー修正の基準HEADは`39a4616`（修正時のHEADは`39a4616`）。§3の段階 `full` の系列の案の項に、SL04で見る名前の一覧と、動かすときに確認するものを書き足した。Status、§1の論点・§2の停止点は変更していない。

draft-0.86の決裁記録：記録時のHEADは`b4995f5`。2026-11-25に、ユーザーが段階 `full` の候補の系列の案を承認したことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.85のレビュー修正：レビュー修正の基準HEADは`fdce7d7`（修正時のHEADは`fdce7d7`）。§3のS02の撤去の実装の項の、mainの書き方を改めた。Status、§1の論点・§2の停止点は変更していない。

draft-0.84の決裁記録：記録時のHEADは`43cd35a`。2026-11-25に、ユーザーがS02の撤去の実装を承認し、`9ad7d6d` に入れたことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.83の決裁記録：記録時のHEADは`34ca453`。2026-11-25に、ユーザーがS02の撤去の一覧と論点D1〜D5（どれも案1）を承認したことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.82のレビュー修正：レビュー修正の基準HEADは`061ff29`（修正時のHEADは`061ff29`）。§3の `plan` の実行の項の、承認の有無の書き方を改めた。Status、§1の論点・§2の停止点は変更していない。

draft-0.81の経過記録：記録時のHEADは`a1a2b9d`。ユーザーの指示で、承認した系列の外での `plan` の実行と読取りを、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.80の決裁記録：記録時のHEADは`7c4351e`。2026-11-25に、ユーザーがSL17の判定を破る変異の行を足す案3を承認したことを、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.79の決裁記録：記録時のHEADは`726b9b8`。2026-11-25に、ユーザーが系列s23を承認し、動かした記録の照会を合格としたことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.78の決裁記録：記録時のHEADは`06ad2ac`。2026-11-25に、ユーザーがSL17のC07-Bの引数の判定の自己試験を足す案1を承認したことを、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.77のレビュー修正：レビュー修正の基準HEADは`478846f`（修正時のHEADは`478846f`）。`478846f` のレビューで足した自己試験の1件と、sessionの期限とSL17の時間枠の関係の記録を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.76のレビュー修正：レビュー修正の基準HEADは`dc63ff6`（修正時のHEADは`dc63ff6`）。`dc63ff6` のレビューで直したSL17の待ちの上限と、足した自己試験を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.75のレビュー修正：レビュー修正の基準HEADは`daeeb59`（修正時のHEADは`daeeb59`）。`daeeb59` のレビューで直したSL17の判定の待ち方と、足した自己試験を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.74の決裁記録：記録時のHEADは`46e0cc4`。2026-11-24に、ユーザーがMT66の扱い（案3）を承認したことを、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.73のレビュー修正：レビュー修正の基準HEADは`7b0fce0`（修正時のHEADは`4c7b249`）。`7b0fce0` のレビューで直した検査器（SL23の宣言の確かめとMT67の追加、classの数の確かめ、selftestの1件）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.72の決裁記録：記録時のHEADは`7b0fce0`。2026-11-24に、ユーザーがS02の撤去の範囲と検査器の設計を承認し、検査器を実装したことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.71の決裁記録：記録時のHEADは`9e3c69f`。2026-11-24に、ユーザーがED06の再審査票を承認したことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.70の決裁記録：記録時のHEADは`7a660f7`。2026-11-24に、ユーザーがED03の再審査票を承認したことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.69の決裁記録：記録時のHEADは`7542dd2`。2026-11-24に、ユーザーが非提供案の個別再審査の進め方と、ED02の再審査票を承認したことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.68の決裁記録：記録時のHEADは`65e239c`。2026-11-23に、ユーザーがED03の処遇を非提供案へ変更したことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.67の決裁記録：記録時のHEADは`359c9e6`。2026-11-23に、ユーザーがED03のG01の行の照合の範囲を承認し、その照合を行ったことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.66の決裁記録：記録時のHEADは`33fc1d8`。2026-11-23に、ユーザーがED03の項目1の対応表を承認したことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.65の決裁記録：記録時のHEADは`33ae345`。NDの段階の候補 `773c3bd` のpd系列の結果と、その照会（2026-11-23、合格）を、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.64の決裁記録：記録時のHEADは`9450863`。NDの段階の候補 `773c3bd` のp系列の結果と、その照会（2026-11-23、合格）を、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.63の決裁記録：記録時のHEADは`15a6a58`。NDの段階の候補 `773c3bd` のr系列の結果と、その照会（2026-11-23、合格）を、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.62の決裁記録：記録時のHEADは`ad6e40b`。2026-11-23に、ユーザーがNDの段階の候補 `773c3bd` のpin・時間枠・期待する結果を承認したことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.61の決裁記録：記録時のHEADは`1f90886`。2026-11-23に、ユーザーが段階の引数の扱い（`C` を加える案1）を承認し、`1f90886` で実装したことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.60の決裁記録：記録時のHEADは`eb5db26`。2026-11-23に、ユーザーがNDの撤去の範囲（ND旧rootを丸ごと削除する案1）を承認し、その候補 `773c3bd` を作ったことを、§3の経過記録とStatusに加えた。§1の論点・§2の停止点は変更していない。

draft-0.59の決裁記録：記録時のHEADは`5bdeed3`。系列s19の照会の結果（2026-11-23、合格）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.58の決裁記録：記録時のHEADは`0abe856`。系列s19の結果（2026-11-23）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.57の決裁記録：記録時のHEADは`0952812`。SL19の確認の承認（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.56の決裁記録：記録時のHEADは`1d18fa8`。SL19の検査器とNDの10行の実装（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.55の決裁記録：記録時のHEADは`57c46d7`。AP02の残りの段階の計画の承認（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.54の決裁記録：記録時のHEADは`4920825`。G01のED02の行の照合（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.53の決裁記録：記録時のHEADは`e8293a8`。ED02の項目1の記入（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.52の決裁記録：記録時のHEADは`7382edf`。系列pd2の照会の結果（2026-11-22、合格）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.51の決裁記録：記録時のHEADは`3589e93`。次の段階のpd2の結果（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.50の決裁記録：記録時のHEADは`22508d7`。系列pd1の照会の結果（2026-11-22、合格）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.49のレビュー修正：レビュー修正の基準HEADは`3954fa7`（修正時のHEADは`3954fa7`）。§3のpd1の項目で、スクリプトを直した範囲を、r・p・pdの3つの系列と、pd系列だけの `count-v2.mjs` に書き分けた。Status、§1の論点・§2の停止点は変更していない。

draft-0.48の決裁記録：記録時のHEADは`3187149`。次の段階のpd1の停止と後始末（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.47の決裁記録：記録時のHEADは`cb89d3b`。系列p1の照会の結果（2026-11-22、合格）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.46のレビュー修正：レビュー修正の基準HEADは`2b26fa8`（修正時のHEADは`2b26fa8`）。§3の補足の項目で、照会の失敗を「イメージがなくなっていた」形と「照会が一時的に失敗した」形に分けていたが、イメージがなくなっていたことは確かめていなかったため、「取得し直した回」と「取得し直さずに直った回」に改めた。Status、§1の論点・§2の停止点は変更していない。

draft-0.45のレビュー修正：レビュー修正の基準HEADは`5a22a05`（修正時のHEADは`5a22a05`）。Nodeイメージの件の項目の参照先を、G03で移した§13に改め、照会の失敗が計6回で2つの形があることを補足の項目として加えた（前の項目の本文は経過として残した）。Status、§1の論点・§2の停止点は変更していない。

draft-0.44の決裁記録：記録時のHEADは`2f7c6f1`。Nodeイメージが消える件の経過と扱い（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.43のレビュー修正：レビュー修正の基準HEADは`986a41c`（修正時のHEADは`986a41c`）。G03でp系列の結果を§12に移したため、§3のp系列の項目の参照先を§11から§12に改めた。Status、§1の論点・§2の停止点は変更していない。

draft-0.42の決裁記録：記録時のHEADは`e340447`。次の段階のp系列の結果（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.41の決裁記録：記録時のHEADは`96dcee1`。系列s18とr1の照会の結果（2026-11-22、どちらも合格）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.40の決裁記録：記録時のHEADは`e343eea`。次の段階のr系列の結果（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.39の決裁記録：記録時のHEADは`041c29d`。次の段階のpinと時間枠の承認（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.38の決裁記録：記録時のHEADは`cb13eef`。SAの撤去の範囲の承認と、候補のcommit `e34bfd1`（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.37の決裁記録：記録時のHEADは`8ae70f5`。系列s18の結果（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.36の決裁記録：記録時のHEADは`8a00460`。MT29の許容一覧とSL18の確認の承認（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.35の決裁記録：記録時のHEADは`af2f545`。ED02の項目1の進め方の承認と、SL18の検査器とSAの9行の実装（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.34のレビュー修正：レビュー修正の基準HEADは`0a8d96a`（修正時のHEADは`0a8d96a`）。draft-0.33で§3に加えた訂正の項目で、MT46を「この確認を外すMT46」としていたが、MT46は製品側の `stop()` から通常の失効を消す変異のため、「通常のstopの失効を消すMT46」と改めた。Status、§1の論点・§2の停止点は変更していない。

draft-0.33のレビュー修正：レビュー修正の基準HEADは`a0f847c`（修正時のHEADは`a0f847c`）。前の項目（ED06の近い通常の対照の失効後は段階Aでは未確認）が誤りだったため、§3の経過記録に訂正の項目を加えた。前の項目は経過として残している。Status、§1の論点・§2の停止点は変更していない。

draft-0.32のレビュー修正：レビュー修正の基準HEADは`56a87e6`（修正時のHEADは`56a87e6`）。ED06の近い通常の対照のうち、失効後の条件が段階Aでは未確認であることを、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.31の決裁記録：記録時のHEADは`fec2dec`。ED06・U2・U3の項目1の記入（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.30の決裁記録：記録時のHEADは`4089ae3`。ED06・U2・U3の項目1の書き方の承認（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.29の決裁記録：記録時のHEADは`dc01d22`。G04の照会の結果（2026-11-22、ユーザーが合格と判断）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.28の決裁記録：記録時のHEADは`658983f`。G04の照会の進め方の承認（2026-11-22）を、§3の経過記録に加えた。Status、§1の論点・§2の停止点は変更していない。

draft-0.27の決裁記録：記録時のHEADは`e630906`。2026-11-22の、段階AではSL22を動かさない承認を、Statusと§3の経過記録に加えた。§1の論点・§2の停止点は変更していない。

draft-0.26の決裁記録：記録時のHEADは`35356d7`。2026-11-22のPΔの残りの4行と、SL12を直した後の動かし直しを、Statusと§3の経過記録に加えた。§1の論点・§2の停止点は変更していない。

draft-0.25の決裁記録：記録時のHEADは`261f0b0`。2026-11-22のPΔの残りの4行の承認と生成スクリプトへの追加を、Statusと§3の経過記録に加えた。§1の論点・§2の停止点は変更していない。

draft-0.24の決裁記録：記録時のHEADは`fbaed8a`。2026-11-22のPΔの先の33行の事前実行を、Statusと§3の経過記録に加えた。§1の論点・§2の停止点は変更していない。

draft-0.23の決裁記録：記録時のHEADは`f933326`。2026-11-22の段階AのPΔの承認と生成スクリプトの実装を、Statusと§3の経過記録に加えた。§1の論点・§2の停止点は変更していない。

draft-0.22の決裁記録：記録時のHEADは`1a8e838`。2026-11-22のP+とP0の事前実行を、Statusと§3の経過記録に加えた。§1の論点・§2の停止点は変更していない。

draft-0.21の決裁記録：記録時のHEADは`0b0a52e`。2026-11-22の残りのP+の実装を§3の経過記録に加えた。§1の論点・§2の停止点は変更していない。

draft-0.20の決裁記録：記録時のHEADは`b88c104`。2026-11-22の4項目の方針の承認と、公開済みのリリースに取り除く口が入っていないことを§3の経過記録に加えた。§1の論点・§2の停止点は変更していない。

draft-0.19のレビュー修正：レビュー修正の基準HEADは`c711859`（修正時のHEADは`c711859`）。§3の2026-11-22の箇条で、「失敗するとその場で例外になる」を、`resolveRelease` が非同期の関数であることに合わせて「失敗すると `resolveRelease` は拒否され、Permitは呼出し元に返らない」に改めた。経過記録の内容は変更していない。

draft-0.18の決裁記録：記録時のHEADは`0b584df`。2026-11-22、ユーザーがED06の処遇を回復先行案から非提供案へ変更することを承認した。候補で負対照（登録結合だけの欠失）を作る適格な方式が見つからず、[対照がない場合の処遇審査](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_NO_CONTROL_DISPOSITION_REVIEW_DESIGN.md)の案③（個別の非提供）を選んだ。Statusと§3の経過記録を更新した。§1の論点・§2の停止点は変更していない。

draft-0.17の決裁記録：記録時のHEADは`b15464a`。2026-11-21の候補側の検査の進め方の承認と、最初の5slotの実装・自己試験の結果を§3の経過記録に加えた。§1の論点・§2の停止点は変更していない。

draft-0.16のレビュー修正：レビュー修正の基準HEADは`64e72b0`（修正時のHEADは`64e72b0`）。draft-0.15の決裁記録は「SL01は起動0」を改めたことだけを書いていたが、実際にはStatusの「候補revision・digest・観測手段は未確定」も、候補の指定（段階Aの`7ea1102`）・tarballのSHA-256の固定・G03・G04の段階Aの値の承認に合わせて改めていたため、そのことをここに記録する。本文は変更していない。

draft-0.15の決裁記録：記録時のHEADは`4d7ba89`。2026-11-21のSL01〜SL04の実行結果を§3の経過記録に加えた。SL01の入口条件のうちG01・G02は未充足のままで、ユーザーがこの実行を段階Aの事前固定として承認した（AP05の候補検証の入場ではない）ため、今の状態を書いた箇所の「SL01は起動0」も改めた。§1の論点・§2の停止点は変更していない。

draft-0.14の決裁記録：記録時のHEADは`7ec1475`。2026-11-21のG03・G04の段階Aの値の承認を§3の経過記録に加えた。§1の論点・§2の停止点は変更していない。

draft-0.13の決裁記録：記録時のHEADは`6c68dbb`。2026-11-21のG01・G03・G04の方針の承認と、候補用branchでの型検査・lint、G01のED06の行の照合の結果を§3の経過記録に加えた。§1の論点・§2の停止点は変更していない。

draft-0.12の決裁記録：記録時のHEADは`d70b4c6`。2026-11-21にED06の製品側の差分を候補用branch `candidate/ed06-ap02-stage-a`（`7ea1102`）に入れたことと、差分2件のHDDへの複製を§3の経過記録に加えた。§1の論点・§2の停止点は変更していない。

draft-0.11の決裁記録：記録時のHEADは`7e266d7`。2026-11-21のH02〜H05の承認と、同日の正式な再実行の結果を§3の経過記録に加えた。§1の論点・§2の停止点は変更していない。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`5f1ec6f`（修正時のHEADは`5f1ec6f`）。§3の承認の記録で、③に「候補用branchへの適用は②の再実行の後」と書いていたが、再実行は①、②は候補用branchであるため「①の再実行の後」に改めた。承認の内容は変更していない。

draft-0.9の決裁記録：記録時のHEADは`bd176cd`。2026-11-21のユーザーの承認（旧試験の実行を参考の記録として再実行すること、候補用branch、AP02はまずED06の撤去単位、U2・U3の非提供案）を§3の経過記録に加え、実行記録が参考の記録であることを明記した。§1の論点・§2の停止点は変更していない。

draft-0.8の決裁記録：記録時のHEADは`ac19159`。2026-11-21に承認された独立経路の4項目と、同日の実行結果を§3の経過記録に加えた。§1の論点・§2の停止点は変更していない。

draft-0.7の決裁記録：記録時のHEADは`7a997f3`。2026-11-21、ユーザーが旧試験を当時の版と依存を固定した独立経路で動かすことを承認した。§3の経過記録に加えた。§1の論点・§2の停止点は変更していない。

draft-0.6のレビュー修正：レビュー修正の基準HEADは`6e6c8ac`（修正時のHEADは`6e6c8ac`）。§3で、ED06の外部影響確認の段階1の再開条件の箇条が主語を書いておらず、直前に置いた6件の処遇承認の箇条の再開条件とも読めたため、主語を明記した。経過記録の内容・停止点は変更していない。

draft-0.5の決裁記録：記録時のHEADは`1358b0e`。2026-11-21、ユーザーがED01・ED03・ED04・ED05・ED07の処遇を回復先行案、ED02の処遇を非提供案とすることを承認した。Statusと§3の経過記録を更新した。§1の論点・§2の停止点は変更していない。

draft-0.4のレビュー修正：レビュー修正の基準HEADは`7eadf37`（修正時のHEADは`7eadf37`）。`7eadf37`でED06の処遇を回復先行案として承認した記録に合わせ、Statusと§1の見出しの「未承認の全7票」を改め、§3に承認の経過を1項目加えた。§1・§2の照合内容と停止点は変更していない。

[限定リリース方針](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)を対象に、[個別処遇票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)と[横断審査表](BEST_PRACTICE_RELEASE_AP05_G02_ED_RECOVERY_CROSS_REVIEW_DESIGN.md)に沿い、承認前に分けられる証拠をまとめた。判断基準 `32a24ae` の1.16.2リリース記録はこの限定移行の候補・検証成績ではない。直近のED06境界審査以降、照合範囲の `src`／`tests` に差分なし。原票・旧case分類・別作業の下書きは変更しない。

## 1 全7票：静的確認で絞った論点

優先順はED06→ED04／05／01→ED07→ED02／03。下表は各票に返せる参照案で、試験結果ではない。共有する通常対照も、将来の同候補・同entry・入力・判定・終了が一致する場合の証拠参照だけを共用し、票を束ねない。

| 票 | 旧試験／現行sourceから切り分けられたこと | 候補に必要で未取得の根拠 |
|---|---|---|
| ED06／ACK-36 | [旧ACK-36](../tests/review/private-composition-ack.test.ts#L92)の後段Promise拒否は同期入口拒否と別。通常bindの正常復帰には登録確定が先行し、[既存境界の照合](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_BIND_BOUNDARY_STATIC_REVIEW_DESIGN.md)で単独欠失の適格入口と非介在観測は未確認 | 同じ通常経路で登録だけが未確定なのに最初のmetadata guardに到達する対照と、最初の拒否・取得未到達・終了を独立に示す根拠。未確認を非提供や影響なしへ換算しない |
| ED04／ACK-34 | [旧ACK-34](../tests/review/private-composition-ack.test.ts#L77)のcreation内3 keyと、C07-BのJS第3引数自体の明示undefinedは別。通常adapterは2引数、[共有準備](../src/servicenow/bounded-read.ts#L366)は省略側でも実3引数 | 直接／転送のC07-B、共有通常呼出しの2引数化と初期結合維持、拒否を挟む同sessionの計上継続・終了。通常の会計だけで旧claimのfalseを代替しない |
| ED05／ACK-35 | [元試験](../tests/review/private-composition-ack.test.ts#L86)の成功風staticは試験が設置する名前。現行sourceの旧creation用claimは[別の固定関数](../src/servicenow/bounded-read.ts#L73)で、[通常準備の初期照合](../src/servicenow/bounded-read.ts#L367)も別。元assertionは同期拒否とcapture未呼出し | 旧creationを信頼しない結果と、通常の同ownerへの実結合は別対照。元試験でstatic呼出し回数を確認したとせず、配布物の旧入口・別名／到達辺の不在も別に確認 |
| ED01／SA-25 | [元試験](../tests/review/source-status-binding.test.ts#L69)の直接claim=false、constructor拒否、capture未呼出し、requests=0を特定。requests=0は資源未生成や通常の初期結合を示さない | 通常source／Permit・初期結合の正対照と旧claim／callbackの不在を別確認。ED04のpayloadを越境適用しない |
| ED07／CR04 | [元試験](../tests/review/release-comparison-receipt-session.test.ts#L25)が直接見るのは拒否と3 callback未呼出し。[通常source](../src/review/bounded-source.ts#L146)の観測日時・policy・release判定を、旧callbackの不使用から推定しない | 通常観測／停止・rollbackを残したうえで、旧観測・receipt／handoff辺が配布物にないこと。callback未呼出しを全時計・共有writer非実行としない |
| ED02／SA-26 | [SA wrapper](../src/review/abort-scope-evidence-source-status-probe.ts#L39)は評価時に取得。[旧case](../tests/review/source-status-binding.test.ts#L76)の直接観測はclass own名不在と再取得の同期throw | 通常loadを正対照にしてSA固有のnamed／namespace、登録・wrapper・runnerの不在を独立確認。初回取得の直接assertionやNDの結果との同一性は主張しない |
| ED03／ND-30 | [ND wrapper](../src/review/abort-scope-evidence-native-diagnostic.ts#L1648)も評価時に取得するが、[旧case](../tests/review/native-session-composition.test.ts#L113)のclass名と取得口はND固有 | ND専用driver・登録・wrapperの不在、共有診断・資源所有・解放の維持を別判定。SA結果や開発側fixture／B-03をそのまま代用しない |

## 2 停止点と承認の切り出し

この静的照合で旧保証の受容・回復を決裁できる票はない。特にED06は、未変更候補の通常経路で単独欠失と最初の拒否を両立させる方法が未確認で、外部資料も対象未指定。**外部照会・閲覧、候補変更、保証低下の受容を先に求めず、回復のための開発用対照を試作できるかを独立に確認する承認**を最初の依頼とする。

| 切り出す範囲 | 条件 |
|---|---|
| 承認対象案 | ED06だけ。開発・テスト領域に隔離した合成入力の対照を追加し、新規の対象試験だけをローカル実行する。正規の同owner／Permit前提を揃えた正常と、登録の有無だけを分ける陰性を別runで扱い、最初の拒否点・後続取得／dispatch・終了を区別できる範囲を確認する |
| 実施限界 | 本番source／配布payload、旧試験・期限・設定、発行口・受付を変更しない。既存の判定境界を開発側で参照できない、別の故障要因が混じる、観測で拒否が変わる、または独立した終了を確認できない場合は停止し、不足として残す。新規の本番hook・friend・公開getterは含めない |
| 成績の扱い | 開発上の成立性を示す補助証拠に限る。別rootや模擬判定だけの成功を通常の実class／未変更候補の同等性に数えない。成功してもAP04の受容、G02充足、候補起動、非提供、公開の許可ではない |
| 対象外 | 外部資料の指定・照会・閲覧、実通信、既存試験変更、AP02本番撤去・候補pack／展開・限定対照の実process選定、コミット・Push・公開。G03／G04の候補pin・数値・観測手段・保全方式／先は未確定または未承認のまま |

承認が得られない、または試作の前提を満たせない場合、旧保証と閉鎖条件を保ち、この限定移行は保留する。[候補入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)に必要なG01〜04、[候補のP+／P0／PΔ受入](BEST_PRACTICE_RELEASE_AP05_PK01_PK04_CANDIDATE_ACCEPTANCE_DESIGN.md)、B-03／UN62、AP06の最終検証・版・公開は後続の別判断。ユーザーのレビューを後日にすることは、いずれの承認の代用にもならない。

## 3 承認後の経過と現時点の停止

- 開発用合成対照と対象テストの実行は承認済み。対象テスト2件の結果は[開発用owner登録対照の結果](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_OWNER_REGISTRATION_CONTRAST_RESULT.md)に記録した。そこで確認したのはowner関数の挙動までで、候補配布物や通常adapterでの保証回復は未確認。
- 外部影響確認の段階1について、匿名メタ情報だけで対象を指定する範囲は承認済み。最初の回答は「不明」、その後の回答は「資料なし」。今回提示できる対象資料はないものとして記録する。[段階1の様式](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_EXTERNAL_USAGE_STAGE1_MATERIAL_SCOPE_DESIGN.md)の資料・対応参照は未指定のため、段階1で停止し、段階2〜4・閲覧の個別承認審査には渡さない。資料が他に存在しないことや「外部利用なし」「影響なし」を確認したわけではない。外部利用はUnknownのまま。
- 2026-11-21、ユーザーがED06の処遇を回復先行案とすることを承認した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§3）。処遇の確定は3対照が揃った後の個別再審査で行い、保証回復の認定、G02充足、AP02実装、候補検証、旧試験切替、閲覧、公開の承認ではない。
- 2026-11-21、ユーザーがED01・ED03・ED04・ED05・ED07の処遇を回復先行案、ED02の処遇を非提供案とすることを承認した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§3）。回復先行の5件は各受入条件の証拠が揃った後、ED02は通常経路との分離の説明・責務先・外部説明・将来の回復条件が揃った後の個別再審査で確定する。いずれも保証回復や保証低下の受容の認定、G02充足、AP02実装、候補検証、旧試験切替、公開の承認ではない。
- 2026-11-21、ユーザーが、旧試験（旧PK01／03・FX05／06、旧時刻／取消の検査、ACK-36などAP02の撤去で候補と同じ成果物では両立しない旧assertion）を、当時の版と依存を固定した独立の経路で動かすことを承認した（[ED06のAP02差分の受渡し](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_AP02_PATCH_REVIEW_HANDOFF.md)§2・[AP02撤去範囲の基準](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)§3）。固定する旧版は`32a24ae`（tree `60cfcda`）、依存は同revisionの`package-lock.json`を`npm ci`で再現、Nodeは24.18.0、場所はこのMacの別worktree、時期はAP02の承認前とすることを2026-11-21にユーザーが承認し、同日に実行した。結果は、build成功、対象の旧試験7ファイル145件がすべて成功（ACK-34／35／36を含むprivate-composition-ack 37件、SA-25／26を含むsource-status-binding 26件、ND-30を含むnative-session-composition 30件、CR04を含む旧receipt 5件、時刻引渡し6件、観測UTC 16件、pin済み投影25件）。旧PK01／FX05のpackage-canonical-budgetと、旧PK03／FX06を含むpackage-http-classificationもexit 0（offline pack 441ファイル）。旧試験・期待値・fixtureは変更していない。実行記録は`/Volumes/HD/ServiceNow-MCP-old-route/32a24ae-20261121/`（MANIFEST、各log、vitest.json）にある。ただしこの実行は[PK01承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_LEGACY_PK01_ISOLATED_REPRO_APPROVAL.md)のH02〜H05（閉じた領域・終了観測・時間枠・保全）を定めずに行った**参考の記録**で、定めた後に再実行する。旧版での記録であり、候補の証拠や保証回復ではない。旧試験の中身・期待値は変えず、削除・skip・反転しない。AP02実装、AP05候補検証、AP05旧試験切替、旧保証を候補で提供しない判断（保証低下の受容）、公開の承認ではない。
- 2026-11-21、ユーザーが次を承認した。①上記の実行を参考の記録とし、H02〜H05を定めて再実行する。②AP02の差分は候補用のbranch（worktree）に入れ、mainは変えない。③AP02の実装は段階に分け、まずED06の撤去単位（S03・S05・S07のうち旧時刻継続の切断）だけとする。候補用branchへの適用は①の再実行の後。④ED06の差分で候補から失われる旧時刻の引渡し・取消（U2：AP01のNS06）と旧fake I/Oの同梱（U3：PK01／FX05）を非提供案とする。U2・U3の処遇の確定には、通常経路との分離の説明・責務先・外部説明・将来の回復条件が要り、いずれも未記入。保証低下の受容、他の撤去単位、AP05候補検証、旧試験の切替、mainへのmerge、公開の承認ではない。
- 2026-11-21、ユーザーがH02〜H05（Docker、専用のPID名前空間と外側のobserver、段階別の時間枠、HDDでの保全）と、イメージ・依存のダウンロード、共有cacheの削除を承認した。H02〜H05を定めた正式な再実行（2026-11-21、[PK01承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_LEGACY_PK01_ISOLATED_REPRO_APPROVAL.md)§4）では、build成功、対象の旧試験7ファイル145件がすべて成功し、旧PK01（package-canonical-budget）と旧PK03を含むpackage-http-classificationもexit 0（offline pack 441ファイル）。各段階でstdout・stderrの終端と残存process 0を確認し、通常枠16分・cleanup予約5分の中で終わった。記録は`/Volumes/HD/ServiceNow-MCP-old-route/32a24ae-20261121-r2/`にある。旧版での記録であり、候補の証拠や保証回復ではない。これで①の再実行が済み、ED06の撤去単位を候補用branchに入れる前提が揃った。
- 2026-11-21、製品側の差分（`ED06-AP02-product-review.patch`）だけを、mainの`d70b4c6`から作った候補用branch `candidate/ed06-ap02-stage-a`に入れた（`7ea1102`）。当て先の2ファイルは`32a24ae`から変わっておらず、空白の検査を含めて当てられることを確かめた。当てた後のステージの差分は、元の差分ファイルとバイト単位で同じ（SHA-256 `068632231d52…`）。開発用fixtureの差分は入れていない。build・試験は行っておらず、このbranchではACK-36、旧時刻／取消のsession試験、PK01・PK03などの旧試験は失敗する見込み（旧試験は変更せず、固定旧版の経路で保持）。mainは変更していない。候補の指定、AP05候補検証、旧試験切替、mainへのmerge、Pushは未承認・未実施。差分2件はHDDの `/Volumes/HD/ServiceNow-MCP-ed06-ap02/patches/` にも複製した（[ED06差分審査](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_AP02_PATCH_REVIEW_HANDOFF.md)§1・§3）。
- 2026-11-21、ユーザーが次を承認した。候補の範囲は段階A（`7ea1102`）。G01はsourceの静的照合で先に行う。G03は候補の指定（commit・tree）、旧試験と同じNodeイメージと同commitのlock、検査器は2段（先にSL01〜SL04、続いて候補側の検査を別承認で実装）。G04は費目・上界設計の形で時間枠を示し、旧試験のH02〜H05の方式を広げ、保全はHDD。候補用branch（`7ea1102e1177ca1231cf06f5ed12b75391cc57d8`／tree `de86a758cc26067329a7215070440f89c6e506f9`）で、2026-11-21に型検査とlintを実行した。依存は同commitのlock（`32a24ae`と同一）から `npm ci --offline` で入れた。`npm run type-check`（`tsc --noEmit`、対象は `src`）はエラー0。`npm run lint`（`eslint src tests`）はエラー0・警告374件で、`32a24ae` の同じlintと警告の内容が一致し、増減はなかった。build（`dist` の生成）と試験は行っていない。記録は`/Volumes/HD/ServiceNow-MCP-ed06-ap02/static-checks-7ea1102/`にある。G01のED06の行のsourceでの照合結果は[G01照合表](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§5。G03・G04の値は未承認で、G01・G03・G04はいずれも未充足、SL01は起動0。
- 2026-11-21、ユーザーがG03・G04の段階Aの値を承認した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§5、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§6）。比較単位は種別・byte長・SHA-256・実行属性・linkの参照先を含むJSON Lines、上限は実測の約3倍、`B_obs` 15分、`R_cleanup` 5分（R1〜R7に配分）、`T0` は専用rootの作成より前。SL01〜SL04の実行と、候補側の検査の実装は未実施。
- 2026-11-21、ユーザーの指示でSL01〜SL04を実行した。2系列が停止し（r1：SL01の入口でイメージの照会が失敗、r2：SL03でDockerの共有フォルダの権限の見え方によるEACCES）、3系列目（r3）が全体24秒で成功した。tarballは437エントリ・621,113 byte、SHA-256 `505f4009b161…`。G01の配布層でも、旧fake I/Oの成果物と消した名前はなかった（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§6、[G01照合表](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§5）。tarballの名前と版は公開済みの1.16.2と同じだが中身は違い、公開しない。G03§2のSL01の入口条件（G01・G02の審査と許可）のうちG01・G02は未充足のままで、ユーザーがこの実行を段階Aの事前固定として承認した（AP05の候補検証の入場ではない）。候補側の検査と候補検証は未実施。
- 2026-11-21、ユーザーが候補側の検査の進め方を承認した。範囲は段階AのP+とP0（SL05〜SL17、SL20、SL21。SA・NDのSL18・SL19は除く）を先に、PΔは後で別に決める。ED06の負対照は、実装の前に方式の候補を静的に洗い出して比較表で決める。置き場所はmainの `tests/candidate/`（vitestの対象外、nodeで直接動かす）、依存はNodeの標準モジュールと `acorn`・`typescript`、実行はSL01〜SL04と同じDocker上の方式。最初の5slot（P0のSL16・SL17・SL20・SL21、P+のSL09）を実装した。静的なSL16・SL20・SL21は、合成パッケージを使った自己試験（`tests/candidate/selftest.mjs`）で、変異のない場合に合格し、変異manifestの27行（MT01〜MT10、MT33〜MT43、MT52〜MT56と、未解決の動的辺）でそれぞれ所定の理由で落ちることを確かめた。実行時のSL09・SL17は、候補に対してまだ実行していない。
- 2026-11-22、ユーザーがED06の処遇を回復先行案から非提供案へ変更することを承認した。候補で負対照（登録結合だけの欠失）を作る適格な方式が見つからず、[対照がない場合の処遇審査](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_NO_CONTROL_DISPOSITION_REVIEW_DESIGN.md)の案③（個別の非提供）を選んだ。非提供の対象は、旧synthetic経路の後段のPromise拒否の保証に限る。候補では結合が `resolveRelease` の中で同期的に行われ、失敗すると `resolveRelease` は拒否され、Permitは呼出し元に返らない（[G01照合表](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§5）。確定には、ED02・U2・U3と同じ4項目（通常経路から切り離せることの説明、責任の持ち主、外部向けの説明、将来の回復条件）が要り、いずれも未記入。補助の証拠として、P+の正対照（SL09）、近い通常の対照（別sourceのPermit・close後・失効後に取得へ進まないこと。残りのP+で実装）、PΔのguard位置、Hの旧Promise拒否、開発側のprototypeのno-opを使う。
- 2026-11-22、ユーザーが非提供案のED02・ED06・U2・U3の4項目の方針を承認した。項目1（切り離しの説明）は、ED06・U2・U3を段階Aの候補検証の結果で、ED02を次の段階（S01・S06）の候補検証で書く。項目2の責任の持ち主は、役割を書き分けたうえで人としてはユーザー。項目3は公開するときにCHANGELOGとREADMEに書き（文案は[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5）、版の番号はAP06で決める。項目4は、外部利用が分かったら審査を開き直し、旧friendは戻さず通常経路の上で同等の保証を審査する（期限なし）。公開済みのリリースのソース（タグ v1.15.1、v1.16.0、v1.16.1、v1.16.2）には、SAの取得口 `takeStatusAcceptanceProbe`、`synthetic_io`、`review-composition-fake-io` のどれも入っていない。外部から触れた可能性があるのは、開発branchのファイルを誤って含み非推奨にした1.16.1のtarballだけで、それも `exports` の指定がないために内部のパスを直接importした場合に限る。外部利用の実態はUnknownのまま。
- 2026-11-22、残りのP+（SL05〜SL08、SL10〜SL15）を `tests/candidate/` に実装した。既存の梱包検査のcompiled fixtureの内容を移したもの（SL05〜SL08、SL11）と、新しく書いたもの（SL10、SL12）、main側の既存のsmoke fixtureを候補の `dist` に向けて一時ディレクトリから動かすもの（SL13〜SL15）がある。展開した配布物そのものには書き込まない。近い通常の対照として、別のsessionのPermitでmetadataに進めないこと（SL09）、close後（SL09）、stop後（SL12）を入れた。SL10のC07-Bの検査は、SL17と同じく段階Aでは範囲外として記録する。自己試験は、必須ファイルの欠落の行（MT12、MT44、MT45、MT49〜MT51）を加えて37件すべて期待どおり。実行時の判定は、候補に対してまだ実行していない。
- 2026-11-22、ユーザーの承認で、P+（SL05〜SL15）とP0（SL16・SL17・SL20・SL21）を段階Aの事前実行として動かした（G01・G02は未充足のままで、AP05の候補検証の入場ではない）。r3の固定物を引き継ぐ新しい系列で、展開物に本番用の依存を加えた作業用の複製を、読取り専用で検査器に渡した。最初の系列p1は、P+の11本が合格した後、SL16が検査器の側の誤り（rootに加えた依存のCommonJSのファイルまでESMとして解析した）で止まった。ユーザーの承認で検査器を直し（`1a8e838`）、新しい系列p2で15本すべて合格した。ED06の正対照（SL09）と、別のsessionのPermitの拒否、実行中の要求を止める確認（SL12）も期待どおりだった（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§7、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§9）。ユーザーによるG04の照会、PΔ、ED06・U2・U3の項目1は未了。
- 2026-11-22、ユーザーが段階AのPΔの進め方を承認した。範囲は先に33行（MT01〜MT10、MT12、MT32〜MT45、MT49〜MT56）で、実行時の書き換えの4行（MT11、MT46〜MT48）は位置を固定してから別に承認する。期待した理由は、行ごとに事前に固定した許容一覧で判定する（33行とも空）。変異は生成スクリプト `tests/candidate/mutate.mjs`（`f933326`）で作り、対象が1か所に決まらない行は開始しない。時間枠は各行1分（SL13の3行は2分）、`B_obs` 45分、`R_cleanup` 5分。行ごとの複製は判定の後に消す。位置づけは段階Aの事前実行（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§6、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§10）。PΔの実行は未実施。
- 2026-11-22、ユーザーの指示で、PΔの先の33行を系列pd1として動かした。検査器は `fbaed8a` で固定し、元の候補はp2の作業用の複製。33行すべてで、検査器が `fail` と期待した理由1つだけを返し、意図した失敗を検出した。変わったのは各行の対象1つだけで、行ごとの複製は判定の後に消した。全体520秒、各行は上限の中（最長36.0秒）。別のコンテナでの数え上げでも、33行とも理由は期待した1つだけで、異常のあった段は0（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§8、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§11、[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§7）。残りの4行、ユーザーによるG04の照会、ED06・U2・U3の項目1は未了。
- 2026-11-22、ユーザーがPΔの残りの4行（MT11、MT46〜MT48）の進め方を承認した。4行を1つの系列で表の順に動かし、どれも狭い変更とする（MT11は `synthetic_io` だけを許可するキーに加える、MT46は通常のstopの失効を1行消す、MT47はcloseの `core` の返却を消す、MT48は `startedAt` を1時間前にする）。判定は先の33行と同じで、期待した理由が出ないかほかの理由が出たら止めて報告し、結果を見てから許容一覧を決めることはしない。時間枠は各行1分、`B_obs` 10分、`R_cleanup` 5分。生成スクリプトに4行を加えた（`261f0b0`。[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§8、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§12）。実行は未実施。
- 2026-11-22、ユーザーの指示でPΔの残りの4行を系列pd2として動かした。MT11は検出したが、MT46はSL12が `pass` を返して検出できず、その場で止めた。SL12は、stopの後の失効を、session自身の停止の確認やcloseでの失効でも満たされる形でしか見ていなかった。ユーザーの承認で、SL12にstopの直後・closeの前のownerの状態の確認を加え（`35356d7`）、新しい検査器でP+とP0（系列p4。直前の系列p3は入口のイメージの照会で停止）、PΔの33行（pd3）と4行（pd4）を動かし直した。15本すべて合格し、37行すべてで期待した理由1つだけを返して意図した失敗を検出した。p2・pd1の結果は古い検査器のもので持ち越さない（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§9、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§13、[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§9）。ユーザーによるG04の照会（p4・pd3・pd4）、SL22、ED06・U2・U3の項目1は未了。
- 2026-11-22、ユーザーが、段階AではSL22を動かさない案を承認した。SL22は1つの系列の最後に置く枠で、段階Aは4つの系列（r3・p4・pd3・pd4）に分かれているため、今動かしてもその系列の最後の照合にはならず、R7の最終判定も出せない。SL22は、G01・G02を満たした後のAP05の候補検証で、SL01〜SL22を1つの系列で通すときに動かす。段階Aの各系列の終わりの読み直しと片付けは、SL22の代わりとしない。作業用の複製などの片付けは別の課題として残す（[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§14、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§9）。残るのは、ユーザーによるG04の照会（p4・pd3・pd4）と、ED06・U2・U3の項目1。
- 2026-11-22、ユーザーがG04の照会の進め方を承認した。p4・pd3・pd4の各系列で `SHA256SUMS` を照合し、`count.json` の要約を読み、結果を見る前に固定した7つ（p4のSL12、pd4の4行、pd3のMT01とMT56）を原記録と突き合わせる。3系列の `SHA256SUMS` には、もう存在しない一時ファイル `./SHA256SUMS.tmp` の行が1行ずつあり、照合ではその1行を既知とする。照会は未実施（[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§15）。
- 2026-11-22、ユーザーがG04の照会（p4・pd3・pd4）を承認した進め方で行い、合格と判断した。ハッシュの照合では既知の `./SHA256SUMS.tmp` の3行だけが出て、`count.json` の要約は記録どおりで、抜き取りの7つも原記録と一致した（[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§13・§15、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§9）。G04は、SL22を段階Aでは動かさないため未充足のまま。残るのは、ED06・U2・U3の項目1。
- 2026-11-22、ユーザーがED06・U2・U3の項目1の書き方を承認した。項目1（通常経路から切り離せることの説明）のうち、ED06・U2・U3の3件は、段階Aの事前実行の結果（系列p4・pd3・pd4。2026-11-22にユーザーの照会で合格、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§13）で書く。説明には、事前実行に基づくことを明記する。処遇の確定（個別再審査）は、G01・G02を満たした後のAP05の候補検証の結果で行う。書く前に、各件の証拠の行（ED06の5つ、U2のP01〜P04とN01〜N03、U3のP01〜P03とN01〜N04）とslot・PΔの行の対応を、slot表・試験分離の文書・検査器の定義だけから決め、ユーザーの承認を受ける。結果を見てから対応を選ぶことはしない。（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5）。対応表と記入は未実施。
- 2026-11-22、ユーザーが項目1の証拠の対応表（定義どおりの案）を承認し、ED06・U2・U3の項目1を段階Aの事前実行の結果で記入した（ED06は[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5、U2は[NS06](BEST_PRACTICE_RELEASE_AP01_NS06_TIME_HANDOFF_GUARANTEE_REVIEW.md)§8、U3は[PK01／FX05の試験分離](BEST_PRACTICE_RELEASE_AP05_PK01_FX05_VERIFICATION_SPLIT_DESIGN.md)§6）。対応したslotはすべて合格、PΔの行はすべて検出。NS06の項目1の欄のN03のslotを、定義どおりSL11・SL12に改めた。処遇の確定（個別再審査）は、G01・G02を満たした後のAP05の候補検証の結果で行う。
- 2026-11-22、ED06の項目1のレビューで、近い通常の対照の定義（別sourceのPermit・close後・失効後に取得へ進まない）のうち、失効後の条件をSL09が別に確かめていないことが分かった。[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5の表に、失効後は段階Aでは未確認と書き、closeの確認で代えず、AP05の候補検証までに確かめ方を決める残りとした。
- 2026-11-22、前の項目の訂正。失効後の条件は、SL12の検査器が確かめていた（通常のstopによる失効の後、同じPermitで `listMetadata` が `resolved` にならず、要求の数が増えないこと）。p4で合格、通常のstopの失効を消すMT46はpd4で検出済み。ユーザーの承認で、近い通常の対照の対応に失効後の条件としてSL12を加え、[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5の「段階Aでは未確認」と「残り」の記述を改めた。近い通常の対照の3つの条件は、段階Aですべて確かめられている。
- 2026-11-22、ユーザーがED02の項目1の進め方を承認した。先にSL18の検査器とSAの変異の9行を作り（`af2f545`、[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§10）、続けてSAだけを撤去した次の段階の候補を作る。NDの部分（ED03、回復先行案）は撤去しない。自己試験は72件すべて期待どおり。MT29は、配布物にない旧wrapperから再exportするので、許容一覧に `required_session_load_failed` を入れた（動かす前に決めたもの、未承認）。段階Aの候補に対するSL18の確認は未実行。
- 2026-11-22、ユーザーが、MT29の許容一覧（`required_session_load_failed` だけ）と、段階Aの候補に対するSL18の確認（SL18だけの系列、`W_i` 1分・`B_obs` 10分・`R_cleanup` 5分、期待する理由は動かす前に決めた5つ）を承認した（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§10、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§16）。Nodeイメージは、許可を得て同じdigestで再取得した。系列は未実行。
- 2026-11-22、系列s18で、段階Aの候補に対してSL18だけを動かした（検査器 `8a00460`）。SL18は、動かす前に決めた5つの理由ちょうどで不合格になり、実際の候補でSAの残りを見分けられることを確かめた。入口の照合・判定の前後の属性・終わりの読み直しはすべて一致、残ったコンテナは0、全体は6.5秒。記録はHDDの `20261122-s18/` で、`SHA256SUMS` に一時ファイルの行はない（[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§16）。ユーザーによる照会は未実施。
- 2026-11-22、ユーザーがSAの撤去の範囲として案Bを承認した。新しいbranch `candidate/ed02-ap02-stage-b` に、`7ea1102` の上のcommit `e34bfd1` として、SAの取得口・slot・登録・runner・SA専用の偽の入力の固定・SAの型と、旧wrapperのソースを消した。NDの経路と共有の `#probeStatusAcceptance` は残し、その中のSAの分岐は休眠したまま残る（NDの段階で整理する）。`tsc --noEmit` は通った。旧試験は変えない（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5、[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§10）。候補のpin・時間枠・事前実行は未承認。
- 2026-11-22、ユーザーが次の段階（SAだけの撤去）の候補のpinと時間枠を承認した。pinは段階Aと同じ形ですべて新しく行い（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§11）、検査器は段階 `B` を加えた `041c29d`。系列は段階Aと同じく、r系列（SL01〜04、`B_obs` 15分）、p系列（SL08・SL18、10分）、pd系列（SAの9行、15分）に分け、期待する結果を動かす前に決めた（[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§17）。系列は未実行。
- 2026-11-22、次の段階の候補 `e34bfd1` のr系列（SL01〜SL04）を動かした。Nodeイメージは、許可を得て同じdigestで再取得した（「No such image」は3回目）。期待どおりで、tarballのSHA-256を `9cdb73a65f22…`（437エントリ、619,928 byte）に固定した。本番用の依存のmanifestは段階Aと同じ値。全体30.0秒、残ったコンテナは0。記録はHDDの `candidate-e34bfd1/20261122-r1/`（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§11、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§17）。ユーザーによる照会は未実施。
- 2026-11-22、ユーザーが系列s18（段階Aの候補に対するSL18の確認）とr1（次の段階のSL01〜SL04）の記録を、§15の形をすべて、1回に続けて照会し、どちらも合格と判断した。どちらもハッシュの照合で表示はなく、`count.json` の要約と原記録が一致し、r1のtarballのSHA-256は実物から計算し直して記録と一致した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§10・§11、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§16・§17）。次はp系列（SL08・SL18）。
- 2026-11-22、次の段階の候補 `e34bfd1` のp系列（SL08・SL18、段階 `B`、検査器 `041c29d`）を動かした。どちらも `pass` で、SAの部品が実際の候補から消えたことをSL18で確かめた。全体6.9秒、残ったコンテナは0、記録はHDDの `candidate-e34bfd1/20261122-p1/`（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§12、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§17）。Nodeイメージは4回目の「No such image」で、許可を得て再取得し、ローカルのtagを付けた。p系列の照会は未実施。
- 2026-11-22、Nodeイメージ（digest `sha256:af01d58b…`）は、digestを指定した照会が「No such image」になることが4回あった（段階Aのp2の前、s18の前、次の段階のr1の前、p1の前）。どの回も、ユーザーの許可を得て同じdigestで `pull` すると「up to date」で、digestの一致を確かめてから使った。p1の前に付けたローカルのtag `ap05-node:24.18.0-slim-af01d58b` も、p1の後にtagごと消えていたため、「tagのないイメージが自動で片付けられている」という推測は外れた。ほかのtag付きのイメージは残っており、原因は確かめていない。ユーザーの承認で、今の段階は今までどおり系列の直前に照会し、なければ許可を得て取得する。原因の調査は、VM・監視・telemetryの調査の保留と並べて後で判断する。残り：本番のAP05の候補検証の前に、原因を調べるか、イメージをHDDに保存して戻す形を用意するかを決める（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§13）。
- 2026-11-22、前の項目の補足。Nodeイメージの照会の失敗は、取得し直した4回のほかに、段階Aのr1とp3で入口の照会が一時的に失敗したことがあり（p3は取得し直さずに直った）、計6回だった。取得し直した回と、取得し直さずに直った回があり、イメージが本当になくなっていたのかも、両者が同じ原因かどうかも確かめていない（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§13）。
- 2026-11-22、ユーザーが系列p1（次の段階のSL08・SL18）の記録を照会し、合格と判断した。範囲は§15の形をすべてに、r1との入口の照合の確かめを加えた。ハッシュの照合で表示はなく、3つの記録の判定・段階が一致し、入口の照合の値はr1の記録と一致した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§12、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§17）。次はpd系列（SAの9行）。
- 2026-11-22、次の段階のpd系列（pd1）を動かした。MT13〜MT23の7行は期待した理由だけで検出したが、MT24の判定が1分の枠を超えて止まった（MT29は未実行）。外付けHDDの読み取りが毎秒約100KBまで落ちていた。停止の後の数え上げのコンテナも時間切れになり、スクリプトが例外で終わって封印が作られなかった。ユーザーの承認で、系列の後に `seal-after.py`・`seal-after2.py` で補い、止まった系列でも数えられる `count-v2.mjs` で `count.json` を作り、封印を177ファイルで作り直した（既存のファイルは不変）。r・p・pdの系列のスクリプトは、封印を先にする・数え上げの失敗で落ちない・`--pull never` に直し、pd系列の数え上げは `count-v2.mjs` を使う。pd1の7行は持ち越さず、HDDの速さが戻ってからpd2で9行を動かし直す（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§12・§13、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§17）。pd1の照会は未実施。
- 2026-11-22、ユーザーが系列pd1（止まった系列）の記録を照会し、合格と判断した。範囲は§15の形をすべてに、後からの封印の確かめを加えた。ハッシュの照合で表示はなく（177ファイル）、`count-v2.mjs` の数え方（7行が判定済み、MT24が止まった行、MT29が始めなかった行）は原記録と合い、後からの封印の経緯も記録と合った（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§12、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§17）。次は、HDDの速さを確かめてからpd2。
- 2026-11-22、HDDの読み取り（毎秒15.3MB）とコンテナの起動（0.38秒・0.15秒）を、測る前に決めた基準で確かめてから、pd系列をpd2として動かし直した。SAの9行すべてで意図した失敗を検出した（MT29は許容一覧の理由を含む）。全体35.4秒、残ったコンテナは0、終わりの読み直しは一致、`count.json` は `expected: true`、封印は199ファイル。これで、次の段階の事前実行（r系列・p系列・pd系列）がそろった（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§12、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§17）。pd2の照会は未実施。照会の後、ED02の項目1の対応表の承認に進む。
- 2026-11-22、ユーザーが系列pd2の記録を照会し、合格と判断した。範囲は§15の形をすべてに、入口と行の表の確かめを加えた。ハッシュの照合で表示はなく（199ファイル）、9行とも3つの記録の判定・理由・段階が一致し、許容一覧の外の理由はなく、元の複製はp1と一致し、許容一覧は承認どおりだった（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§12、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§17）。次の段階の事前実行のすべての系列の照会が済んだ。次は、ED02の項目1の対応表。
- 2026-11-22、ユーザーがED02の項目1の対応表を承認し、記入した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5）。証拠は、SAの専用経路がないこと（e34bfd1のp1のSL18が合格、pd2でSAの9行を検出）と、通常のfactory・close・lifecycle（e34bfd1のp1のSL08が合格）。対照として、撤去の前の段階Aの候補ではSL18が5つの理由で不合格（s18）。SL18の対象外の `pinStatusProbeFake` とSA専用の型は、候補のcommitの差分で消えたことを確かめた（静的な確認）。処遇の確定は、AP05の候補検証の後の個別再審査で行う。これで、非提供案の4件（ED02・ED06・U2・U3）の項目1がすべて記入された。
- 2026-11-22、ユーザーの承認で、G01のED02の行を、次の段階の候補 `e34bfd1` でsourceの静的照合により確かめた（[G01照合表](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§6）。切る辺（SAの取得口、slot、登録の代入、runner、`pinStatusProbeFake`・SAの型、旧wrapper）はすべて消え、残す辺（通常のconstructor・factory・close、`claimStatusBinding`、NDの部品と共有の `#probeStatusAcceptance`）はすべて残る。配布層と動的な辺は、事前実行の記録（r1・p1・pd2）を参照した。旧wrapperと旧試験は固定版の経路に残る。G01は、ED01・03・04・05・07の行が残り、未充足。
- 2026-11-22、ユーザーがAP02の残りの段階の計画を承認した。回復先行案の5件の回復の受入れの文書を読み直し、回復はH（旧試験、固定版の経路で保つ）・P+・P0の3つの層の証拠で確かめる設計で、撤去の段階の中でP+とP0をそろえることが回復の確かめになると確かめた。順序は、NDの段階（ED03。共有の `#probeStatusAcceptance` の整理を含む）を先に、S02の段階（ED01・04・05・07。C07-Bの入口の拒否の実装を含む）を後にする。NDの段階の最初の作業は、SL19の検査器とNDの変異の10行。S02の段階に要る新しい検査（S02の辺の不在、拒否の後の同じsessionの会計）は、NDの段階の後に設計する（[AP02の撤去範囲](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)§5）。
- 2026-11-22、NDの段階の最初の作業として、ユーザーが承認した範囲（SL18と同じ形に、native driverの専用辺を加えたもの）で、SL19の検査器とNDの変異の10行を実装した（`1d18fa8`、[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§11）。10行とも許容一覧は空。自己試験は90件すべて期待どおり。SAだけの段階の候補 `e34bfd1` で期待する7つの理由を、動かす前に決めた。その確認の実行は未承認。
- 2026-11-22、ユーザーが、SAだけの段階の候補 `e34bfd1` に対するSL19の確認を承認した（SL19だけの系列、段階 `B`、検査器 `1d18fa8`、`W_i` 1分・`B_obs` 10分・`R_cleanup` 5分、期待する理由は動かす前に決めた7つ。[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§18）。系列は未実行。
- 2026-11-23、系列s19で、SAだけの段階の候補 `e34bfd1` に対してSL19だけを動かした（検査器 `1d18fa8`、段階 `B`）。HDDの読み取り（毎秒7.69MB）とコンテナの起動（2.59秒・0.15秒）は基準を満たした。SL19は、動かす前に決めた7つの理由ちょうどで不合格になり、実際の候補でNDの残りを見分けることを確かめた。入口・判定の前後・終わりの読み直しはすべて一致、残ったコンテナは0、全体は5.0秒、封印は30ファイル（[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§18、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§14）。照会は未実施。
- 2026-11-23、ユーザーが系列s19の記録を§15の形で照会し、合格と判断した。ハッシュの照合で表示はなく（30ファイル）、3つの記録の判定・7つの理由・段階 `B` が一致した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§14、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§18）。次は、NDの撤去の範囲の決定。
- 2026-11-23、ユーザーが、NDの撤去の範囲として、ND旧rootを丸ごと削除する案1を承認した（比較した3案と理由は[AP02の範囲基準](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)§5）。同日、候補用branch `candidate/ed03-ap02-stage-c` の `773c3bd`（tree `041c61d24c059a15fa2ed36ea938d66e744dd82e`、`e34bfd1` の上）に入れた。`tsc --noEmit` は通る。この候補には検査をまだ実行しておらず、系列の承認が要る。mainは変えていない。
- 2026-11-23、ユーザーが、段階の引数の扱いとして、`C`（段階 `B` に加えてS01・S06のND側を撤去、S02は残す）を加え、SL10とSL17は `C` を拒否する案1を承認した。同日 `1f90886` で実装し、自己確認の50件すべてが合格した（[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§19）。
- 2026-11-23、ユーザーが、NDの段階の候補 `773c3bd` のpin（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§15）と、r・p・pdの系列の時間枠と期待する結果（[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§20）を承認した。p系列はSL08・SL09・SL18・SL19（段階 `C`）がすべて `pass`、pd系列はNDの10行がそれぞれ期待した1つの理由ちょうどで `fail`（許容一覧は空）を期待する。
- 2026-11-23、NDの段階の候補 `773c3bd` のr系列（SL01〜SL04）を系列 `candidate-773c3bd/20261123-r1` として動かし、期待どおりだった（全体19.3秒、tarballのSHA-256は `b61ac949a4c54d8cf96ecc82adea62e9b8772f608ec6f02d62af8acba85caaf1`）。Nodeイメージは、ユーザーの許可を得て同じdigestで取得し直してから使った（「up to date」）。同日、ユーザーがこの記録を照会し、合格と判断した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§15）。
- 2026-11-23、NDの段階の候補 `773c3bd` のp系列を系列 `candidate-773c3bd/20261123-p1` として動かし、SL08・SL09・SL18・SL19が段階 `C` ですべて `pass`（理由なし）で、期待どおりだった。入場の確認は、1回目にHDDの読み取りが基準を下回ったため動かさず、ユーザーの指示で確かめ直して基準を満たしてから動かした。同日、ユーザーがこの記録を照会し、合格と判断した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§15）。
- 2026-11-23、NDの段階の候補 `773c3bd` のpd系列を系列 `candidate-773c3bd/20261123-pd1` として動かし、NDの10行すべてで、SL19が段階 `C` で期待した1つの理由ちょうどで `fail` になり、期待どおりだった（全体27.3秒）。入場の確認は、1回目にHDDの読み取りが基準を下回ったため動かさず、ユーザーの指示で確かめ直して基準を満たしてから動かした。同日、ユーザーがこの記録を照会し、合格と判断した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§15、[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§11）。これで、NDの段階で承認した3つの系列はすべて終わった。
- 2026-11-23、ユーザーが、ED03の項目1として、受入れの条件（H・P+・P0・PΔ）と、NDの段階の事前実行などの証拠の対応表を承認した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6）。K01と、wrapperと配布層の2か所は部分的。同じslotの再取得の同期拒否は候補では回復しておらず、処遇は個別再審査で決める。
- 2026-11-23、ユーザーが、ED03のG01の行を確かめる照合の範囲を承認し、その範囲で `e34bfd1` と `773c3bd` のsourceを照合した。切る辺C1〜C6はすべて0になり、残す辺R1〜R4は残った。配布層と動的な辺は事前実行の記録で確かめ、Hの旧試験が固定版の経路に残ることも読んで確かめた（[G01](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)§7）。G01は、ED01・04・05・07の行が残る。
- 2026-11-23、ユーザーが、ED03の処遇を回復先行案から非提供案へ変更することを承認した。候補で同じslotの再取得の同期拒否を受ける回復先が、必ずthrowする取得口を残す形しかなく、AP02-S06とSL19に反するため。ED02（SA-26）と同じ形で、対象は旧ND friendの取得から専用driverへの経路と再取得拒否の保証に限る。項目2〜4と外部向けの文案の1行を記入した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§3・§5）。Hは固定版の経路で保持する。処遇の確定は個別再審査で行う。
- 2026-11-24、ユーザーが、非提供案3件の個別再審査を、1件ずつ（ED02、ED03、ED06の順）、段階 `full` の候補でのAP05候補検証で対応する枠が同じ結果になることを条件に確定する進め方を承認した。続けて、ED02の再審査票を承認した。部分的な点（K01の期限・取消・会計、wrapperの深い解決、ほかのmapの埋め込みsource）は受け入れ、保証低下（再取得の同期拒否を提供しないこと）を受け入れ、外部利用のUnknownは将来の回復条件で受ける。確定の条件は、段階 `full` でSL18とSL08が合格し、SAの9行がすべて検出されること（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§7）。
- 2026-11-24、ユーザーが、ED03の再審査票を承認した。部分的な点（K01の期限・取消・会計、wrapperの深い解決、ほかのmapの埋め込みsource、link時の失敗の直接の観測）は受け入れ、保証低下（再取得の同期拒否を提供しないこと）を受け入れ、外部利用のUnknownは将来の回復条件で受ける。確定の条件は、段階 `full` でSL19・SL08・SL09が合格し、NDの10行がすべて1つの理由ちょうどで検出されること（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§7）。
- 2026-11-24、ユーザーが、ED06の再審査票を承認した。項目1を認定し（失効後の対照をSL12に対応させた経緯と、SL17・SL12が段階Aだけで動いていることは受け入れる）、保証低下（後段のPromise拒否を提供しないこと）を受け入れ、AP04の結果差の受容は別の審査に残し、外部利用と外部資料（段階1）のUnknownは確定を止める条件にしない。確定の条件は、段階 `full` でSL09・SL17・SL12が合格し、MT11・MT32・MT46が検出されること（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§7）。これで非提供案の3件は、どれも条件付きで確定した。
- 2026-11-24、ユーザーが、S02の撤去の範囲として、S02とS07の残り（`#compositionKey`・`#compositionSource`・`#compositionRevoke`）を一緒に撤去し、段階 `full` の候補にする案Bを承認した。続けて、検査器の設計（新しいslot SL23、SL17の拒否の後の会計の確かめ、MT57〜MT66）を承認し、`7b0fce0` で実装した（自己試験は104件と50件ですべて合格、[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12）。MT66は、sessionを止める代わりに会計を無効にする作りにしたため、ユーザーの判断を待つ。候補への実行は未承認。
- 2026-11-24、`7b0fce0` のレビューで、SL23がsessionの宣言に残るclaimの宣言を見ていなかったこと（設計の抜け）などが分かり、ユーザーの指示で直した。理由 `s02_claim_declaration_present` と変異の行MT67を足し、sessionとsourceのclassがちょうど1つでなければ `required_session_missing` にした。自己試験は107件と51件ですべて合格。撤去の前の候補でのSL23の期待は10の理由になった（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12）。MT66の扱いは、引き続きユーザーの判断を待つ。
- 2026-11-24、ユーザーが、MT66の扱いとして、両方を別の行にする案3を承認した。MT66は文言どおり拒否の後にsessionを止める変異（SL17の最後の拒否のときだけ）で、許容一覧に `normal_session_failed` を入れ、会計を無効にする作りは新しいMT68（許容一覧は空）にした。群 `s02` は12行、自己試験は111件と51件ですべて合格（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12）。
- 2026-11-25、`daeeb59` のレビューで、SL17の判定が `run()` の拒否と確かめの本体の後続処理の順番に頼っていることが分かり、ユーザーの指示で、本体の完了も待ってから判定するように直した。SL17の合成stubの自己試験を4件足し、自己試験は111件と55件ですべて合格（直す前のSL17では4件のうち1件が不合格）。理由のコード、許容一覧、撤去の前の候補で期待する結果は変えていない（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12）。候補への実行は未承認。
- 2026-11-25、`dc63ff6` のレビューで、本体の待ちに上限がなく、本体が終わらないとSL17の判定が出なくなっていたことが分かり、ユーザーの指示で、5秒の上限を付けた（超えたら `normal_session_failed`）。本体が失敗する場合と終わらない場合の自己試験を2件足し、自己試験は111件と57件ですべて合格。理由のコード、許容一覧、撤去の前の候補で期待する結果は変えていない（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12）。候補への実行は未承認。
- 2026-11-25、`478846f` のレビューで、本体が終わらないときに `normal_session_failed` を出す部分を自己試験が守っていないことが分かり、ユーザーの指示で1件を足した（SL17は変えていない。自己試験は111件と58件ですべて合格）。あわせて、sessionの60秒の期限のため、sessionを止めずに本体が終わらなくなると、SL17の枠が1分なら判定が出ない見込みであることを記録した（枠は延ばさない。[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12）。候補への実行は未承認。
- 2026-11-25、`06ad2ac` のレビューで、SL17のC07-Bの引数の判定の一部を外しても自己試験が気づかないことが分かり、ユーザーが、引数の判定を1つずつ破る合成stubの自己試験を4件足す案1を承認した（SL17と変異の行は変えていない。自己試験は111件と62件ですべて合格）。これらを候補で破るPΔの行を足すかどうかは、S02の段階の候補を作る前に決める（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12）。候補への実行は未承認。
- 2026-11-25、ユーザーが、撤去の前の候補 `773c3bd` にSL23・SL17・SL10を段階 `full` で当てる系列 `candidate-773c3bd/20261125-s23` を承認した（検査器 `726b9b8`）。入口の確かめは、Nodeイメージの照会の失敗で2回とも満たさず、ユーザーが順番を変える案Aを承認した後の3回目で満たして動かした。3つとも、動かす前に決めた理由ちょうどで不合格になり、同日、ユーザーがこの記録を照会して合格と判断した（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§16、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§21）。撤去した候補での判定と、変異の12行は、まだ動かしていない。
- 2026-11-25、ユーザーが、SL17の判定を破る変異の行を足す案3を承認した（C07-Bの引数の4つ、拒否の理由、外側のProxyの6行。MT69〜MT74、許容一覧は空）。生成スクリプトと自己試験に実装し、群 `s02` は18行、自己試験は126件と62件ですべて合格した。検査は変えていないので、系列s23はやり直さない。候補ではまだ動かしていない（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12）。
- 2026-11-25、作業側が、`a1a2b9d` のレビューのときに、承認した系列の外で、`773c3bd` のr1の展開物に生成スクリプトの `plan`（場所を探すだけで、書き込みも判定もしない）を1回動かし、distの一部を読んだ。個別の承認なしに動かしたため、ユーザーの指示で記録した（段階Aでの `plan` の前例と、評価を決めていないことは、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§16）。結果はレビューの根拠に使っておらず、展開物の属性に変化はなかった。
- 2026-11-25、ユーザーが、S02の撤去の一覧（消すもの・加えるもの・残すもの）と、論点D1〜D5（どれも案1）を承認した（[AP02の範囲基準](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)§6）。D5により、生成スクリプトのMT19・MT20は、`static {}` のない候補では `static {}` を1つ足す。自己試験は147件と62件ですべて合格（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12）。実装は未承認。
- 2026-11-25、ユーザーが、S02の撤去の実装を承認した。候補用branch `candidate/s02-ap02-stage-full` の`9ad7d6d`（tree `4d035227bdbb6b7c057393d96ee7584264591221`）に、`773c3bd` の上に、一覧のとおり入れた。型検査・build・lint（エラー0）は通り、旧試験と候補での検査は動かしていない。mainの製品のsourceは変えていない（[AP02の範囲基準](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)§6）。系列のpin・時間枠・期待は未承認。
- 2026-11-25、ユーザーが、段階 `full` の候補 `9ad7d6d` の系列の案（r系列は新しくpinする、p系列は18本、pd系列は74行をpd1の37行とpd2の37行に分ける）と、期待する結果を承認した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§17、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§22）。npmの取得の許可、入口の確かめの順番、検査器の依存の扱いは、r系列を動かすときに別に確認する。SL04で見る名前は、`39a4616` のレビューで12に固定した（案1を承認）。まだ動かしていない。
- 2026-11-25、ユーザーの許可（npmの取得）と確認（入口の順番、検査器の依存）を得て、段階 `full` の候補のr系列を、系列 `candidate-9ad7d6d/20261125-r1` として動かした。期待どおりで、tarballのSHA-256は `4d2b3e5d…` に固定した。同日、ユーザーが記録を照会し、合格と判断した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§17、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§22）。検査と変異は、まだ動かしていない。
- 2026-11-25、段階 `full` の候補のp系列を、系列 `candidate-9ad7d6d/20261125-p1` として動かした。SL05〜SL21・SL23の18本が段階 `full` ですべて `pass` で、期待どおりだった。同日、ユーザーが記録を照会し、合格と判断した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§17、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§22、[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12）。変異の行は、まだ動かしていない。
- 2026-11-25、段階 `full` の候補のpd1系列を、系列 `candidate-9ad7d6d/20261125-pd1` として動かした。変異の37行（群 `sa`・`nd`・`s02`）すべてで意図した失敗を検出し、期待どおりだった（MT29とMT66は許容した理由を1つ伴った）。会計（ED04）の検査は、MT66・MT68で、壊れた会計を実際のsessionで見分けることを確かめた。同日、ユーザーが記録を照会し、合格と判断した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§17、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§22、[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12）。段階Aの37行は、まだ動かしていない。
- 2026-11-25、段階 `full` の候補のpd2系列を、系列 `candidate-9ad7d6d/20261125-pd2` として動かした。段階Aの37行を、すべて期待した1つの理由ちょうどで検出し、期待どおりだった（MT11・MT32・MT46を含む）。同日、ユーザーが記録を照会し、合格と判断した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§17、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§22、[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12）。これで、承認した4系列（r1・p1・pd1・pd2）はすべて終わった。事前実行なので、ED02・ED03・ED06の確定の条件（AP05候補検証で）を満たしたことにはならない。
- 2026-11-25、ユーザーが、ED01・04・05・07の項目1の進め方として、条件と証拠の対応と足りない検査を先に決めてから書く案Cを承認した。足りない点のうちa〜eはSL17、fの4つはSL12、hはSL23に足し、gは既定の期限と枠を変えずに作れる場合だけ足し、iはG01の照合で補う。書く順番はED04、ED05、ED01、ED07（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6）。検査の中身、実装、追加の系列は未承認。
- 2026-11-25、`99e1527` のレビューで、足りない点の表が条件を網羅していないことなどが分かり、ユーザーが直し方と、見つかった不足j〜nの扱いを承認した。j（class static・prototype）とk（未解決の動的な辺）はSL23、l（明示の `undefined` の後の通常の利用）とn（`mismatched`）はSL12に足し、m（途中のrollbackの解放）は部分的とする。callbackとC・G・Pには1つずつ変異の行を作り、newと転送の違いは自己試験で守る（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6）。検査の中身、実装、追加の系列は未承認。
- ED06の外部影響確認の段階1の再開条件は、許可された匿名メタ情報により、利用側の抜粋と旧版の実解決記録を同じ呼出し箇所・利用時点に結べること。外部照会・取得・本文閲覧を追加で許可したことにはならない。候補側の欠失対照・非介在観測も別に未充足のまま。

今回の更新は本MDの経過記録のみ。通常経路・旧試験／期待値、正式発行口・C実行入口／body起動閉鎖、全体受付無効、調査保留・閲覧0・起動0を維持する。この更新にあたり外部照会・閲覧、実装・故障注入・試験実行・梱包、設定変更・コミット・公開・Pushは行わない。
