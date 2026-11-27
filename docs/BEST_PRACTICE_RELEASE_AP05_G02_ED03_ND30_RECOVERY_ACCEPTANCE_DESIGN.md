# AP05 G02：ED03／ND-30の回復先行案・受入条件

Version: release-ap05-g02-ed03-nd30-recovery-acceptance-draft-0.13 / Date: 2026-11-20。

Status: **設計のみ。ED03の処遇は本書の回復先行案で承認した（2026-11-21）が、2026-11-23に非提供案へ変更した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§3）。本書の受入れの条件は、項目1の対応表（同§6）の根拠として残す。Hは固定版の経路で保持する。2026-11-24の個別再審査で、段階 `full` の候補での再確認を条件に、非提供案を確定した（同§7）。G02は2026-11-27に充足し（G02§5）、同日に正式のAP05候補検証の系列 `f1` を動かした（照会は合格）。候補は `9ad7d6d`（G03§21）、tarballのSHA-256は `4d2b3e5d…`（G03§26）。数値・観測手段・保全方式・保全先はG04§26〜§31で承認した。** 静的照合基準 `01fb5f7` は現行文書・source／旧testの読取り用で、製品候補ではない。 PΔの変異artifactの実行の条件は、2026-11-26に方針案Aの文言へ改めた（[候補の入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)§7。正式のAP05候補検証から適用）。 2026-11-27、正式のAP05候補検証の系列 `f1`（照会は合格）で、[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)のED03の確定の条件を満たし、処遇を確定した（個別承認票§9）。回復の認定ではない。

draft-0.13のレビュー修正：レビュー修正の基準HEADは`067b6ce`（修正時のHEADは`067b6ce`）。draft-0.12のレビュー修正の注記の「「系列 `f1`（照会は合格）」が2回出て」は、引用の形として正確ではなかった（前の版でその文字列のとおりだったのは1か所で、もう1か所は「系列 `f1` を動かした（照会は合格）」）ため、「`f1` と照会の合格が2回出て」に直した（注記は直前のコミットで足したもの）。追記とほかの記録は変えていない。

draft-0.12のレビュー修正：レビュー修正の基準HEADは`8dc6bcd`（修正時のHEADは`8dc6bcd`）。§4の2026-11-27の追記で `f1` と照会の合格が2回出て、f1で確定したことがf1を動かしたことより先に来ていたため、保証低下の受容、G02の充足と `f1`、処遇の確定の順に並べ替えた（追記は直前の2つのコミットで足したもの）。中身とほかの記録は変えていない。

draft-0.11のレビュー修正：レビュー修正の基準HEADは`da01dec`（修正時のHEADは`da01dec`）。§4の2026-11-27の追記が、引用した太字の「SL01から起動0」にはっきり答えていなかったため、ED01・04・05・07の追記にそろえて、同日に正式のAP05候補検証の系列 `f1` を動かしたこと（照会は合格）を書き添えた。ほかの記録は変えていない。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`066a700`（修正時のHEADは`066a700`）。§4の太字の「現時点はED03の回復は未確認（回復先行案の承認のみ）、G02未充足、SL01から起動0」が今の状態と食い違っていたため、§4の末尾に2026-11-27の追記を足した（本文は変えていない）。

draft-0.9のレビュー修正：レビュー修正の基準HEADは`5f55ee0`（修正時のHEADは`5f55ee0`）。Statusの「G02は未充足、SL01は起動0。候補revision・digestは未確定。数値・観測手段・保全方式・保全先は未承認」が、同じStatusの2026-11-27の確定の文と食い違っていたため、今の状態（G02の充足、`f1`、候補とtarballのSHA-256、G04§26〜§31の承認）に直した。過去の決裁記録と本文は変えていない。

draft-0.8の決裁記録：記録時のHEADは`676b2e3`。2026-11-27、ED03の処遇を、正式のAP05候補検証の系列 `f1` で確定の条件を満たしたとして確定したため（個別承認票§9）、Statusに記録した。本文は変えていない。

draft-0.7の決裁記録：記録時のHEADは`9baa889`。2026-11-26、ユーザーがAP05の方針案Aの文言（おすすめ案。論点1〜4とも案A）を承認したため、末尾に追記し、Statusを改めた。受入条件と停止条件の本文は変更していない。

draft-0.6のレビュー修正：レビュー修正の基準HEADは`ef3906b`（修正時のHEADは`ef3906b`）。末尾の追記が、後の承認で受入れの条件が変わったように読めた（承認されたのは事前実行で動かすことまで）ため、2026-11-25のユーザーの承認により、追記の文を改めた。受入れの条件の本文（§1〜§4）は変更していない。

