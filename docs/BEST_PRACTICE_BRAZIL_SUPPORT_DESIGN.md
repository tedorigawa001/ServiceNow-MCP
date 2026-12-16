# ベストプラクティスレビューのBrazil対応

Version: brazil-support-design-draft-0.4 / Date: 2026-12-17。
Status: **対応の範囲（§2）と、設計の論点（§6・§7）を承認した。段1（ソース、試験、JSON Schema）と段2（文書）は済んだ（§8）。`3fb216c` までをpushし、CIは合格した（§8の追記）。段3（候補の取り直しと検証の票）、PDIへの接続、公開は、決まっていない。リリース1.18.0の公開は保留である。**

draft-0.4：記録時のHEADは`3fb216c`。2026-12-17、ユーザーの承認のとおり、試験の分割と、pushの後のCIの結果を、§8の終わりに追記した。`246f50f`で書いたStatusの行を、今の状態に合わせた。§1〜§7と、§8の元の文は変えていない。

draft-0.3の決裁記録：記録時のHEADは`c535be7`。2026-12-16、ユーザーが、設計の6論点と試験の期待の変更をおすすめ案で承認し、段1の実装と段2の文書を承認したことにより、§8を足した。§6・§7の見出しの、`8f7c4aa`で書いた「（未承認）」を、承認の日付に改めた。§1〜§5と、§6・§7の中身は変えていない。

draft-0.2：記録時のHEADは`f887d67`。2026-12-16、ユーザーの承認のとおり、実装の設計（§3〜§7）の案を足した。材料は、読むだけである。§1と§2は変えていない。設計の論点は、まだ承認されていない。

draft-0.1の決裁記録：記録時のHEADは`08d70a9`。2026-12-16、ユーザーが、Brazil対応の範囲の判定表をおすすめ案で承認したため、本書を作った。経緯は、[リリース1.18.0の記録](BEST_PRACTICE_RELEASE_1_18_0_RECORD.md)§11・§12にある。

## 1 公式文書の確認（2026-12-16、公開の文書を読むだけ）

台帳（[Australia版](BEST_PRACTICE_REGISTER_AUSTRALIA.md)）の根拠のうち、レビューが使う3つのページを、Brazil版と比べた。

| 根拠 | Brazil版の題名 | 更新日（Brazil／Australia） | 違い |
|---|---|---|---|
| AU-SRC-001 | Classic Business rules | 2026-09-10／2026-03-12 | 大きく組み替えられ、約3分の1に短い。変数、display、例の節は、別ページへのリンクになった |
| AU-SRC-002 | General guidelines for client script design and processing | 2026-11-19／2026-11-19 | 題名が変わった。規則が使う節の見出しは同じ |
| AU-SRC-005 | Querying tables in script | 2026-09-10／2026-03-12 | 規則が使う節は同じ |

Brazil版のURLは、Australia版の `/r/australia/` を `/r/brazil/` に替えたものである。確認した時は、リリースの名前のないURLへ移り、本文にBrazilと表示された。

| 規則 | Brazil版の節 | 結果 |
|---|---|---|
| AU-BR-001 | Prevent recursive business rules | 確認した |
| AU-BR-002 | When business rules run（Note） | 確認した。`changes()` などが使えないことと、前の版を見られないことが書いてある。`previous` という名前は出てこない |
| AU-CL-002 | Minimize server lookups | 確認した |
| AU-CL-003 | Minimize server lookups → Retrieve server data using g_scratchpad | 確認した |
| AU-CL-004 | Minimize server lookups → Retrieve server data using asynchronous GlideAjax | 確認した |
| AU-CL-005 | Use the setValue() displayValue parameter for reference fields | 確認した |
| AU-CL-006 | Use UI policy instead of a client script | 確認した |
| AU-CL-007 | Avoid DOM manipulation | 確認した |
| AU-CL-008 | Run only necessary scripts | 確認した |
| AU-QRY-001 | Available JavaScript operators | 確認した |
| AU-QRY-002 | Return records from a table that include a string | 確認した |
| AU-BR-004、AU-BR-005、AU-BR-007 | — | 確認できない。リンク先の3ページ（変数、例、display）が、どれも404だった |

