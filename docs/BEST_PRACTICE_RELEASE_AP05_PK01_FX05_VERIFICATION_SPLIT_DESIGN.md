# AP05：PK01／FX05の旧試験・候補配布物の正対照／不在検査

Version: release-ap05-pk01-fx05-verification-split-draft-0.10 / Date: 2026-11-19。
Status: **試験分離の設計案。旧fake I/Oの同梱を前提とした旧保証（U3）は非提供案で承認（2026-11-21）。通常経路との分離の説明・責務先・外部説明・将来の回復条件は§6に方針を記入済み（2026-11-22。切り離しの説明は、正式の候補検証 `f1` の結果で§7に記録した）。2026-12-10、U3を非提供として確定した（§7。確定したのは、旧保証を提供しないことで、試験の切替ではない）。2026-12-10、切替の形を決めた（§8。決めたのは、形と、実装の前に揃える条件で、切替の実施ではない）。旧試験の移行・変更・撤去は未承認。** 静的基準HEADは`5f2a053`。[PK01の保証レビュー](BEST_PRACTICE_RELEASE_FRIEND_TEST_GUARANTEE_REVIEW.md)、[B-03のFX05](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)、[AP02の範囲基準](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)のS03／05、K01／04を接続する。先行AP03の採用記録・未コミット差分は保持し、候補検査の基準に採るrevisionは別途固定する。PK02／03・FX03／04／06と旧ND単体UN62は対象外。

draft-0.10の決裁記録：記録時のHEADは`17b96a1`。2026-12-11、ユーザーがB-03の隔離・終了確認の判定表をおすすめ案で承認したことにより、§8の末尾に、2026-12-11の追記（B-03の隔離・終了確認）を足した。§8の箇条、前の追記、Status、ほかの節は変えていない。何も動かしていない。同じcommitで、B-03設計と、旧試験切替の対応表を変えた。

draft-0.9の決裁記録：記録時のHEADは`cfacc22`。2026-12-11、ユーザーがAP04の判断の判定表をおすすめ案で承認したことにより、§8の末尾に、2026-12-11の追記（AP04の判断）を足した。§8の箇条、前の追記、Status、ほかの節は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表と、個別承認票を変えた。

draft-0.8の決裁記録：記録時のHEADは`78cc696`。2026-12-10、ユーザーが3つの試験分離設計の切替の判定表をおすすめ案で承認したことにより、§8（切替の形）を足し、Statusに1文を足した。Statusの「旧試験の移行・変更・撤去は未承認」は、残した。決めたのは、切替の形と、実装の前に揃える条件で、切替の実施ではない。H・P・N・Dの各行と、ほかの節は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表を変えた。

draft-0.7の決裁記録：記録時のHEADは`00538c9`。2026-12-10、ユーザーがU3の確定の判定表をおすすめ案で承認したことにより、§7（U3の処遇の確定）を足し、Statusを改めた。Statusの「（2026-11-22、切り離しの説明は候補検証の結果待ち）」は`72bad35`で書いた文で、§7を指す文に改め、U3を確定したことの1文を足した。§1〜§6は変えていない（§6の項目1の記入は、その時の記録として残した）。H・P・Nの各検査の設計は変えていない。試験は動かしていない。同じcommitで、旧試験切替の対応表を変えた。

draft-0.6の決裁記録：記録時のHEADは`fec2dec`。2026-11-22、ユーザーが項目1の証拠の対応表を承認したため、§6に項目1の記入（段階Aの事前実行の結果）を加え、項目1の欄から参照した。§1〜§5と、§6の項目2〜4は変更していない。

draft-0.5の決裁記録：記録時のHEADは`b88c104`。2026-11-22、ユーザーがU3の非提供案の4項目の方針を承認した。§6に記入し、Statusを更新した。H・P・Nの各検査の設計は変更していない。

draft-0.4の決裁記録：記録時のHEADは`bd176cd`。2026-11-21、ユーザーが旧fake I/Oの同梱を前提とした旧保証（U3）を非提供案とすることを承認した（[ED06差分審査](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_AP02_PATCH_REVIEW_HANDOFF.md)§3）。Statusを更新した。H・P・Nの各検査の設計は変更していない。

