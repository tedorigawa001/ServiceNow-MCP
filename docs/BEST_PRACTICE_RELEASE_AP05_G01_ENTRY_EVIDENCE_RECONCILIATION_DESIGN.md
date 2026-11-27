# AP05 G01：ED01〜07の候補仕様根拠・到達辺照合表

Version: release-ap05-g01-entry-evidence-reconciliation-draft-0.32 / Date: 2026-11-20。
Status: **AP03の採用方針の文書根拠を `53eff59` に固定。段階A（候補用branchの`7ea1102`、ED06の行のみ）は2026-11-21にsourceと配布層を照合済み（§5）。次の段階（候補 `e34bfd1`、ED02の行）は2026-11-22にsourceを照合済みで、配布層は事前実行の記録を参照した（§6）。NDの段階（候補 `773c3bd`、ED03の行）は2026-11-23にsourceを照合済みで、配布層と動的な辺は事前実行の記録を参照した（§7）。ED01・04・05・07の行は2026-11-25に段階 `full` の候補 `9ad7d6d` でsourceを照合済みで、配布層と実行時の一部は追加の系列（p2・pd3・pd4）で確かめた（§8）。ED02・03・06の行も2026-11-27に `9ad7d6d` でsourceを照合し直し、G01は同日に充足とした（§9。候補patchは `9ad7d6d`、Unknownの行は保留のまま。表に入れていない§5〜§7の辺も、§8か、同日の照合（E1〜E8）で確かめた）。段階AではSL01〜SL04を事前固定として実行済み（2026-11-21、ユーザーの指示。G01・G02は未充足のまま）。P+とP0（15本）とPΔの37行を2026-11-22に事前実行として動かし、P+とP0はすべて合格、PΔはすべてで意図した失敗を検出した（SL12を直した検査器`35356d7`での系列p4・pd3・pd4。G03§9）。SL22は起動0。候補の指定は`7ea1102`（G03）、digestは未確定。G03・G04の段階Aの値は2026-11-21に承認済み。** `53eff59` は採用根拠の文書コミットであり、製品候補ではない。

draft-0.32のレビュー修正：レビュー修正の基準HEADは`8910d53`（修正時のHEADは`8910d53`）。§9の表に入れていない辺の列挙で、§5のK04とK02を「」で引いた2か所が、§5の文言と一字一句同じではなかった（条件の部分の省略と、読点の抜け）。どちらも§5の文言どおりに直した。中身は変えていない。

draft-0.31のレビュー修正：レビュー修正の基準HEADは`e6c71d8`（修正時のHEADは`e6c71d8`）。§9の、表に入れていない辺の列挙に、§5のK04の2引数と順序（§8のR2・R3）、S07の値moduleのファイル（§8のR7）、§5の「配布の範囲」、§5のK02の呼出しの場所が抜けていて、結びの「確かめた」が言い過ぎだった。§5〜§7の表の行を1つずつ見て列挙を直し、§8になかった2つ（配布の範囲、K02の呼出しの場所）を、期待を§5の本文から先に決めて `9ad7d6d` のsourceで読むだけで照合した（E7・E8、どちらも期待どおり。値はe6c71d8のレビューで先に読んでいた）。あわせて、「足りなかった辺の照合」の段落を、56の辺の表とその結果の段落の後ろに移した。G01の充足の判断は変えていない。

draft-0.30のレビュー修正：レビュー修正の基準HEADは`625ef44`（修正時のHEADは`625ef44`）。draft-0.29で§9に足した「sessionから3つの名前へのimportは§8のC7で照合済み」は、C7が対象とするのが旧観測・handoffのimportで、`createReviewBootstrapContract` を含まないため、言い過ぎだった。また、§5のoptionsの受付を照合し直していないまま、論点2（§5〜§7で使った辺の照合）を満たしたとしていた。そこで、3つのimportとoptionsの受付を、期待を先に決めて `9ad7d6d` のsourceで読むだけで照合し（6つとも期待どおり）、§9の該当の段落とStatusを改めた。G01の充足の判断は変えていない。

draft-0.29のレビュー修正：レビュー修正の基準HEADは`a707b78`（修正時のHEADは`a707b78`）。§9は、§5〜§7で使った辺を照合し直したように読めたが、スクリプトに入れていない辺があった。§9に、スクリプトに入れた範囲と、入れていない辺を書いた（sessionの旧観測・handoffのimport、通常のconstructorと `close()`、S02の休眠した部品は§8のC7・R1・C1・C2・C6で `9ad7d6d` で照合済み。§6のR3はND側の撤去で残す辺ではなくなった。§5のoptionsの受付は照合し直していない）。あわせて、文字列として数えた形に、ハイフンと点を含む名前（`review-composition-fake-io`、`native.begin` など）を加えた。照合の結果と、G01の充足の判断（論点1〜4）は変えていない。

draft-0.28の決裁記録：記録時のHEADは`9ac7fca`。2026-11-27、ユーザーがG01・G02の充足の票をおすすめ案で承認したため、ED02・03・06の行を `9ad7d6d` のsourceで照合し直し（56の辺すべてで期待どおり）、その結果とG01の充足を§9に記録し、§3とStatusを更新した。

draft-0.27の決裁記録：記録時のHEADは`810e34b`。2026-11-25、ユーザーがED07の項目1の判定表（おすすめ案。論点1は案イ、論点2〜4は案ア）を承認したため、§8の末尾に、ED07の項目1の新しい不足への参照を加えた。照合の範囲と結果、Status、§1〜§7と、§8のほかの記述は変更していない。

draft-0.26の決裁記録：記録時のHEADは`7c3ee18`。2026-11-25、ユーザーがED01の項目1の判定表（おすすめ案。論点1は案イ、論点2は案ア）を承認したため、§8の末尾に、ED01の項目1の新しい不足への参照を加えた。照合の範囲と結果、Status、§1〜§7と、§8のほかの記述は変更していない。

draft-0.25の決裁記録：記録時のHEADは`d75d85c`。2026-11-25、ユーザーがED05の項目1の判定表（おすすめ案。論点1は案イ、論点2・3は案ア）を承認したため、§8の末尾に、ED05の新しい不足への参照を加えた。照合の範囲と結果、Status、§1〜§7と、§8のほかの記述は変更していない。

draft-0.24の決裁記録：記録時のHEADは`1ab3a07`。2026-11-25、ユーザーがED04の項目1の判定表（おすすめ案。論点1〜3はどれも案ア）を承認したため、§8の末尾に、検査を直した系列の結果と、ED04の新しい不足への参照を加えた。照合の範囲と結果、Status、§1〜§7と、§8のほかの記述は変更していない。

draft-0.23のレビュー修正：レビュー修正の基準HEADは`dcaf4c3`（修正時のHEADは`dcaf4c3`）。§8の末尾の表の「部分的とした点、個別再審査に残る点」に、その後に承認された不足の扱いが入っていなかったため、参照を1段落加えた。Status、§1〜§7と、§8のほかの記述は変更していない。

draft-0.22の決裁記録：記録時のHEADは`a2da1a3`。2026-11-25、段階 `full` の候補 `9ad7d6d` の追加のpd4系列を動かし、ユーザーが照会を合格と判断したため、§8の末尾の感度の記述とStatusを改めた。§1〜§7と、§8のほかの記述は変更していない。

draft-0.21の決裁記録：記録時のHEADは`28d576a`。2026-11-25、段階 `full` の候補 `9ad7d6d` の追加のpd3系列を動かし、ユーザーがその記録を照会して合格と判断したため、§8のD4と、末尾の感度の記述を改めた。Status、§1〜§7と、§8のほかの記述は変更していない。

draft-0.20の決裁記録：記録時のHEADは`c283e2e`。2026-11-25、段階 `full` の候補 `9ad7d6d` の追加のp2系列を動かし、ユーザーがその記録を照会して合格と判断したため、§8のD4と、末尾に結果への参照を加えた。Status、§1〜§7と、§8のほかの記述は変更していない。

draft-0.19のレビュー修正：レビュー修正の基準HEADは`1892b91`（修正時のHEADは`1892b91`）。§8の末尾の表のED04の行に、承認した対応表の枠（P0会計のc・d）のcがなかったため加えた。照合の結果と期待、Status、§1〜§7と、§8のほかの記述は変更していない。

draft-0.18のレビュー修正：レビュー修正の基準HEADは`a8d68cb`（修正時のHEADは`a8d68cb`）。§8の末尾の「配布層と実行時では、次が残る」の列挙に抜け（ED04のcallbackと明示の `undefined` の後の利用、ED01の `requests=0`、旧creationの拒否、部分的とした点など）があり、ほかの点は済んだように読めたため、EDごとの表に改めた。D3に、承認した案のSL03・SL04に加えてSL02も参照したことを書いた。照合の結果と期待、Status、§1〜§7と、§8のほかの記述は変更していない。

