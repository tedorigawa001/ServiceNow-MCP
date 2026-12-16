# Brazil ベストプラクティス台帳

版: `br-register-0.1` / 確認日: **2026-12-16**

Status: **レビューが使う14規則のうち、11規則の根拠をBrazil版の公式文書で確認した。人による採用承認は、まだない。**
規則の条件、例外、検出の考え方は、[Australia版の台帳](BEST_PRACTICE_REGISTER_AUSTRALIA.md)と同じである。本書には、Brazilで違う所だけを書く。
対応の範囲と経緯は、[Brazil対応の設計](BEST_PRACTICE_BRAZIL_SUPPORT_DESIGN.md)にある。

## 1 根拠元

規則の名前（`AU-…`）とSource ID（`AU-SRC-…`）は、Australia版と同じものを使う。リリースは、結果の `release` と `catalog_version` で見分ける。

| Source ID | 公式資料 | 本文の更新日 |
|---|---|---|
| AU-SRC-001 | [Classic Business rules](https://www.servicenow.com/docs/r/brazil/api-reference/business-rules-classic/c_BusinessRules.html) | 2026-09-10 |
| AU-SRC-002 | [General guidelines for client script design and processing](https://www.servicenow.com/docs/r/brazil/api-reference/scripts/client-script-best-practices.html) | 2026-11-19 |
| AU-SRC-005 | [Querying tables in script](https://www.servicenow.com/docs/r/brazil/api-reference/scripts/c_UsingGlideRecordToQueryTables.html) | 2026-09-10 |

- 確認した時は、どのURLも、リリースの名前のないURLへ移り、本文に「Release version: Brazil」と表示された。次のリリースが出た後は、表示されるリリースを確かめ直す。
- 原文は保存していない。取得時刻、原文のハッシュ、スナップショットは、どれもない。

## 2 根拠を確認した規則（11件）

| rule_id | 節 | 既定で動く |
|---|---|---|
| AU-BR-001 | Prevent recursive business rules | はい |
| AU-BR-002 | When business rules run（Note） | はい |
| AU-CL-002 | Minimize server lookups | いいえ |
| AU-CL-003 | Minimize server lookups → Retrieve server data using g_scratchpad | いいえ |
| AU-CL-004 | Minimize server lookups → Retrieve server data using asynchronous GlideAjax | はい |
| AU-CL-005 | Use the setValue() displayValue parameter for reference fields | いいえ |
| AU-CL-006 | Use UI policy instead of a client script | いいえ |
| AU-CL-007 | Avoid DOM manipulation | いいえ |
| AU-CL-008 | Run only necessary scripts | いいえ |
| AU-QRY-001 | Available JavaScript operators（CONTAINS行） | いいえ |
| AU-QRY-002 | Return records from a table that include a string（Note） | いいえ |

AU-BR-002の節には、asyncのBusiness Ruleが前の版のレコードを見られず、`changes()`・`changesTo()`・`changesFrom()` が使えないと書いてある。`previous` という変数の名前は、このページにはない。

## 3 根拠を確認できない規則（3件）

| rule_id | Australia版の節 | Brazil版の状態 |
|---|---|---|
| AU-BR-004 | Global variables in business rules → Define variables | 別ページへのリンクになり、リンク先は404だった |
| AU-BR-005 | Example business rule scripts → Abort a database action in a before business-rule | 同じ |
| AU-BR-007 | Display business-rules | 同じ |

- この3件は、Brazilでは動かさない。指定されたら、資産ごとの結果で `release_mismatch` として飛ばし、`limitations` に `rule_source_unconfirmed_for_release` を書く。
- 404が一時的なものか、根拠がなくなったのかは、分からない。規則がBrazilで誤りだという意味ではない。
- リンク先を読めるようになったら、節と更新日を確かめて、この表から§2へ移す。

## 4 使わない規則

Australia版の台帳にある残りの13件（AU-BR-003、AU-BR-006、AU-CL-001、AU-SI、AU-REST）は、レビューが使っていない。Brazil版の根拠も、調べていない。
