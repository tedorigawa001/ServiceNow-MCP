# リリース1.17.0の記録

Version: release-1-17-0-record-draft-0.25 / Date: 2026-11-28。
Status: **記録のみ。v1.16.2の線からrelease用のbranchで出すことを2026-11-28に決めた（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§9）。試し当てを2回行い、新しい規則の6つのcommitはどれもv1.16.2の線に当たった（§3）。`AU-BR-005` の直しは書き直した（§4）。AP06（版は1.17.0、検証はhostで、合格の基準、公開はユーザーが行う）を承認した（§4）。CHANGELOGを直し、`release/1.17.0` を切って版を1.17.0に上げた（§5）。検証の許可を受けた（§5）。検査結果と照会は合格。build前の `dist` の不在と `package-worker` のoffline設定の受渡しは、当時の実行履歴と保存ログを照合して確認した（§6）。CHANGELOGの日付は2026-11-28とし、releaseのcommitを足した（§7）。ユーザーがreleaseのworktreeから1.17.0を公開し、tag `v1.17.0` と `release/1.17.0` をpushした。レジストリへの照会で、版・shasum・ファイル数・`latest` が期待どおりであることを確かめた（§8）。後片付けの判定表を承認した（§9）。2026-11-29、ユーザーが3の案aを承認し、mainのCHANGELOGと版を1.17.0にそろえた（§9）。同じ日、ユーザーの指示で試し当てのworktreeを消した。branch `release/1.17-trial` は残した（§9）。後片付けの6項目は、これで終わった。** mainに製品のコードの変更は入れていない（版とCHANGELOGは§9の3でそろえた）。2026-11-29、ユーザーの指示で作業側がmainをpushした（`f7fad02`、§9）。その後のmainのpushも、指示があるまで行わない。npmのpublishは、別のworktreeからだけ行う。

draft-0.25のレビュー修正：レビュー修正の基準HEADは`f238c65`（修正時のHEADは`f238c65`）。直前のcommitで書き直したStatusの文をその場で直した。元の「mainのpushは、指示があるまで行わない。」にあった、指示があるまでpushしないという決まりが、書き直しで消えていたため、「その後のmainのpushも、指示があるまで行わない。」を足した。§9と§1〜§8は変えていない。

draft-0.24の決裁記録：記録時のHEADは`f7fad02`。2026-11-29、ユーザーがpushの記載の食い違いの判定表をおすすめ案で承認したことにより、Statusの「mainのpushは、指示があるまで行わない。」を、作業側がmainをpushした今の状態に改め、§9の末尾にmainのpushの記録を足した。§9の「3の実施」の「mainはpushしていない。」は、その時点の記録として残した。引き継ぎの文書と旧試験切替の対応表は変えていない。§9の表、それまでの補足と§1〜§8は変えていない。

draft-0.23の決裁記録：記録時のHEADは`927ef79`。2026-11-29、ユーザーの指示で試し当てのworktreeを消したことを§9の末尾に記録し、Statusを改めた。§9の表、それまでの補足と§1〜§8は変えていない。

draft-0.22のレビュー修正：レビュー修正の基準HEADは`d1bb726`（修正時のHEADは`d1bb726`）。直前のcommitで足した§9の「3の実施」をその場で直した。差分を承認の前に示していたこと（§9の表の3の条件）を足し、AU-BR-005の項目からBR-006の1文を除いたことと、書き直した項目のreceiver-unresolvedの部分を足した。Statusの「mainに製品変更は入れていない」は、mainの版を1.17.0にした今の状態と食い違って見えたため、「製品のコードの変更」とし、版とCHANGELOGをそろえたことを書いた。§9の表、それまでの補足と§1〜§8は変えていない。

draft-0.21の決裁記録：記録時のHEADは`33731fb`。2026-11-29、ユーザーが3（mainのCHANGELOGと版をそろえる）を案aで承認したことと、`33731fb` でそろえたことを§9の末尾に記録し、Statusを改めた。§9の表、それまでの補足と§1〜§8は変えていない。

draft-0.20のレビュー修正：レビュー修正の基準HEADは`e74f8f9`（修正時のHEADは`e74f8f9`）。直前のcommitで直した§9の「3の補足の訂正」をその場で直した。確かめた範囲に入る1.16.1（`7d826dc`）を確かめたことが書かれていなかったため、項目を移していないことを足した。§9の表、「3の補足」の文と§1〜§8は変えていない。

draft-0.19のレビュー修正：レビュー修正の基準HEADは`dfea1f4`（修正時のHEADは`dfea1f4`）。直前のcommitで足した§9の「3の補足の訂正」をその場で直した。「確かめた範囲（1.15.0〜1.16.2）」には1.15.1が入るが、draft-0.18の時点では1.15.1を確かめていなかった。その後 `e37b397` を確かめ、項目を移していないことを訂正の文に足した。§9の表、「3の補足」の文と§1〜§8は変えていない。