draft-0.17の決裁記録：記録時のHEADは`a8aa913`。2026-11-25、ユーザーがED01・04・05・07の行の照合の範囲と、その実行を承認し、その範囲でsourceを照合したため、§8として加え、Statusを改めた。§1〜§7は変更していない（§7の末尾の「G01は、ED01・04・05・07の行が残り」は、当時の記録として残す）。

draft-0.16の決裁記録：記録時のHEADは`359c9e6`。2026-11-23、ユーザーがED03の行の照合の範囲を承認し、その範囲でsourceを照合したため、§7として加え、Statusを改めた。§1〜§6は変更していない（§6の末尾の「ED03は、NDの撤去の段階まで残る」は、当時の記録として残す）。

draft-0.15のレビュー修正：レビュー修正の基準HEADは`3d38f2f`（修正時のHEADは`3d38f2f`）。§6の表のC1は、欄が「export」なのに、撤去の前の3行には旧wrapperの中のimportと呼出しの2行を含んでいたため、内訳を書き添えた。§1〜§5と、§6のその他の記述は変更していない。

draft-0.14の決裁記録：記録時のHEADは`4920825`。2026-11-22、ユーザーが、ED02の行を次の段階の候補 `e34bfd1` でsourceの静的照合により確かめることと、その範囲を承認したため、照合して§6を加え、Statusと§5の末尾の残る行の記述を改めた。§1〜§4と、§5の照合の結果は変更していない。

draft-0.13の決裁記録：記録時のHEADは`35356d7`。2026-11-22、ユーザーの承認でSL12を直した検査器（`35356d7`）により、P+とP0、PΔの37行を事前実行として動かし直し、すべて合格・検出したため、今の状態を書いた箇所の「P+とP0……PΔも先の33行……残りの4行とSL22は起動0」を改めた。その他の記述は変更していない。

draft-0.12の決裁記録：記録時のHEADは`fbaed8a`。2026-11-22、ユーザーの指示でPΔの先の33行を段階Aの事前実行として動かし、33行すべてで意図した失敗を検出したため、今の状態を書いた箇所の「PΔ以降は起動0」を改めた。その他の記述は変更していない。

draft-0.11のレビュー修正：レビュー修正の基準HEADは`d2cff27`（修正時のHEADは`d2cff27`）。Statusと本文の今の状態を書いた箇所に「P+以降は起動0」が残っていたため、2026-11-22のP+とP0の事前実行の結果（15本すべて合格。G01・G02は未充足のままで、AP05の候補検証の入場ではない）に改めた。その他の記述は変更していない。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`c711859`（修正時のHEADは`c711859`）。§5末尾の2026-11-22の追記で、「失敗するとその場で例外になる」を、`resolveRelease` が非同期の関数であることに合わせて「失敗すると `resolveRelease` は拒否され、Permitは呼出し元に返らない」に改めた。照合の内容は変更していない。

draft-0.9の決裁記録：記録時のHEADは`0b584df`。2026-11-22、ユーザーがED06の処遇を回復先行案から非提供案へ変更することを承認した。候補で負対照（登録結合だけの欠失）を作る適格な方式が見つからず、[対照がない場合の処遇審査](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_NO_CONTROL_DISPOSITION_REVIEW_DESIGN.md)の案③（個別の非提供）を選んだ。§5の末尾に、候補で結合が `resolveRelease` の中で同期的に行われることの静的な照合を追記した。§1〜§4と§5のそれまでの内容は変更していない。

draft-0.8の決裁記録：記録時のHEADは`4d7ba89`。2026-11-21のSL01〜SL04の結果から、ED06の行の配布層（tarballと展開した `dist`）の確認を§5に加え、Statusと§5末尾の残る項目を更新した。SL01の入口条件のうちG01・G02は未充足のままで、ユーザーがこの実行を段階Aの事前固定として承認した（AP05の候補検証の入場ではない）ため、今の状態を書いた箇所の「SL01は起動0」も改めた。§1〜§4は変更していない。

draft-0.7の決裁記録：記録時のHEADは`7ec1475`。2026-11-21にG03・G04の段階Aの値が承認されたため、Statusの「数値は未承認」を改めた。§1〜§5は変更していない。

draft-0.6のレビュー修正：レビュー修正の基準HEADは`3ee5d1e`（修正時のHEADは`3ee5d1e`）。draft-0.5でStatusの前半に段階Aの`7ea1102`の照合を書いたが、後半に「候補revision・digestは未確定」「観測手段・保全方式・保全先は未承認」が残り、G03の候補の指定・G04の方式の承認と食い違っていた。§3の手順3の「候補patchは未確定」も§5と食い違っていた。Statusを候補の指定とG04の承認に合わせ、§3では段階Aと他の段階を書き分けた。§1・§2・§4・§5の内容は変更していない。

draft-0.5の決裁記録：記録時のHEADは`6c68dbb`。2026-11-21、ユーザーが候補の範囲を段階A、G01をsourceの静的照合で先に行うことを承認した。同日に照合し、§5に結果と、候補用branchでの型検査・lintの結果を加えた。§1〜§4は変更していない。

draft-0.4のレビュー修正：レビュー修正の基準HEADは`114da04`（修正時のHEADは`114da04`）。§2表の最終列で、draft-0.3で足した起動0の文が直前の文と句点なしでつながっていた7行に「。」を補った。§1末尾のAP02撤去範囲基準の記述に版の時点を添え、§4にdraft-0.4時点の数を記録した。採用内容・ED行の判定は変更していない。

draft-0.3では、[確定前レビュー draft-0.1](BEST_PRACTICE_RELEASE_AP05_G01_AP03_ADOPTION_PRECONFIRMATION_REVIEW.md)が指摘した参照版の差を `53eff59` で再照合し、採用記録2文書へのリンクを復帰した。採用内容・適用範囲と、ED各行の旧assertion・正規分類は変更しない。確定前レビューは当時の記録として残す。

draft-0.2のレビュー修正：レビュー修正の基準HEADは`7162f0c`（修正時のHEADは`7162f0c`）。§1のC05／C07採用記録とC02〜04／06採用記録は未追跡ファイルで、HEADではリンクが切れるため、ファイル名のコード表記に改めた（コミット後にリンクへ戻す）。§1表の入口引渡し行を他行と同じくリンクにした。§4に静的確認を追加し、候補入場設計draft-0.3から本書への参照を加えた。各ED行・判定は変更していない。

[AP05候補入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)のAP5-G01を、[入口7件の引渡し](BEST_PRACTICE_RELEASE_AP02_AP03_AP05_ENTRY_DECISION_HANDOFF.md)のED01〜07と[AP02撤去範囲基準](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)の撤去S／維持Kに結ぶ。ED番号は既存IDの参照で、新しい承認・旧case処遇ではない。入口7件の正規分類はすべて未対応のまま。[AP01残差台帳](BEST_PRACTICE_RELEASE_AP01_INDIVIDUAL_APPROVAL_RESIDUAL_LEDGER.md)の保証低下受容・個別処遇、旧試験の削除・skip・期待値変更、friend撤去・設定変更・公開は今回未承認。

`53eff59` の先行AP03の5文書には手を加えない。通常経路未切替、正式発行口・C実行入口／body起動閉鎖、全体受付無効、Unknown・VM／監視／telemetry調査保留、元期限・既定並列度を維持する。今回は本MDのみ。実装・実測・試験実行・build／梱包／展開・実接続・実通信・設定変更・コミット・Pushは行わない。

## 1 `53eff59` で固定した採用根拠と適用範囲