draft-0.5のレビュー修正：レビュー修正の基準HEADは`dcaf4c3`（修正時のHEADは`dcaf4c3`）。2026-11-25、ユーザーの承認により、PΔの「変異artifactは実行しない」が後の承認で変わったことを、末尾に追記した。受入れの条件の本文（§1〜§4）は変更していない。

draft-0.4の決裁記録：記録時のHEADは`7a660f7`。2026-11-24、ED03の個別再審査で非提供案を条件付きで確定したため、Statusを改めた。§1〜§4は変更していない。

draft-0.3の決裁記録：記録時のHEADは`65e239c`。2026-11-23、ユーザーがED03の処遇を非提供案へ変更したため、Statusと§4の末尾に変更を書き足した。受入れの条件（§1〜§4）の中身は変更していない。

draft-0.2の決裁記録：記録時のHEADは`1358b0e`。2026-11-21、ユーザーがED03の処遇を本書の回復先行案とすることを承認した（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§3）。Statusと§4末尾の停止条件の表現を更新した。受入条件・固定境界・受渡し欄と、再審査の条件は変更していない。

[ED01〜07個別処遇案・承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)のED03だけを対象とする。[G02旧assertion・回復条件](BEST_PRACTICE_RELEASE_AP05_G02_OLD_ASSERTION_RECOVERY_DESIGN.md)、[AP01残差台帳 A1-X03](BEST_PRACTICE_RELEASE_AP01_INDIVIDUAL_APPROVAL_RESIDUAL_LEDGER.md)、[G01のED03](BEST_PRACTICE_RELEASE_AP05_G01_ENTRY_EVIDENCE_RECONCILIATION_DESIGN.md)を、[AP02範囲基準](BEST_PRACTICE_RELEASE_AP02_REMOVAL_SCOPE_BASELINE_DESIGN.md)のS01／06・通常K01／04と[PK02／FX03の試験分離](BEST_PRACTICE_RELEASE_AP05_PK02_FX03_FX04_VERIFICATION_SPLIT_DESIGN.md)に結ぶ。`53eff59` の[C06採用記録](BEST_PRACTICE_RELEASE_AP03_C02_C04_C06_COMPATIBILITY_REVIEW.md)は型・import面の仕様根拠で、撤去・個別処遇・実行の許可ではない。正規旧case分類は未対応のまま。

通常経路・旧試験／fixture・期待値・import順を維持する。通常経路未切替、正式発行口・C実行入口／body起動閉鎖、全体受付無効、Unknown・VM／監視／telemetry調査保留、元期限・既定並列度を維持する。今回は本MDのみ。実装・実測・試験実行・build／梱包／展開・変異操作・実接続・実通信・設定変更・公開・コミット・Pushは行わない。

## 1 H：旧ND-30とFX03の直接assertionを維持する

| 観測 | [元ND-30](../tests/review/native-session-composition.test.ts) | [旧compiled FX03](../tests/review/fixtures/compiled-native-session-composition.mjs) |
|---|---|---|
| 旧classの指定own名不在 | ND wrapperの静的import後、`Object.hasOwn(BoundedReadSession, 'probeNativeStatusComposition')` が `false` | 旧 `dist` の実classとND wrapperで同じown判定。どちらもprototype・継承・別名・module exportの不在は直接assertしない |
| 同ND slotの再取得が同期拒否 | `await import` で旧 `bounded-read` のexportを得た後、`takeNativeStatusCompositionProbe()` 自体が同期にthrow。元の `.toThrow('internal_review_error')` を保持 | `assert.throws(() => takeNativeStatusCompositionProbe(), /internal_review_error/)` を保持。FX04の `code` 比較へ変更せず、import失敗・probe呼出しのPromise拒否とも区別する |

**最初の取得はソース上の根拠。** [旧session module](../src/servicenow/bounded-read.ts)のclass static blockが `nativeStatusProbe` に固定継続を登録し、[旧ND wrapper](../src/review/abort-scope-evidence-native-diagnostic.ts)のmodule評価時に `const nativeCompositionProbe = takeNativeStatusCompositionProbe()` で取得する。取得関数はそのslotを `undefined` にしてから返し、空なら同期throwする。ND-30本体は初回の戻り値・取得回数・再登録経路を直接検査していない。必要なら別対照とし、元assertionは増やさない。FX03の403／404×body有無と401＋cancel内同期throwの診断・cleanup対照は現行のまま保持し、ND-30の二点や候補の不在検査へ合算しない。

Hは元source試験と、同旧revision由来のbuild／wrapper／FX03をそれぞれ固定し、同一実解決先・同module instance・元の先行評価順を保つ。[現行PK02](../tests/review/package-http-classification.mjs)のpack一覧によるwrapper除外と、repo `dist` でのFX03起動は別の処理。どちらも候補同梱の `bounded-read` から取得口・登録・driverへの辺が消えた証拠ではない。SA-26／FX04は別slot、Dの連続native試験は別brandであり、どちらもHの回復先に数えない。

