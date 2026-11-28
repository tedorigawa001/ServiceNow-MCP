# リリース1.17.0（見込み）の記録

Version: release-1-17-0-record-draft-0.2 / Date: 2026-11-28。
Status: **記録のみ。v1.16.2の線からrelease用のbranchで出すことを2026-11-28に決めた（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§9）。試し当てを2回行い、新しい規則の6つのcommitはどれもv1.16.2の線に当たった（§3）。`AU-BR-005` の直しの書き直し、releaseの検証、版の番号、公開は、まだ行っていない。** mainは変えていない。pushと公開は、指示があるまで行わない。npmのpublishは、別のworktreeからだけ行う。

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