draft-0.18のレビュー修正：レビュー修正の基準HEADは`1ca95df`（修正時のHEADは`1ca95df`）。§9の「3の補足」の「項目を移すのは今回が初めてである」は記録と合わなかったが、この文は`6555b8b`で足したもので直前のcommitで足した文ではないため、元の文は残し、2026-11-29の訂正を§9の末尾に足した。§9の表、「3の補足」の文と§1〜§8は変えていない。

draft-0.17のレビュー修正：レビュー修正の基準HEADは`6555b8b`（修正時のHEADは`6555b8b`）。直前のcommitで足した§9の「3の補足」をその場で直した。前例の `32a24ae` について、`[1.16.1]` の説明に1文を足したことが抜けており、「1.16.2には新しい項目がなかった」は誤りだった（1.16.2の項目は新しく書いたもので、`[Unreleased]` から移したものではない）。§9の表と§1〜§8は変えていない。

draft-0.16のレビュー修正：レビュー修正の基準HEADは`76e70c2`（修正時のHEADは`76e70c2`）。直前のcommitで足した§9に、3の補足（前例の範囲と、まだ決まっていない点）を足した。§9の表と§1〜§8は変えていない。

draft-0.15の決裁記録：記録時のHEADは`f708a41`。2026-11-28、ユーザーが後片付けの判定表をおすすめ案で承認したことを§9に記録し、題名から「（見込み）」を外し、Statusを改めた。§1〜§8は変えていない（§2・§3・§5の中の「見込み」は、その時点の記録として残す）。

draft-0.14のレビュー修正：レビュー修正の基準HEADは`e2a8ebe`（修正時のHEADは`e2a8ebe`）。直前のcommitで足したdraft-0.13の決裁記録をその場で直した。理由が作業側の判定表のものと分かるようにし、抜けていた3つ目の理由（誤った文を表に残さずに済むこと）を足した。本文は変えていない。

draft-0.13の決裁記録：記録時のHEADは`bf2ac2e`。2026-11-28、draft-0.12で、直前のcommitではない `516e3f1` で足した文をその場で直したこと（直してよいのは直前のcommitで足した文だけという決まりから外れる）について、ユーザーが「おすすめ案で承認」とし、おすすめ案（このまま認める）に決まった。判定表でこの案に添えた理由は、§8は同じ日に書いてレビューで直している途中の節であること、外れたことはdraft-0.12の記録に書いてあること、誤った文を表に残さずに済むことの3つだった（作業側の判断材料で、ユーザーが示した理由ではない）。本文は変えていない。

draft-0.12のレビュー修正：レビュー修正の基準HEADは`43523ab`（修正時のHEADは`43523ab`）。§8の表の2行目で、npmの2回の出力を「途中までで、npm自身のエラーの文言は確かめていない」としていたが、誤りだった。会話の記録には2回とも、npmの起動時の検査（`validate-engines.js`）が `Error: ENOENT: process.cwd failed …` を出して止まった出力が残っていた。作業側が `abce98a` のレビューで、抜き出しを途中で切って表示したものを出力が途中までと取り違えたためである。この文は `516e3f1` で足したもので、その場で直した。§1〜§7、Status、照会の記録、表の1行目・3行目・4行目は変えていない。

draft-0.11のレビュー修正：レビュー修正の基準HEADは`516e3f1`（修正時のHEADは`516e3f1`）。直前のcommitで直した§8の表の2行目をその場で直した。カレントディレクトリについて「消えたフォルダ」としていたが、同じ場所のフォルダは今もあり、参照できなかった理由は確かめていないと改めた。npmの2回も公開されていないことの根拠（3の `npm publish` が通ったこと）を添えた。直前のcommitで足したdraft-0.10のレビュー修正の記録に、時刻を書き足したことを、その場で足した。§1〜§7、Status、照会の記録、表の1行目・3行目・4行目は変えていない。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`abce98a`（修正時のHEADは`abce98a`）。直前のcommitで足した§8をその場で直した。表の1行目は、404はユーザーからの報告で何を開いたかは確かめていないこと、公開されていないことは3回目の結果からの推論であることが分かるようにした。表の2行目は、git と `npm publish`（2回）を分け、出たエラーの文言を正しくした。表の3行目の認証は、出力からの推論と分かるようにした。最初の段落は、公開とpushについての文と分かるようにした。表の1行目・2行目に時刻を書き足した。時刻はコマンドの出力ではなく会話の記録に残った時刻で、「頃」とした。§1〜§7、Status、照会の記録は変えていない。

draft-0.9の決裁記録：記録時のHEADは`2f6a436`。2026-11-28、ユーザーが行った公開とtag・branchのpush、ユーザーが許可したレジストリへの照会2回（1回目は404、2回目は期待どおり）を§8に記録し、Statusを改めた。§1〜§7は変えていない。

draft-0.8の決裁記録：記録時のHEADは`b4947a4`。2026-11-28、公開の日（ユーザーの指示）、releaseのcommit、packの確かめ直し、CHANGELOGがpackに入るとした報告の誤りを§7に記録し、Statusを改めた。§1〜§6は変えていない。