draft-0.3のレビュー修正：レビュー修正の基準HEADは`7e6fdfe`（修正時のHEADは`7e6fdfe`）。draft-0.2の注記にあった「H／P／N／Dの各行」は、D区分をID付きの行ではなく§4の文章で扱う本書の構成と合わなかったため、「H／P／Nの各行と§4のD補完」に訂正した。§5の照合範囲・件数・各行・承認状態は変更しない。

draft-0.2のレビュー修正：レビュー修正の基準HEADは`06e8d34`（修正時のHEADは`84dac4e`）。他の設計文書と同じく、末尾に静的確認の記録（§5）を追加した。H／P／Nの各行と§4のD補完、旧assertion、承認状態は変更しない。B-03とfriend試験レビューにある本書への参照（draft-0.1）は作業中の変更と重なるため、今回は更新していない。

正式発行口・C実行入口／body起動閉鎖、全体受付無効、通常経路未切替、Unknown・調査保留、元期限と既定並列度を維持する。MDのみ。旧試験の変更／skip・実装・撤去・再実行・build／梱包・混入操作・実接続・実通信・設定変更・公開・コミット・Pushは行わない。

## 1 H：現行PK01と旧FX05を維持

| ID | 現行の直接検査・対象 | 維持境界と検査していないこと |
|---|---|---|
| PKF-H01 | [PK01](../tests/review/package-canonical-budget.mjs)はpack dry-runの一覧で、`review-canonical-budget`、`review-canonical-bootstrap-budget`、`review-composition-fake-io`の各JS／JS map／宣言／宣言mapを同梱必須とする。testsと`dist/review/abort-scope-evidence*`は非同梱 | 現行期待値を反転しない。これは一覧の観測であり、実tarball展開・候補物の依存解決・factoryの不在とは別 |
| PKF-H02 | 同scriptはリポジトリ`dist`のcanonical core／bootstrap budget／sessionを静的検査し、compiled canonical budget・canonical session・typed dispatch・private composition ackを起動 | 4本を保持。起動元はリポジトリ側の`dist`で、pack一覧に載った実物からの起動ではない。子起動箇所に明示timeoutは見当たらず、製品期限や既存60秒の監視枠を流用した実績にはしない |
| PKF-H03 | [FX05](../tests/review/fixtures/compiled-private-composition-ack.mjs)はper-user合成入力、親5列JSON→release Australia JSON、`synthetic_io`で旧実classのprepared処理を通す。直接assertは`prepared_only`／`fake_io=true`／ready世代1／cleanup=closed／reserved=0、family=Australia、発行disabled・dispatch unavailable、C=2／G=両body入力長の合計／P=0、指定5 own key（`source`／`permit`／`lease`／`accounting`／`token`）不在・JSONのPRIVATE文字列不在 | 元fixture・入力・期待値を保持。global fetchはthrowに置くが、呼出し回数の独立assertなし。総byte数と返値だけで全identity・同bytesの内容・reader／cleanup・Permit生存を直接assertした扱いにしない |

Hは旧revisionのソース・build・旧fixtureの組を記録する区分。将来候補Pで廃止した `synthetic_io` 分岐を旧FX05に使わせたり、候補Pに旧laneを復活させて旧試験を通したりしない。今回Hを移動・再実行せず、出力値だけを新しい検査のoracleにしない。[NS02のACK-01等](BEST_PRACTICE_RELEASE_AP01_NS02_ACK_RELEASE_GUARANTEE_REVIEW.md)は別の元試験の保証で、FX05へ加算しない。

## 2 P：候補配布物の通常経路の正対照

候補は空の出力から作る同revisionの配布物。展開した同一rootから通常module・必要kernelを解決し、ソース／tsx／隣のdist／別loaderでの救済を禁止する。下表は既存の期待値を候補用の対照へ引き継ぐ案で、元fixtureの置換・起動契約・検証済みを意味しない。すべて合成I/O限定。

