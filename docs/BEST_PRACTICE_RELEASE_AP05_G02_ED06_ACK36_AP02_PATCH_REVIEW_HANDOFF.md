# AP02／AP05 G02：ED06／ACK-36 差分審査への受渡し

Version: release-ap05-g02-ed06-ack36-ap02-patch-review-handoff-draft-0.15 / Date: 2026-11-20。

Status: **差分準備の承認を受け、製品側の差分と開発用fixtureを分離。旧試験を当時の版と依存を固定した独立経路で動かすことは承認済み（2026-11-21）。`32a24ae`・`npm ci`・Node 24.18.0で同日に1回実行した（H02〜H05を定めない参考の記録）。その後H02〜H05を承認し、同日にDockerで正式に再実行して、対象の旧試験はすべて成功した。AP02実装はED06の撤去単位に限り候補用branchで承認し、同日に製品側の差分を候補用branch `candidate/ed06-ap02-stage-a`（`7ea1102`）に入れた。mainは未変更、U2・U3は非提供案で承認（2026-11-21）。影響を受ける旧保証・旧compiled検査を下記に留保し、候補の指定は`7ea1102`、段階AではSL01〜SL04を事前固定として実行済み（2026-11-21、ユーザーの指示。G01・G02は未充足のまま）。P+とP0（15本）とPΔの37行を2026-11-22に事前実行として動かし、P+とP0はすべて合格、PΔはすべてで意図した失敗を検出した（SL12を直した検査器`35356d7`での系列p4・pd3・pd4。G03§9）。SL22は起動0。** 本体適用・旧試験の切替・配布内容の受入は未承認。

draft-0.15の決裁記録：記録時のHEADは`35356d7`。2026-11-22、ユーザーの承認でSL12を直した検査器（`35356d7`）により、P+とP0、PΔの37行を事前実行として動かし直し、すべて合格・検出したため、今の状態を書いた箇所の「P+とP0……PΔも先の33行……残りの4行とSL22は起動0」を改めた。その他の記述は変更していない。

draft-0.14の決裁記録：記録時のHEADは`fbaed8a`。2026-11-22、ユーザーの指示でPΔの先の33行を段階Aの事前実行として動かし、33行すべてで意図した失敗を検出したため、今の状態を書いた箇所の「PΔ以降は起動0」を改めた。その他の記述は変更していない。

draft-0.13のレビュー修正：レビュー修正の基準HEADは`d2cff27`（修正時のHEADは`d2cff27`）。Statusと本文の今の状態を書いた箇所に「P+以降は起動0」が残っていたため、2026-11-22のP+とP0の事前実行の結果（15本すべて合格。G01・G02は未充足のままで、AP05の候補検証の入場ではない）に改めた。その他の記述は変更していない。

draft-0.12のレビュー修正：レビュー修正の基準HEADは`64e72b0`（修正時のHEADは`64e72b0`）。§3の停止点の最後の文「mainへの適用、候補の指定・起動、試験、…は行わない」が、draft-0.11で改めたStatus（候補の指定は`7ea1102`、段階AのSL01〜SL04は実行済み）と食い違っていたため、行わないことと2026-11-21に行ったことを書き分けた。最後の段落（候補用branchに入れた時点の記録）は、その時点の記録として変更していない。

draft-0.11の決裁記録：記録時のHEADは`4d7ba89`。2026-11-21、ユーザーの指示で段階AのSL01〜SL04を実行した。G03§2ではSL01の入口に「G01／G02の審査と許可」を求めているが、G01・G02は未充足のままで、実行はユーザーの指示による事前固定として承認された（AP05の候補検証の入場ではない）。今の状態を書いた箇所の「SL01は起動0」を、この事実に合わせて改めた。他の記載は変更していない。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`e3bac12`（修正時のHEADは`e3bac12`）。draft-0.9で§3に加えた候補用branchへの適用の段落が、停止点の段落の途中に入り、その後半（U2・U3の処遇の確定、G02の通常経路証拠、維持する条件）が新しい段落につながっていたため、停止点の段落を元に戻し、適用の段落をその後ろに移した。停止点の最後の文「適用・…・コミット・Push・公開は行わない」が候補用branchへの適用・コミットの記録と食い違っていたため、mainへの適用等は行わず、候補用branchへの適用とコミットは2026-11-21に行ったと書き分けた。記録の内容は変更していない。

draft-0.9の決裁記録：記録時のHEADは`d70b4c6`。2026-11-21、ユーザーの指示で製品側の差分を候補用branch `candidate/ed06-ap02-stage-a`に入れ（`7ea1102`）、差分2件をHDDに複製した。Status、§1の保持場所、§3に記録した。差分2件・切る辺・§2の表は変更していない。