| 資料 | `16e7148` 時点の履歴 | `53eff59` で確認した根拠・範囲 |
|---|---|---|
| [入口引渡し](BEST_PRACTICE_RELEASE_AP02_AP03_AP05_ENTRY_DECISION_HANDOFF.md) | draft-0.2。ED01〜07の元assertion・影響・処遇案 | draft-0.6。対象EDと両採用記録を対応付ける参照元。元7件の対応は維持され、候補patch・実施結果・個別処遇の承認は未記入 |
| [AP02／03親設計](BEST_PRACTICE_RELEASE_AP02_AP03_REMOVAL_COMPATIBILITY_DESIGN.md) | draft-0.3。撤去R01〜08・維持K01〜06と比較案 | draft-0.8。D03／D04・C06の方針のみ反映。外部利用・候補での到達辺・旧保証の扱いは未確認。採用を撤去許可とみなさない |
| [C07比較設計](BEST_PRACTICE_RELEASE_AP03_C07_SOURCE_CONSTRUCTOR_ARGUMENT_DESIGN.md) | draft-0.1。第3引数の比較とC07-V1〜4。比較時点では未選択 | draft-0.2。Bの採用先と将来の照合条件を記載。比較表と採用決定の所在を区別する |
| [C05／C07採用記録 draft-0.4](BEST_PRACTICE_RELEASE_AP03_C05_C07_COMPATIBILITY_DECISION_DESIGN.md) | 採用記録ファイルなし | §5・D04が主根拠。C05-B＝最上位optionsのProxyを反射前に同期拒否し、非Proxyの許可own値を維持、継承値は読まない。C07-B＝宣言2引数、JSの第3引数は明示undefinedを1個だけ許容。他の第3値・4個以上は同期 `invalid_input`。入力方針に限る |
| [C02〜04／06採用記録 draft-0.2](BEST_PRACTICE_RELEASE_AP03_C02_C04_C06_COMPATIBILITY_REVIEW.md) | 採用記録ファイルなし | §5・D03／C06が主根拠。案PはC05-BのProxy確認に続き、非Proxyの禁止own `synthetic_io` を値・列挙性によらずsignal値・snapshot・target・provider／生成より前に同期 `invalid_input`。旧prepared／後段の拒否Promiseは返さない。C06は専用宣言、残るmoduleでの旧named／namespace、廃止が決まった専用moduleのdeep解決を分ける方針。具体名・撤去・実装は別判断 |

参照元3文書のC05／C07採用記録への版ラベルは計4箇所ともdraft-0.4。先行のAP02撤去範囲基準のdraft-0.2時点にあった「採用記録は未コミット」は同書の読取り基準 `2837181` 時点の記述で、同書draft-0.3では基準HEAD時点の記述として改めた。同書のS01〜07／K01〜04は引き続き**範囲の設計基準**であり、採用判断自体の根拠は `53eff59` の上記主記録に置く。以下のK番号はAP02範囲基準のKで、親設計側の番号とは区別する。

## 2 ED01〜07：旧証拠・採用方針・切る辺・残す辺

「撤去候補」は候補で切ることを審査する辺であり、現行から消えた意味ではない。「未確認」は棚卸し・候補固有の証拠がまだ必要な範囲で、不在とは判定しない。

| ED／旧case | 旧testの直接assertion | `53eff59` の採用方針との対応 | 撤去候補の経路 | 残す通常経路 | 未確認の到達辺・起動0の条件 |
|---|---|---|---|---|---|
| ED01／SA-25 | [元SA](../tests/review/source-status-binding.test.ts)：通常生成sessionへの推測object keyでclaim=false、第3引数付きsource生成が同期 `invalid_input` を含むthrow、capture未呼出し、requests=0 | C07-Bの旧creation object拒否と、C06のclaim export・専用型の扱いを分離。`takeStatus` 自体の呼出し数は元assertionにない | S02：`bounded-source` の第3引数creation分岐、`claimPrivateCompositionSource` → `sourceConstructionClaim`／static登録、外部take／status／capture経路 | K02／04：通常2引数source、同rootの初期source結合・通常status binding／同core会計、後段の通常Permitを残す | 宣言・JS・転送呼出し・別名／再export・深いimportからの旧claim到達を同候補で確認。JS明示undefinedと旧object拒否の境界、通常経路の正対照が不足。requests=0だけで資源未生成とはしない。旧claimの切断範囲と通常source結合の維持根拠が不明なら起動0。 |
| ED02／SA-26 | [元SA](../tests/review/source-status-binding.test.ts)：wrapper静的import後、class own `probeNewStatusAcceptance` なし、`takeStatusAcceptanceProbe()` が同期 `internal_review_error` を含むthrow。最初の取得はこのcaseの直接assertionではない | C06。旧再取得throwと、候補の旧named link失敗・namespace own名不在は別 | S01／06：SAの取得export → `statusProbe`／static登録 → `#runStatusAcceptanceProbe`／専用 `pinStatusProbeFake`、SA wrapperの評価時取得と旧probeへの辺 | K01／04：通常constructor・通常factory・close、lifecycleの通常 `claimStatusBinding` は維持。H側にSA wrapper／旧試験を残す | 残る `bounded-read` の正常load、namedとnamespaceの区別、廃止wrapperのdeep解決、別名／動的辺、JS・宣言・map、休眠登録／runner残留を候補で別々に確認。FX04／PK02の旧対照だけでは、本番側の不在にならない。SAの専用辺と通常lifecycleを分離できる根拠がなければ起動0。 |
| ED03／ND-30 | [元ND](../tests/review/native-session-composition.test.ts)：wrapper静的import後、class own `probeNativeStatusComposition` なし、`takeNativeStatusCompositionProbe()` が同期 `internal_review_error` を含むthrow | C06。SAと別のnamed／namespace／deep境界。旧再取得拒否を候補不在と同一視しない | S01／06：NDの取得export → `nativeStatusProbe`／static登録 → `#runNativeStatusProbe`／専用driver、ND旧rootの評価時取得と旧probeへの辺 | K01／04：通常constructor／close・通常lifecycle結合。純粋診断・無bridge・resource所有の責務はB-03で別扱い、Hの旧試験を維持 | SA側の結果ではND側を確定できない。ND由来の別名／型辺、driverと共有診断の分離、`#probeStatusAcceptance` の旧SA／ND双方の呼出し残り、外部利用は未確認。候補の不在・FX03の旧保証・Dの連続試験は別証拠。UN62は別gate。ND固有の閉包と共有診断の責務を区別できなければ起動0。 |
| ED04／ACK-34 | [元ACK](../tests/review/private-composition-ack.test.ts)：creation内keyのobject／undefined／null各variantでclaim=falseと同期 `invalid_input`、captureは全variant後に未呼出し、同sessionの `chargePayload('x')` 後に1 | C07-B。**creation内のkeyがundefined** と **第3引数そのものが明示undefined** を分離。C06は旧claim公開面の扱い | S02：外部creation objectによるconsumer／captureの採用経路。通常sessionへの会計経路とは分離 | K01／02／04：同sessionの単一会計・通常source／Permit、拒否後の既存session利用と固定close | wrapper／引数転送からの実JS、型だけが消えて実行辺が残る場合、拒否位置と同sessionの後続会計の正対照が未確認。旧assertionのpayload=1を全状態不変へ広げない。旧creationと許容undefinedの識別、同session会計維持の根拠が欠ければ起動0。 |
| ED05／ACK-35 | [元ACK](../tests/review/private-composition-ack.test.ts)：テストがclassに成功を返す `claimCompositionSource` を設置し、creation付きsourceが同期 `invalid_input`、capture未呼出し。設置関数の呼出し数は直接assertしていない | C07-Bの旧creation拒否、C06の公開claim／専用型。旧hookを信頼しない保証と候補で旧入口がないことは別 | S02：外部creation branch／claimと、置換可能な公開verifierを採用経路にしない。テストが設置する名前を現行の製品定義とは数えない | K02／04：固定root内の初期source／ownerの実照合、通常Permit結合。公開verifierや新friendで代用しない | static／prototype／別名の再露出、通常root内部の同一性照合、正規private経路が承認された呼出し元からだけ到達することの証拠が不足。旧hook注入試験とPでの再露出対照を分ける。外部verifier非採用と通常の実照合を区別できなければ起動0。 |
| ED06／ACK-36 | [元ACK](../tests/review/private-composition-ack.test.ts)：`bindReviewReleaseSource` をno-opに置換したsynthetic runのPromiseが `internal_review_error` で拒否。FX05に同じ故障があるとはみなさない | C02〜04案Pは、禁止own `synthetic_io` は外側で同期拒否。C05-Bの通常options／Proxy境界とC06のsynthetic overload・専用型を別確認。元Promise拒否の回復ではない | S03／05／07（R04／07）：synthetic prepareのoverload・`PreparedSummary`・fake I/O／ack／capture・旧fake継続。共有の `bindReviewReleaseSource` 自体は撤去しない | K02／03／04：matched後の同source／Permit／port／登録owner・readyの実結合、通常の省略時同期summary／同core／予約返却・停止／close | fakeと通常のbind到達辺、生成／rollback／stopの共有参照、fake同梱JS／宣言／map・外部Promise呼出しの影響が未確認。通常の実bindingと成功風hookだけでは通らない証拠、元faultの残差・AP04判断が別途必要。旧fake継続と通常bind／停止／解放の境界が不明なら起動0。 |
| ED07／CR04 | [元CR](../tests/review/release-comparison-receipt-session.test.ts)：推測key付きsourceが同期 `invalid_input`、capture／`observeReleaseUtc`／`acceptReleaseObservation` は全て未呼出し | C07-Bの旧creation拒否とC06の専用宣言の扱い。通常の実観測・release判断まで止める仕様ではない | S02／04／07：外部観測receiver／callbackの採用、旧fake専用projection・比較／handoffに向かう辺を共有経路から分離 | K02／03：通常 `#observeRelease`、既存の観測日時・pin済みpolicy・legacy release判断、同owner／Permitと通常stop／close | 通常読取／観測とsynthetic注入の境界、prepare／stop／rollbackの旧時刻参照と共有writer、専用型・動的辺・stale出力は未確認。通常の実観測と旧callback非実行は別証拠。Dのschema拒否で元field／時計位置を代替しない。旧観測hookの分離と通常観測／解放の責務が不明なら起動0。 |