- 3ページの404が、一時的なものか、根拠がなくなったのかは、分からない。
- 見出しと更新日は、ブラウザで開いて読んだ。本文の比較は、作業側の補助のエージェントの要約による。AU-BR-002の注記は、本文を直接読んだ。
- この確認は、人による規則の採用の承認ではない。
- AU-SRC-002のAustralia版は2026-11-19に更新されていて、台帳の日付（2026-10-08）より新しい。台帳の照らし直しは、別に行う。

## 2 対応の範囲（2026-12-16承認）

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | Brazilで動かす規則 | 案A。根拠を確認できた11件（既定3件と任意8件） |
| 2 | 残りの3件 | 案A。Brazilでは、リリースが対象外として飛ばし、結果に書く |
| 3 | 結果に付ける根拠 | 案A。接続先のリリースに合わせ、Brazil版のURL、題名、日付を付ける |
| 4 | 規則の名前（`AU-…`） | 案A。変えない |
| 5 | 結果の形式 | 案A。今の0.2・0.3のまま、台帳の版を上げる。足りなければ止めて相談する |
| 6 | ほかのリリース | 案A。Zurichなどは、今までどおり対象外 |
| 7 | Australiaの動き | 案A。変えない。文書の日付だけ、別に照らし直す |
| 8 | `auth login` の2つの問題 | 案A。今回は含めず、別の票にする |
| 9 | 版の番号 | 案A。1.18.0のまま、中身を足す。候補のcommitは取り直す |
| 10 | 確かめ | 案A。試験の全体とCI、AP05の検証のやり直し、今のPDIでの読み取りの確かめ |

- 候補 `709031a` の検証は、新しい中身には使えない。
- 1.17.0はBrazilを扱えないので、PDIで2つの版を比べることはできない。合格の条件は、作り直す。
- この承認で、実装の細かい形、試験の期待の変更、PDIへの接続、push、公開は、決まらない。

## 3 今の作り（HEAD `f887d67`、読むだけ）

- 対象かどうかは、`src/servicenow/review-kernel/release-family.ts` の `matchReleaseFamily` が決める。普段のレビューは、`catalog.ts` の `matchCatalogRelease` を通してこれを使う。
- 根拠の表（`catalog.ts` の `SOURCES`）は、Australiaの1組だけである。結果を作る所（`payload-review.ts`）と、結果を照合する所（`result-schema.ts`、`result-schema-v2.ts`）の両方が、この1組を使う。判定だけをBrazilに広げると、Brazilの結果にAustraliaの根拠が付き、照合もそれを正しいとみなす。
- 台帳の版は `au-register-0.1` の1つに固定され、4つのJSON Schemaにも `const` で入っている。
- 飛ばした理由には、`release_mismatch` がすでにある。リリースが対象の時に、資産ごとの結果で1つの規則だけをこの理由で飛ばすことは、今の照合でも許される。集約の側（`aggregate-schema.ts`）は、対象のリリースで、全体の飛ばしを書くことを禁じている。
- `limitations` は自由な文字列なので、足しても形式は変わらない。

## 4 変えるファイル

配布物に入るもの：

| ファイル | 変えること |
|---|---|
| `src/servicenow/review-kernel/release-family.ts` | 対象のリリースを、AustraliaとBrazilの2つにする |
| `src/servicenow/review-kernel/release-comparison.ts` | Australiaの名前を直接書いた1か所を、上の判定に合わせる |
| `src/review/catalog.ts` | Brazilの根拠の表、規則ごとの節、リリースから根拠と台帳の版を引く関数を足す。Australiaの表と規則の表は変えない |
| `src/review/payload-review.ts` | 根拠と台帳の版を、接続先のリリースで選ぶ。Brazilで根拠のない3件を飛ばす |
| `src/review/result-schema.ts`、`src/review/result-schema-v2.ts` | 台帳の版を2つ許す。根拠、節、台帳の版が、結果のリリースと合うことを照合する。Brazilで3件が動いていないことも照合する |
| `src/review/aggregate-schema.ts` | 台帳の版を2つ許し、リリースと合うことを照合する |
| `src/review/update-set-adapter.ts` | 台帳の版を、リリースで選ぶ。3件が指定された時に、制限の文を足す |
| `src/tools/best-practice.ts` | 説明文のAustralia onlyを直す |
| `README.md` | 対象のリリースと、v1.18の変更の文 |