draft-0.7の追記記録：基準HEADは`b4947a4`。2026-11-28、既存記録のみを照合し、§6で検査結果と実行条件の証拠を分けた。§1〜§5と当時の照会判断は変えていない。再実行・公開・Pushは行っていない。

draft-0.6の決裁記録：記録時のHEADは`72f67dd`。2026-11-28、検証の結果と、ユーザーが照会を合格と判断したことを§6に記録し、Statusを改めた。§1〜§5は変えていない。

draft-0.5の決裁記録：記録時のHEADは`a513991`。2026-11-28、PK01・PK03がこのbranchにないことと、ユーザーがおすすめ案で承認した置き換え（`package-worker.mjs`、offlineで動かす）を§5の末尾に記録した（動かす前の記録）。§5の表は変えていない。

draft-0.4の決裁記録：記録時のHEADは`bba1300`。2026-11-28、releaseのbranchと版を上げたcommit、許可を受けずにレジストリへ問い合わせたこと、ユーザーがおすすめ案で承認した検証の許可を、§5に記録した（動かす前の記録）。§1〜§4は変えていない。

draft-0.3の決裁記録：記録時のHEADは`5c0c48a`。2026-11-28、`AU-BR-005` の直しの書き直しと、ユーザーがおすすめ案で承認したAP06を§4に記録し、Statusを改めた。§1〜§3は変えていない。

draft-0.2の決裁記録：記録時のHEADは`493bece`。2026-11-28、ユーザーの指示（「1と2に進めましょう」）により、2回目の試し当ての結果を§3に記録し、Statusを改めた。§1・§2は変えていない。

draft-0.1の決裁記録：記録時のHEADは`39591ce`。2026-11-28、ユーザーが試し当ての結果を踏まえた進め方の判定表をおすすめ案で承認したため、本書を作り、試し当ての結果（§1）と承認した進め方（§2）を記録した。

## 1 試し当て（2026-11-28）

旧試験切替の対応表§9の承認（リリースの要否の判断し直しの論点3）のとおり、v1.16.2（`5b393b9`）から別のworktree（`../ServiceNow-MCP-release-trial`、branch `release/1.17-trial`）を作り、mainにあって利用者に届く変更のcommitを順にcherry-pickした。試験は動かさず、pushも公開もしていない。競合したものは、そのつどcherry-pickを取り消した。

| 項目 | commit | 結果 | 競合の場所 |
|---|---|---|---|
| 1 新しい規則 | `e396f4d`（`AU-CL-002`） | 当たった（`e3fe089`） | なし |
| 1 | `3ae5731`（`AU-CL-008`） | 当たった（`6861730`） | なし |
| 1 | `5cf3053`（`AU-CL-003`） | 当たった（`900b944`） | なし |
| 1 | `39530ff`（`AU-CL-007`） | 競合 | `CHANGELOG.md` だけ |
| 1 | `6c6df56`（`AU-CL-005`） | 競合 | 24ファイル（`src/review` の規則の部品、schema、試験、文書） |
| 1 | `b58a47c`（`AU-QRY-002`） | 競合 | 同じ24ファイル |
| 2 `AU-BR-005` の直し | `9b7d92f` | 競合 | `CHANGELOG.md`、文書1つ、`src/review/scope-analysis.ts` |
| 3 認証の失敗でsessionを止める | `aa1096e` | 競合 | 10ファイル（`bounded-read.ts`、`review-evidence-lifecycle.ts`、fixtureのlifecycle、packageの試験など） |

- 1の5つ目と6つ目の24ファイルの競合は、4つ目を取り消したため、その上に積まれていた変更が見つからなかったことによる見込みが高い（同じ24ファイルが2つとも競合した）。確かめてはいない。
- 2の直しは `scope-analysis.ts` に13行を足すもので、試験は `tests/review/abort-scope-analysis-escape.test.ts`（39行）。前に内部のcommit `8b47028`（workerの統合）が、同じファイルを19行変えていて、直しはその上に書かれている。
- 3のコードは `aa1096e`（feat: bind private session lifecycle to run owner）にあり、認証に失敗したときにrunのownerを `revoke` する。このcommitはprivateなsessionのlifecycle（閉じたreviewの部品）を一緒に持ち込む。CHANGELOGは「Review outcomes are unchanged, because authentication runs on the first p…」とする。

`release/1.17-trial` は、v1.16.2の上に当たった3つのcommitを載せたところで止め、作業ツリーはclean。