source上の照合起点は[session](../src/servicenow/bounded-read.ts)、[source constructor／通常release](../src/review/bounded-source.ts)、[SA wrapper](../src/review/abort-scope-evidence-source-status-probe.ts)、[ND旧root](../src/review/abort-scope-evidence-native-diagnostic.ts)。名前の存在・静的参照は現行の証拠。候補での不在／通常到達や、外部の実利用を証明しない。

## 3 G01に渡す条件と起動0

1. **採用方針の文書根拠は確定。** `53eff59` の5文書と参照ラベルを照合し、§1の2つの主記録をED各行の適用根拠とする。確定したのはC05-B／C07-B、C02〜04案P、C06の方針とその適用範囲に限る。AP02実装・friend撤去・旧保証の処遇・候補検証・公開は承認しない。
2. **切る側と残す側の到達辺を対にする。** 定義・登録／取得・呼出し・停止／解放・型／再export／動的解決・JS／宣言／両mapを行別に記録し、共有先のownerと残す理由を明示する。旧試験が参照するH側、候補配布物P、開発Dを区別。外部利用、未解決の動的辺、共有writer／解放責務が不明なら、Unknownのまま対応する行を保留する。
3. **G01は未充足。段階AではSL01〜SL04を事前固定として実行済み（2026-11-21、ユーザーの指示。G01・G02は未充足のまま）。P+とP0（15本）とPΔの37行を2026-11-22に事前実行として動かし、P+とP0はすべて合格、PΔはすべてで意図した失敗を検出した（SL12を直した検査器`35356d7`での系列p4・pd3・pd4。G03§9）。SL22は起動0。** ED各行の未確認事項が切る／残す境界や共有責務にかかわる場合、候補patchへの対応と必要な根拠が揃うまで起動しない。段階Aの候補patchは`7ea1102`（sourceの照合は§5）。他の段階のpatchは未確定で、配布層を含む到達閉包と通常経路の維持は未証明。G02の旧保証処遇と実行許可、G03の段階別pin、G04の終了確認・予約は別gate。ここで先に必要なのは変更範囲と通常ownerを説明できる根拠であり、AP05実行後にしか得られない配布物の出力・digest・実行結果をG01の前提にはしない。それらを確認済みとも扱わない。
4. **2026-11-27、G01は充足とした（§9）。** 候補patchを `9ad7d6d` とし、7件のEDの行を説明できた。外部利用のUnknownの行は保留のままで、3の記述は充足の前のもの。

## 4 静的確認

draft-0.3では `53eff59` の変更対象が採用記録2文書・参照元3文書だけであること、両主記録の採用節と限定範囲、参照ラベル4箇所がdraft-0.4で揃うことを照合した。ED01〜07の元assertion・撤去候補・維持Kはdraft-0.2と同じ。各行の未確認事項と起動0の対応、復帰したローカル参照、差分が本MDのみであることを静的に確認した。draft-0.4時点の数は、表2・ローカル参照21（重複を除き17）・明示anchor0で、下段のdraft-0.2時点の数は当時のもの。

基準`16e7148`で、§1の各資料のHEAD版（入口引渡しdraft-0.2、AP02／03親設計draft-0.3とR01〜08／K01〜06、C07比較draft-0.1、AP02撤去範囲基準draft-0.2と採用記録が未コミットである旨）と作業中の版（入口引渡しdraft-0.6、C05／C07採用記録draft-0.4、C02〜04／06採用記録draft-0.2）、§2で挙げたsourceの識別子（`claimPrivateCompositionSource`、`sourceConstructionClaim`、`#runStatusAcceptanceProbe`、`pinStatusProbeFake`、`#runNativeStatusProbe`、`#probeStatusAcceptance`、`#observeRelease`、`bindReviewReleaseSource`、`PreparedSummary`、`claimStatusBinding`、take系2関数）の所在、`claimCompositionSource` がsrcになくテストが設置する名前であること、SA-25・SA-26・ND-30・ACK-34〜36・CR04の直接assertionを静的に照合した。以下の数はdraft-0.2時点で、本書に新規IDはなく（ED／S／K／C方針は他文書への参照キー）、表2・ローカル参照18（重複を除き14、未追跡2ファイルはリンクにしない）・明示anchor0、参照先・表列数・末尾改行・差分空白を確認した。製品・試験・設定の差分はなく、実行・build／pack・process操作は行っていない。

## 5 段階A（`7ea1102`）のED06の行：sourceの静的照合（2026-11-21）

2026-11-21、ユーザーが候補の範囲を段階A（ED06の撤去単位だけ）とし、G01をsourceの静的照合で先に行うことを承認した。対象は候補用branch `candidate/ed06-ap02-stage-a` の `7ea1102e1177ca1231cf06f5ed12b75391cc57d8`／tree `de86a758cc26067329a7215070440f89c6e506f9`。照合はファイルの読取りとgrepによる。build後のJS・宣言・mapでの確認は、G03のSL02〜SL04の後に行う。

| 区分 | 照合した辺 | 結果 |
|---|---|---|
| 切る辺（S03） | `prepareNewReviewComposition` のsynthetic用の入口と戻り値の型 `PreparedSummary`、`#prepareCompositionIO`、`#finishCompositionTime` の定義・呼出し | `src` 全体で参照0。optionsで受け付けるのは `signal` と `limits` だけで、ownの `synthetic_io` とProxyは入口で同期の `invalid_input`。戻り値は同期の `ConstructorSummary` だけ |
| 切る辺（S05） | `review-composition-fake-io` へのimport（静的・動的）、`pinCompositionFakeIO`・`CompositionFakeIO` | moduleは削除され、`src` 全体で参照0。`src` の動的importに該当するものはない |
| 切る辺（S07の旧時刻継続） | `#releaseInput*`・`ReleaseInputOrigin`／`ReleaseInputProjection`、`#releaseObservation`・`#releaseComparison*`・`#releaseTimeDiagnostic`、`#captureReleaseInput`・`#consumeReleaseInput`・`#failReleaseInput`、`stop()` と `#close()` からの `#clearReleaseComparison` | `src` 全体で参照0。sessionから `createReleaseObservation`・`createReleaseTimeHandoff`・`createReviewBootstrapContract` へのimportもない。値moduleのファイル自体は残す（S04の初回撤去対象外） |
| 残す辺（K04） | options省略時の `#prepareComposition` → `#openComposition` → transport claim → `bindInitialSource` → `claimStatusBinding` → 同coreの会計 | すべて残る。通常経路は `creation===undefined` のとき実際に2引数でsourceを作るようになった（AP02-K04の要求） |
| 残す辺（K02） | sourceの `bindReviewReleaseSource`（session側の定義）、`releasePortFor`、`#requirePermit` | 定義と、`bounded-source.ts` からの通常の呼出しが残る |
| 残す辺（K03・停止） | `stop()` からの `#compositionRevoke?.()`、`#close()` の `source_transport`・`registered_owner`・`core`・`abort_listener` の解放 | すべて残る |
| 範囲外 | SA・NDのstatus probeの経路（`creation` を渡す `#openComposition` の呼出し、`fake_io:true` の結果の型） | 残っている。S01・S02・S06の段階で扱う |
| 配布の範囲 | `package.json` の `files` | `dist/` 全体を含み、除外は評価・検索・R2・abort-scope-evidenceの4系統だけ。fake I/Oの成果物が出ないことは、空build（SL02）とpackの一覧（SL03）で確かめる |

候補用branch（`7ea1102e1177ca1231cf06f5ed12b75391cc57d8`／tree `de86a758cc26067329a7215070440f89c6e506f9`）で、2026-11-21に型検査とlintを実行した。依存は同commitのlock（`32a24ae`と同一）から `npm ci --offline` で入れた。`npm run type-check`（`tsc --noEmit`、対象は `src`）はエラー0。`npm run lint`（`eslint src tests`）はエラー0・警告374件で、`32a24ae` の同じlintと警告の内容が一致し、増減はなかった。build（`dist` の生成）と試験は行っていない。記録は`/Volumes/HD/ServiceNow-MCP-ed06-ap02/static-checks-7ea1102/`にある。