## 2 P+：通常経路の正対照を先に成立させる（未実施）

P+とP0は同じ候補の空build・単一tarball由来の未変更の隔離展開物を使う案。通常moduleの解決・loadと通常動作は別欄で判定する。repo `dist`、src／tsx、隣の成果物・開発loaderへのfallbackは認めず、検査用添付物と配布payloadを分ける。旧ND wrapperの評価・friend取得やdriver注入を通常成功の前提にしない。

| 通常側の正対照 | 将来の受入条件 |
|---|---|
| K01：通常module・実class | 展開rootの `bounded-read` が正常に解決・loadし、通常constructor・固定factory（`BoundedReadSession.create`）・通常依存が残る。実classに合成入力を与え、期限・取消・同core会計、通常停止・固定closeと先行診断を保つ。旧runnerが通常factoryを呼んでいた事実は、factoryを撤去する根拠ではない |
| K04／SL08：pre-I/O同owner初期結合 | options省略時の `prepareNewReviewComposition` から通常2引数sourceを生成する候補設計。transport claim → `bindInitialSource` → [通常 `claimStatusBinding`](../src/servicenow/review-evidence-lifecycle.ts) → 同core会計を確認。同期 `constructor_bound`、auth=false／ready世代0、C/G/P=0、予約返却・固定close、dispatch／発行の閉鎖を維持。[現行compiled通常準備](../tests/review/fixtures/compiled-canonical-session.mjs)は静的参照で、summary一致だけで参照同一性を立証しない |
| 共通PK02のK02／SL09：通常source | 通常2引数source＋合成依存で親→通常release判断→matched時の同source／Permit／port結合と固定closeを別対照にする。旧NDのstatus-only draft（Permit unavailable）にも、K04のpre-I/O保証にも置き換えない。正式発行口の解放を意味しない |

## 3 P0／SL19：取得口・登録・native driverの到達辺を個別に確かめる（未実施）

| 判定対象 | 将来の受入条件 | 代用不可・停止条件 |
|---|---|---|
| 残るmoduleの取得口・class | 通常loadの成功を前提に `takeNativeStatusCompositionProbe` の静的named importが旧名欠落で**link時に失敗**することと、namespace／動的importは**load成功、旧own名不在**であることを分ける。class constructorのstatic口とprototypeの禁止口も別に確認 | 通常moduleの欠落や依存不全、評価時throw、own名が残ったまま値だけ `undefined`、旧関数を呼んだ空slotの同期throwは合格にしない |
| module slot・static登録・専用runner | `nativeStatusProbe` の宣言、class static blockのND登録代入、`#runNativeStatusProbe` の定義と呼出しを別々に記録。旧名を隠しても、登録・再登録・未公開runnerが残れば不在にしない | SAの `statusProbe`／SL18の結果を使わない。通常factoryやlifecycleまで失わせた場合はP+不成立 |
| native driver・bridge・型の辺 | 旧wrapperの評価時取得 → `probeNativeStatusComposition` から同継続へのdriver引渡し → runnerのdriver受付 → `#probeStatusAcceptance` の `native.begin`／`native.run` とscopeのcheck／accept／stop、runnerのclose／disposeを追う。各始点と解決した参照先を候補の構文・export／依存表に照合し、専用driverへの通常entry・別名／再export・解決済み動的辺、`NativeStatusDriver`／`NativeStatusProbeScope` 等の専用定義・宣言参照が残らないことを確認 | `#probeStatusAcceptance` は旧SA／NDで呼ぶ共有の旧継続。両方の呼出しを追い、通常 `claimStatusBinding` と区別する。未解決の動的辺・型と実行辺の混同・文字列検索だけでは不在にしない。禁止経路・driverは実行しない |
| 専用wrapperと配布層 | S06のND wrapperへのdeep importが対象自体の不在で**解決に失敗**することを、残るmoduleのnamed link失敗と分ける。配布manifestでJS・宣言・JS map・宣言map（埋込みsourceを含む）を別確認し、stale出力・shim・添付由来の辺がないことを照合 | wrapperだけの除外、別rootへのfallback、型エラーによるruntime不在の代用は不可。参照先や共有責務が未確認ならUnknown |