## 2 承認した進め方（2026-11-28）

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 1の残り（`AU-CL-007`・`AU-CL-005`・`AU-QRY-002`） | 案A。2回目の試し当てをする。`AU-CL-007` の `CHANGELOG.md` の競合だけを機械的に解き（v1.16.2の項と、持ってくる項の両方を残す）、残りの2つが当たるかを見る。ほかのファイルに競合が出たら、解かずに取り消して報告する |
| 2 | 2（`AU-BR-005` の直し） | 案A。v1.16.2の `scope-analysis.ts` の形に合わせて書き直す（13行の直しと、39行の試験）。元のcommitを示して、新しいcommitにする |
| 3 | 3（認証の失敗で止める） | 案A。今回のreleaseから外し、次に回す |
| 4 | 書き直したものの扱い | 書き直したcommitは、どれも元のcommitを本文に書き、作業側のレビューを受けてから次へ進む。試験は、この段では動かさない |
| 5 | releaseの前の検証 | 中身が固まったら、AP06の判定表で決める（releaseのbranchで試験の全体とbuild・packを、`m1` と同じ方式で動かすなど）。版の番号（1.17.0の見込み）と、CHANGELOG・README・schemaの扱いも、そこで決める |
| 6 | 記録の場所 | 本書。旧試験切替の対応表§9・G02・引継ぎから本書を参照する |
| 7 | 作業のbranch | `release/1.17-trial` は試し当てのためのものとして残し、2回目の試し当てもそこで続ける。本番のreleaseのbranchは、中身が固まってから切り直す |

この承認で、2回目の試し当ての結果、2の書き直しの中身、releaseの検証、版の番号、公開は決まらない。

## 3 2回目の試し当て（2026-11-28）

§2の論点1のとおり、`release/1.17-trial` で、`39530ff`（`AU-CL-007`）・`6c6df56`（`AU-CL-005`）・`b58a47c`（`AU-QRY-002`）を順にcherry-pickした。試験は動かさず、pushも公開もしていない。

| commit | 結果 |
|---|---|
| `39530ff`（`AU-CL-007`） | `CHANGELOG.md` の競合だけを解いて当たった（`e7927a2`）。`39530ff` がCHANGELOGに足すのは `AU-CL-007` の1行だけで、v1.16.2の項（1.16.2と1.16.1の記録）をそのまま残し、`[Unreleased]` に `### Added` とその1行を置いた |
| `6c6df56`（`AU-CL-005`） | そのまま当たった（`d1321ed`） |
| `b58a47c`（`AU-QRY-002`） | そのまま当たった（`92ac103`） |

- 1回目に24ファイルで競合したのは、見込みのとおり、`AU-CL-007` を取り消したためだった。`CHANGELOG.md` のほかに競合は出なかった。
- `release/1.17-trial` は、v1.16.2の上に新しい規則の6つのcommitを載せた形になった。`src` の差は規則の11ファイル（足したのは `src/review/onchange-flow.ts` の1つ）・約700行で、`bounded-read.ts`、`src/servicenow/review-*`、`abort-scope-evidence*` などの閉じたreviewの部品は入っていない。`package.json` は変わっていない。全体の差は46ファイル（規則のcommitに入っている文書・schema・README・試験を含む）。
- `CHANGELOG.md` の `[Unreleased]` には、`AU-QRY-002`・`AU-CL-005`・`AU-CL-007` の3つの項がある。`AU-CL-002`・`AU-CL-008`・`AU-CL-003` の項は、mainでは規則のcommitとは別の文書のcommitで足されたので、持ってきていない。規則のcommitに入っているmainの文書（`docs/E2E_…_SYNTHETIC_2026-10-25.md` など）も、releaseのbranchに入った。どちらも、AP06の判定表で扱いを決める。

## 4 AP06（2026-11-28承認）

2026-11-28、§2の論点2のとおり `AU-BR-005` の直しを書き直し（`release/1.17-trial` の `9be8b14`。元は `9b7d92f` で、開発の中だけのBR-006の部分を除いた。作業側がユーザーの依頼でレビューし、指摘はなかった）、ユーザーがAP06の判定表をおすすめ案で承認した。判定表の材料は次のとおり。

