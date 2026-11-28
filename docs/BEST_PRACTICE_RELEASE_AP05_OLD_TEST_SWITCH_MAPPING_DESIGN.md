# AP05：旧試験切替の対応表

Version: release-ap05-old-test-switch-mapping-draft-0.5 / Date: 2026-11-28。
Status: **枠だけ。進め方（範囲・単位・区分・証拠・順番・場所・確かめ・記録）を2026-11-28に承認した。族1（ED01〜07の旧ID）の対応表を2026-11-28に承認した（§4）。族2〜5の対応表はまだ作っていない。候補用branchでの実装、切替の測定、AP02の撤去のmainへの取り込みは、どれも行っていない。** mainの旧試験・fixture・期待値は変えていない。H（固定版の経路 `32a24ae`）は維持する。

draft-0.5のレビュー修正：レビュー修正の基準HEADは`98bb422`（修正時のHEADは`98bb422`）。§4のED04の「合格の9行」に「同じsessionの会計」を挙げていたが、個別承認票§6のED04の記入と見直しでは、同じsessionの会計の行9（拒否の前後）・行10（後続の計上）は部分的で、会計で合格なのは行11（健全な別run）と行12（終わり）だけだったため、合格の9行を行2〜7・11・12・14として書き直し、行9・10は認定に入らないことを書き添えた。承認した処遇（①-移行）は変えていない。

draft-0.4の決裁記録：記録時のHEADは`d2d9c87`。2026-11-28、ユーザーが族1の対応表の案をおすすめ案で承認したため、§4を加え、Statusと§3の族1の状態を改めた。§1〜§3の承認の内容は変えていない。

draft-0.3のレビュー修正：レビュー修正の基準HEADは`1da16e1`（修正時のHEADは`1da16e1`）。§2の「229件（16ファイル）は、本書の範囲の外」は、16ファイルの全体が範囲の外と読めたため（`native-join-generation` の11件と、timeoutの5ファイルのほかの試験は範囲に入っている）、範囲の外は229件の試験だけであることを書いた。ほかの記録は変えていない。

draft-0.2のレビュー修正：レビュー修正の基準HEADは`8d1a861`（修正時のHEADは`8d1a861`）。レビューの指摘1：`native-join-generation` は、旧版で1件がtimeoutしたため②のファイルの単位になり、旧版で合格した残りの11件（候補では読み込めない）が、①にもG02§6の229件にも入らず範囲から抜けていた。ユーザーの指示（2026-11-28、「指摘1・2を修正してコミット」）により、範囲に加え、族4に入れた。指摘2：「それらが使うfixture 19」は、撤去した名前を含むfixtureの数で、使われていることは確かめていなかった（19のうち12は、候補の `tests` のどのファイルにも名前が出てこない）ため、書き方を直し、使われ方は族5で確かめるとした。ほかの論点は変えていない。

draft-0.1の決裁記録：記録時のHEADは`882715c`。2026-11-28、ユーザーが旧試験の切替の進め方の判定表をおすすめ案で承認したため、本書を作り、承認した進め方を§1〜§3に記録した。

## 1 目的と、承認した進め方（2026-11-28）

[G02](BEST_PRACTICE_RELEASE_AP05_G02_OLD_ASSERTION_RECOVERY_DESIGN.md)§2の「AP05旧試験切替」の申請に要るもの（「旧ID・故障位置・assertion単位でHと移行先を対応付け、承認済み版の独立正負対照・compiled等の成果物・確認済み終了、新旧の残差／個別処遇／回復条件を提示。切替対象となる試験・fixture・期待値を限定」）を、本書の対応表で用意する。守ること（「Pの不在・Dの成功・候補検証許可だけで旧Hを削除／skip／改変しない。未代替はAP01の個別判断を別に要し、処遇・証拠が不足なら旧試験を維持」）は変えない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 切替の範囲 | 案A。旧試験の失敗の実測 `20261128-m1`（G02§6）の①の全部（試験545件、読み込めない10ファイルの227件、PK01・PK03）と、撤去した名前を含むfixture 19（静的な見込みの一覧。どの試験から使われているかは、族5で確かめる）。2026-11-28のレビューの後に、②のファイルの単位のうち旧版で合格した試験（`native-join-generation` の11件）を加えた。[私的case移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)（228行）は、それが扱う行の対応付けに使う |
| 2 | 対応付けの単位 | 旧試験1件ごと（`m1` の鍵「ファイル + `fullName`」）。台帳のIDとED01〜07の旧IDがある行は、それも書く。読み込めないファイルは、旧版の `vitest.json` から1件ずつ書き出す |
| 3 | 1件ごとの処遇の区分 | 次の3つのどれか1つを付ける（下の§2）。どれも、Hにはそのまま残す |
| 4 | ①-移行の証拠 | 案A。置き換えた試験ごとに、候補で合格し、固定した変異を入れると意図どおりに失敗すること（独立の正と負の対照）。既存のPΔの行で代わりにできるものは、それを示す |
| 5 | 進める順番 | 案A。族ごとに、対応表 → 承認 → 実装 → 測定 → 照会を1つずつ進める（下の§3） |
| 6 | 実装の場所 | 候補用branch（`9ad7d6d` から新しいbranchを切る）。mainの旧試験は、AP02を取り込むまで変えない |
| 7 | 各族の後の確かめ | 切り替えた族のファイルを、候補で `m1` と同じ方式で動かし、①-移行と①-削除で①が減ること、③が変わらないこと、Hが変わらないことを確かめる。動かすたびに実行の承認を受ける |
| 8 | 記録の場所 | 本書。G02§2・§6と引継ぎから本書を参照する |