**撤去候補と共有責務を別台帳にする。** [BG02共有境界](BEST_PRACTICE_NATIVE_DIAGNOSTIC_BG02_BOUNDARY_DESIGN.md)のBS01〜04は旧bridgeの呼出し箇所を示す。一方、VK01／02の理由・facts、無bridgeの注入workflow、readerの所有・退役、cleanupと診断保持は旧ND取得口の有無とは別の責務であり、[B-03](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)で引受先と到達を審査する。現行の旧rootがbridge有／無で実装を共有する以上、旧ND専用の辺を切れることと、無bridge側の責務を回復済みであることは別。通常及び開発側に新friend・optional bridge・同台帳の共有を足さない。LM03とUN62は別gateのまま。

**PΔは検査器の感度だけ。** [固定slot／変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)のND専用行、MT14（`nd_named_export_present`）、MT16（`nd_probe_slot_present`）、MT18（`nd_private_runner_retained`）、MT20（`nd_probe_registration_retained`）、MT25〜28（wrapperのJS／宣言／両map）、MT30（`nd_friend_dynamic_edge`）、MT31（`nd_friend_type_edge`）を参照する。P+／P0成立後の同候補由来の独立copyに一変異だけ、指定の一次判定・理由と独立終端を要求し、変異artifactは実行しない。MT30／31は指定の動的辺／型辺の感度であって、driver内の各操作やbridge全経路の独立変異ではない。MT14もclass／namespace固有の変異に数えず、SA再export用MT29をNDの感度へ加えない。追加の独立対照が必要なら別審査とし、slot・費目・上限は確定しない。

## 4 再審査に渡す記録と起動0の条件

- **H・P+・P0・PΔを別判定にする。** Hは元のclass own名不在と同slot再取得の同期拒否、P+は通常経路、P0は候補からの不在、PΔは指定混入の検出。旧slot自体が候補にないことは、同slotの二度目を実際に呼んだ拒否の回復ではない。Hを保持し、同じ停止位置の保証が必要な場合は回復先を示すまで保留する。共有診断・resource所有・無bridgeをED03の非提供判断に含めない。
- **由来・役割・終端を記録する。** 旧ND slot／driver／wrapper ownerはHの元条件と旧専用辺、session／lifecycle ownerは通常K、B-03側は共有診断／resource責務、配布審査側はS01／06とC06の判定を担う。人の担当・期限は未割当。[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)の段階別pinと[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)の終了四軸・未確認時の保全に結び、対象／参照先・出力層・固定理由・残存責務だけを保持する案。friend、driver、scope、認証情報の実体は記録に出さない。
- **不足はUnknownで止める。** 通常の正対照、ND専用辺と共有責務の分離、候補pin、前slotの終端・cleanup予約、各承認が不足すれば起動0。試行後の不一致・終了未確認は新規slotを止め、先行理由と未解決責務を承認済みの上位枠へ渡す設計に限る。ED03の処遇・保証低下、AP02実装／friend撤去、候補検証、旧試験切替、公開は別承認。**現時点はED03の回復は未確認（回復先行案の承認のみ）、G02未充足、SL01から起動0。**（2026-11-21時点の記述。2026-11-23に処遇を非提供案へ変更した。NDの段階の事前実行と、受入れの条件との対応は個別承認票§6）

追記（2026-11-25、ユーザーの承認。条件の本文は書き換えない）：PΔで変異したartifactを実行しないという条件について、後の承認（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§11）により、**事前実行では**、通信のない隔離コンテナの中で、この条件と違う形（SL19の行は変異したsessionのmoduleのload（関数は呼ばない））で動かした（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6のu）。受入れの条件と、AP05候補検証での扱いを変える承認ではない（AP05候補検証での扱いは[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§6の「変異したartifactの実行とAP05の条件」）。ED03の非提供案の確定（同§7）の条件である、変異の行の検出も、この形で見たもの。

追記（2026-11-26、ユーザーの承認。条件の本文は書き換えない）：AP05の方針案Aの文言を承認し、[候補の入場条件](BEST_PRACTICE_RELEASE_AP05_CANDIDATE_ADMISSION_DESIGN.md)§7に定めた。AP05候補検証では、この文書の「変異artifactを実行しない」は、その節の条件（通信のない隔離コンテナの中に限り、変異artifactをload・実行してよい。結果は検査器の感度の証拠にだけ使う）の中で動かすことに読み替える。2026-11-25の追記のとおり、これまでの事前実行は、これまでの承認のまま記録に残す。

追記（2026-11-27）：上の「現時点はED03の回復は未確認（回復先行案の承認のみ）、G02未充足、SL01から起動0」は、その時点の記述である。ED03の処遇は、2026-11-23に回復先行案から非提供案へ変えた。保証低下は、2026-11-24の個別再審査で受け入れた（[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§7）。G02は2026-11-27に充足し（G02§5）、同日に正式のAP05候補検証の系列 `f1` を動かした（照会は合格）。処遇は `f1` で確定した（個別承認票§9）。分離は未確認のまま。