- 中身は、v1.16.2の上の7つのcommit（新しい規則6つと、`AU-BR-005` の直し）で、差は46ファイル（`src` は規則の11ファイル、ほかにschema 4つ、README、試験、文書（設計の文書7つと、合成のE2Eの記録6つ））。
- CHANGELOGの `[Unreleased]` は、`### Fixed`（`AU-BR-005`）と `### Added`（`AU-QRY-002`・`AU-CL-005`・`AU-CL-007`）。`AU-CL-002`・`AU-CL-008`・`AU-CL-003` の項は、mainの別の文書のcommit（`9f0db39`・`ab9d5d3`・`164ecb8`）にある。
- `package.json` の `files` は `bin/`・`dist/`・`instances.example.json` で、`dist/review/` の一部を除く。文書・schema・試験はpackに入らない。1.16.2のtarballは365ファイルで、足したsourceのファイルは `src/review/onchange-flow.ts` の1つだけ。
- 1.16.1では、同じcheckoutで別のbranchをbuildしたため、`dist/` にmainのファイルが混ざって617ファイルで公開し、非推奨にした。releaseのbranchは別のworktreeで、`rm -rf dist` してからbuildし、`npm pack --dry-run` のファイル数を確かめてから公開する。push・publish・deprecateはユーザーが自分で行う（npmのpublishはブラウザでの認証が要る）。
- `m1` の隔離したコンテナでは、安全な一時フォルダと `getfacl` がないため、trusted-configの試験が旧版でも223件失敗した。通常の並列で起きる既知のtimeoutは3件ある（2026-11-14の記録）。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 版の番号 | 案A。1.17.0（規則が増え、公開の結果のschemaが変わる） |
| 2 | CHANGELOG | 1.17.0の項として、Added：6つの規則（`AU-CL-002`・`AU-CL-008`・`AU-CL-003` の項は、mainの文書のcommitからその文のまま持ってくる）、Fixed：`AU-BR-005`。並びはKeep a Changelogの順（Added → Fixed）、日付は公開の日 |
| 3 | 一緒に入ったmainの文書 | 案A。残す（設計の文書7つと、合成のE2Eの記録6つ。持ってきた規則の説明と確かめの記録で、packには入らない） |
| 4 | releaseのbranch | 中身が固まったら、`release/1.17-trial` のHEADから `release/1.17.0` を切り直し、CHANGELOGのcommitと、`package.json`・lockの版を上げるcommit（「chore: release 1.17.0」）を足す。worktreeは `../ServiceNow-MCP-release-1.17.0` を新しく作る |
| 5 | 検証の環境 | 案A。releaseのworktreeで、手元のマシン（host）で動かす：`npm ci` → `rm -rf dist` → build → 型検査・lint → vitestの全体 → PK01・PK03 → `npm pack --dry-run`。`npm ci` の取得の許可は別に要る |
| 6 | 合格の基準（動かす前に決める） | build・型検査・lintが通る。vitestの全体で、失敗が既知の3件のtimeoutの範囲を超えない（超えたら止めて報告する）。PK01・PK03が通る。`npm pack --dry-run` のファイル数が、365に新しい `onchange-flow` の分（`.js`・`.js.map`・`.d.ts`・`.d.ts.map` の4つ）を足した369である。ファイルの一覧が、1.16.2のtarballの一覧に、その4つを足したものと同じである |
| 7 | 公開の手順 | 検証が合格したら、ユーザーがreleaseのworktreeから `npm publish`（ブラウザでの認証）を行い、tag `v1.17.0` を付けてpushする。作業側は手順の文を用意し、公開の後にnpmの上の版とファイル数を読むだけで確かめる |
| 8 | AP04の条件 | ED02・ED03・ED06の結果差を書く条件は、AP02の撤去を含めて公開するときのもので、1.17.0には当てはまらない |

この承認で、CHANGELOGのcommitの中身（レビューを受ける）、検証の実行の許可と `npm ci` の取得の許可、検証の結果、公開は決まらない。

## 5 releaseのbranchと、検証の許可（2026-11-28）

2026-11-28、§4の論点4のとおり、`release/1.17-trial` のHEAD（`8c8c8ac`。CHANGELOGに6つの規則と `AU-BR-005` をAdded → Fixedの順で載せたcommit）から、`release/1.17.0` とworktree `../ServiceNow-MCP-release-1.17.0` を作り、版を上げるcommit（`a4decda`、`package.json` と `package-lock.json` の2か所を1.17.0に）を足した。CHANGELOGは、公開の日が決まるまで `[Unreleased]` のままにする。`8c8c8ac` と `a4decda` は、作業側がユーザーの依頼でレビューし、どちらも指摘はなかった。

検証の許可の票の材料を集めるとき、作業側は許可を受けずに `npm view`（scopeのない誤った名前で）を1回動かし、npmのレジストリに問い合わせた。404が返り、何も取得していないが、取得や外への通信は許可を受けてから行う定めに反した。

同日、ユーザーが検証の許可の票をおすすめ案で承認した。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 取得の許可 | releaseのworktreeで `npm ci` を1回だけ。取得先は `registry.npmjs.org` だけ（lockのとおり）。約155 MB（展開後）の見込み |
| 2 | 1.16.2の一覧の作り方 | 案B。公開済みの1.16.2のtarballの一覧を、`npm pack @tedorigawa001/servicenow-mcp@1.16.2 --dry-run --json` の1回で取得して読む |
| 3 | 動かす順番と止める条件 | `npm ci` → `rm -rf dist` → `npm run build` → `npm run type-check` → `npm run lint`（errorが0なら通る。warningは数を記録する）→ `npx vitest run`（既定の設定と並列度）→ PK01 → PK03 → `npm pack --dry-run --json`。どれかが基準に合わなければ、そこで止めて報告する。動かした後で期待や基準を変えない |
| 4 | 試験の失敗の扱い | 許される失敗は0件（既知の3件のtimeoutの試験は、mainにしかなく、このbranchにない）。1件でもあれば止めて報告し、作業側は原因を推し量って直さない |
| 5 | 動かす場所と、ほかの作業 | releaseのworktreeだけで動かす。動かしている間は、mainのcheckoutでbuildせず、ほかの重い処理も動かさない |
| 6 | 記録 | 各段の出力をHDDの `/Volumes/HD/ServiceNow-MCP-release/1.17.0/<実行日>-v1/` に残し、SHA256SUMSで封印する。結果は本書に書く |
| 7 | 時間 | 決まった枠は設けない。どれかの段が15分を超えたら、止めて報告する |

この許可で、検証の結果、CHANGELOGの日付、公開（ユーザーが行う）は決まらない。