## 2 処遇の区分と、それぞれの要件

| 区分 | 中身 | 要件 |
|---|---|---|
| ①-移行 | 候補での別の保証（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§11で認定したP側の保証など）を確かめる試験に置き換える | 置き換えた試験が候補で合格し、固定した変異で意図どおりに失敗すること（§1の論点4）。元の試験との対応と、移らない残差を書く |
| ①-削除 | 撤去した内部だけを確かめる試験として、候補の試験から外す | 根拠が、承認済みの非提供・保証低下（個別承認票§7・§8・§10・§11）か、AP01の個別の承認であること。根拠を1件ごとに書く |
| ①-保留 | 根拠が足りないもの。候補でも変えずに残す（失敗のまま） | AP02の取り込みの条件として扱う（G02§6の測れていない229件と同じく、取り込む前に解く） |

旧試験は、どの区分でもH（固定版の経路 `32a24ae`）にそのまま残す。①-削除にしても、元の保証の記録は失われない。G02§6で測れていないとした229件の試験（16ファイルの中。同じファイルのほかの試験は、範囲に入りうる）は、本書の範囲の外とし、G02§6の条件のとおり扱う。

## 3 進める順番と、族

| 順 | 族 | `m1` での中身 | 台帳 | 状態 |
|---|---|---|---|---|
| 1 | ED01〜07の旧ID | ED01（SA-25）、ED02（SA-26）、ED03（ND-30）、ED04（ACK-34）、ED05（ACK-35）、ED06（ACK-36）、ED07（CR04）。処遇は個別承認票§7〜§11で決まっている | SA・ND・ACK・CR | 対応表を承認（§4）。実装は未着手 |
| 2 | `synthetic_io`・旧creationの族 | `private-composition-ack`（32件）・`private-composition-boundary`（2件）・`release-*` の4ファイル（50件） | ACK・ACKB、後続4ファイルの52 variant | 未着手 |
| 3 | SAのprobeの族 | `source-status-binding`・`source-status-binding-boundary`・`source-status-probe-friend`（読み込めない3ファイル） | SA・SAB | 未着手 |
| 4 | ND旧rootの族 | 読み込めない7ファイル、`native-join-*` の7ファイル（460件）、`native-diagnostic-pure`（1件）、`native-join-generation` の旧版で合格した11件（候補では読み込めない。旧版でtimeoutした1件はG02§6の229件に入る） | ND・NDB（単体の試験の多くは台帳の外） | 未着手 |
| 5 | PK01・PK03とfixture | PK01（`package-canonical-budget.mjs`）、PK03（`package-http-classification.mjs`）、撤去した名前を含むfixture 19（うち12は、どの試験のファイルにも名前が出てこない。使われ方はこの族で確かめる） | BD05（B-03） | 未着手 |

族1の旧IDの試験は、族2〜4のファイルの中にある。族1で決めた処遇は、族2〜4の表にそのまま写し、二重に決めない。

この進め方の承認で、各族の中身（1件ごとの処遇）、G02§6の測れていない229件、AP02の撤去のmainへの取り込み、AP06、AP01の個別の承認（①-削除で要る場合）は決まらない。

## 4 族1：ED01〜07の旧ID（2026-11-28承認）

2026-11-28、ユーザーが族1の対応表の案をおすすめ案で承認した。`m1` の記録（記録先の `old/vitest.json`・`cand/vitest.json`・`compare/classification.json`）から、7つの旧試験の結果を読んだ。7件のうち、ED05（ACK-35）とED07（CR04）は候補でもそのまま合格していた（③）。旧creationの入力が、入口の同期の `invalid_input` で拒否され、callbackも呼ばれないためである。ほかの5件が `m1` の①に入る。

