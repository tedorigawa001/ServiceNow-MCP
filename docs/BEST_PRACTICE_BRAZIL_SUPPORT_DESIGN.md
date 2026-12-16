# ベストプラクティスレビューのBrazil対応

Version: brazil-support-design-draft-0.1 / Date: 2026-12-16。
Status: **対応の範囲だけを承認した（§2）。実装の形、試験の期待の変更、コードの変更、PDIへの接続、push、公開は、決まっていない。リリース1.18.0の公開は保留である。**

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