動かす前に、手順の「PK01 → PK03」の2つの試験（`tests/review/package-canonical-budget.mjs`・`package-http-classification.mjs`）が `release/1.17.0` にないことが分かった（mainで2026-10-31以降に足されたもので、v1.16.2の線にはない）。AP06の判定表を作るとき、作業側はこれを確かめずにmainの試験の名前を手順に入れていた。止めて報告し、同日、ユーザーがおすすめ案で承認した：「PK01 → PK03」を、この線の配布物の確かめ `node tests/review/package-worker.mjs`（`package.json` の `test:pack` と `prepublishOnly` が使う）に置き換え、合格の基準はexit 0とする。ほかの段と基準は上の表のとおり。`package-worker.mjs` は、tarballを作って一時フォルダに展開し、`npm ci --omit=dev --ignore-scripts --prefer-offline` で入れてからcompiledのsmokeを2つ動かす。承認した取得は `npm ci` の1回だけなので、この段は `npm_config_offline=true` を付けて動かし、外への通信が起きないようにする（cacheにないものがあれば失敗して止まる）。

## 6 検証の結果と照会（2026-11-28）

2026-11-28、releaseのworktree（`a4decda`）を手元のマシンで検証した。止まらずに最後まで通り、全体は83.8秒。記録先は `/Volumes/HD/ServiceNow-MCP-release/1.17.0/20261128-v1/`（SHA256SUMSで20ファイル）。

### 検査結果

| 段 | 結果 |
|---|---|
| 入口 | HEADは `a4decda`、作業ツリーはclean |
| 公開済みの1.16.2の一覧 | 版は1.16.2、365ファイル |
| `npm ci` | exit 0（2.7秒）。取得の記録（`npm http fetch` の行）は0件で、依存はどれも手元のcacheから入ったと見られる |
| build・型検査 | どちらもexit 0（3.0秒・2.9秒） |
| lint | exit 0。error 0、warning 374（`32a24ae` のlintのwarningの数と同じ。v1.16.2とは比べていない） |
| vitestの全体 | 3,792件がすべて合格。失敗0、skip・todo 0、読み込めないファイル0（61.7秒） |
| `package-worker.mjs` | exit 0（6.4秒）。offline設定の証拠は下記に分けて記載 |
| `npm pack --dry-run` | 版は1.17.0、369ファイル。1.16.2の一覧に比べ、足されたのは `dist/review/onchange-flow.js`・`.js.map`・`.d.ts`・`.d.ts.map` の4つだけで、なくなったものは0 |

終わった後も、HEADは `a4decda` のままで、追跡しているファイルの変更はなかった。検査結果は§4の論点6と§5の置き換え後の基準に合格した。2026-11-28、ユーザーが照会を合格と判断した。

### 実行条件の証拠（既存記録の照合）

`SHA256SUMS` の20ファイルはすべて一致した。ただし、`record.json` と `timeline.txt` だけでは、build直前の `dist` の状態や子processへ渡した環境変数は分からない。同日19:40 JSTの作成・起動履歴と、残っていた実行スクリプト `verify-1170.py` を照合した。スクリプトの内容は作成時の記録とSHA-256 `9139a26f24f9bc79df12406bdef45597518d53c6e4312d891c3a4ec88bb05097` で一致した。出力先・対象HEADと、同スクリプトの終了出力（停止理由なし・封印20ファイル・83.8秒、exit 0）も保存記録と一致した。スクリプトとローカルのnpmログは、上記の20ファイルには含まれない。

| §5の条件 | 既存記録から確認できること |
|---|---|
| build前の `dist` の削除 | **build前の不在を確認。削除は不要だった。** 実行スクリプト53行目は `os.path.exists` が真の場合だけ `dist` を削除し、成功後に `dist removed` を記録する。今回の時系列は `npm ci` 成功の直後にこの記録なしでbuildへ進んでいるため、存在検査は偽で削除分岐には入っていない。Gitのclean判定やpackのファイル数から不在を推定したものではない。 |
| `package-worker.mjs` のoffline設定 | **`npm_config_offline=true` の受渡しを確認。** 実行スクリプト68行目がこの値を指定し、32行目で親の環境の同名キーを上書きしてNodeに渡す。`package-worker.mjs` は配布物を展開した後の `npm ci` にその環境を継承させる。当該子processのnpmログ（`2026-11-28T10_41_57_623Z-debug-0.log`、一時展開先での本番依存のインストール）には `http cache` が140行、`http fetch` が0行あり、exitは0だった。このログは結果の補助証拠で、offline設定の根拠は実行スクリプトと起動履歴。npm側の実効設定を直接出力した記録や、通信を独立に観測した記録は確認できていない。 |

この照会で、CHANGELOGの日付（公開の日）と、公開（ユーザーが行う）は決まらない。

## 7 公開の日と、releaseのcommit（2026-11-28）