| 旧ID | 旧試験（ファイル :: 名前） | `m1` | 決まっている処遇 | 承認した処遇 | 根拠 |
|---|---|---|---|---|---|
| ED01／SA-25 | `source-status-binding` :: cannot attach a private status consumer to an existing session with a guessed key | ①（ファイルが読み込めない。旧版は合格） | 回復先行案。回復は候補では成り立たない。旧claimが `false` を返す保証（行16）は保証低下として受容（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§8・§11） | ①-移行 | §11で別の保証として認定した合格の10行（入口での拒否、captureを呼ばない、`requests=0` など）を確かめる試験に置き換える。旧claimのassertionは外す（§8の保証低下） |
| ED02／SA-26 | `source-status-binding` :: keeps the probe out of the runtime class and hands the friend out only once | ①（同上） | 非提供案。保証低下と結果差を受容（個別承認票§7・§10） | ①-削除 | 個別承認票§7・§10。取得口そのものを撤去したので、確かめる相手がない |
| ED03／ND-30 | `native-session-composition` :: keeps the entry out of the runtime class and consumes the fresh-fake friend only once | ①（ファイルが読み込めない。旧版は合格） | 非提供案（個別承認票§7・§10） | ①-削除 | 同上 |
| ED04／ACK-34 | `private-composition-ack` :: cannot retrieve a consumer or adopt an existing session with a guessed construction key | ①（`claimPrivateCompositionSource is not a function`） | 回復先行案。回復は成り立たない。旧claimが `false` の保証（行13）は保証低下として受容（個別承認票§8・§11） | ①-移行 | §11で認定した合格の9行（3つの `key`・第3引数の4種・4引数以上が入口で同期の `invalid_input`、callback・getter・trapが0、C06、明示の `undefined`、健全な別runと終わり、K01。個別承認票§6の行2〜7・11・12・14）を確かめる試験に置き換える。同じsessionの会計（行9「拒否の前後」・行10「後続の計上」）は部分的で、認定に入らない。旧claimのassertionは外す |
| ED05／ACK-35 | `private-composition-ack` :: does not trust a replaced static verifier or expose a private source consumer | ③（候補でも合格） | 回復先行案。回復は成り立たない。拒否の位置（ac）は保証低下として受容 | 変えない（切替の範囲の外） | 承認した範囲（§1の論点1）の外。合格は入口での拒否によるもので、回復ではない（個別承認票§11、[私的case移行台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)§6の4の「入口を削除しただけで元入力拒否の移行試験成功へ読み替えない」） |
| ED06／ACK-36 | `private-composition-ack` :: requires the actual private source-to-owner binding instead of accepting a successful-looking hook | ①（`BoundedReadError: invalid_input`） | 非提供案（個別承認票§7・§10） | ①-削除 | 個別承認票§7・§10。`synthetic_io` を撤去したので、後段のPromise拒否は提供しない |
| ED07／CR04 | `release-comparison-receipt-session` :: does not expose the source observation receiver through a guessed constructor key | ③（候補でも合格） | 回復先行案。回復は成り立たない。旧key照合の位置での拒否とNS05の旧handoffは保証低下として受容 | 変えない（範囲の外） | ED05と同じ |

どの旧IDも、H（`32a24ae` の経路）の旧試験はそのまま残る。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 候補でも合格するED05・ED07 | 案A。切替の範囲の外として変えない。合格は入口での拒否によるもので、回復ではないと記録する |
| 2 | ED01・ED04 | 案A。①-移行。§11で認定した合格の行を確かめる試験に置き換え、旧claimのassertionだけを外す。正と負の対照は実装の段で示す |
| 3 | ED02・ED03・ED06 | ①-削除。根拠は個別承認票§7（非提供と保証低下）と§10（結果差） |
| 4 | ファイルが読み込めないこと | ED01〜03のファイル（`source-status-binding`・`native-session-composition`）のファイルとしての直しは、族3（SA）と族4（ND）で扱う。族1では、この3件の処遇だけを決める |
| 5 | ①-移行の証拠の出し方 | 実装の段で、置き換えた試験ごとに、候補で合格することと、固定した変異（入口の拒否を外すなど）で失敗することを示す。変異の入れ方は、実装の段の票で決める |

この承認で、置き換える試験の中身と変異の入れ方、族2〜5、実装と測定の実行、AP02の撤去のmainへの取り込みは決まらない。