配布物に入らないもの：

| ファイル | 変えること |
|---|---|
| `src/review/search.ts` | 開発用の検索。Australiaだけを対象とする今の動きに固定する |
| `src/review/abort-scope-evidence-run-stream.ts` | 開発用。Brazilを対象とみなさない今の動きに固定する |
| `schemas/` の4つ | 台帳の版の `const` を、2つの値の `enum` にする |
| `docs/BEST_PRACTICE_REGISTER_BRAZIL.md`（新しい） | Brazilの台帳。§1の表をもとに、11件の根拠と、確認できない3件を書く |
| `docs/BEST_PRACTICE_BP5_MCP_REGISTRATION.md`、`docs/TOOLS.md`、`CHANGELOG.md` | 対象のリリース、3件の扱い、形式の違い |

## 5 根拠の表の形

| 項目 | Australia | Brazil |
|---|---|---|
| 台帳の版 | `au-register-0.1` | `br-register-0.1` |
| 根拠のID | `AU-SRC-001` など | 同じID。規則の名前と同じく、変えない |
| URL | `/r/australia/` | `/r/brazil/` |
| 節 | 規則の表の今の節 | §1の表の節 |
| 確認日 | 2026-10-17 | 2026-12-16 |

- 対象外と不明のリリースの結果は、今までどおり `au-register-0.1` とする。
- Brazilで3件のどれかが指定されたら、その規則を `release_mismatch` で飛ばし、`limitations` に `rule_source_unconfirmed_for_release` を足す。集約の `limitations` にも足すので、Business Ruleが1つもないUpdate Setでも分かる。
- 3件のどれかを飛ばした結果は、`analysis_complete` がtrueにならない。今の決まりのままである。

## 6 設計の論点（2026-12-16承認。6つともおすすめ案）

| # | 論点 | 案 | おすすめ（作業側） |
|---|---|---|---|
| 1 | 台帳の版の書き方 | A：リリースごとに分ける（§5）。B：全体を1つの新しい版に上げる | A。Bは、Australiaの結果の値も変わり、§2の論点7に反する |
| 2 | JSON Schemaの変化 | A：`const` を2つの値の `enum` に広げ、形式の版（0.2・0.3）は上げない。B：形式の版を上げる | A。Australiaの結果は、古いSchemaでも通る。Brazilの結果は、対象外の時は古いSchemaで通っていたが、対象になると通らない。CHANGELOGに書く |
| 3 | 3件を飛ばす理由 | A：`release_mismatch` と、新しい制限の文。B：今ある `source_unapproved` を使う | A。どの根拠も人の承認待ちなので、Bは3件だけの事情を表せない |
| 4 | 運用者が設定で示したリリース | A：Brazilと示された時も、対象とする。B：観測できた時だけ | A。Australiaと同じ扱い |
| 5 | kernelの比較の部品 | A：普段の判定と一緒に広げる。B：Australiaだけに残す | A。判定が2つに分かれると、後で食い違う |
| 6 | 開発用の2つのファイル | A：Australiaだけの動きに固定する。B：Brazilにも広げる | A。配布せず、Brazilの根拠を使う作りもない |

## 7 変える試験と、足す試験（2026-12-16承認）

期待を変えるもの。どれも、Brazilを `mismatched` とする所だけを変え、ほかのリリースの期待は残す。

| ファイル | 変えること |
|---|---|
| `tests/review/release-family.test.ts` | Brazilを `matched` にする |
| `tests/review/release-comparison.test.ts` | 運用者の設定がBrazilの時の期待 |
| `tests/review/release-comparison-receipt.test.ts` | Brazilを観測した時の期待 |
| `tests/review/development-release-adoption.test.ts` | Brazilを観測した時の期待 |
| `tests/candidate/sl11-sl12-pk03.mjs` | 対象外の例に使うBrazilを、Zurichに替える。検査器のcommitも取り直す |

足すもの：