2026-11-28、ユーザーが公開の日を2026-11-28とした。`release/1.17.0` に、CHANGELOGの `[Unreleased]` の中身を `## [1.17.0] — 2026-11-28` に移し、短い説明の1行を付けたcommit（`32db2e1`、「chore: release 1.17.0」）を足した。`[Unreleased]` の見出しは、v1.16.2と同じく空で残した。

その後に `npm pack --dry-run` をもう一度動かし、版は1.17.0、369ファイルで、§6の検証のときの一覧と同じ（ファイルの名前も大きさも変わらない）ことを確かめた（shasumは `b49105d53ffe…`）。作業側は、公開の日を決める前に「CHANGELOGはpackに入るファイル」と報告していたが、誤りだった。packに入るのは `dist/`・`bin/` のほかは `LICENSE`・`README.md`・`instances.example.json`・`package.json` で、`CHANGELOG.md` は入らない。

公開（`npm publish` とtag `v1.17.0` のpush）は、ユーザーがreleaseのworktreeから行う。

## 8 公開と、レジストリへの照会（2026-11-28）

`npm publish` とtag・branchのpushは、ユーザーが行った。作業側はそのコマンドを示し、出力をターミナルから読んだ。作業側が自分で行ったのは、手元のgitでの確かめと、レジストリへの照会（下記）である。

| 順 | 何をしたか | 結果 |
|---|---|---|
| 1 | 1回目の `npm publish --access public`（releaseのworktreeから、20:16 JST頃） | `prepublishOnly` は通り、認証を待つ状態になった。20:21 JST頃にユーザーから「404になりました」と報告があった。何を開いて404になったかは確かめていない（作業側は認証のURLの期限切れとみたが、推測である）。その後このシェルは終わっていた。公開されていないことは直接確かめていない。3の `npm publish` が通ったこと（npmは同じ版の上書きを受け付けない）から、ここでは公開されなかったと分かる。 |
| 2 | 別のターミナルでの `git tag v1.17.0 && git push origin release/1.17.0 v1.17.0`（20:18 JST頃）と、`npm publish --access public` の2回（20:19・20:24 JST頃） | シェルのカレントディレクトリが参照できず、どれも先へ進まなかった（同じ場所のフォルダは今もある。参照できなかった理由は確かめていない）。gitは `fatal: Unable to read current working directory: No such file or directory`。npmの2回は、どちらも `shell-init: error retrieving current directory: getcwd: cannot access parent directories: No such file or directory` が続いたあと、npmの起動時の検査（`validate-engines.js`）で `Error: ENOENT: process.cwd failed with error no such file or directory, …` を出して止まった（build・試験・publishには進んでいない）。tagが作られていないことは、4でtagが新しく作られたことから分かる。npmの2回で公開されていないことは、3の `npm publish` が通ったこと（npmは同じ版の上書きを受け付けない）から分かる。 |
| 3 | `cd` で場所を明示した `npm publish --access public` | `prepublishOnly` は、build、Vitestの136ファイル・3,792件すべて合格（20:26:17 JST開始）、`package-worker.mjs` の順に通った。tarballは版1.17.0、369ファイル、shasum `b49105d53ffe53ff7c14bc702932e520fdf35fe7`で、§6・§7と一致した。`+ @tedorigawa001/servicenow-mcp@1.17.0` が出た（認証が済んだことは、この出力からの推論である。作業側は認証を見ていない）。 |
| 4 | `git tag v1.17.0 && git push origin release/1.17.0 v1.17.0` | `release/1.17.0` と `v1.17.0` がoriginに新しく作られた。手元で、HEAD・`v1.17.0`・`origin/release/1.17.0` がどれも `32db2e1` を指し、worktreeに変更がないことを確かめた。 |

レジストリへの照会は、ユーザーの許可を受けて2回行った（`npm view @tedorigawa001/servicenow-mcp@1.17.0 version dist.shasum dist.fileCount dist-tags.latest --json`、読み取りのみ）。

| 照会 | 時刻（JST） | 結果 |
|---|---|---|
| 1回目 | 20:28頃 | E404（`No match found for version 1.17.0`）。期待と違ったため止めて報告した。公開時にnpmは処理に数分かかると表示していた。 |
| 2回目 | 20:44:29（ユーザーの許可で15分待ってから） | 版 `1.17.0`、`dist.shasum` `b49105d53ffe53ff7c14bc702932e520fdf35fe7`、`dist.fileCount` 369、`dist-tags.latest` `1.17.0`。期待どおり。 |

1回目の404の理由（反映の遅れか）は確かめていない。2回目の照会で分かるのは、レジストリの記録がこの4つの値であることまでで、公開されたtarballを取得して中身を照合してはいない。

## 9 後片付け（2026-11-28承認）

2026-11-28、ユーザーが後片付けの判定表をおすすめ案で承認した。