| ID | 維持する通常保証・参照元 | 候補側で独立に確認すること |
|---|---|---|
| PKF-P01 | [compiled canonical budget](../tests/review/fixtures/compiled-canonical-budget.mjs)とPK01の既存module検査 | canonical core／bootstrap budgetのJS／宣言／mapを残し、通常import成功と許可依存を確認。単一C/G/P、leaseの読取専用性、一次理由、final4予約と一度限りの受付・返却を元対照と同じ意味で確認 |
| PKF-P02 | [compiled canonical session](../tests/review/fixtures/compiled-canonical-session.mjs)の通常fetch注入・legacy GET、同fixture後半の省略時source結合 | 合成GETの旧C=1／G=2／P=6、公開観測差替えで元会計が変わらないこと、closeを保持。別入力の省略時はPromiseでない凍結summary、初期source／transport claim／同core接続、auth=false／ready=0、C/G/P=0、予約返却・固定close、dispatch unavailable／発行disabled。summary値だけで実結合を偽装しない |
| PKF-P03 | [compiled typed dispatch](../tests/review/fixtures/compiled-typed-dispatch.mjs)の注入対照と[通常source／Permit対照](../tests/review/source-release-binding.test.ts) | shape拒否C=0、dispatch後の同期throw／reject各C=1、同coreのG計上を別合成対照で保持。ただしこのfixture自体は通常ネットワーク経路ではない。通常の2引数source・親取得→release判断→同sourceのPermit／portと失効は別の正対照に残す |

## 3 P：配布物の不在と検査器の混入対照

先行AP03の採用記録を候補revisionに固定した後、正常候補で通常経路の正対照と不在検査が**両方成功**することを要求する。候補が旧HEADのままなら不在成功を期待しない。混入対照は正常物と別の隔離コピーで一つずつ比較し、各失敗理由を記録する。本文は対照の条件であり、混入方法の実装・実行指示ではない。

| ID／対応 | 正常候補の不在・拒否条件 | 混入対照で区別する失敗 |
|---|---|---|
| PKF-N01／NC04・EF3-N03 | `dist/servicenow/review-composition-fake-io`の`.js`／`.js.map`／`.d.ts`／`.d.ts.map`が実展開に1つもない。map内参照・埋込みsource、stale出力も確認 | 4種類を独立に対照とし、各1件の残留を該当のJS／宣言／map理由で検出する。実行参照がなくても残留を許さない |
| PKF-N02／NC03・EF3-N01／02／04 | 同梱JS・宣言・mapの到達辺から旧fake I/Oと開発Dを解決できない。static import、別名・再export、dynamic、型／mapの辺と休眠した受付本体を解決済み参照として調べる | 一辺ごとの残留／別名を、解決した行先または未解決の禁止辺として検出。元ファイル名のgrepだけや、package一覧に載らないことだけでは合格しない |
| PKF-N03／NC04・EF3-N05／06 | 残るsessionの通常importと同期summaryが成功。別入力のown synthetic_ioは値undefinedを含め同期invalid_input、旧Promise・fake pin・時計／provider・生成・dispatchへ進まない。専用moduleの解決失敗と残るmoduleの旧名前不在は別判定 | 旧受付が残る候補を受付条件／実行辺の違反として検出する。Dのunknown返値や同期／非同期の取り違えを合格にしない。元のAP03承認範囲に従う |
| PKF-N04／NC05・EF3-N07 | 必要canonical kernelと通常依存を同梱し、展開側の通常import／正対照が動く | 必要module欠落の場合は正対照の失敗。専用moduleの不在判定・混入検出成功とは区別し、起動不能／未実行・理由不明なら保留 |

## 4 D補完とAP05の切替条件

[開発bootstrapの既存対照](../tests/review/development-bootstrap.test.ts)には固定200の親／release、同coreのC/G/P、一時予約とsource受理がある。Dの別compiled成果物ではこの会計・ack・非実行の比較summaryを独立に確認する案を残す。Dの別brand・用意済み時刻／入力・unknown／mismatchedは、旧実classの登録ready・同bytesからのprivate ack→元source／Permit／owner→prepared・停止／診断保持を回復しない。FX05の旧保証はH、移行候補のD保証はD、Pの通常保証／入口不在はPと別集計する。

切替前に、対象revision・元assertion・候補manifestと正負試験・残差owner・AP01／04の判断・AP05の試験処遇と承認を同じ票に結ぶ。子processの終了・stdio／cleanup・固有の外側時間枠、梱包／設定の変更は別途承認を得る。Hの成功をPに足す、旧期待値を反転・skipする、未確認を完了にすることは不可。今回の受入条件・実施結果は未承認／未実施。

## 5 静的確認