draft-0.8の決裁記録：記録時のHEADは`7e266d7`。2026-11-21、ユーザーがH02〜H05を承認し、同日にDockerで旧試験を正式に再実行して、すべて成功した。Status、§2の旧PK03／FX06の行、§3に結果を記録し、候補用branchへの適用の前提が揃ったことを停止点に記した。差分2件・切る辺は変更していない。

draft-0.7のレビュー修正：レビュー修正の基準HEADは`5f1ec6f`（修正時のHEADは`5f1ec6f`）。§3の承認の記録で、③に「候補用branchへの適用は②の再実行の後」と書いていたが、再実行は①、②は候補用branchであるため「①の再実行の後」に改めた。承認の内容は変更していない。

draft-0.6の決裁記録：記録時のHEADは`bd176cd`。2026-11-21、ユーザーが、同日の旧試験の実行を参考の記録としてH02〜H05を定めて再実行すること、AP02の差分を候補用branchに入れること、AP02の実装をまずED06の撤去単位に限ること、U2・U3を非提供案とすることを承認した。Status、§2の旧PK03／FX06の行、§3の実行記録・停止点を更新し、draft-0.4〜0.5で「実行も揃った」とした記載を改めた。差分2件・切る辺は変更していない。

draft-0.5のレビュー修正：レビュー修正の基準HEADは`50bda5f`（修正時のHEADは`50bda5f`）。§2の表の旧PK03／FX06の行に「時刻／取消の旧保証の保持先と候補側の未代替範囲を別決裁する」が残り、保持先を独立経路として承認・実行済みとした§2末尾・§3と食い違っていたため、保持先は承認・実行済みとし、候補側の未代替範囲だけを別決裁とした。他の行・差分・停止点は変更していない。

draft-0.4の決裁記録：記録時のHEADは`ac19159`。2026-11-21、ユーザーが独立経路の4項目（`32a24ae`、`npm ci`、Node 24.18.0、別worktree、AP02の承認前に実行）を承認し、同日に実行した。Status、§2末尾、§3に結果と停止点を記録した。§3の「今回の試験再実行・build／梱包はゼロ」は差分準備の時点の記録であることを明記した。差分2件・切る辺・§2の表は変更していない。

draft-0.3のレビュー修正：レビュー修正の基準HEADは`667fb74`（修正時のHEADは`667fb74`）。§2末尾で、draft-0.2で加えた独立経路の承認の直後に「今回の承認に含めない」が残り、差分準備の承認と2026-11-21の承認のどちらを指すか曖昧で、試験の分離を承認した直後に分離を除外するようにも読めたため、主語を「差分準備の承認」と明記した。独立経路での旧compiledのbuild・梱包を含む実行は、固定する版・依存と実行の時期が決まってから行うことを書き分けた。承認の範囲・§3の停止点は変更していない。

draft-0.2の決裁記録：記録時のHEADは`7a997f3`。2026-11-21、ユーザーがチャットで、旧試験（旧PK01／03・FX05／06、旧時刻／取消の検査、ACK-36などAP02の撤去で候補と同じ成果物では両立しない旧assertion）を、当時の版と依存を固定した独立の経路で動かすことを承認した。Status、§2末尾の方針、§3の停止点を更新した。差分2件・SHA-256・切る辺と維持する境界・§2の表は変更していない。

[差分と証拠の段階設計](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_CANDIDATE_DELTA_AND_EVIDENCE_STAGING_DESIGN.md)に対するユーザーの「承認します」は、ED06の審査用差分の準備と、旧試験・元assertionを保持する条件に適用。[代替条件／起動の承認](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_ALTERNATIVE_ACCEPTANCE_PROPOSAL.md)は引き継ぐが、入場要件は変えない。基準commit `32a24ae1947383d89577a18dac77c49ff55b24b8`／tree `60cfcda9554cd6efcfab5560060cb6619ae87ad5` はパッチの当て先を照合する根拠であり、製品候補ではない。

## 1 審査用の差分（既存の隔離試作から正確に分離）

| 資料 | 対象・SHA-256 |
|---|---|
| `ED06-AP02-product-review.patch` | [session](../src/servicenow/bounded-read.ts)と旧fake I/O専用moduleのみ。 `068632231d52de4a2cccead2a1c60ec91f49d4f9792fd7f2988ff3274d95278c` |
| `ED06-AP02-development-fixture.patch` | `tests/review/ed06-ap02-isolated.test.ts`の開発用正対照／拒否4件のみ。配布・候補build・既存の通常試験収集への採用は未承認。 `a9d5f34250129d724d510f9ccb4b97e84dff756876b12d0eee6028b3d5ad1551` |