1. Brazilで11件が動き、指摘の根拠がBrazilのURL、題名、節、日付になること。
2. Brazilで3件が飛ばされ、制限の文が資産と集約の両方に付くこと。
3. BrazilのリリースにAustraliaの根拠や台帳の版を付けた結果、その逆、3件が動いたことにした結果が、どれも拒否されること。
4. Australiaの結果が、変える前と1文字も変わらないこと。変える前のコードで作った結果と比べる。
5. Zurich、Yokohama、Xanaduが、今までどおり止まること。
6. 開発用の検索が、BrazilにAustraliaの根拠を返さないこと。
7. 配布物の起動からBrazilのレビューまでが通ること（`stdio-review` と同じ形）。

進め方の案：段1で `src` と試験とSchemaを変えてMacで全体を確かめ、段2で文書を直し、段3で候補を取り直して検証の票を作る。段ごとにレビューを受ける。

- 変異の表のうち、`release-family` と `release-comparison` に触れる行の有無と、`sp2`・`f1` の配布物との比較の期待は、段3の票で調べ直す。
- この設計で、コードの変更、検証の実行、PDIへの接続、push、公開は、決まらない。

## 8 実装の結果（2026-12-16）

段1は `c535be7` で入れた。Macで1回ずつ確かめた（Node 24.18.0）。

| 確かめ | 結果 |
|---|---|
| Australiaの結果が変わらないこと | 変える前のコード（`8f7c4aa`）と、18,742件の結果が全部一致。197種類のコードから作り、対象外と不明のリリース、開発用の検索も含む。集約の結果は、時刻を除いて比べた |
| 型の検査、lint | 通った。errorは0、警告は374件 |
| 試験の全体 | 361ファイル・18,708件の全部が合格 |
| 起動したサーバー（`dist`）でのレビュー | BrazilとAustraliaの両方で合格（合成の応答） |

足した試験は、`tests/review/brazil-support.test.ts` の22件と、`tests/review/stdio-review.test.ts` のBrazilの2回の呼び出しである。

§7までの設計と違う所：

1. `tests/review/release-comparison.test.ts` では、運用者の設定がBrazilの時のほかに、Brazilを観測した時の期待も変えた。理由は同じである。
2. Brazilで飛ばす3件は、解析そのものも動かさない。動かない規則の注意書きが、結果に混ざらないためである。
3. `tests/review/release-family.test.ts` の試験の題名を1つ、今の中身に合わせて変えた。

段2では、[Brazilの台帳](BEST_PRACTICE_REGISTER_BRAZIL.md)を作り、README、CHANGELOG、`docs/TOOLS.md`、登録の説明、Australiaの台帳、運用者の設定の文書を直した。READMEは配布物に入るので、候補は、この後のcommitで取る。

- 実際のBrazilのPDIでは、確かめていない。
- この記録で、段3、PDIへの接続、push、公開は、決まらない。

2026-12-17の追記（試験の分割と、CIの結果）：足した試験の1件が、1件の中でレビューを何回も動かしていたので、3件に分けた（`3fb216c`）。確かめる中身は変えていない。`tests/review/brazil-support.test.ts` は24件、試験の全体は18,710件になった。Macでは、全体が1回で合格した（同時に動かす数を3にした）。

ユーザーの承認のとおり、`main` を1回pushした（`6b3f43f..3fb216c`、9つのcommit）。CI（[run 49833739796](https://github.com/tedorigawa001/ServiceNow-MCP/actions/runs/49833739796)、日本時間の2026-12-17）は、3つのjobが全部合格した。やり直していない。

| job | Node | 試験（361ファイル） | 一番長い試験 |
|---|---|---|---|
| Build & Test | 22.23.5 | 18,710件の全部が合格 | 3.0秒 |
| Build & Test | 24.22.3 | 18,710件の全部が合格 | 3.0秒 |
| Coverage | 22.24.0 | 18,710件の全部が合格 | 3.7秒 |

- 足した24件は、ファイルの合計で1.7〜3.1秒だった。どのjobがどの値かは、調べていない。
- 一番長い試験には、自分の上限を持つ `tests/review/stdio-review.test.ts`（9.0〜16.5秒）を含めていない。この試験は、BrazilとAustraliaの両方で、3つのjobとも合格した。
- lintは、errorが0、警告が374件である。
- 実際のBrazilのPDIでは、まだ確かめていない。
- この追記で、段3、PDIへの接続、この追記のpush、公開は、決まらない。
