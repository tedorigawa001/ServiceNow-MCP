# AP02：撤去対象と維持する通常経路の範囲基準

Version: release-ap02-removal-scope-baseline-draft-0.51 / Date: 2026-11-19。
Status: **対象範囲の設計基準。ED06の撤去単位（S03・S05・S07のうち旧時刻継続の切断）の実装を候補用branchで承認（2026-11-21。旧試験の正式な再実行の後、同日に候補用branch `candidate/ed06-ap02-stage-a`の`7ea1102`に入れた）。S01・S06のSA側の撤去も承認し、2026-11-22に候補用branch `candidate/ed02-ap02-stage-b` の `e34bfd1`（`7ea1102` の上）に入れた。mainは未変更。残りの段階の順序（NDを先に、S02を後に）を2026-11-22に承認した（§5）。S01・S06のND側の撤去の範囲（ND旧rootを丸ごと削除する案1）を2026-11-23に承認し、同日に候補用branch `candidate/ed03-ap02-stage-c` の `773c3bd`（`e34bfd1` の上）に入れた。この候補では、r系列・p系列・pd系列を2026-11-23に、系列s23（SL23・SL17・SL10、段階 `full`）を2026-11-25に承認して動かし、どれも期待どおりで、照会は合格（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§15・§16）。S02の撤去の範囲（S02とS07の残りを一緒に撤去し、段階 `full` の候補にする案B）は2026-11-24に、撤去の一覧（§6）は2026-11-25に承認した。S02の撤去の実装も同日に承認し、候補用branch `candidate/s02-ap02-stage-full` の `9ad7d6d`（`773c3bd` の上）に入れた。この候補の系列（r・p・pd1・pd2）の案は同日に承認し、r系列を動かして期待どおりで、照会は合格。p系列（SL05〜SL21・SL23の18本）も同日に動かして18本とも合格で、照会も合格。pd1系列（変異の37行）も同日に動かして37行すべてで検出し、照会も合格。pd2系列（段階Aの37行）も同日に動かして37行すべてで検出し、照会も合格（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§17、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§22）。旧試験の変更は未承認。2026-12-16に、4段の撤去の全部を、旧試験の切替と一緒に、mainに取り込んだ（`fe8039b`。[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§9）。上の「mainは未変更」と「旧試験の変更は未承認」は、書いた時点のことである。** 読取り基準HEADは`2837181`。[AP02／03親設計](BEST_PRACTICE_RELEASE_AP02_AP03_REMOVAL_COMPATIBILITY_DESIGN.md)のR01〜08、K01〜06と[入口7件の引渡し](BEST_PRACTICE_RELEASE_AP02_AP03_AP05_ENTRY_DECISION_HANDOFF.md)を、同revisionの定義／利用／停止・解放／成果物に結ぶ。AP03のC05-B＋C07-B、C02〜04の案P、C06の方針を前提とする。これらの採用記録は基準HEAD時点では未コミットで、当時の[C07比較設計](BEST_PRACTICE_RELEASE_AP03_C07_SOURCE_CONSTRUCTOR_ARGUMENT_DESIGN.md)・AP02／03親設計のD04は未選択だった。採用記録は `53eff59` でコミットされ、採用判断の根拠は[C05／C07採用記録 draft-0.4](BEST_PRACTICE_RELEASE_AP03_C05_C07_COMPATIBILITY_DECISION_DESIGN.md)と[C02〜04／06採用記録 draft-0.2](BEST_PRACTICE_RELEASE_AP03_C02_C04_C06_COMPATIBILITY_REVIEW.md)に置く。AP02-S02のC07-B、AP02-S03の案Pの記述は、その採用範囲の範囲設計として読む。具体patchの全到達辺・外部利用・実tarballは未確認で、閉包不在の証明ではない。

draft-0.51の記録：記録時のHEADは`fe8039b`。2026-12-16に、AP02の撤去をmainに取り込んだことを、Statusに足した。ほかの文と、§1〜§6は変えていない。

draft-0.50のレビュー修正：レビュー修正の基準HEADは`3959f8b`（修正時のHEADは`3959f8b`）。§6の実測の後の追記の限界を、G02§6の直しにそろえて「旧版でも失敗した229件（16ファイル）」とした。過去の記録は変えていない。

draft-0.49の決裁記録：記録時のHEADは`7299903`。2026-11-28、旧試験の失敗の実測の結果（G02§6）を、§6の「確かめていないこと」に追記した。過去の記録は変えていない。

draft-0.48の決裁記録：記録時のHEADは`2c5bb42`。2026-11-28、旧試験の失敗の実測の方針の承認（G02§6）を、§6の「確かめていないこと」に追記した。過去の記録は変えていない。

draft-0.47の決裁記録：記録時のHEADは`5a15685`。2026-11-26、段階 `full` の候補 `9ad7d6d` のpd8系列を動かし、ユーザーが照会を合格と判断したため、§5の追記の「足りない検査」の残りの行を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.46の決裁記録：記録時のHEADは`58c71de`。2026-11-26、段階 `full` の候補 `9ad7d6d` のpd7系列を動かし、ユーザーが照会を合格と判断したため、§5の追記の「足りない検査」の残りの行を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。pd8は、まだ動かしていない。

draft-0.45の決裁記録：記録時のHEADは`8ecd51d`。2026-11-26、段階 `full` の候補 `9ad7d6d` のp4系列を動かし、ユーザーが照会を合格と判断したため、§5の追記の「足りない検査」の残りの行を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。pd7・pd8は、まだ動かしていない。

draft-0.44の決裁記録：記録時のHEADは`7bc62ff`。2026-11-26、ユーザーが追加の系列の案（p4・pd7・pd8。おすすめ案、論点1〜4とも案A）を承認したため、§5の追記の「足りない検査」の残りの行に加えた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。どの系列も動かしていない。

draft-0.43のレビュー修正：レビュー修正の基準HEADは`1850515`（修正時のHEADは`1850515`）。`1850515` で加えたdraft-0.42の記録を「経過記録」としていたが、同じ実装の変異manifestの記録と、前の実装（`8921ad2`）の記録はどれも「決裁記録」のため、見出しを「決裁記録」に改めた。記録の文言、Status、§1〜§6は変更していない。

draft-0.42の決裁記録：記録時のHEADは`da3d571`。2026-11-26、ユーザーが不足ag・ajの検査器の設計を承認し、ユーザーの指示で実装したため、§5の追記の「足りない検査」の残りの行に加えた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.41の決裁記録：記録時のHEADは`810e34b`。2026-11-25、ユーザーがED07の項目1の判定表（おすすめ案。論点1は案イ、論点2〜4は案ア）を承認したため、§5の追記の「足りない検査」の残りの行を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.40の決裁記録：記録時のHEADは`7c3ee18`。2026-11-25、ユーザーがED01の項目1の判定表（おすすめ案。論点1は案イ、論点2は案ア）を承認したため、§5の追記の「足りない検査」の残りの行を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.39の決裁記録：記録時のHEADは`d75d85c`。2026-11-25、ユーザーがED05の項目1の判定表（おすすめ案。論点1は案イ、論点2・3は案ア）を承認したため、§5の追記の「足りない検査」の残りの行を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.38の決裁記録：記録時のHEADは`1ab3a07`。2026-11-25、ユーザーがED04の項目1の判定表（おすすめ案。論点1〜3はどれも案ア）を承認したため、§5の追記の「足りない検査」の残りの行を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.37の決裁記録：記録時のHEADは`8cc5b2b`。2026-11-25、段階 `full` の候補 `9ad7d6d` のpd6系列を動かし、ユーザーが照会を合格と判断したため、§5の追記の「足りない検査」の残りの行を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.36の決裁記録：記録時のHEADは`72ceb32`。2026-11-25、段階 `full` の候補 `9ad7d6d` のpd5系列を動かし、ユーザーがその記録を照会して合格と判断したため、§5の追記の「足りない検査」の残りの行を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.35の決裁記録：記録時のHEADは`c9a54b5`。2026-11-25、段階 `full` の候補 `9ad7d6d` のp3系列を動かし、ユーザーが照会を合格と判断したため、§5の追記の「足りない検査」の残りの行を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.34の決裁記録：記録時のHEADは`d330d7e`。2026-11-25、ユーザーが追加の系列の案（p3・pd5・pd6）を承認したため、§5の追記の「足りない検査」の残りの行に加えた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.33の決裁記録：記録時のHEADは`a1df2ae`。2026-11-25、ユーザーが不足o〜r・w・aa・abの検査の設計を承認し、実装したため、§5の追記の「足りない検査」の残りの行を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.32の決裁記録：記録時のHEADは`3005e44`。2026-11-25、ED01・04・05・07の項目1の案を書くときに見つかった不足o〜acの扱いをユーザーが承認したため、§5の追記の「足りない検査」の残りの行に加えた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.31の決裁記録：記録時のHEADは`a2da1a3`。2026-11-25、段階 `full` の候補 `9ad7d6d` の追加のpd4系列を動かし、ユーザーが照会を合格と判断したため、§5の追記の「足りない検査」の残りの行を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.30の決裁記録：記録時のHEADは`28d576a`。2026-11-25、段階 `full` の候補 `9ad7d6d` の追加のpd3系列を動かし、ユーザーがその記録を照会して合格と判断したため、§5の追記の「足りない検査」の残りの行を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.29の決裁記録：記録時のHEADは`c283e2e`。2026-11-25、段階 `full` の候補 `9ad7d6d` の追加のp2系列を動かし、ユーザーがその記録を照会して合格と判断したため、§5の追記の「足りない検査」の残りの行を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.28の決裁記録：記録時のHEADは`c9f96ad`。2026-11-25、ユーザーが追加の系列の案（p2・pd3・pd4、案2）を承認したため、§5の追記の「足りない検査」の残りの行に加えた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.27のレビュー修正：レビュー修正の基準HEADは`eb7b767`（修正時のHEADは`eb7b767`）。変異の行にMT105を足したため、§5の追記の「足りない検査」の残りの行の数を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.26の決裁記録：記録時のHEADは`c776d4a`。2026-11-25、ユーザーがED01・04・05・07の検査の設計を承認し、検査器を実装したため、§5の追記の「足りない検査」の残りの行を改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.25のレビュー修正：レビュー修正の基準HEADは`3c5c5e5`（修正時のHEADは`3c5c5e5`）。§5の追記の「足りない検査」の残りの行で、SL08に関わる点（G01で補う）と部分的とする点まで、SL12・SL17・SL23に足す点のように書いていたため改めた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.24のレビュー修正：レビュー修正の基準HEADは`99e1527`（修正時のHEADは`99e1527`）。§5の追記では、ED01・04・05・07の「足りない検査」がどれも済んだように読めたため、2026-11-25に分かった残りの不足と進め方への参照を1行加えた。Status、§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.23の決裁記録：記録時のHEADは`662783a`。2026-11-25、段階 `full` の候補のpd2系列を動かし、ユーザーがその記録を照会して合格と判断したため、Status、§5の表とその前の文、§5の追記のS02の行を改めた。§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.22の決裁記録：記録時のHEADは`7a4292c`。2026-11-25、段階 `full` の候補のpd1系列を動かし、ユーザーがその記録を照会して合格と判断したため、Status、§5の表、§5の追記の会計・S02の行を改めた。§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.21の決裁記録：記録時のHEADは`ecaf376`。2026-11-25、段階 `full` の候補のp系列を動かし、ユーザーがその記録を照会して合格と判断したため、Status、§5の表、§5の追記のS02の行を改めた。§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.20のレビュー修正：レビュー修正の基準HEADは`76f7e0b`（修正時のHEADは`76f7e0b`）。段階 `full` の候補の系列の承認とr系列の実行を、Status、§5の表、§5の追記のS02の行に反映した。§1〜§4、§6と、§5のほかの記述は変更していない。

draft-0.19のレビュー修正：レビュー修正の基準HEADは`fdce7d7`（修正時のHEADは`fdce7d7`）。§5の表の前の文を、系列が未実行のS02の段階を含む形に改め、§6のD5の後の「残る見込み」を確かめ済みに改め、mainとbuildの出力先の書き方を直した。Status、§1〜§4と、§5・§6のほかの記述は変更していない。

draft-0.18の決裁記録：記録時のHEADは`43cd35a`。2026-11-25、ユーザーがS02の撤去の実装を承認し、候補用branch `candidate/s02-ap02-stage-full` の `9ad7d6d` に入れたため、§5の「済んだ段階」の表、§5の追記のS02の行、§6の実装の項とStatusを改めた。§1〜§4は変更していない。

draft-0.17の決裁記録：記録時のHEADは`34ca453`。2026-11-25、ユーザーがS02の撤去の一覧と、論点D1〜D4（どれも案1）・D5（案1）を承認したため、§6を加え、StatusとS02の段階の撤去の範囲の行（§5の追記）を改めた。§1〜§4と、§5のほかの記述は変更していない。実装は未承認。

draft-0.16のレビュー修正：レビュー修正の基準HEADは`c61b822`（修正時のHEADは`c61b822`）。§5の追記が、拒否の後の会計の検査まで撤去の前の候補で見分けることを確かめたと書いていたため、2つの検査に分けて書いた。Status、§1〜§4と、§5のほかの記述は変更していない。

draft-0.15のレビュー修正：レビュー修正の基準HEADは`9587e38`（修正時のHEADは`9587e38`）。§5が、draft-0.14で改めたStatusと食い違っていたため、`773c3bd` での実行の行を改め、「済んだ段階」の表にNDの段階の行を足し、末尾に2026-11-25時点の追記を加えた。2026-11-22の計画の文と表は、当時の記録として残した。Status、§1〜§4は変更していない。

draft-0.14のレビュー修正：レビュー修正の基準HEADは`921cec3`（修正時のHEADは`921cec3`）。Statusが、`773c3bd` での系列の実行とS02の撤去の範囲の承認を反映していなかったため、改めた。本文は変更していない。

draft-0.13の決裁記録：記録時のHEADは`65e239c`。2026-11-23、ユーザーがED03の処遇を非提供案へ変更したため、§5の「残りのEDは、5件とも回復先行案」に時点と変更を書き足した。Status、§1〜§4と、§5のそのほかの記述は変更していない。

draft-0.12のレビュー修正：レビュー修正の基準HEADは`065f3bc`（修正時のHEADは`065f3bc`）。候補 `773c3bd` のレビューで、NDの撤去の後にbounded-readの中で休眠する、S02の範囲の部品が記録されていなかったため、§5のNDの段階の項に加えた。Status、§1〜§4は変更していない。

draft-0.11の決裁記録：記録時のHEADは`eb5db26`。2026-11-23、ユーザーがS01・S06のND側の撤去の範囲として、ND旧rootを丸ごと削除する案1を承認した。その実装（候補 `773c3bd`）を、Statusと§5に記録した。§1〜§4は変更していない。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`647a112`（修正時のHEADは`647a112`）。Statusの「他の単位の撤去・実装と旧試験の変更は未承認」が、S01・S06のSA側の撤去（2026-11-22、`e34bfd1`）と、残りの段階の順序の承認（§5）と食い違っていたため、Statusを改めた。§1〜§5は変更していない。

draft-0.9の決裁記録：記録時のHEADは`57c46d7`。2026-11-22、撤去の段階の経過と、ユーザーが承認した残りの段階の計画（NDを先に、S02を後に）を、§5として加えた。Status、§1〜§4は変更していない。

draft-0.8の決裁記録：記録時のHEADは`d70b4c6`。2026-11-21にED06の撤去単位の製品側の差分を候補用branch `candidate/ed06-ap02-stage-a`（`7ea1102`）に入れたことをStatusに記録した。撤去単位・維持する通常経路・停止条件は変更していない。

draft-0.7の決裁記録：記録時のHEADは`7e266d7`。2026-11-21のH02〜H05の承認と、同日の正式な再実行の結果を、Statusと§3の「旧試験の保持先」の箇条に記録した。撤去単位・維持する通常経路・停止条件は変更していない。

draft-0.6の決裁記録：記録時のHEADは`bd176cd`。2026-11-21、ユーザーがAP02の実装を段階に分け、まずED06の撤去単位を候補用branchに入れること（適用は旧試験の再実行後）を承認した。Statusを更新し、§3の「旧試験の保持先」の実行記録が参考の記録（H02〜H05未充足）であることを明記した。撤去単位・維持する通常経路・停止条件は変更していない。

draft-0.5の決裁記録：記録時のHEADは`ac19159`。2026-11-21に承認された独立経路の4項目と、同日の実行結果を§3の「旧試験の保持先」の箇条に記録した。撤去単位・維持する通常経路・停止条件は変更していない。

draft-0.4の決裁記録：記録時のHEADは`7a997f3`。2026-11-21のユーザーの承認（旧試験を当時の版と依存を固定した独立経路で動かすこと）を、§3の箇条に加えた。撤去単位・維持する通常経路・停止条件は変更していない。

draft-0.3のレビュー修正：レビュー修正の基準HEADは`a191bfd`（修正時のHEADは`a191bfd`）。採用記録（C05／C07採用記録draft-0.4、C02〜04／06採用記録draft-0.2）が `53eff59` でコミットされたため、Status行の「未コミット」「確定するまで採用済みの根拠として扱わない」を基準HEAD時点の記述に改め、採用判断の根拠を同コミットの両記録に置いた。これに伴い§4のローカル参照数を17とし、数の時点と内訳を更新した。引渡し文書と親設計にある本書への参照ラベルもdraft-0.3に更新した。撤去範囲・維持境界・S01〜07／K01〜04の内容は変更しない。

draft-0.2のレビュー修正：レビュー修正の基準HEADは`d30aebf`（修正時のHEADは`d30aebf`）。Status行でAP03の採用を「所与」としていたが、採用記録（C05／C07採用記録、C02〜04／C06レビュー）が未コミットで、コミット済みのC07比較設計・親設計D04は未選択のままだったため、「前提」と書き換えて採用記録の確定待ちであることを明記した。末尾に静的確認の記録を追加した。撤去範囲・維持境界・S01〜07／K01〜04の内容は変更しない。引渡し文書と親設計にある本書への参照（draft-0.1）は作業中の変更と重なるため、今回は更新していない。

正式発行口・C実行入口／body起動閉鎖、全体受付無効、通常経路未切替、Unknown・調査保留、元期限・既定並列度を維持する。今回の変更はMDのみ。実装・撤去・発行／claim消費・旧試験変更／再実行・build／pack・実接続・実通信・設定変更・公開・コミット・Pushは行わない。

## 1 撤去・分離する単位

「撤去」は候補本番の実行・型・配布の到達辺を切る意味。下記の旧source／試験を今削除する指示ではない。「保持」は候補でも元契約を残す意味。名前の一部や型だけで撤去対象を判定しない。

| ID／親範囲 | 本番から切るもの | 同時に残すもの・境界 |
|---|---|---|
| AP02-S01／R01 | [bounded-read](../src/servicenow/bounded-read.ts)の`takeStatusAcceptanceProbe`／`takeNativeStatusCompositionProbe`、別々の`statusProbe`／`nativeStatusProbe` slotとstatic代入、`#runStatusAcceptanceProbe`／`#runNativeStatusProbe`／`#probeStatusAcceptance`、専用`pinStatusProbeFake`／型・native driver | classの通常constructor、factory、通常closeを保持。名前付きexportだけ消して登録本体・private runnerを休眠させない。2組を別々に追い、別名・shim・再登録を作らない。SA-26／ND-30を旧試験として保持 |
| AP02-S02／R02・03 | `sourceConstructionClaim`／`claimPrivateCompositionSource`とstatic登録、[bounded-source](../src/review/bounded-source.ts)の`CompositionSourceConstruction`／旧creation branch、`key`・`check`・`take`・`takeStatus`・`rejectStatus`・`capture`・観測callback、`StatusAcceptanceDraft`／専用permissions | 通常の`new BoundedUpdateSetSource(session,input)`は残す。C07-BでJSの明示undefinedのみ互換、他の第3値・4個以上は同期拒否。任意callbackを受け付けず、通常の初期sourceは同root内で作る。SA-25／ACK-34・35／CR04の旧拒否位置を不在検査で代替済みにしない |
| AP02-S03／R04 | `prepareNewReviewComposition`のsynthetic overload、`PreparedSummary`、`pinCompositionFakeIO`を呼ぶ分岐、`#prepareCompositionIO`・そのfixed callback、fake専用`#finishCompositionTime`、ack／capture・handoffの実行辺 | 公開static methodと通常同期`ConstructorSummary`は保持。案Pでown synthetic_ioを外側で同期拒否。通常省略時は§2。lifecycleの`inspectSource`が返す通常結合の`prepared_only`識別子まで一括削除しない |
| AP02-S04／R04・07 | sessionのfake専用`ReleaseInputOrigin`／`ReleaseInputProjection`、`#releaseInput*`、`#captureReleaseInput`／`#consumeReleaseInput`／`#failReleaseInput`、`#releaseObservation`／`#releaseComparison*`／`#releaseTimeDiagnostic`と`#clearReleaseComparison`への実行辺。共有fieldとの一括削除は不可 | constructorでpinする`startedAt`・単一期限・`releasePolicy`、実sourceの観測日時／従来release判断、通常runの一次理由・失効・closeは残す。`#clearReleaseComparison`のstop直結は旧TB-Bの試験境界（§3）。削除はその旧責務をAP01／05へ渡した後だけ |
| AP02-S05／R05 | [review-composition-fake-io](../src/servicenow/review-composition-fake-io.ts)から本番sessionへのimport辺と、同moduleのJS／宣言／各mapの本番同梱。transcript pin／copy・専用Response／Streams・dispatch／disposeは別試験成果物側の責務 | `review-canonical-budget`、`review-canonical-bootstrap-budget`、通常fetch／typed取得・会計を同じ名前だけで落とさない。lifecycleにも参照のある`review-bootstrap-contract`は初回のmodule撤去対象にしない。session側の旧fake呼出し辺と共有契約のmoduleを分ける |
| AP02-S06／R06 | [SA wrapper](../src/review/abort-scope-evidence-source-status-probe.ts)／[ND旧root](../src/review/abort-scope-evidence-native-diagnostic.ts)のmodule評価時friend取得と実classへの閉鎖probe辺を本番と分離 | wrapperを旧試験で保持し、純粋診断・無bridge注入・resource所有はB-03に引き継ぐ。現行も指定wrapperは梱包除外だが、本番側の取得関数の不在ではない。LM03未完了・UN62別審査を維持し、新friend／台帳共有／optional bridgeで代替しない |
| AP02-S07／R07・08 | sessionの`#compositionKey`／`#compositionSource`／`#compositionRevoke`を旧fake継続から切る。stop／close／rollbackの該当field参照と発生点を併せて分離 | `#compositionStarted`・`#checkComposition`の通常用の意味、通常`check()`の期限・取消、constructionの`source_transport`を含む固定診断shape・rollback順は削除対象外。共有writer・未確認解放が残る場合は境界を再設計する |

AP02-S04は**runtime sessionからの時計比較／引渡し接続の除去**。既存梱包検査が同梱を期待する `release-family`／`release-comparison`／`release-observation`／`release-comparison-receipt`／`release-time-owner`／`release-time-handoff` の値・補助module自体は初回撤去対象外。単独moduleの提供範囲を変える場合はAP02／03／05へ戻す。保持することは、正式な観測／worker接続を開く意味ではない。

## 2 残す通常経路と所有権

| ID／K | 維持する流れ | 受入境界（未実施） |
|---|---|---|
| AP02-K01／K01・05 | [client](../src/servicenow/client.ts)・create／直接new → snapshot／認証mode・provider pin → clock・元期限・既存fetch／signal／低減limits → 単一core・admission・登録owner | 同じC/G/P・final4予約・元floor、construction／run診断の分離・first reason。失敗時のpartial rollbackとcopy、枠・listener・timer・snapshotの解放は通常側に残す |
| AP02-K02／K02・03 | [source](../src/review/bounded-source.ts)の通常2引数 → GETの`readParent` → `resolveRelease`／実観測・設定競合・legacy判定 → matched時のPermit／releasePort／固定release snapshot → `bindReviewReleaseSource`とowner／ready照合 → metadata／payload／verify | 初期source claimと後段Permitを混同しない。`releasePortFor`／`#requirePermit`、foreign／copy／close後拒否、通常のfallback／C方式と観測時刻を維持。外部callbackの除去で`#observeRelease`全体を消さない |
| AP02-K03／K04・05 | [adapter](../src/review/update-set-adapter.ts)の通常sourceとworker → 既存0.2／0.3出力・取消・終了待ち → 通常`stop`／`#close`／`#rollbackConstruction` | 既存のunknown／mismatchedと公開制限、本文非露出、stop後のowner失効・会計終了を保持。新status fallback・Dの返値・根拠のないcleanup confirmedへ置換しない |
| AP02-K04／K06 | options省略時の`prepareNewReviewComposition` → fresh session → `#prepareComposition`／`#openComposition`の2引数source → transport claim → `bindInitialSource` → `claimStatusBinding` → 同coreの`takeBootstrapAccounting`／`connectAccounting` → constructionの`bindSource` → reserve、inspect、finally release、固定close | [lifecycle](../src/servicenow/review-evidence-lifecycle.ts)のこのstatus bindingは**残す**。省略時にも実際に使い、同session／snapshot／core／lease／owner／sourceを照合する。公称`constructor_bound`、auth=false／ready世代0、C/G/P=0、予約返却・dispatch不可・evidence無効、固定key／freeze、phase予算を維持。summaryや値コピーで結合を偽装しない |

AP02-K04のscopeは、残すownerから作る内部継続だけ。別rootでの試験成功・字面の同一性は正対照にならない。`#openComposition`は変数`creation`を省略時にも第3引数に置いているため、維持側の呼出しを本当に2引数へ変更する。共有construct／stop／closeの途中で旧専用枝だけが消えることを、失敗prefixと元予約の保持を含めて確認する。

## 3 配布物・旧試験との境界、実装前の停止条件

- **PK01／FX05：** [canonical梱包検査](../tests/review/package-canonical-budget.mjs)は今、fake I/OのJS／宣言／両mapを同梱期待とし、旧compiled ackも起動する。候補ではS05不在とcanonicalの通常正対照を分ける。後から同梱期待を反転し旧試験を切り替えるのはAP05の別判断。
- **PK02／03・FX03／04／06：** [HTTP梱包検査](../tests/review/package-http-classification.mjs)は旧SA／NDのcompiled fixtureを配布外distで実行し、値module同梱・`stop`から`#clearReleaseComparison`への直接呼出しも検査する。S04の実行辺を切れば最後のassertionは意図的に旧と異なる。削除やskipではなく、旧TB-Bの責務／保証差と新候補の不在・通常stopの対照を分けて審査する。[B-03](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)の旧NDとUN62は別管理。
- **候補本番の証拠：** 承認後、空buildと隔離tarballを同revisionに固定し、通常import・通常経路の正対照、旧名・登録・到達辺・fake moduleとstale JS／宣言／mapの不在、別名／再export／動的辺・混入で検査が落ちる負対照をそろえる。ソース文字列検索だけで全閉包や実配布物の不在を主張しない。必要module欠落による起動不能を不在成功にしない。
- **旧試験の保持先：** 2026-11-21、ユーザーが、旧試験（旧PK01／03・FX05／06、旧時刻／取消の検査、ACK-36などAP02の撤去で候補と同じ成果物では両立しない旧assertion）を、当時の版と依存を固定した独立の経路で動かすことを承認した。候補の成果物に旧試験の期待を持ち込まず、旧の結果と候補の結果を混ぜない。固定する旧版は`32a24ae`（tree `60cfcda`）、依存は同revisionの`package-lock.json`を`npm ci`で再現、Nodeは24.18.0、場所はこのMacの別worktree、時期はAP02の承認前とすることを2026-11-21にユーザーが承認し、同日に実行した。結果は、build成功、対象の旧試験7ファイル145件がすべて成功（ACK-34／35／36を含むprivate-composition-ack 37件、SA-25／26を含むsource-status-binding 26件、ND-30を含むnative-session-composition 30件、CR04を含む旧receipt 5件、時刻引渡し6件、観測UTC 16件、pin済み投影25件）。旧PK01／FX05のpackage-canonical-budgetと、旧PK03／FX06を含むpackage-http-classificationもexit 0（offline pack 441ファイル）。旧試験・期待値・fixtureは変更していない。実行記録は`/Volumes/HD/ServiceNow-MCP-old-route/32a24ae-20261121/`（MANIFEST、各log、vitest.json）にある。ただしこの実行は[PK01承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_LEGACY_PK01_ISOLATED_REPRO_APPROVAL.md)のH02〜H05（閉じた領域・終了観測・時間枠・保全）を定めずに行った**参考の記録**で、定めた後に再実行する。旧版での記録であり、候補の証拠や保証回復ではない。H02〜H05を定めた正式な再実行（2026-11-21、[PK01承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_LEGACY_PK01_ISOLATED_REPRO_APPROVAL.md)§4）では、build成功、対象の旧試験7ファイル145件がすべて成功し、旧PK01（package-canonical-budget）と旧PK03を含むpackage-http-classificationもexit 0（offline pack 441ファイル）。各段階でstdout・stderrの終端と残存process 0を確認し、通常枠16分・cleanup予約5分の中で終わった。記録は`/Volumes/HD/ServiceNow-MCP-old-route/32a24ae-20261121-r2/`にある。旧版での記録であり、候補の証拠や保証回復ではない。旧試験の中身・期待値は変えず、削除・skip・反転しない。AP02実装、AP05候補検証、AP05旧試験切替、旧保証を候補で提供しない判断（保証低下の受容）、公開の承認ではない。

次に承認へ渡す単位は、S01〜07とK01〜04の対応、同revisionの対象patch／全参照と成果物、ED01〜07の旧assertion差、AP01／04／05へ残す保証、候補の正負対照と停止時の責務。**未解決の動的参照、共有writer、未確認resource、保証差の処遇が残ればその単位は停止**。今回確定したのは設計上の撤去範囲と維持境界であり、実施承認・保証回復・試験処遇・AP06公開は未承認。

## 4 静的確認

基準`d30aebf`で、本文に実名で挙げたsession／source／lifecycleのシンボル、`review-bootstrap-contract`のimport元、PK01（canonical梱包検査）のfake I/O同梱期待と旧compiled ack起動、PK02（HTTP梱包検査）の`stop`→`#clearReleaseComparison`直接呼出し検査とrelease系値module 6件の同梱期待、`#openComposition`の省略時3引数呼出しを静的に照合した。本書のID11行（S7／K4）、表2・ローカル参照15（draft-0.2時点。draft-0.3でStatus行に採用記録2件を加え17）・明示anchor0、ローカル参照先・表列数・末尾改行・差分空白を確認し、変更は本書1件のみ、stage0、製品・試験・設定の差分はない。製品module import・試験再実行・build／pack・実tarball確認は行っていない。

## 5 撤去の段階の経過と、残りの段階の計画（2026-11-22承認）

実装が済んだ段階（どれも候補用branchでの事前実行も済み。mainの製品のsourceは変えていない。G01・G02は未充足で、AP05の候補検証の入場ではない）：

| 段階 | 候補 | 撤去単位 | 当たるED |
|---|---|---|---|
| 段階A | `7ea1102`（`candidate/ed06-ap02-stage-a`） | S03、S05、S07の旧時刻の継続（S04の `#releaseInput*` などを含む） | ED06 |
| 次の段階（SAだけ） | `e34bfd1`（`candidate/ed02-ap02-stage-b`） | S01・S06のSA側 | ED02 |
| NDの段階 | `773c3bd`（`candidate/ed03-ap02-stage-c`） | S01・S06のND側 | ED03 |
| S02の段階（段階 `full`。実装と、r・p・pd1・pd2の4系列が済み） | `9ad7d6d`（`candidate/s02-ap02-stage-full`） | S02とS07の残り | ED01・ED04・ED05・ED07 |

残りのEDは、5件とも回復先行案（2026-11-22時点。ED03は2026-11-23に非提供案へ変更した）。2026-11-22に回復の受入れの文書（[ED01](BEST_PRACTICE_RELEASE_AP05_G02_ED01_SA25_RECOVERY_ACCEPTANCE_DESIGN.md)、[ED03](BEST_PRACTICE_RELEASE_AP05_G02_ED03_ND30_RECOVERY_ACCEPTANCE_DESIGN.md)、[ED04](BEST_PRACTICE_RELEASE_AP05_G02_ED04_ACK34_RECOVERY_ACCEPTANCE_DESIGN.md)、[ED05](BEST_PRACTICE_RELEASE_AP05_G02_ED05_ACK35_RECOVERY_ACCEPTANCE_DESIGN.md)、[ED07](BEST_PRACTICE_RELEASE_AP05_G02_ED07_CR04_RECOVERY_ACCEPTANCE_DESIGN.md)）を読み直した。どの文書も、回復を、H（旧試験を固定版の経路で元の位置のまま保つ）、P+（候補で通常の経路の正対照）、P0（候補で旧い入口の拒否や不在）の3つの層の証拠で確かめる設計で、別の製品の作業を先に行う意味ではない。Hは、固定版の経路（`32a24ae`）の旧試験で保っている。したがって、撤去の段階の中でP+とP0の証拠をそろえることが、回復の確かめになる。

| ED | 撤去単位 | P+（通常の経路） | P0（拒否・不在） | 足りない検査 |
|---|---|---|---|---|
| ED03（ND-30） | S01・S06のND側 | K01、K04／SL08、K02／SL09 | SL19（NDの取得口・slot・登録・runner・native driver・wrapperの不在） | SL19の検査器と、NDの変異の10行 |
| ED01（SA-25） | S02 | K04／SL08、K02／SL09 | SL17（段階 `full`、C07-Bの入口の拒否）と、S02の旧claim・登録・creationへの辺の不在 | S02の辺の不在を見る検査 |
| ED04（ACK-34） | S02 | 拒否の後の同じsessionの会計（`chargePayload('x')` で1 byte） | SL17・SL10（段階 `full`） | 拒否の後の同じsessionの会計を見る検査 |
| ED05（ACK-35） | S02 | K04とK02を別のrunで | 旧入口が再び出てこないこと | S02の辺の不在を見る検査 |
| ED07（CR04） | S02（とS04・S07の残り） | K02／SL09、K03／SL12 | SL17（3つのhookを持つ旧creationの拒否）、S02の辺、SL20 | S02の辺の不在を見る検査 |

2026-11-22、ユーザーが次の順序を承認した。

1. **NDの段階（ED03）を先にする。** S01・S06のND側を撤去し、共有の `#probeStatusAcceptance` の中に休眠して残るSAの分岐と `StatusProbeFake` 型も整理する。SAの段階と同じ手順（検査器を先に作り、撤去の前の候補で見分けを確かめ、r・p・pdの3つの系列で事前実行し、照会する）で進める。最初の作業は、SL19の検査器とNDの変異の10行。
2. **S02の段階（ED01・04・05・07）を後にする。** S02の撤去と、C07-Bの入口の拒否（`bounded-source` の第3引数の扱い）を実装し、S07の残りも扱う。S02の辺の不在の検査と、拒否の後の同じsessionの会計の検査は、NDの段階の後に設計する。

**NDの段階の撤去の範囲（2026-11-23承認）。** 比較した3案（案1：ND旧rootを丸ごと削除、案2：ND旧rootを残してfriend・bridgeだけ削る、案3：friendだけ削りbridge引数を残す）のうち、ユーザーが案1を承認した。理由は、AP02-S06の「wrapperを旧試験で保持し、純粋診断・無bridge注入・resource所有はB-03に引き継ぐ」にそのまま合い、SAの段階（SA wrapperのsrcの削除）と同じ形になり、差分がほぼ削除だけになるため。案3は「optional bridgeで代替しない」に抵触するおそれがある。

実装は、候補用branch `candidate/ed03-ap02-stage-c` の `773c3bd`（tree `041c61d24c059a15fa2ed36ea938d66e744dd82e`、`e34bfd1` の上）。

- bounded-readから、次を撤去した：取得口 `takeNativeStatusCompositionProbe`、slot `nativeStatusProbe` と `static {}` での登録、`#runNativeStatusProbe`、共有の `#probeStatusAcceptance`（休眠していたSAの分岐を含む）、`StatusObservation` と `StatusProbeFake`、NDだけが使う4つの型（`NativeStatusProbeScope`、`NativeStatusDriver`、`NativeStatusCompositionResult`、`NativeStatusProbe`）、それらだけが使っていた `StatusAcceptanceDraft` のimport。
- 配布物から除外済みのND旧root（`abort-scope-evidence-native-diagnostic.ts`、1,717行）を削除した。
- ND旧rootのhelperの3つのmodule（`-state`、`-facts`、`-pure-fixture`）はbounded-readに依存しないため残した。
- `tsc --noEmit` は通る。src内に、上の名前とND旧rootへのimportは残っていない。
- ND旧rootか取得口を読む旧試験は、この候補では失敗する見込みで、固定版の経路（`32a24ae`）で変更せずに保つ。失敗する旧試験の一覧は、まだ実測していない。
- 撤去した `#probeStatusAcceptance` だけが書き込んだり渡したりしていた、S02の範囲の部品が、bounded-readの中で休眠して残る。`#compositionKey` は値が代入されなくなり（消す操作だけが残る）、そのため `sourceConstructionClaim`／`claimPrivateCompositionSource` は常に `false` を返し、bounded-sourceの第3引数（creation）の経路は常に `invalid_input` で止まる。`#openComposition` の `creation` 引数は、唯一の呼び出し元が渡さないため使われない。`#compositionRevoke` は代入されなくなり、`stop` での呼び出しと `#close` での条件は休眠する。どれも§1のAP02-S02の行に挙がっているため、NDの段階では残し、S02の段階で撤去する。creationの経路は、これまでprobeの実行中だけ通ったが、この候補では一度も通らないため、旧試験の失敗の原因になりうる。
- この候補では、2026-11-23にr系列・p系列（SL08・SL09・SL18・SL19、段階 `C`）・pd系列（NDの10行）を、2026-11-25に系列s23（SL23・SL17・SL10、段階 `full`。S02が残るので3つとも `fail` の期待）を承認して動かし、どれも期待どおりだった（照会は合格。[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§15・§16）。ほかの検査は、この候補ではまだ動かしていない。

どちらの段階も、回復先行案の処遇は変えない。回復が確かめられない場合の扱いは、そのときに改めて判断する。最後に、すべての撤去を含む段階 `full` の候補で、AP05の候補検証（SL01〜SL22を1つの系列）を行う（[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§14）。

追記（2026-11-25時点）：上の2026-11-22の計画のうち、その後に進んだものは次のとおり。

| 計画の記述 | その後 |
|---|---|
| SL19の検査器とNDの変異の10行（ED03の「足りない検査」） | 実装し、NDの段階の候補 `773c3bd` でSL19の合格と10行の検出を確かめた（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§11） |
| S02の辺の不在を見る検査（ED01・ED05・ED07の「足りない検査」） | 新しいslot SL23と変異の行MT57〜MT65・MT67として2026-11-24に設計を承認し、実装した。撤去の前の `773c3bd` で、S02の旧い部品を10の理由で見分けた。2026-11-25に、撤去した候補 `9ad7d6d` でSL23が合格し（p系列）、変異の10行をすべて検出した（pd1系列）（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12） |
| 拒否の後の同じsessionの会計を見る検査（ED04の「足りない検査」） | SL17の拡張と変異の行MT66・MT68として2026-11-24に設計を承認し、実装した。撤去の前の `773c3bd` では、会計が正常に動いて通ることだけを確かめた。2026-11-25に、撤去した候補 `9ad7d6d` で、MT66・MT68で壊れた会計を実際のsessionで見分けることを確かめた（pd1系列）（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12） |
| ED01・04・05・07の「足りない検査」の残り | 2026-11-25に、受入れの条件と検査器を読み比べ、まだ候補で観測していない点a〜nが分かった（SL12・SL17・SL23に足すもの、G01の照合で補うもの、部分的とするものがある）。項目1の進め方と、これらの点の扱いは同日に承認した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6）。検査の設計と追加の系列の期待も同日に承認し、SL12・SL17・SL23と変異の31行（MT75〜MT105）を実装した（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§13）。G01の照合は同日に済み、追加の3系列（p2・pd3・pd4）の固定物と枠も同日に承認した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§18、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§23）。p2系列（3本とも合格）とpd3系列（新しい31行をすべて検出）とpd4系列（今の22行をすべて検出）は同日に動かし、どれも照会は合格。項目1の案を書くときに見つかった不足o〜acの扱いも同日に承認した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6。SL09・SL12・SL17を直す）。検査の設計も同日に承認し、実装した（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§14）。次の3系列（p3・pd5・pd6）の固定物と枠も同日に承認した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§19、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§24）。p3系列（3本とも合格）とpd5系列（新しい8行をすべて検出）とpd6系列（今の39行をすべて検出）は同日に動かし、どれも照会は合格。ED01・04・05・07の項目1は同日に記入した（新しい不足ad〜ajと、部分的な点などは個別再審査で判断。[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6）。2026-11-26、個別再審査の手順2として、検査器を直したために生じたag・ajを埋めるSL12・SL17の検査と変異の2行（MT114・MT115）の設計を承認し、実装した（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§15。候補では動かしていない）。追加の3系列（p4・pd7・pd8）の固定物と枠も同日に承認した（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§20、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§25）。p4系列（SL12・SL17）は同日に動かして2本とも合格し、pd7系列（新しい2行）とpd8系列（今の46行。理由の組は前の系列と同じ）も同日に動かしてすべて検出した（どれも照会は合格）。ED01・04・07の項目1の見直しは、別の承認を受けて行う |
| S02の段階の撤去の範囲 | 2026-11-24に、S02とS07の残り（`#compositionKey`・`#compositionSource`・`#compositionRevoke`）を一緒に撤去し、段階 `full` の候補にする案Bを承認した。撤去の一覧と実装は2026-11-25に承認し、`9ad7d6d` に入れた（§6）。系列の案は同日に承認し、r・p・pd1・pd2の4系列を実行済み（どれも照会は合格） |
| AP05の候補検証「SL01〜SL22を1つの系列」 | SL23がSL22の前に加わる（SL22は系列の末尾のまま。[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12） |

## 6 S02の段階の撤去の一覧と実装（2026-11-25承認）

2026-11-25、ユーザーが、S02の段階（S02とS07の残り、段階 `full`）の撤去の一覧を承認した。基準は候補 `773c3bd` のsource（候補のworktreeを読んで作った。行番号は `773c3bd` のもの）。実装は、同日に別の承認を受けて、`773c3bd` の上の新しい候補用branchで行った（末尾の「実装」）。

### 消すもの

| # | ファイル | 対象 | 行 |
|---|---|---|---|
| A1 | `src/servicenow/bounded-read.ts` | `type CompositionSourceConstruction` のimport（`BoundedUpdateSetSource`・`parseBoundedSourceInput` は残す） | 7 |
| A2 | 同上 | `let sourceConstructionClaim` | 63 |
| A3 | 同上 | `export function claimPrivateCompositionSource` | 64〜65 |
| A4 | 同上 | `#compositionKey`・`#compositionSource`・`#compositionRevoke` のfield | 93〜95 |
| A5 | 同上 | `static {}` の登録。中身がこれだけなので、`static {}` ごと消す | 145〜150 |
| A6 | 同上 | `#openComposition` の `creation` 引数と、sourceを作る三項の分岐（2引数の呼び出しだけにする） | 162、170 |
| A7 | 同上 | `#rollbackConstruction` の中の、3つのfieldの消去 | 294 |
| A8 | 同上 | `stop` の `this.#compositionRevoke?.()` | 369 |
| A9 | 同上 | `check` の先頭の、`#compositionKey` の分岐 | 373 |
| A10 | 同上 | `#close` の `source_transport` の行 | 406 |
| B1 | `src/review/bounded-source.ts` | `claimPrivateCompositionSource` のimport | 4 |
| B2 | 同上 | `statusPermissions`、`StatusAcceptanceDraft` | 35〜36 |
| B3 | 同上 | `CompositionSourceConstruction` | 37〜45 |
| B4 | 同上 | constructorの第3引数と、creationの分岐全体（C07-Bの拒否に置き換える） | 58〜90 |
| B5 | 同上 | `#observeRelease` の `observeUtc`・`acceptObservation` と、その呼び出し | 146〜147、170〜172 |
| B6 | 同上 | `observedAt ?? new Date().toISOString()` の3か所を、`new Date().toISOString()` にする | 182、187、190 |

加えて、D1により、`#observeRelease` の `readRows`・`guard` 引数を消し、既定値の中身を本文に書く（creationだけが値を渡していた差し込み口のため）。

### 加えるもの（C07-B、[C07の設計](BEST_PRACTICE_RELEASE_AP03_C07_SOURCE_CONSTRUCTOR_ARGUMENT_DESIGN.md)）

constructorの先頭で、引数が4個以上のとき、または引数が3個で第3引数が `undefined` でないときに、`invalid_input` を同期的に出す。余剰引数の中身には触れない。宣言は2引数のままにし、引数名（`session`・`input`）を変えない（変異の行が名前を使うため）。

### 残すもの

`#compositionStarted`・`#checkComposition`・`#prepareComposition`・`#openComposition` の通常の部分、`prepareNewReviewComposition` と公開の型、固定診断の `source_transport` という名前、`transportConstructor`・`claimStatusBinding`、`checkedParent`・`#projectReleaseRows`・`#permit`・`#releaseSnapshot`・`#releasePort`・`#decision`、`update-set-adapter.ts` の2引数の呼び出し。

### 論点の決定（2026-11-25、ユーザーがおすすめ案で承認）

| # | 論点 | 決定 |
|---|---|---|
| D1 | `#observeRelease` の `readRows`・`guard` 引数 | 案1：消す |
| D2 | C07-Bの判定の位置 | 案1：`input` を普通のfieldにし、判定をconstructorの先頭にする |
| D3 | `release('source_transport', …)` の行 | 案1：`undefined` で呼ぶ行を残す（rollbackの順番の形を保つ） |
| D4 | `#openComposition` の、使われていない返り値（`source`・`handle`・`statusBinding`） | 案1：触らない（S02の範囲の外） |
| D5 | A5で `static {}` がなくなると、MT19・MT20の変異の場所がなくなる | 案1：生成スクリプトが、`static {}` がないときは1つ足す（1つなら従来どおり、2つ以上なら止まる）。[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§12 |

D5は、ED02とED03の再審査の条件（段階 `full` の候補でSAの9行とNDの10行が検出されること）に関わる。`773c3bd` の `static {}` の中身はS02の登録だけで、A5で消える。A1〜A10・B1〜B6の後も、MT11・MT46〜MT48・MT74が書き換える文字列は、`9ad7d6d` をsourceからbuildした `bounded-read.js` にちょうど1つずつあり、`static {}` は0個だった（レビューで読んで確かめた。候補の展開物ではなく、一時フォルダのbuild）。

### 確かめていないこと

旧試験の失敗の全体は実測していない。`claimPrivateCompositionSource` を使う2本（`private-composition-ack`、`source-status-binding`）と、観測callbackを使う1本（`release-comparison-receipt-session`）が名前で当たる。lint（`arguments` の使い方）と型検査は、実装のときに確かめた（次の項）。

追記（2026-11-28）：旧試験の失敗の全体の実測は、2026-11-28にユーザーが方針を承認した（[G02](BEST_PRACTICE_RELEASE_AP05_G02_OLD_ASSERTION_RECOVERY_DESIGN.md)§6。範囲は試験の全体で、同じ方式で旧版 `32a24ae` も動かして比べる）。固定物・実行・取得の許可は別で、まだ動かしていない。

追記（2026-11-28、実測の後）：系列 `20261128-m1` で、旧試験の全体を旧版 `32a24ae` と候補 `9ad7d6d` で動かして比べ、照会は合格（[G02](BEST_PRACTICE_RELEASE_AP05_G02_OLD_ASSERTION_RECOVERY_DESIGN.md)§6の「`m1` の結果と照会」）。候補での失敗は、試験545件（14ファイル）、読み込めないファイル10、PK01・PK03。上の「名前で当たる」3本（`private-composition-ack`、`source-status-binding`、`release-comparison-receipt-session`）は、どれも候補で失敗した。限界：旧版でも失敗した229件（16ファイル。安全な一時フォルダがない223件と、timeout 6件）は、候補で壊れるかどうかを測れていない。

### 実装（2026-11-25、`9ad7d6d`）

候補用branch `candidate/s02-ap02-stage-full` の `9ad7d6d`（tree `4d035227bdbb6b7c057393d96ee7584264591221`）。`773c3bd` から変わったのはsrcの2ファイルだけ（16行追加、74行削除）。mainの製品のsourceは変えていない。

| 項目 | 結果 |
|---|---|
| 一覧との対応 | A1〜A10、B1〜B6、D1〜D4、C07-Bをすべて入れた。一覧の外の変更はない |
| 名前の残り | src内に、一覧の名前（`claimPrivateCompositionSource`、`sourceConstructionClaim`、`CompositionSourceConstruction`、`StatusAcceptanceDraft`、`statusPermissions`、3つのfield、観測callback）は残っていない |
| 型検査とbuild | `tsc --noEmit` と `tsc`（出力は候補のworktreeの外の一時フォルダ）は通る |
| lint | `eslint src` はエラー0、警告299で、`773c3bd` と同じ数（この2ファイルには指摘なし） |
| C07-Bの位置 | 生成したJSのconstructorで、判定が `#session`・`input` の代入より前にある。宣言の引数は2つ |
| していないこと | 旧試験の実行、候補での検査と変異、Push |