両資料はローカルの隔離領域（`/private/tmp/servicenow-ed06-spike.OCKavpq8/`）に保持し、2026-11-21に同じSHA-256のままHDDの `/Volumes/HD/ServiceNow-MCP-ed06-ap02/patches/` へ複製した（SHA256SUMS付き）。mainには適用せず、既存の旧試験はどちらにも含めない。検査器・設定・lock・bin・既存の試験基準を変更しない。

| 差分 | 切る辺と通常側で維持する境界 |
|---|---|
| S03：旧入口／専用実行 | 旧overload・`PreparedSummary`・`#prepareCompositionIO`を切る。禁止own `synthetic_io` は外側受付で同期 `invalid_input`、通常の同期summaryと非Proxyのown optionsは維持。通常準備側だけ実2引数にし、既存の専用creation側とsourceの宣言／JS第3引数規則は変更しない |
| S05：旧fake I/Oの参照 | sessionの実行／型importと専用sourceファイルを除く。通常fetch・共有bootstrap・canonical予算は変更しない。将来の空build由来のJS・宣言・両mapと到達辺の不在が検査対象。配布前なので現時点では不在未確認 |
| S07／S04への影響：旧時刻継続と停止 | 旧専用のprojection、観測／比較・時刻引渡しと `#clearReleaseComparison` への専用接続を除く案。共有の `#compositionRevoke`・source transport解放・owner/core/予約/通常close、通常時刻とrelease値moduleは残す。一方、共通 `stop` 内の直接呼出しを落とすため、下記の旧compiled保証に影響する。この影響をED06の承認で処遇済みにしない |

## 2 旧保証と試験を残す条件