基準`06e8d34`で、PK01のpack dry-runによる3module×4種の同梱必須とtests／`dist/review/abort-scope-evidence*`の非同梱、リポジトリ`dist`の静的検査と明示timeoutのない4本のchild起動（H01／02）、FX05の各直接assertionとfetch呼出し回数の未検査（H03）、compiled canonical sessionのC/G/P=1／2／6と省略時summary（P02）、compiled typed dispatchのshape拒否C=0・throw／reject C=1・G=2（P03）、NC03〜05・EF3-N01〜07の参照先を静的に照合した。本書のID10行（H3／P3／N4）、表3・ローカル参照11・明示anchor0、参照先・表列数・末尾改行・差分空白を確認し、変更は本書1件のみ、stage0、製品・試験・設定の差分はない。製品module import・試験再実行・build／pack・実展開は行っていない。

## 6 非提供案の4項目（U3、2026-11-22）

2026-11-22、ユーザーが非提供案のU3（配布物に旧fake I/Oのmoduleが入っていることを前提にした旧保証）の4項目の方針を承認した。処遇の確定は、項目1の証拠が揃った後の個別再審査で行う。

| 項目 | 内容 |
|---|---|
| 1 通常経路から切り離せることの説明 | 段階A（`7ea1102`）の候補検証（P+とP0）の結果で説明する。使う証拠は、本書のP01〜P03（canonicalの会計、session、typed dispatch）とN01〜N04（SL16など）。記入は下の表（段階Aの事前実行の結果） |
| 2 責任の持ち主 | 役割：canonical会計の持ち主、旧PK01の担当。人としての責任の持ち主はユーザー（担当はほかにいない）。 |
| 3 外部向けの説明 | 公開するときに、CHANGELOGとREADMEに書く。文案は[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5（ED02・ED06・U2・U3の共通） |
| 4 将来の回復条件 | 外部利用が分かった場合（利用者の申し出、ED06の外部資料の確認で見つかった場合など）は、審査を開き直す。その場合も旧friendや旧専用の口は戻さず、通常経路の上で同等の保証を提供する設計を新しく審査する。期限は付けない。 |

前提：公開済みのリリースのソース（タグ v1.15.1、v1.16.0、v1.16.1、v1.16.2）には、SAの取得口 `takeStatusAcceptanceProbe`、`synthetic_io`、`review-composition-fake-io` のどれも入っていない。外部から触れた可能性があるのは、開発branchのファイルを誤って含み非推奨にした1.16.1のtarballだけで、それも `exports` の指定がないために内部のパスを直接importした場合に限る。外部利用の実態はUnknownのまま。

### 項目1の記入（2026-11-22、段階Aの事前実行）

段階Aの事前実行の結果（候補 `7ea1102`、検査器 `35356d7`、P+とP0は系列p4、PΔは系列pd3・pd4。2026-11-22にユーザーの照会で合格、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§13・§15、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§9）。G01・G02は未充足で、AP05の候補検証の入場ではない。slotの「合格」はp4で `pass`、PΔの「検出」は、判定が `fail` で理由が期待した1つだけ（許容一覧は空）だったことを指す（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§9）。証拠の行とslot・PΔの行の対応は、2026-11-22にユーザーが、試験分離の文書・slot表・検査器の定義から結果を見る前に決めたものを承認した。処遇の確定は、AP05の候補検証の結果で、個別再審査として行う。

| 証拠の行 | 対応するslot | 結果 | 対応するPΔの行 | 結果 |
|---|---|---|---|---|
| P01 canonicalの会計 | SL05 | 合格 | — | — |
| P02 canonical session | SL06、SL08 | どちらも合格 | — | — |
| P03 typed dispatchと通常source・Permit | SL07、SL09 | どちらも合格 | — | — |
| N01 fake I/Oのファイル | SL16 | 合格 | MT01〜MT04（SL16） | 4行とも検出 |
| N02 到達辺 | SL16 | 合格 | MT05〜MT10（SL16） | 6行とも検出 |
| N03 禁止入力 | SL17 | 合格 | MT11（SL17） | 検出 |
| N04 必要なkernel | SL05 | 合格 | MT12（SL05） | 検出 |

## 7 U3の処遇の確定（2026-12-10承認）

2026-12-10、ユーザーがU3の確定の判定表をおすすめ案で承認した。判定表の前に、読むだけで、§6、[NS06](BEST_PRACTICE_RELEASE_AP01_NS06_TIME_HANDOFF_GUARANTEE_REVIEW.md)§9・§10（U2を確定した時の記録）、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§25・§26、[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5・§9を照らし合わせ、結果をチャットで報告した。試験は流していない。判定表の材料は次のとおり。

- U3は、§6の「配布物に旧fake I/Oのmoduleが入っていることを前提にした旧保証」である。当たるのは、PK01の10行目（packにfake I/Oの4つのファイルがあること）と、FX05（`synthetic_io` を渡して `prepared_only` を得ること）である。
- §6は「処遇の確定は、AP05の候補検証の結果で、個別再審査として行う」とし、個別承認票§5は「処遇の確定（個別再審査）は、G01・G02を満たした後のAP05の候補検証の結果で行う」とする。正式の候補検証の系列 `f1` は、2026-11-27に合格とされた（G03§26）。個別承認票§9（2026-11-27）で確定したのはEDの7件で、U2は2026-12-02に確定した（NS06§10）。U3の確定の記録は、探した範囲では、見つからなかった。
- U2は、RV11の票と同じ判定表で確定した。U3に当たる試験の側（RV07の32件）は、2026-11-29〜30に決まっていて（[NS02](BEST_PRACTICE_RELEASE_AP01_NS02_ACK_RELEASE_GUARANTEE_REVIEW.md)§10〜§12）、その票はU3に触れていない。U3は、単独の票とした。
- ED06（ACK-36）の確定は、SL09・SL17・SL12とMT11・MT32・MT46を使った（個別承認票§9）。U3のSL09・SL17・MT11は、同じものである。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | U3の処遇の確定 | 案A。`f1` の記録（G03§26）で、非提供として確定する |
| 2 | 行ごとの理由の内訳 | 案A。原記録では確かめていないと書く。許容一覧に12行が入っていないことからの読みは、作業側の読みとして書く |
| 3 | 4項目の方針（§6） | 案A。変えない。項目1の記入（段階Aの事前実行）は、その時の記録として残し、`f1` の結果を本節に書く |
| 4 | 残るUnknown | 案A。外部利用はUnknownのまま、確定を止める条件にしない。将来の回復条件（§6の項目4）で受ける |
| 5 | 記録の置き場所 | 案A。本書に本節を足す。Statusの、候補検証の結果待ちとしていた所を、本節を指す文に改め、書いたcommitを記録に書く |
| 6 | 対応表§8の組ウの解く条件 | 案A。表は変えず、組ウの項の末尾に、日付のある追記で、U3の確定が済んだことを書く。対応表のStatusは変えない |
| 7 | release notesの文 | 案A。この票では扱わない。まとめるのは、AP06の段とする |
| 8 | 確定で決まらないものの書き方 | 案A。はっきり書く（下の箇条） |

U3の処遇の確定（個別再審査）：論点1のとおり、U3を、非提供として確定した。§6の4項目の方針は変えない。項目1の証拠の行の、`f1`（候補 `9ad7d6d`、検査器 `1850515`、段階 `full`）での結果は次のとおり（G03§26）。

| 証拠の行 | 対応するslot | `f1` の結果 | 対応するPΔの行 | `f1` の結果 |
|---|---|---|---|---|
| P01 canonicalの会計 | SL05 | 合格 | — | — |
| P02 canonical session | SL06、SL08 | どちらも合格 | — | — |
| P03 typed dispatchと通常source・Permit | SL07、SL09 | どちらも合格 | — | — |
| N01 fake I/Oのファイル | SL16 | 合格 | MT01〜MT04（SL16） | 4行とも検出 |
| N02 到達辺 | SL16 | 合格 | MT05〜MT10（SL16） | 6行とも検出 |
| N03 禁止入力 | SL17 | 合格 | MT11（SL17） | 検出 |
| N04 必要なkernel | SL05 | 合格 | MT12（SL05） | 検出 |

- slotの「合格」は、G03§26の「18本とも `pass`・理由なし」を指す（P+はSL05〜SL15、P0はSL16〜SL21とSL23）。PΔの「検出」は、G03§26の「115行すべてで意図した失敗を検出。101行は期待した1つの理由ちょうど、14行（許容一覧のある行）は許容した理由を伴った」を指す。
- 行ごとの理由の内訳は、封印した原記録では確かめていない。G03§25の入力manifestの許容一覧は14行（MT29、MT66、MT76〜MT78、MT80、MT84〜MT86、MT100〜MT102、MT105、MT110）で、U3の12行（MT01〜MT12）は入っていない。そのため、12行は、理由1つちょうどの101行に入り、§6の項目1の「検出」の定義（理由が期待した1つだけ、許容一覧は空）にも当たると読める（作業側の読み）。G03§26の抜き取りの13件には、SL17とMT01が入っていて、原記録と一致したと記録されている。
- 残るUnknown（論点4）：外部利用はUnknownのままである。§6の前提（公開済みのリリースのソースに、`synthetic_io` と `review-composition-fake-io` が入っていないこと。非推奨にした1.16.1のtarballだけが、外部から触れた可能性を持つこと）は、変わらない。確定を止める条件にせず、§6の項目4の将来の回復条件で受ける。
- release notes（論点7）：試験の側の制限の文は、NS02§12で承認済みである。個別承認票§5の `### Removed` の文案には、fake I/Oのmoduleを外すことの行が、(U3, U2)の印つきである。新しい文は、作っていない。
- この確定で決まらないもの（論点8）：PK01の10行目の期待を反転すること、FX05の行き先と動かす入口、本書の試験分離の切替（Statusの「旧試験の移行・変更・撤去は未承認」は、そのままである）、専用buildと独立した正解（B-03設計§8のBG03・BG04）、AP02の取り込みの時期、AP06。PK01とFX05の処遇は、①-保留のままである（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の「組ウ」の項）。
- 確かめていないこと：MT01〜MT10とMT12の変異の中身は、読み直していない。証拠の行とslot・PΔの行の対応は、§6の承認した表による。試験も、スクリプトも、動かしていない。

## 8 切替の形（2026-12-10承認）

2026-12-10、ユーザーが3つの試験分離設計の切替の判定表をおすすめ案で承認した（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の「3つの試験分離設計の切替の形」の項）。本書の対象について決まったのは、次のとおりである。

- PK01は、直して残す。10行目の名前の一覧から `review-composition-fake-io` を外し、22行目（FX05の実行）を外す。根拠は、U3の確定（§7）である。期待は外すだけで、反転はしない（§4）。
- FX05は、PK01からは動かさない。本体はそのままで、処遇は①-保留のままである。行き先は、専用buildの票で扱う。
- D（§4）は、切替の条件にしない。残差として書き、専用buildの票で扱う。
- 子processの終了確認と時間枠は、この切替では足さない。B-03の票で判定し、その判定を、実装の条件に入れる。
- 実装の前に、AP04の判断を、読むだけで照らし合わせる（§4の「同じ票に結ぶ」ものの1つ）。
- 切替の実施、候補の木の変更、処遇の決め直し、Dの行き先、専用buildと独立した正解（B-03設計§8のBG03・BG04）は、決まっていない。ソース、試験、fixture、期待値は、変えていない。

2026-12-11の追記（AP04の判断）：上の箇条の、AP04の判断の照らし合わせを行い、ユーザーが、その判定表をおすすめ案で承認した（[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§8の、2026-12-11の追記（AP04の判断）。表は、そこにある）。切替の形は、AP04の3つの定め（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§10）と、ぶつかっていない。FX05の実行を外すことは、受け入れた結果差（ED06）の中である。PK01の10行目の根拠のU3は、§10の表に名前がないが、§10の条件が指す文案（個別承認票§5）に入っている。「旧試験の期待値を緩めない」は、切替の後は、固定版の経路 `32a24ae` で旧試験が変わっていないことで確かめる。承認した処遇に基づく切替は、緩めることには数えない（今回の承認）。AP04全体の承認ではない。切替の実施は、決まっていない。上の箇条の「照らし合わせる」は、書いた時点のことである。

2026-12-11の追記（B-03の隔離・終了確認）：上の箇条の、B-03の票での判定が済んだ（[B-03設計](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)§8の、追記（15個目）。2026-12-11承認）。切替の後のPK01・PK03は、スクリプトの外側の契約（旧版の正式の再実行r2と同じ方式）で動かし、スクリプトにtimeoutは足さない。時間枠の値の確定と、動かす許可は、決まっていない。