ED06の行の「未確認の到達辺」のうち、sourceで読める範囲は上のとおり説明できた。

2026-11-21のSL01〜SL04（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§6）で、配布層も確かめた。tarball（SHA-256 `505f4009b161…`、437エントリ）に `review-composition-fake-io` のJS・宣言・mapは含まれず（旧版の441エントリから4つ減った）、展開した `dist` のどのファイルにも、消した名前（`PreparedSummary`、`prepareCompositionIO`、`clearReleaseComparison`、`ReleaseInputProjection`、`pinCompositionFakeIO`、`synthetic_io`、`review-composition-fake-io`）は現れなかった。

外部のPromise利用者への影響（Unknown）、元faultの残差とAP04の判断は、この照合では確かめていない。G01は未充足のまま（ED01・03・04・05・07の行が残る。ED02の行は§6で照合済み。ED06の行の配布層は上記のとおり確認済み）。段階AではSL01〜SL04を事前固定として実行済み（2026-11-21、ユーザーの指示。G01・G02は未充足のまま）。P+とP0（15本）とPΔの37行を2026-11-22に事前実行として動かし、P+とP0はすべて合格、PΔはすべてで意図した失敗を検出した（SL12を直した検査器`35356d7`での系列p4・pd3・pd4。G03§9）。SL22は起動0。

2026-11-22の追記：候補 `7ea1102` では、`resolveRelease` が `matched` でPermitとportを作った直後に、同期的に `session.bindReviewReleaseSource` → `owner.bindSource` を呼ぶ。portが得られない場合や結合に失敗した場合は、`resolveRelease` は拒否され、Permitは呼出し元に返らない（`src/review/bounded-source.ts`、`src/servicenow/bounded-read.ts`）。このため、通常の入口では、結合のないPermitがmetadataの取得に届かない。ED06の負対照（`matched` のまま登録結合だけが欠けた状態）は、実行経路を差し替えない限り作れない。この照合を根拠の一つとして、ED06の処遇は2026-11-22に非提供案へ変更された。

## 6 次の段階（`e34bfd1`）のED02の行：sourceの静的照合（2026-11-22）

2026-11-22、ユーザーが、ED02の行を次の段階の候補でsourceの静的照合により確かめることと、その照合の範囲を承認した。照合の範囲は、§2のED02の行と、[AP02の撤去範囲](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)のS01・S06（SA側）の定義から、結果を見る前に決めたもの。対象は候補用branch `candidate/ed02-ap02-stage-b` の `e34bfd1aa223d5dedbecc29301c2a4543535a101`／tree `eee8771deb2567587018e3bd39f6231f9a10ba83`（段階Aの候補 `7ea1102` の上に、S01・S06のうちSAの部分だけを撤去したもの）。照合は、treeを `git grep`（単語として）で探し、該当箇所を読む方法で行い、手元のファイルは変えていない。比べるため、撤去の前の `7ea1102` も同じ方法で数えた（数は `src/` の行の数）。

| 区分 | 照合した辺 | 結果（`7ea1102` → `e34bfd1`） |
|---|---|---|
| 切る辺C1（S01） | SAの取得口 `takeStatusAcceptanceProbe` のexport | 3 → 0（撤去の前は、`bounded-read.ts` の定義1行と、旧wrapperの中のimportと呼出しの2行） |
| 切る辺C2（S01） | module上のslot `statusProbe` | 3 → 0 |
| 切る辺C3（S01） | `static {}` の中のSAの登録の代入（`statusProbe=` を含む行。NDの代入は除く） | 2 → 0（撤去の前の2行は、登録の代入と、取得口の中の消去） |
| 切る辺C4（S01） | private runner `#runStatusAcceptanceProbe` | 2 → 0 |
| 切る辺C5（S01） | SA専用の `pinStatusProbeFake` と、SAの型 `StatusAcceptanceProbe`・`StatusAcceptanceSummary` | 2・3・2 → 0・0・0 |
| 切る辺C6（S06） | 旧SA wrapper（`src/review/abort-scope-evidence-source-status-probe.ts`）と、そのexport `probeNewStatusAcceptance`、`src` からwrapperへのimportと再export | wrapperのファイルはあり → なし。`probeNewStatusAcceptance` は1 → 0。`src` からwrapperを指す参照は、どちらも0（wrapperは入口で、`src` のほかのmoduleからは参照されていなかった） |
| 残す辺R1（K01） | 通常のconstructor（`bounded-read.ts` の311行目）、通常のfactory `createBoundedReadSession`、`close()`（516行目） | すべて残る（factoryは4行 → 4行） |
| 残す辺R2（K04） | lifecycleの通常の `claimStatusBinding`（`review-evidence-lifecycle.ts` の定義と、sessionとworkflowからの呼出し） | 3行 → 3行で残る |
| 残す辺R3（NDと共有） | NDの取得口 `takeNativeStatusCompositionProbe`、slot `nativeStatusProbe`、`static {}` の中のNDの代入、`#runNativeStatusProbe`、共有の `#probeStatusAcceptance` | NDの部品はすべて同じ数で残る（3・3・1・2）。`#probeStatusAcceptance` は3 → 2で、消えた1行はSAのrunnerからの呼出し。定義とNDのrunnerからの呼出しは残る |