| 旧経路・assertion | 保持する範囲／候補側で主張しないこと |
|---|---|
| [ACK-36](../tests/review/private-composition-ack.test.ts#L92) | 基準版の旧syntheticで元のbind no-opと後段Promiseの `internal_review_error` を維持。候補入口の同期拒否、同owner合成対照や旧専用辺の不在で置き換えない |
| [旧receipt](../tests/review/release-comparison-receipt-session.test.ts)・[時刻引渡し](../tests/review/release-time-handoff-session.test.ts)・[観測UTC](../tests/review/release-observation-session.test.ts)・[pin済み投影](../tests/review/release-session-projection.test.ts) | 元の同bytes・時刻・取消・診断・解放を、元ファイル／注入位置／期待値のまま保持。隔離試作の実績は旧ACK／receiptの基準版42件と試作側で確認した旧receipt 4件の非同等まで。他の旧群を今回実行済み、または42件で代替済みとは扱わない |
| [旧PK01／FX05](../tests/review/package-canonical-budget.mjs#L10) | 旧fake I/Oの同梱期待と旧compiled ACKの起動をそのまま残す。候補の不在検査と旧の同梱期待は同一成果物に混ぜない。既存梱包検査の期待値を反転しない |
| [旧PK03／FX06](../tests/review/package-http-classification.mjs#L298) | 共通stopから `#clearReleaseComparison` を直接呼ぶassertionと、[旧compiled time handoff](../tests/review/fixtures/compiled-release-time-handoff.mjs#L14)を維持。製品差分はこの呼出しと旧専用入口を取り除くため、現行の旧検査と同じ成果物では両立しない。時刻／取消の旧保証の保持先は独立経路として承認・正式に再実行済み（2026-11-21、§3）。候補側の未代替範囲は別決裁する |

開発側の旧試験は、固定した旧版と当時の依存を使う独立経路に置く。この経路で動かすことは2026-11-21にユーザーが承認した（固定する旧版は`32a24ae`（tree `60cfcda`）、依存は同revisionの`package-lock.json`を`npm ci`で再現、Nodeは24.18.0、場所はこのMacの別worktree、時期はAP02の承認前とすることを2026-11-21にユーザーが承認し、同日に実行した。旧試験の中身・期待値は変えず、削除・skip・反転しない。AP02実装、AP05候補検証、AP05旧試験切替、旧保証を候補で提供しない判断（保証低下の受容）、公開の承認ではない）。個々の実行結果、元case、固定入力を候補側の結果と混ぜない。差分準備の承認には、旧compiledに必要なbuild・梱包や恒久の試験分離、旧保証を候補で提供しない判断を含めない。独立経路での旧compiledのbuild・梱包を含む実行は、2026-11-21に行った（結果は§3）。

## 3 確認と次の停止点

分離した2資料が既存試作patchの連続する区間とそれぞれbyte単位で一致すること、基準HEADへの適用可否・追加行の空白、差分パス（製品2件、開発fixture1件）を読み取りだけで確認。旧compiled検査と旧試験の呼出し箇所は静的照合。差分準備の時点では試験再実行・build／梱包はゼロであり、既存の合成結果だけで出荷可とはしない。

独立経路の参考実行（2026-11-21）：結果は、build成功、対象の旧試験7ファイル145件がすべて成功（ACK-34／35／36を含むprivate-composition-ack 37件、SA-25／26を含むsource-status-binding 26件、ND-30を含むnative-session-composition 30件、CR04を含む旧receipt 5件、時刻引渡し6件、観測UTC 16件、pin済み投影25件）。旧PK01／FX05のpackage-canonical-budgetと、旧PK03／FX06を含むpackage-http-classificationもexit 0（offline pack 441ファイル）。旧試験・期待値・fixtureは変更していない。実行記録は`/Volumes/HD/ServiceNow-MCP-old-route/32a24ae-20261121/`（MANIFEST、各log、vitest.json）にある。ただしこの実行は[PK01承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_LEGACY_PK01_ISOLATED_REPRO_APPROVAL.md)のH02〜H05（閉じた領域・終了観測・時間枠・保全）を定めずに行った**参考の記録**で、定めた後に再実行する。旧版での記録であり、候補の証拠や保証回復ではない。専用の一時領域を用意せず、元wrapperが使う共有の `tmpdir()/servicenow-mcp-owner-pack-cache` をそのまま使い、外側の時間枠、子・stdioの終了確認、保全の責任主体も定めていない。

2026-11-21、ユーザーが次を承認した。①上記の実行を参考の記録とし、H02〜H05を定めて再実行する。②AP02の差分は候補用のbranch（worktree）に入れ、mainは変えない。③AP02の実装は段階に分け、まずED06の撤去単位（S03・S05・S07のうち旧時刻継続の切断）だけとする。候補用branchへの適用は①の再実行の後。④ED06の差分で候補から失われる旧時刻の引渡し・取消（U2：AP01のNS06）と旧fake I/Oの同梱（U3：PK01／FX05）を非提供案とする。U2・U3の処遇の確定には、通常経路との分離の説明・責務先・外部説明・将来の回復条件が要り、いずれも未記入。保証低下の受容、他の撤去単位、AP05候補検証、旧試験の切替、mainへのmerge、公開の承認ではない。

H02〜H05を定めた正式な再実行（2026-11-21、[PK01承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_LEGACY_PK01_ISOLATED_REPRO_APPROVAL.md)§4）では、build成功、対象の旧試験7ファイル145件がすべて成功し、旧PK01（package-canonical-budget）と旧PK03を含むpackage-http-classificationもexit 0（offline pack 441ファイル）。各段階でstdout・stderrの終端と残存process 0を確認し、通常枠16分・cleanup予約5分の中で終わった。記録は`/Volumes/HD/ServiceNow-MCP-old-route/32a24ae-20261121-r2/`にある。旧版での記録であり、候補の証拠や保証回復ではない。

**候補用branchへの適用に必要な前提（旧試験の正式な再実行）は揃った。** 旧PK01／03・FX05／06と旧時刻／取消の保持先は上記の独立経路として承認済みで、版・依存の固定とその経路での正式な実行も揃った。U2・U3の処遇の確定は、上記の4項目を記入した後の個別再審査で行う。G02の通常経路証拠①〜③は未取得で、[入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)の候補版・終了・保全・時間条件も未充足。正式発行口閉鎖・全体受付無効・外部利用Unknown・閲覧0・調査保留を維持。mainへの適用、AP05の候補検証（P+以降）、設定変更、実通信、Push、公開は行わない。候補用branchへの適用とコミット（下記）、候補の指定と段階AのSL01〜SL04の実行（[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§6）は2026-11-21に行った。

2026-11-21、製品側の差分（`ED06-AP02-product-review.patch`）だけを、mainの`d70b4c6`から作った候補用branch `candidate/ed06-ap02-stage-a`に入れた（`7ea1102`）。当て先の2ファイルは`32a24ae`から変わっておらず、空白の検査を含めて当てられることを確かめた。当てた後のステージの差分は、元の差分ファイルとバイト単位で同じ（SHA-256 `068632231d52…`）。開発用fixtureの差分は入れていない。build・試験は行っておらず、このbranchではACK-36、旧時刻／取消のsession試験、PK01・PK03などの旧試験は失敗する見込み（旧試験は変更せず、固定旧版の経路で保持）。mainは変更していない。候補の指定、AP05候補検証、旧試験切替、mainへのmerge、Pushは未承認・未実施。