| # | 論点 | 決まったこと |
|---|---|---|
| 1 | 本書の題名の「（見込み）」 | 外す。過去の記録の中の「見込み」は変えない |
| 2 | ほかの文書に公開を書くか | [限定リリースへの静的照合と最初の実施承認](BEST_PRACTICE_RELEASE_AP05_G02_RELEASE_ADVANCE_AND_APPROVAL_HANDOFF.md)（手引き）と、[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)の§9の末尾に、本書§8への参照を足す。G02の設計には足さない |
| 3 | mainのCHANGELOGと版 | 1.16.2の前例（`32a24ae`）のとおりそろえる。`[Unreleased]` から1.17.0に入った変更（6つの規則と `AU-BR-005` の直し）を `## [1.17.0] — 2026-11-28` に移し、`package.json` とlockを1.17.0にする。差分をユーザーに見せてから行う |
| 4 | GitHubのReleaseのページ | 作らない（tagだけ） |
| 5 | `release-1.17.0` のworktree | 次のリリースを決めるまで残す |
| 6 | 試し当てのworktree | worktreeだけ消し、branch `release/1.17-trial`（`8c8c8ac`、§1〜§3が参照する）は残す。消す前にユーザーに確かめる |

判定表でおすすめに添えた理由は作業側の判断材料で、ユーザーが示した理由ではない。この記録の時点で、3と6はまだ行っていない。

3の補足：前例の `32a24ae` では、`[1.16.2]` の節を新しく書き（1.16.2の項目は `[Unreleased]` になかった）、`[1.16.1]` の説明に1文を足し、版を上げた。`[Unreleased]` から項目を移すことはなかった。項目を移すのは今回が初めてである。また、mainの `[Unreleased]` のAU-BR-005の項目には、1.17.0に入っていない開発中のBR-006の1文があり、その扱いはまだ決まっていない（作業側は、BR-006の部分だけを書き直して `[Unreleased]` に残す案aと、元の項目をそのまま残す案bを示した）。

3の補足の訂正（2026-11-29）：「項目を移すのは今回が初めてである」は誤りだった。1.16.0のreleaseの `0929c6f` は `## [1.16.0]` の見出しを `## [Unreleased]` のすぐ下に入れ、`[Unreleased]` にあった項目をそのまま1.16.0の節に入れた。1.15.0のreleaseの `42ed95b` は `## [Unreleased]` の見出しを `## [1.15.0] — 2026-10-17` に書き換えた。どちらも `[Unreleased]` の項目を全部移している。1.15.1のreleaseの `e37b397` は、`[1.15.1]` の節を `[Unreleased]` の下に新しく書き、`[Unreleased]` の項目は移していない。1.16.1のreleaseの `7d826dc` も、`[1.16.1]` の節を新しく書き、`[Unreleased]` の項目は移していない。一部だけを移すのは、確かめた範囲（1.15.0〜1.16.2）では今回が初めてである。それより前のreleaseは確かめていない。

3の実施（2026-11-29）：ユーザーが「項目3はaで承認します」と答えた。差分は、承認の前に `76e70c2` の報告（2026-11-28）でチャットに示していた。`33731fb`（chore: record the 1.17.0 release）で、mainを次のようにそろえた。`[Unreleased]` の6つの `Explicit …` の項目を、新しい `## [1.17.0] — 2026-11-28` の節の `### Added` に移した。AU-BR-005の項目は `[Unreleased]` から外し、BR-006の1文を除いて（`32db2e1` の項目と同じ文になる）同じ節の `### Fixed` に置いた。`[Unreleased]` には、BR-006の部分だけを書き直した項目（開発中のBR-006の範囲計画にAU-BR-005と同じ規則を当てること、`current` を解析の外のコードへ渡したときは `no_target_call` ではなくreceiver-unresolvedとして扱うこと、AU-BR-005の直し自体は1.17.0で出したこと）を残した。`package.json` と `package-lock.json` の版は1.17.0にした。`[1.17.0]` の節は、releaseのcommit `32db2e1` のCHANGELOGの同じ節と一致し、`[1.16.2]` から下は変わっていないことを確かめた。mainはpushしていない。

6の実施（2026-11-29）：ユーザーが「項目6の試し当てのworktreeを消してください」と指示した。消す前に、`/Users/bushidoyasu/Downloads/GitHub/ServiceNow-MCP-release-trial` がbranch `release/1.17-trial` の `8c8c8ac` を指し、変更も、追跡していないファイルも、無視されたファイルもないこと（`git status --porcelain --ignored` が空、大きさは11M）を確かめた。`git worktree remove`（`--force` なし）で消し、フォルダがなくなったことと、`git worktree list` に載っていないことを確かめた。branch `release/1.17-trial` は `8c8c8ac` のまま残っている。

mainのpush（2026-11-29）：ユーザーが「main の push」と指示した。push の前に、mainがoriginより322 commit進み、originにだけあるcommitがないこと、pushするcommitに `.vscode/`・`CLAUDE.md`・`.env`・`*.pem` が入っていないこと、作業ツリーに変更がないことを確かめた。作業側が `git push origin main` を行い、`7a0cfc4..f7fad02  main -> main` となった。pushしたのはmainだけで、候補のbranchはpushしていない。その後、ローカルのmain・`origin/main`・`git ls-remote` で問い合わせたoriginのmainが、どれも `f7fad02` であることを確かめた。§9の「3の実施」の「mainはpushしていない。」は、その時点の記録である。