sourceでは決められない辺は、次の段階の事前実行の記録を参照した（どの系列もユーザーの照会で合格。[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§11・§12、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§17）。

| 区分 | 辺 | 参照した記録 |
|---|---|---|
| D1 | 残る `bounded-read` の正常なload、namedとnamespaceの区別、別名・動的な辺、JS・宣言・map、休眠した登録・runner | SL18が段階 `B` で合格（e34bfd1のp1）。SAの9行はすべて検出（e34bfd1のpd2） |
| D2 | 廃止wrapperのdeep解決（配布物にないこと） | e34bfd1のr1で、`dist` は段階Aより旧wrapperの4つ（JS・宣言・2つのmap）だけ少なく、tarball（437エントリ）にも含まれない。SL18の記録の `wrapper_deep_resolution` は `not_found` |

§2の「H側にSA wrapper／旧試験を残す」は、固定版の経路（`32a24ae`、作業場所 `ServiceNow-MCP-old-32a24ae`）に、旧wrapper（`src/review/abort-scope-evidence-source-status-probe.ts`）と旧試験（`tests/review/source-status-binding.test.ts`）が残っていることを、読むだけで確かめた。

これで、ED02の行は、切る辺が消え、残す辺が残ることをsourceで確かめ、配布層と動的な辺は事前実行の記録で確かめた。G01は、ED01・03・04・05・07の行が残り、未充足のまま。ED03（ND、回復先行案）は、NDの撤去の段階まで残る。

## 7 NDの段階（`773c3bd`）のED03の行：sourceの静的照合（2026-11-23）

2026-11-23、ユーザーが、ED03の行をNDの段階の候補でsourceの静的照合により確かめることと、その照合の範囲を承認した。照合の範囲は、§2のED03の行と、[AP02の撤去範囲](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)のS01・S06（ND側）とS02の定義から、結果を見る前に決めたもの。対象は候補用branch `candidate/ed03-ap02-stage-c` の `773c3bd83fa1d8b0374d73a041cec9304e0f9718`／tree `041c61d24c059a15fa2ed36ea938d66e744dd82e` で、撤去の前のSAだけの段階の候補 `e34bfd1` と比べた。数は `src/` の中で、名前を単語として数えた行の数（`#` で始まる名前と、`=` や型の注釈を含む形は、文字列として数えた）。

| 区分 | 照合した辺 | 結果（`e34bfd1` → `773c3bd`） |
|---|---|---|
| 切る辺C1（S01） | NDの取得口 `takeNativeStatusCompositionProbe` のexport | 3 → 0（撤去の前は、`bounded-read.ts` の定義とND旧rootのimport・評価時の取得） |
| 切る辺C2（S01） | module上のslot `nativeStatusProbe` | 3 → 0 |
| 切る辺C3（S01） | `static {}` の中のNDの登録の代入（`nativeStatusProbe=` を含む行） | 2 → 0（撤去の前の2行は、登録の代入と、取得口の中の消去） |
| 切る辺C4（S01） | private runner `#runNativeStatusProbe` | 2 → 0 |
| 切る辺C5（S01、driver） | 共有の `#probeStatusAcceptance`、その中の `native.begin`／`native.run`、NDの型 `NativeStatusProbeScope`・`NativeStatusDriver`・`NativeStatusCompositionResult`・`NativeStatusProbe`、`StatusProbeFake`、`StatusObservation` | 2・2・6・4・4・3・3・4 → すべて0（`NativeStatusProbeScope` の6行には、ND旧rootの行を含む） |
| 切る辺C6（S06） | ND旧root（`src/review/abort-scope-evidence-native-diagnostic.ts`）、そのexport `probeNativeStatusComposition`、`src` からND旧rootへのimport | ND旧rootのファイルはあり → なし。`probeNativeStatusComposition` は1 → 0。`src` からND旧rootを指すimportは、どちらも0（ND旧rootは入口で、`src` のほかのmoduleからは参照されていなかった） |
| 残す辺R1（K01） | 通常のconstructor（`bounded-read.ts`）、通常のfactory `createBoundedReadSession`、`close()` | すべて残る。constructorは311行目 → 195行目、`close()` は516行目 → 400行目（撤去で行が詰まった）。factoryは4行 → 4行 |
| 残す辺R2（K04） | lifecycleの通常の `claimStatusBinding`（`review-evidence-lifecycle.ts` の定義と、sessionとworkflowからの呼出し） | 3行 → 3行で残る |
| 残す辺R3（S02の範囲、休眠） | `sourceConstructionClaim`・`claimPrivateCompositionSource`・`#compositionKey`・`#compositionRevoke`・`#openComposition` の `creation` 引数（`creation?:CompositionSourceConstruction`） | どれも残る（3 → 3、3 → 3、8 → 4、6 → 4、2 → 2）。`#compositionKey`・`#compositionRevoke` で消えた行は、撤去した `#probeStatusAcceptance` の中で書き込んでいた行で、残りは消去・参照の行（[AP02の撤去範囲](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)§5のとおり休眠し、S02の段階で撤去する） |
| 残す辺R4（B-03の範囲） | ND旧rootのhelper（`-state`・`-facts`・`-pure-fixture`） | 3つのファイルとも残る |

sourceでは決められない辺は、NDの段階の事前実行の記録を参照した（どの系列もユーザーの照会で合格。[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§15、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§20）。

| 区分 | 辺 | 参照した記録 |
|---|---|---|
| D1 | 残る `bounded-read` の正常なload、namedとnamespaceの区別、別名・動的な辺、JS・宣言・map、休眠した登録・runner・driver | SL19が段階 `C` で合格（773c3bdのp1）。NDの10行はすべて、期待した1つの理由ちょうどで検出（773c3bdのpd1） |
| D2 | ND wrapperのdeep解決（配布物にないこと） | 773c3bdのr1で、`dist` はe34bfd1のr1よりND旧rootの4つ（JS・宣言・2つのmap）だけ少なく、tarball（437エントリ）にも含まれない。SL19の記録の `wrapper_deep_resolution` は `not_found` |

§2の「Hの旧試験を維持」は、固定版の経路（`32a24ae`、作業場所 `ServiceNow-MCP-old-32a24ae`、変更なし）に、ND旧root（`src/review/abort-scope-evidence-native-diagnostic.ts`）、旧ND-30（`tests/review/native-session-composition.test.ts` の「keeps the entry out of the runtime class and consumes the fresh-fake friend only once」）、FX03（`tests/review/fixtures/compiled-native-session-composition.mjs`、旧版の `package-http-classification.mjs` から実行）が残っていることを、読むだけで確かめた。

これで、ED03の行は、切る辺が消え、残す辺が残ることをsourceで確かめ、配布層と動的な辺は事前実行の記録で確かめた。旧再取得の拒否を候補の不在と同一視しない（§2）ため、その保証の扱いは[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6のとおり個別再審査で決める。G01は、ED01・04・05・07の行が残り、未充足のまま。

## 8 S02の段階（段階 `full`、`9ad7d6d`）のED01・04・05・07の行：sourceの静的照合（2026-11-25）

2026-11-25、ユーザーが、ED01・04・05・07の行を段階 `full` の候補でsourceの静的照合により確かめることと、その照合の範囲（C1〜C8、R1〜R7、D1〜D4、H）を承認した。範囲は、§2の4行、[AP02の撤去範囲](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)のS02・S04・S07とK01〜K04、撤去の一覧（同§6のA1〜A10・B1〜B6・D1〜D4）、[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6の表の点（f・i・mなど）の定義から決めた。候補のsourceの一部と `773c3bd` との差分は、撤去と検査の設計のときに読んでいたため、結果を見る前に決めたものではない。知っている結果で項目を選ばないように、定義から決めた。

対象は候補用branch `candidate/s02-ap02-stage-full` の `9ad7d6d46d2f682a43f0a4a055f8b06007754026`／tree `4d035227bdbb6b7c057393d96ee7584264591221`。S02とS07の残りは撤去の前の `773c3bd` と、ED07のS04の旧時刻は `d70b4c6`（`7ea1102` の親）・`7ea1102` と比べた。数は `src/` の中で、名前を単語として数えた行の数（`#` で始まる名前と `static {` は、文字列として数えた）。候補のworktreeと展開物には触れず、build・検査・試験はしていない。

切る辺（期待は `9ad7d6d` で0）：

| 区分 | 照合した辺 | 結果（`773c3bd` → `9ad7d6d`） |
|---|---|---|
| C1（S02） | `claimPrivateCompositionSource`（定義・import・呼出し） | 3 → 0 |
| C2（S02） | slot `sourceConstructionClaim`、`static {}` での登録 | 3 → 0、`static {` は1 → 0 |
| C3（S02） | `CompositionSourceConstruction`、sourceのconstructorの第3引数とcreationの分岐、`takeStatus`・`rejectStatus`・`capture` の採用 | `CompositionSourceConstruction` は4 → 0、`takeStatus` は4 → 0、`rejectStatus` は2 → 0。sourceとsessionの2つのファイルの中で、`creation` は9 → 0、`capture` は2 → 0。`src` 全体では `creation` が10行、`capture` が19行残るが、どれもこの2つのファイルの外にある別の用途（toolの説明文、xlsxの解析、abort-scope-evidenceとnative adapterの変数など）で、旧creationの採用ではない |
| C4（S02） | `StatusAcceptanceDraft`、`statusPermissions` | 3 → 0、3 → 0 |
| C5（S02） | `observeReleaseUtc`・`acceptReleaseObservation`・`observeUtc`・`acceptObservation`、`#observeRelease` の4つの引数 | 2・2・3・4 → すべて0。`#observeRelease` の引数は4つ → 0 |
| C6（S07） | `#compositionKey`・`#compositionSource`・`#compositionRevoke` と、`stop`・`check`・`#close`・`#rollbackConstruction`・`#openComposition` の参照 | 4・4・4 → すべて0（どの参照も消えた）。`#openComposition` の `creation` 引数も消えた |
| C7（S04・S07、ED07） | 旧時刻の型・`#releaseInput*`・`#releaseObservation`・`#releaseComparison*`・`#releaseTimeDiagnostic`・`#clearReleaseComparison`・`#prepareCompositionIO`・`#finishCompositionTime`、sessionからの旧観測・handoffのimport（`d70b4c6` → `7ea1102` → `9ad7d6d`） | どれも `7ea1102` で0になり、`9ad7d6d` でも0（`d70b4c6` では、`ReleaseInputOrigin` 2、`ReleaseInputProjection` 4、`captureReleaseInput` 2、`consumeReleaseInput` 2、`failReleaseInput` 6、`clearReleaseComparison` 7、`prepareCompositionIO` 2、`finishCompositionTime` 2、`PreparedSummary` 3、`#releaseInput` 25、`#releaseObservation` 6、`#releaseComparison` 14、`#releaseTimeDiagnostic` 2。sessionの旧時刻のmoduleと関数の行は7 → 0 → 0） |
| C8（S02、ED05） | 外部のverifierの口 `claimCompositionSource` | 0 → 0（期待どおり、どちらも0）。sourceのclassのstaticは `releasePortFor` だけ、sessionのclassのstaticは `create` と `prepareNewReviewComposition` だけ |

残す辺：

| 区分 | 照合した辺 | 結果 |
|---|---|---|
| R1（K01、ED04） | constructor、`create`、`createBoundedReadSession`、`close`、`chargePayload` → 同じbudgetの書込み | 残る。sessionのconstructor・`chargePayload`・`chargePayloadBytes`・`#adopt` は `773c3bd` と同じ本文。`client.ts`・`review-canonical-budget.ts` は同じblob。`bounded-read.ts` の差分は一覧のA1〜A10だけ |
| R2（K02、ED01・05・07） | sourceを作る全呼出し、`releasePortFor`、`#requirePermit`、`bindReviewReleaseSource` → `bindSource` | 作る呼出しは3か所（`bounded-source.ts`、`update-set-adapter.ts`、`bounded-read.ts` の `#openComposition`）で、どれも2引数。`Reflect.construct` の呼出しと、sourceのclassの継承はない。`releasePortFor` 3 → 3、`bindReviewReleaseSource` 2 → 2、`bindSource` 14 → 14、`claimStatusBinding` 3 → 3、`bindInitialSource` 3 → 3。`releasePortFor`・`#requirePermit` は同じ本文 |
| R3（K04、ED01・04・05。表の点i） | `#openComposition` の順序と、渡す参照 | 順序は、sourceの生成 → transport claim → `bindInitialSource` → `claimStatusBinding` → `takeBootstrapAccounting` → `connectAccounting` → `bindSource` で残る。`bindInitialSource` と `claimStatusBinding` には、同じhandle（`claim.value`）・`this.#snapshot`・`this.#runLease`・同じ変数の `source` を渡し、`bindSource` には、同じ `this`・`#snapshot`・`#budget`・`#runLease`・`#runOwner` と、同じ `source` を渡す。差分は、A6の引数とsourceの生成の行だけ。受ける側の `review-evidence-lifecycle.ts` は同じblob。`#prepareComposition`・`#checkComposition` は同じ本文 |
| R4（K02の判定、ED07。表の点f） | `#observeRelease`・`#completeRelease` の分岐 | `#observeRelease` の差分は、C5の引数、`readRows()` を `this.#readReleaseRows()` に、`guard()` を `this.#session.assertActive()` に書いたこと（D1。どちらも、それまでの既定値）、`observedAt??` を除いたこと（B6）だけで、ほかの分岐は同じ。`#completeRelease`・`#readReleaseRows`・`#projectReleaseRows`・`resolveRelease` は同じ本文。判定に使う `result-schema-v2.ts`・`target-selection.ts`・`review-release-config.ts`・`source-values.ts`・`release-family.ts` は同じblob |
| R5（K03、ED07。表の点m） | `run`・`guarded`・期限のtimer・`stop`・`check`・`#close`・`#rollbackConstruction`、constructorの失敗時の経路 | `run`・`guarded`・constructor（期限のtimerと失敗時の経路を含む）は同じ本文。`stop`・`check`・`#close`・`#rollbackConstruction` の差分は、A7〜A10の1行ずつだけ（`stop` の `#compositionRevoke?.()`、`check` の先頭の `#compositionKey` の分岐、`#close` の `source_transport` の行、`#rollbackConstruction` の `release('source_transport', …)` の引数と3つのfieldの消去）。解放の順番（`source_transport` → `registered_owner` → `core` → `abort_listener` → `deadline_timer` → `phase_timer` → `phase_controller` → `controller` → `admission` → `snapshot`）は残り、`source_transport` は `undefined` で呼ぶ行が残る（D3） |
| R6（C07-B） | constructorの先頭の判定 | constructorの本文の最初の文で、`#session`・`input` の代入より前。見るのは引数の個数と、第3引数が `undefined` かどうかだけで、余剰引数の中身に触れない。classのfieldの初期化は、この判定より前に走る（受入れの条件でも、初期化・割当て0は求めていない） |
| R7（S04） | 純粋な値module6つと `update-set-adapter` | `release-comparison-receipt`・`release-comparison`・`release-family`・`release-observation`・`release-time-handoff`・`release-time-owner`（と `construction-state`）、`update-set-adapter.ts` は、`d70b4c6`・`773c3bd`・`9ad7d6d` で同じblob |

表の点mは、途中のrollbackの経路をS02の撤去が変えたかどうかだけを見た。動かして確かめたものではなく、部分的のまま。

sourceでは決められない辺は、記録を参照した。

| 区分 | 辺 | 参照した記録 |
|---|---|---|
| D1 | 残るmoduleの正常なload、named・namespace、S02の辺、動的な辺 | `9ad7d6d` のp1でSL16〜SL21・SL23が段階 `full` で合格、pd1で群 `sa`・`nd`・`s02` の37行を検出（どちらも照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§17） |
| D2 | 旧時刻の配布層（JS・宣言・map） | p1のSL20が合格、pd2でMT33〜MT43を検出（照会は合格、同上） |
| D3 | tarballと展開物 | r1のSL03・SL04（照会は合格、同上）。承認した案にはなかったが、空の出力先からのbuildについて、r1のSL02も参照した |
| D4 | classの口、行き先の分からない動的import、すべてのmap（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6の表の点j・k・h） | 照合の時点では未実施。2026-11-25のp2系列のSL23で合格（照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§18。mapには埋め込みsourceがなく、示せるのは `sources` と `names` まで）。検査器の感度（MT93〜MT97）は、同日のpd3系列で5行とも期待した1つの理由ちょうどで検出した（照会は合格。[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§13） |

Hは、固定版の経路（`32a24ae`、作業場所 `ServiceNow-MCP-old-32a24ae`、HEADは `32a24ae1947383d89577a18dac77c49ff55b24b8`、変更なし）に、4件の旧試験（`source-status-binding.test.ts`・`private-composition-ack.test.ts` の2件・`release-comparison-receipt-session.test.ts`）と、旧い部品（`bounded-read.ts`・`bounded-source.ts` の `claimPrivateCompositionSource`）が残り、`32a24ae` と同じ内容であることを、読むだけで確かめた。旧試験のファイルは、mainでも `32a24ae` と同じ内容。

期待と違う点はなかった。これで、ED01・04・05・07の行は、切る辺が消え、残す辺が残ることをsourceで確かめた。配布層と実行時では、次が残る（記号は[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6の表の点）。追加の系列は、SL12・SL17・SL23（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§13）。

| ED | 追加の系列で確かめる点 | 部分的とした点、個別再審査に残る点 |
|---|---|---|
| ED04 | a・b・c・d・e（SL17）、l（SL12） | 予約（d）は部分的。旧claimが `false` を返す保証 |
| ED05 | a・b（SL17）、h・j・k（SL23） | ― |
| ED01 | a・b・c（SL17）、h・j・k（SL23） | 旧claimが `false` を返す保証 |
| ED07 | a・b（SL17）、f・g・n（SL12）、h（SL23） | 途中のrollback（m）は部分的 |

旧claimが `false` を返す保証を候補の不在と同一視しない（§2）ため、ED01とED04のその扱いは個別再審査で決める。外部利用はUnknownのまま。G01は未充足のまま。

2026-11-25のp2系列（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§18）で、上の表の「追加の系列で確かめる点」は、SL12・SL17・SL23の検査がすべて合格した（照会は合格）。検査器の感度は、新しい31行を同日のpd3系列ですべて検出した（照会は合格）。今の22行も、同日のpd4系列ですべて検出した（照会は合格）。これで、上の表の「追加の系列で確かめる点」は、事前実行としてはすべて動かした。部分的とした点と個別再審査に残る点、外部利用（Unknown）は残り、G01は未充足のまま。

上の表の「部分的とした点、個別再審査に残る点」は、照合のときのもの。その後、項目1の案を書くときに見つかった不足o〜acの扱いが承認され、部分的とする点や個別再審査に残る点が増えている（s・t・v・x・y・z、ED05・ED07の拒否の位置のac、検査を直す点）。今の一覧は[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6の「項目1の案と、不足の扱い」にある。

検査を直す点（o〜r・w・aa・ab）は、その後に直し、同日のp3・pd5・pd6系列で動かした（どれも照会は合格、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§19）。ED04の項目1は同日に記入し、そのときに見つかった不足adとaeが加わった（どちらも部分的。一覧は、[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6の「ED04の項目1の記入」）。ED05の項目1も同日に記入し、不足afが加わった（部分的。同§6の「ED05の項目1の記入」）。ED01の項目1も同日に記入し、afはED01にもかかり、不足agがED01とED04に加わった（ED01は合格のまま限界、ED04は部分的。同§6の「ED01の項目1の記入」）。ED07の項目1も同日に記入し、afはED07にもかかり、不足ah・ai（部分的）とaj（合格のまま限界）が加わった（同§6の「ED07の項目1の記入」）。

## 9 段階 `full` の候補 `9ad7d6d` でのED02・03・06の行の照合と、G01の充足（2026-11-27）

2026-11-27、ユーザーがG01・G02の充足の票をおすすめ案で承認した。G01について承認したのは、次の4点。

| 論点 | 承認した内容 |
|---|---|
| 1 候補patch | G01の候補patchを、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§21で承認した段階 `full` の `9ad7d6d46d2f682a43f0a4a055f8b06007754026`（tree `4d035227bdbb6b7c057393d96ee7584264591221`）とする。AP02のS01〜S07を撤去した最後の段階で、正式の検証の対象と同じ |
| 2 ED02・03・06の行の照合 | §5〜§7で使った辺を、`9ad7d6d` のsourceで、読むだけでもう一度照合する。期待は、動かす前に決めた |
| 3 Unknown | 外部利用（ED06の外部影響確認の段階1）はUnknownのままとし、対応する行を保留した形で入場を認める（§3の2）。Unknownは解除せず、AP06は止めたまま |
| 4 部分的な点と回復しない点 | G01の対象外とする。扱いは[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§8に残す |

照合の方法は、候補のcommitのobjectを `git grep`（`src/` の中。名前は単語として数え、単語として数えられない形（`#`・引用符・ハイフン・点を含むもの）は文字列として数えた）で数え、ファイルの有無を `git cat-file` で確かめるもの。候補のworktreeと展開物には触れず、build・検査・試験はしていない。期待は、動かす前にスクリプトに書いて固定した（切る辺は0、残す辺はあること、`claimStatusBinding` は3行（§6・§8と同じ）、ND旧rootのhelperの3つのファイルはあること）。§5の残す辺（K03・停止）にあった `stop()` からの `#compositionRevoke?.()` は、S02の段階でS07の残りとして撤去した（[AP02の撤去範囲](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)§6のA7）ため、期待を0とした。停止と解放の順番は§8のR5で照合済み。

スクリプトに入れたのは、§5〜§7の切る辺と、残す辺のうち下の表のものである。表に入れていない§5〜§7の辺は、次のとおり確かめた。§8で `9ad7d6d` について照合済みのもの：通常のconstructorと `close()`（§6・§7のR1）は§8のR1、§5のK04の「通常経路は `creation===undefined` のとき実際に2引数でsourceを作る」と、sourceの生成からの順序は§8のR2・R3、§5のS07の「値moduleのファイル自体は残す」は§8のR7、S02の休眠した部品（§7のR3）は§8のC1・C2・C6。§6のR3（NDと共有）は、ND側を撤去したため残す辺ではなくなり、NDの部品は下の表のED03の切る辺として見た。§8にもスクリプトにもなかったものは、同日に、期待を先に決めて、`9ad7d6d` のsourceを読むだけで照合した（表の後の「足りなかった辺の照合」）。sessionからの3つのimportと§5のS03のoptionsの受付（E1〜E6）、§5の「配布の範囲」（E7）、§5のK02の「定義と、`bounded-source.ts` からの通常の呼出し」の場所（E8）である。

| ED | 切る辺（期待は0） | 残す辺 | 結果 |
|---|---|---|---|
| ED06（§5） | `PreparedSummary`、`#prepareCompositionIO`、`#finishCompositionTime`、`review-composition-fake-io`、`pinCompositionFakeIO`、`CompositionFakeIO`、`#releaseInput`、`ReleaseInputOrigin`、`ReleaseInputProjection`、`#releaseObservation`、`#releaseComparison`、`#releaseTimeDiagnostic`、`#captureReleaseInput`、`#consumeReleaseInput`、`#failReleaseInput`、`#clearReleaseComparison`、`src/review/review-composition-fake-io.ts`（ファイル） | `#openComposition` 2、`bindInitialSource` 3、`claimStatusBinding` 3、`bindReviewReleaseSource` 2、`releasePortFor` 3、`#requirePermit` 4、`'registered_owner'` 8、`'core'` 19、`'abort_listener'` 7。`#compositionRevoke` は0（A7） | 期待どおり |
| ED02（§6） | `takeStatusAcceptanceProbe`、`statusProbe`、`#runStatusAcceptanceProbe`、`pinStatusProbeFake`、`StatusAcceptanceProbe`、`StatusAcceptanceSummary`、`probeNewStatusAcceptance`、旧SA wrapperのファイルとそれを指す参照 | `createBoundedReadSession` 4 | 期待どおり |
| ED03（§7） | `takeNativeStatusCompositionProbe`、`nativeStatusProbe`、`#runNativeStatusProbe`、`#probeStatusAcceptance`、`native.begin`、`native.run`、`NativeStatusProbeScope`、`NativeStatusDriver`、`NativeStatusCompositionResult`、`NativeStatusProbe`、`StatusProbeFake`、`StatusObservation`、`probeNativeStatusComposition`、ND旧rootのファイルとそれを指すimport | ND旧rootのhelper（`-state`・`-facts`・`-pure-fixture`）の3つのファイル | 期待どおり |

56の辺のすべてで期待どおりで、一致しないものは0だった。数は行の数で、残す辺の数は記録のためのもの（期待は「あること」。`claimStatusBinding` だけは3行を期待した）。スクリプトと出力は、HDDの `/Volumes/HD/ServiceNow-MCP-ed06-ap02/static-checks-9ad7d6d/` に置き、SHA256SUMSを付けた（スクリプト `70a81cd9e3fa…`、出力 `13c5282f2a45…`）。

足りなかった辺の照合（2026-11-27）：期待は、読む前に次の6つに決めた。E1 session（`src/servicenow/bounded-read.ts`）にstaticの `prepareNewReviewComposition` がある。E2 そのoptionsの受付は、ownのkeyとして `signal` と `limits` だけを受け付け、ほかのown key（`synthetic_io` を含む）を拒否する。E3 Proxyのoptionsを拒否する。E4 E2・E3の拒否は、同期に `invalid_input` を投げる（Promiseを返さない）。E5 戻り値は同期の `ConstructorSummary`（`PreparedSummary` やPromiseではない）。E6 `bounded-read.ts` に、3つの名前（`createReleaseObservation`・`createReleaseTimeHandoff`・`createReviewBootstrapContract`）を含む行はない。

6つとも期待どおりだった。`prepareNewReviewComposition` は `bounded-read.ts` の110行目にある、asyncでないstaticで、戻り値の型は `ConstructorSummary`。optionsがobjectでないか、`types.isProxy` が真なら `BoundedReadError('invalid_input')` を投げ、`Reflect.ownKeys` で見たown keyに `signal`・`limits` 以外のものがあるか、data propertyでないものがあれば、同じく `invalid_input` を投げる。catchは `BoundedReadError` をそのまま投げ直す。`PreparedSummary` は `src` に0行。E6の3つの名前は `bounded-read.ts` に0行（`createReviewBootstrapContract` をimportしているのは、sessionではない `review-evidence-lifecycle.ts`）。期待と記録（読んだ範囲の写し）は、HDDの同じ場所に置き、SHA256SUMSを付け直した（期待 `ab27cdcf6c32…`、記録 `bb2df2a25704…`）。

足りなかった辺の照合の続き（2026-11-27）：E7・E8の期待は、§5の本文から次のとおり決めた。E7 `9ad7d6d` の `package.json` は、§5で `files` を照合した `7ea1102` の `package.json` と同じblobである。E8 `bindReviewReleaseSource` を含む行は `src` に2行で、`bounded-read.ts` の定義と `bounded-source.ts` の通常の呼出しである。この2つの値は、e6c71d8のレビューで先に読んでいた（期待は、その値ではなく§5の本文から決めた）。2つとも期待どおりだった。`package.json` はどちらもblob `3bac564b…` で、`files` は `bin/`・`dist/`・`instances.example.json` と、`dist/review/` の `evaluation*`・`search*`・`r2-*`・`abort-scope-evidence*` の除外。`bindReviewReleaseSource` は `bounded-read.ts` の314行目（定義）と `bounded-source.ts` の161行目（呼出し）。期待と記録は、HDDの同じ場所に置き、SHA256SUMSを付け直した（期待 `10afa3aaffef…`、記録 `793560cfd401…`）。

sourceでは決められない辺（配布層、正常なload、namedとnamespace、動的な辺、wrapperのdeep解決）は、`9ad7d6d` の事前実行の記録を参照した。p1でSL16〜SL21（SL18・SL19を含む）とSL23が段階 `full` で合格し、r1のSL04で配布層に12の名前と旧fake I/Oの成果物がなかった（どちらも照会は合格。[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§17）。

これで、7件のEDの行は、候補patch `9ad7d6d` で、切る辺が消え、残す辺が残ることをsourceで説明でき（表に入れていない§5〜§7の辺も、§8か、上の足りなかった辺の照合（E1〜E8）で確かめた）、配布層と動的な辺は事前実行の記録で確かめた。G01は、2026-11-27に充足とした。外部利用はUnknownのままで、対応する行は保留している。部分的な点、回復しない点、旧claimが `false` を返す保証は、G01の対象外で、[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§8のとおり。G01の充足は、AP05の候補検証の入場や実行の許可ではない（G02の充足は[G02](BEST_PRACTICE_RELEASE_AP05_G02_OLD_ASSERTION_RECOVERY_DESIGN.md)§5。G03・G04は未充足）。
