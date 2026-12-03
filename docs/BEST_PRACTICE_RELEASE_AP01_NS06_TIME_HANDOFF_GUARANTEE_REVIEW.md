# AP01 NS06：同acceptedの上位時刻移譲・sourceClosed／discardとpost-O取消の保証レビュー

Version: release-ap01-ns06-time-handoff-guarantee-draft-0.17 / Date: 2026-11-19。
Status: **MDによる個別承認前整理として始めた文書。限定リリースの公開方針は採用済み。ED06のAP02差分で候補から失われる旧時刻の引渡し・取消の保証（U2）は非提供案で承認（2026-11-21）。これは旧synthetic経路の保証のことで、§1の非提供対象（同acceptedから上位時刻owner／worker jobへ移譲する新しい本番経路）とは別。通常経路との分離の説明・責務先・外部説明・将来の回復条件は§8に方針を記入済み（2026-11-22。切り離しの説明は、正式の候補検証 `f1` の結果で§10に記録した）。2026-12-02、RV11の票の進め方を承認した（§9）。2026-12-02、RV11の票の判定と一覧を承認し（§10）、6件の処遇を決め（6件とも①-削除、うち条件付きが1件）、§9の論点2のとおり同じ判定表で、U2を非提供として確定した。同日、RV11のrelease notesの制限の文を承認した（§11）。§9のとおり、RV11の票はAP01のlaneごとの審査で、決まった処遇はAP01の個別の承認に当たる。まだ決まっていないとしていたAP01の保証低下の受容は、この文を書いた時点のことで、RV06〜RV11のlaneの票は2026-12-02までに揃った（[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§15）。** 基準HEADは`c1df154`。[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)NS06／RV11を、旧case・未代替残差・将来回復条件へ対応付ける。今回の試験成功・移行同等性判定は追加しない。

draft-0.17のレビュー修正：レビュー修正の基準HEADは`05c8521`（修正時のHEADは`05c8521`）。直前のcommitで足した追記を、その場で直した。前置きの後の追記の「保証低下の受容と旧試験の処遇はAP01のlaneの票で決まった」は、NS01・NS03のStatusでRV12の部分をB-03で扱うとしていることと比べて言い過ぎに読めたので、6つの文書とも同じく、括弧に「RV12の部分はB-03で扱う」を書き添えた。前置きの元の段落、Status、ほかの節は変えていない。同じcommitで、NS01〜NS06に同じ書き添えをした。

draft-0.16の決裁記録：記録時のHEADは`00aacb9`。2026-12-03、ユーザーが前置きの文とNS02§7のAP02〜AP06の部分の判定表をおすすめ案で承認したことにより、前置きの段落の後に、日付のある追記の段落を足した。前置きの段落は`5dec892`で書いた文で、変えていない。Statusと、ほかの節は変えていない。同じcommitで、NS01〜NS06の前置きに同じ追記を足した。AP01詳細・保証回復レビュー・旧試験切替の対応表・族4の一覧・個別承認票は変えていない。

draft-0.15の決裁記録：記録時のHEADは`891058b`。2026-12-03、ユーザーがNS02§7とAP01詳細のStatusの判定表をおすすめ案で承認したことにより、Statusの太字の部分の「まだ決まっていないAP01の保証低下の受容は、RV06・RV08を含む残りのAP01のことである。」を改めた。この文は`34150c7`で書いた文である。Statusのほかの文と、§1から後ろと、前置きは変えていない。

draft-0.14のレビュー修正：レビュー修正の基準HEADは`1f84c28`（修正時のHEADは`1f84c28`）。直前のcommitで足したdraft-0.13のレビュー修正の記録を、その場で直した。論点4の欄から出した括弧を引いた箇所で、引用の中の引用に「」を使っていたため、内側を『』に改めた。§11、Status、§1〜§10と、前置きと、旧試験切替の対応表は変えていない。

draft-0.13のレビュー修正：レビュー修正の基準HEADは`c9e92d2`（修正時のHEADは`c9e92d2`）。直前のcommitで足した§11を、その場で直した。論点4の承認した案の欄に足していた「（案Aは『既存の通常source→worker→出力の経路と、workerの終了待ち』）」は、判定表のセルにない言葉だったため、欄から出し、表の下に「論点4の案Aは…である」として書いた。§11のほかの記述、Status、§1〜§10と、前置きと、旧試験切替の対応表は変えていない。

draft-0.12の決裁記録：記録時のHEADは`8b28ae0`。2026-12-02、ユーザーがRV11のrelease notesの制限の文の判定表をおすすめ案で承認したことにより、§11を足し、Statusに1文を足した。Statusのほかの文は変えていない。§1〜§10と、前置きと、旧試験切替の対応表と、個別承認票は変えていない。

draft-0.11のレビュー修正：レビュー修正の基準HEADは`de7cc6d`（修正時のHEADは`de7cc6d`）。直前のcommitで足したdraft-0.10のレビュー修正の記録を、その場で直した。「論点5が決めたのは前者の扱いだけ」は、§10の論点5が§10の置き場所と「§8は変えない」も決めているのに、範囲を書いていなかったため、「Statusの2つの文のうち、論点5が扱いを決めたのは前者だけ」とした。§10、Status、§1〜§9と、前置きと、旧試験切替の対応表は変えていない。

draft-0.10のレビュー修正：レビュー修正の基準HEADは`9756f67`（修正時のHEADは`9756f67`）。直前のcommitで足した文を、その場で直した。draft-0.9の決裁記録の「§10の論点5のとおり、前者を…改め、後者を承認の文に置き換えた」は、Statusの2つの文のうち、論点5が扱いを決めたのは前者だけなので、前者と後者の根拠を分けて書いた。§10の結びの段落の「TH01・02・04〜06の条件なしの①-削除は、fake専用の連続性の保証の低下を受け入れるもの」は、低下を受け入れると書いたのは論点3（TH04〜06）だけなので、TH04〜06に絞り、論点3を引いた。§10の材料の箇条で§9の論点4を言い換えた括弧の中の「確かめる試験がないものは①-移行」は、論点4の本文の「純粋・通常の契約」の限定が落ちていたため、加えた。§10の承認した案・一覧・U2の確定の記録、Status、§1〜§9と、前置きと、旧試験切替の対応表は変えていない。

draft-0.9の決裁記録：記録時のHEADは`7570bb5`。2026-12-02、ユーザーがRV11の判定と一覧の判定表をおすすめ案で承認したことにより、§10を足し、Statusを改めた。Statusの「（2026-11-22、切り離しの説明は候補検証の結果待ち）」は`72bad35`で書いた文、「§9の論点2のとおり、U2の処遇の確定は、RV11の票の判定表で一緒に決める。6件の1件ごとの処遇と、U2の処遇の確定は、まだ決まっていない。」は`34150c7`で書いた文で、どちらも直前のcommitで足した文ではない。前者は§10の論点5のとおり§10を指す文に改め、後者は今回の承認の文に置き換えた。判定表では、U2の行が理由1つちょうどだったかは確かめていないとしたが、記録の際にG03§25・§26から読めたため、§10にその読みと、原記録は読んでいないことを書いた。§1〜§9と、前置きと、旧試験切替の対応表は変えていない。

draft-0.8のレビュー修正：レビュー修正の基準HEADは`71104db`（修正時のHEADは`71104db`）。直前のcommitで足したdraft-0.7のレビュー修正の記録を、その場で直した。「本書で『単一』の言葉があるのは§3のTH04の行だけ」は、§9の材料の引用と論点4の承認した案にも「単一」の言葉があるのに、範囲を書いていなかったため、「本書の§1〜§8で」とした。§9、Status、§1〜§8と、前置きと、旧試験切替の対応表は変えていない。

draft-0.7のレビュー修正：レビュー修正の基準HEADは`34150c7`（修正時のHEADは`34150c7`）。直前のcommitで足した§9の材料の箇条を、その場で直した。「本書§3・§6は、TH04〜06の選択点・queued・全post-Oのsweepを、Dの単一faultに縮めないとする」は、本書の§1〜§8で「単一」の言葉があるのは§3のTH04の行だけで、TH05・TH06の行と§6の2は書いていないことを、本書の言葉として書いていたため、TH04の行の言葉と、§6の2の言葉に分けて書き直し、TH05・TH06の行は単一faultに触れていないことを書いた。「候補で合格する証拠には使えない」は、対応表§2の①-保留の意味からの作業側の読みであることを書き添えた。§9の論点の承認した案、Status、§1〜§8と、前置きと、旧試験切替の対応表は変えていない。

draft-0.6の決裁記録：記録時のHEADは`7c11a4f`。2026-12-02、ユーザーがRV11の票の進め方の判定表をおすすめ案で承認したことにより、§9を足し、Statusを改めた。Statusの太字の部分は`5f1ec6f`で書き、`72bad35`で今の形にした文で、直前のcommitで足した文ではない。§9の論点2と論点7のとおり、「MDによる個別承認前整理。限定リリースの公開方針だけ採用済みで、」を「MDによる個別承認前整理として始めた文書。限定リリースの公開方針は採用済み。」とし、「で、処遇の確定は個別再審査まで行わない」と「NS06の保証低下の受容は未承認」を、§9の承認と、まだ決まっていないことの文に置き換えた。U2の承認の日付と範囲の文は変えていない。§1〜§8と、前置きと、旧試験切替の対応表は変えていない。

draft-0.5の決裁記録：記録時のHEADは`fec2dec`。2026-11-22、ユーザーが項目1の証拠の対応表を承認したため、§8に項目1の記入（段階Aの事前実行の結果）を加え、項目1の欄のN03のslotを定義どおりSL11・SL12に改めた。§1〜§7と、§8の項目2〜4は変更していない。

draft-0.4の決裁記録：記録時のHEADは`b88c104`。2026-11-22、ユーザーがU2の非提供案の4項目の方針を承認した。§8に記入し、Statusを更新した。旧TH対応・未代替残差・将来条件は変更していない。

draft-0.3のレビュー修正：レビュー修正の基準HEADは`5f1ec6f`（修正時のHEADは`5f1ec6f`）。draft-0.2でStatusに加えたU2の「非提供」と、§1の「非提供対象」（新しい本番経路）が同じ文書で別の意味に読めたため、U2は旧synthetic経路の保証であり§1の対象とは別であることをStatusに明記した。旧TH対応・未代替残差・将来条件は変更していない。

draft-0.2の決裁記録：記録時のHEADは`bd176cd`。2026-11-21、ユーザーがED06のAP02差分で候補から失われる旧時刻の引渡し・取消の保証（U2）を非提供案とすることを承認した（[ED06差分審査](BEST_PRACTICE_RELEASE_AP05_G02_ED06_ACK36_AP02_PATCH_REVIEW_HANDOFF.md)§3）。Statusを更新した。旧TH対応・未代替残差・将来条件は変更していない。

正式発行口閉鎖・全体受付無効・通常経路未切替・C実行入口／body起動閉鎖・Unknown・VM／監視／telemetry調査保留を維持する。保証低下・旧試験削除／skip／期待値弱化・friend撤去・設定変更・公開は未承認。実装・発行／claim消費・負荷採取・試験再実行・build／pack・実接続・実通信・実機操作・コミット・Pushは行わない。元5秒期限・既定並列度、旧比較childの60秒・製品全体60秒・元attempt floorとLOAD6／LOAD7選択未承認も維持する。

2026-12-03の追記：この段落の「保証低下・旧試験削除／skip／期待値弱化・friend撤去・設定変更・公開は未承認」は書いた時点のことで、保証低下の受容と旧試験の処遇はAP01のlaneの票で決まった（[AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§15。RV12の部分はB-03で扱う）。旧試験の削除・skip・期待値の変更、friend撤去、設定変更、公開は、まだ行っていない。「コミット・Pushは行わない」も書いた時点のことで、この文書はその後commitされ、pushされた版もある。

## 1 範囲と保証の分離

非提供対象は、同acceptedから上位時刻owner／worker jobへ移譲する新しい本番経路である。既存の通常source→worker→出力・終了待ちを非提供／削除対象にしない。[NS04](BEST_PRACTICE_RELEASE_AP01_NS04_SESSION_PROJECTION_GUARANTEE_REVIEW.md)の同session・元startedAt S／全duration L／pin済みpolicyと、[NS05](BEST_PRACTICE_RELEASE_AP01_NS05_OBSERVATION_COMPARISON_GUARANTEE_REVIEW.md)の同rows／観測UTC O・比較候補受理を前提に分ける。acceptedは非実行比較値の内部状態であり、Permit・正式発行・worker起動の権限ではない。

[正規台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)のTH01〜06の6variantを本書へ一度ずつ対応付ける。旧分類は部分対応2／未対応4のままで、同等移行済みへ変更しない。TH04／05内部の3点、TH06内部の動的sweep位置を独立case数へ加算しない。N6-IDは本書内の整理IDであり、旧宣言・variant・fullNameを置換しない。元class＋fake I/O（台帳のP）、独立開発assembly D、値owner単体、合成worker issuerは別保証である。会計C／G／Pはrequests／received_bytes／payload_bytesで、経路Pと区別する。

| 記号／境界 | 元値・現在の限定保証 | 未接続／非主張 |
|---|---|---|
| S／L | 元sessionの開始UTC／全duration。remainingから再計算せず元runに固定 | worker応答やcleanup時刻に合わせて開始・deadlineを更新しない |
| O／U | 同acceptedから消費するO。上位timeのlast_utc=U=O、S <= O=U <= S+L | TB-BではT_iを採らず、Uを次の入力へ進めない。値の等号許容はmono guardの期限免除ではない |
| 正常sourceClosed | 移譲後のprivate protocolで下位receipt／source用guardを退役し、同run guardへ切替 | 実source全体に汎用close APIがある証拠、run停止、実worker終了確認ではない |
| 固定discard | 正常source側解放後の上位時刻値の一度限り終端。現prepared-only継続内で消費 | 閉じたsessionを越えるworker lease・job claimへの移譲ではない |
| T_i／E | 将来同inputに結合するretrieved_atと、workerが採るended_at | 既存reviewed_atはT_iを使用する契約。解析終了時刻へ変更しない。THはS <= O <= T_i <= Eを検査していない |

## 2 現行の供給・所有・停止境界

[時刻owner設計](BEST_PRACTICE_ABORT_SCOPE_RELEASE_TIME_OWNER_CTB_DESIGN.md)のTB-A／B限定実装と、現sourceを照合した。設計上の将来条件と実装済みの固定fake準備継続を混同しない。

| ID | 静的に確認した固定順序・所有 | 未代替保証／失敗時保持の制限 |
|---|---|---|
| N6-E01 | [session](../src/servicenow/bounded-read.ts)の同projection消費済みfake-200継続で[bridge](../src/servicenow/review-kernel/release-time-handoff.ts)を生成。同release ack・元runOwner／budget／releaseInputOriginを固定 | callerから完成bridge・O・draftを受け取らない。値factory自体は任意fakeから生成でき、実sessionの真正性・run全体の唯一生成を単体で認定しない |
| N6-E02 | bridgeは[receipt owner](../src/servicenow/review-kernel/release-comparison-receipt.ts)と[time scope](../src/servicenow/review-kernel/release-time-owner.ts)を固定生成。bindingはrun／session／source／key／origin／budget・S／全Lの8項目、上位slotは先にallocate | 新budget／timer／時計／GETを作らない。source側で同policy・実fieldもcheckするが、上位time値がpolicy／rows／比較draft自体を引き継ぐ設計ではない |
| N6-E03 | source hookでissue→compare→acceptし、acceptedに同Oを保持。legacy matched・bootstrap contract成功後だけsessionがhandoffを呼ぶ | pure bridgeのunknown空200受理と、元classのlegacy非admitted停止は別。新候補を既存Permitへ採用・設定代替成功へ昇格しない |
| N6-E04 | handoffはsource→transferringを先行消費、pre-check・同projection参照を照合。takeAcceptedTimeはacceptedを先に空にしてtransferring→pre/post→transferred後だけOを返す | inspect／公開evidence／serialized draftを元acceptedへ戻さない。失敗後も原slotを復元せず、別ownerでの再発行を救済口にしない |
| N6-E05 | 同Oでtime.observe→issue→acceptを同期実行。scopeのissueはdonor→pending、acceptはhandle／pendingを先に外しreceiving→pre/post後にheld。bridgeの最終check後transferred | awaitや外部I/Oを追加しない。同期区間外の取消を任意命令位置で強制中断する保証ではなく、固定guardで観測する。copy／foreign／再入拒否は元供給点との連続性が別に必要 |
| N6-E06 | #prepareCompositionIOのfinallyで、移譲済みならsourceClosed。pre-check後receipt.close・sourceProjection／sourceCheckを退役、sourceReleased=true、runCheckによるpost-check後source_closed | 正常下位解放で上位Oを消さない。bindingのsource等identityはdiscardまで保持し、全source graphへの到達不在やheap物理消去を主張しない |
| N6-E07 | 同finallyは観測slot、projection／key、consumer、contract、会計予約を固定順序で退役／解放。上位checkRunは元run生存と同origin／source・現在S／全Lを確認 | 解放sectionの継続を末尾rollback救済と区別する。固定順序のコード存在・timer0だけで全section実行を確認済みにしない。sourceClosedは実資源解放そのものではない |
| N6-E08 | #prepareCompositionIO復帰後、外側thenが#finishCompositionTime→bridge.discard→#clearReleaseComparison→session.close→凍結prepared summary。外側finallyもfake.dispose／session.close | 現行はworkerへ進まない。discard失敗を握り潰して正常summaryを返さない。成功discard後のscopeは後着revoke／誤呼出しでfailedへ書き換えず、後続操作は拒否 |
| N6-E09 | session.stopがsource用hookの有無に依存せず#clearReleaseComparisonを直接呼び同期失効。rollback／異常closeも上位参照を破棄 | 正常source解放とrun取消／異常closeを分ける。source用guardが退役した後も失効が届く必要があり、hook解除を保持権限にしない |
| N6-E10 | bridgeはpendingErrorの先行causeをrejectへ戻し、time診断はcancelled／deadline_exceeded以外をinternal_review_errorへ正規化。sessionは上位固定診断の最初の非null値をprivate slotへcopyしてbridge参照を退役 | 元runのaccess_denied等と正規化time診断は同一codeとは限らない。HTTP／cleanupの既存診断ownerを上書きしない。THはprivate診断copyを直接取得して全層同値assertしたものではない |

## 3 旧TH6variantの対応

直接assertの根拠は[release-time-handoff-session.test.ts](../tests/review/release-time-handoff-session.test.ts)。候補DAの元入力・注入点は[正規台帳](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md)と[開発adoption試験](../tests/review/development-release-adoption.test.ts)を参照し、旧it.eachの%#／%sを推測展開したfullNameは作らない。

| ID／旧case・入力／故障位置 | 元classで直接assertする範囲 | 残差・将来回復条件（旧分類維持） |
|---|---|---|
| N6-T01／[TH01](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#th01) rows=[]・有効Australia設定 | prepared_only／cleanup closed／reserved0／dispatch unavailable／issuance disabled、C=2・G=親＋release bytes・P=0、ISO合計2・fetch未呼出し・timer0、PRIVATE／Time／upper／handoff／projection／comparison非出力、空evidenceのobserved_atなし | 部分対応DA16。同classの採取S1＋O1・旧summaryの指定field・同会計／予約と非露出を回復。runtime内部O／held／discardを直接inspectしていないため、値ownerの保持保証と合算して私有状態assert済みにしない |
| N6-T02／[TH02](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#th02) Australia実測 | TH01のprepared／会計／閉鎖／ISO／fetch／timer／非出力群。空evidence専用assertは適用しない | 部分対応DA16。実測variantを独立に維持。元caseには実測observed_at値の直接assertはなく、NS05のOU04と分離する。summary全fieldを旧版とdeep equalした試験でもない |
| N6-T03／[TH03](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#th03) 空200・設定なし | reject release_not_admitted、timer0。その後、設定を持つ別fresh compositionはcleanup closed | 未対応DA11。Dはunknown非実行draftを公開できる別結果。元非admittedをhandoff成功へ変えない。元caseの直接観測はcaller拒否／fresh成功で、handoff呼出し0・private候補破棄をspyしたものではない |
| N6-T04／[TH04](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#th04) post-Oの選択3点でsync abort | 正常runでpost-O performance.now読取総数total>30を得る。各targetでfired=true、reject cancelled・timer0、同snapshotのfresh compositionがcleanup closed。loop後prototypeのTime／Handoff／Accepted名なし | 未対応DA09／21／24は関連参照。targetはfloor(total/2)・total-30・total-15で、handoff等の特定関数名を直接spyしない。元位置と同期失効・外側caller拒否を回復し、Dの単一post fault／withheldへ縮めない |
| N6-T05／[TH05](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#th05) 同選択3点でqueueMicrotask abort | TH04と同じtotal・fired／caller拒否／timer／fresh／prototype群。abortは選択読取中に予約し、microtaskで実行 | 未対応DA09／21／24。予約したclock位置と実際の取消発火位置を同一視しない。await／microtask順序と同TimeHandoffの保持区間を回復。全post-O位置へのqueued sweepを実行したとは数えない |
| N6-T06／[TH06](BEST_PRACTICE_RELEASE_PRIVATE_CASE_MIGRATION_LEDGER.md#th06) 正常経路の全post-O clock読取でsync abort | total>30、target=1〜totalを順に注入し、各点fired=true・reject cancelled・timer0・同snapshotのfresh compositionはcleanup closed | 未対応DA09／24。最終読取までの動的sweepと同runのhandoff／sourceClosed／discard継続を回復。1つのdeclared case内の反復で、全入力／全branch・全取消方式の網羅ではない。prototype非露出の直接assertはTH04／05側にあり、TH06へ足さない |

totalは各試験の正常fake空200経路で、2回目ISO変換以後のperformance.now読取を数えた値である。現在の総数を実行して再採取しておらず、過去記録の54等の番号を現HEADの固定座標にしない。時計・counterは試験の相関境界であってruntime公開の観測口ではない。fresh成功は同じ失効runの再利用ではなく、新runのadmission回復を外から確かめる条件で、private台帳や全cleanup sectionの直接検査に置換しない。

## 4 値単体・compiled保証と未代替残差

以下は6variantを補う別保証であり、THの移行完了数・実classの直接assertへ加算しない。

| 根拠・直接検査 | 元classへの接続で残る条件 |
|---|---|
| [donor／bridge試験](../tests/review/release-time-handoff.test.ts)：CT-A acceptedのtakeAcceptedTimeは同Oを一度返し、その後state=transferred／O・comparison=null。消費pre/post2点で取消・両側破棄 | 同sourceの同accepted由来を私有継続に結合し、inspectの再入力を拒否。THのsummaryから消費claimの状態を直接確認したとはしない |
| 同bridgeの空200：handoff→sourceClosed後upper heldにS／L／O／last_utc=O、comparison=null。sourceGone後もrun guardでdiscard可能。run revokeではtime=null／cancelled診断 | 正常下位解放と元run失効を別イベントに保つ。純粋bridgeはpolicyなしのunknown空200も運べるが、実classのTH03はlegacyで止まる。closeした実sessionを越えるleaseは発行しない |
| 同bridgeのtransfer10guard、sourceClosed／discard各pre/post、重複3操作、非accepted／foreign projection／early close／copied draft、contextのrun／budget／origin変更、caught reentry／読めない例外 | 同owner・同供給点・同失敗prefixへ対応付ける。unitの10guardとTHのperformance.now総数は異なる母集団。access_denied／phase_deadline_exceededの元throwとtime側internal_review_errorの分離も維持 |
| [time scope試験](../tests/review/release-time-owner.test.ts)：8fieldの同binding／descriptor pin、clone／foreign／getter拒否、S／L／O区間・等号、donor→pending→upper一度消費、guard中revoke／再入、正常discard終端不変・固定最初の診断 | 任意fakeから作れる非実行scopeであり、scope内allocate一度は同run全体の唯一生成証拠ではない。出力inspectは凍結dataで、source／job権限へ戻せない。descriptor方式の存在を任意Proxyの全trap無副作用保証にしない |
| [compiled time scope](../tests/review/fixtures/compiled-release-time-owner.mjs)の固定値移譲・discard／取消、[compiled handoff](../tests/review/fixtures/compiled-release-time-handoff.mjs)の空O保持／source guard退役とAustraliaの元class正常fake | 固定Oの値bridgeと実class正常例は別部分。両fixtureはTHのsync／queued・全post-O faultを実行しない。専用開発artifact・B-03・通常依存の梱包正対照／禁止閉包負対照は未完の別gate |
| [梱包検査source](../tests/review/package-http-classification.mjs)：stopから上位clearを直接呼ぶAST、private宣言非露出、値kernelの固定依存／時計・I/O禁止を検査するコード | 検査コードを読んだだけで今回のdist／tarball合格にしない。AST／字句上の限定検査を全動的到達性・閉包不在の証明にしない |

[TB-B検証記録§6](E2E_BEST_PRACTICE_RELEASE_TIME_HANDOFF_TBB_2026-11-01.md)は重要な残差である。旧選択3点の取消だけでは後半の新guardへ同期到達せず、全post-O sweepを追加した。discard失敗を握り潰す変異は追加sweepで検出した一方、finally先頭失敗で後続解放sectionを飛ばす変異はrollbackの再解放に隠れ、既存試験が成功した。この過去の反例を維持し、最終timer0・fresh成功を全解放section継続の証拠にしない。元finallyの継続と後段rollback救済を独立に識別できる対照は将来回復条件へ残し、新friend／public観測口は作らない。今回これらの変異・試験を再実行したわけではない。

## 5 worker jobへの未接続保証と将来条件

[worker job設計](BEST_PRACTICE_ABORT_SCOPE_WORKER_TIME_BINDING_DESIGN.md)は既存prepared-onlyのdiscardを削除せず、WJ-D／CT-Cの正式供給・連続fake接続を別承認へ残す。合成WJ／回復／finishの値保証が存在することと、同session由来の接続があることを区別する。

| ID | 現在の静的根拠と未接続点 | 将来提供前に揃える条件 |
|---|---|---|
| N6-W01 | TB-Bは同S／全L／O／Uを固定discardしsession.closeで終了。[合成job issuer](../tests/support/review/synthetic-worker-job.ts)はfakeのseed／台帳を使い、TB-B acceptedの移譲先ではない | 同run／session／source／key／origin／canonical budgetの私有leaseを固定生成元から一度移し、同ready世代／supervisor／worker／input receipt／job claimへ結合。別seed・同値copy・idだけの一致を正式bindingにしない |
| N6-W02 | [通常adapter](../src/review/update-set-adapter.ts)は通常sourceを生成し、analyze入力でretrieved_at=T_iを採る。[payload処理](../src/review/payload-review.ts)は同T_iをreviewed_atへ使う。TB-Bの非公開O／Uを受け取る継続ではない | 同inputのT_iをready前にも一度受理し、S <= O <= U <= T_i <= S+Lとpost-guard後U更新を確認。startup／送信失敗・omissionでUを巻き戻さない。元S／全L／policyは再pin・再計算しない |
| N6-W03 | [合成time issuer](../tests/support/review/synthetic-worker-time.ts)は同input期待値／U・通常finishのE／集合検査を持つが、実supervisor／workerからの証拠ではない。[実supervisor](../src/review/worker-supervisor.ts)はlocal kind別のready／result形状、id・bounded JSON等を検査するが、応答のkind echoは要求しない | 実応答を同jobの期待target／release context／T_i・世代へ結合し、返却EとS <= O <= U <= E <= S+Lを確認。空200／解析0件も下限Oを省略しない。既存protocol成功だけで新しい私有時刻照合済みにせず、新wire field追加も承認しない |
| N6-W04 | [実worker](../src/review/review-worker.ts)が[finalize](../src/review/aggregate-finalize.ts)でEを採りfull schemaを検査。通常adapterはworker.close待ち→session.close→元remaining／取消を確認。これはTHのfake終端では実行しない | Eを親で再採取・補正せず、同finish候補の一度消費・実worker終了／session cleanup・最終guardへ連続結合。sourceClosedを実worker終了証拠にせず、終了未確認／cleanup異常はUnknownのまま公開を止める |
| N6-W05 | 合成回復plan／finish比較・後続の非実行候補保証は、実回復route／新世代起動／実cleanupへの接続を証明しない。通常のsoft回復・停止後部分finishは既存の別契約 | 同generation／集合・元S／L／O／保持Uを失効後再開不能に結合。正常source解放後は既存pendingの返却検査・終了／固定終端だけとし、新job／世代／GETを作らない。停止後finishへの新時刻契約は別設計／別承認に残し、既存部分集約を無断で失敗へ変えない |

WJ側の異常停止後に保持するUTC dataだけの終端slotと、TB-Bがrun失効で上位timeを破棄する現在の責務は異なる。WJのU保持を理由にTB-Bの失効・discardを無効化しない。既存full schemaは空200の非公開O／Uを入力として持たず、その下限整合まで検査済みとはしない。input／選択window／payload receiptの実供給元・低減実効Lと出力JSON宣言deadlineの整合・日時長cap・exact layout／全費目上界も未解決／Unknownのままである。実workerの存在自体やschema合格を、本節の新binding完了に数えない。

## 6 個別承認前の優先順・回復記録

1. TH01〜03と通常adapterの既存公開shape／Permit・設定代替／終了待ちを守り、正常下位解放とrun停止を区別する。純粋unknown、元caller拒否、Dのcleanup後withheldを同等と扱わない。DA09／21／24の関連assertは元TimeHandoffの代替ではない。
2. TH04／05の選択点とqueued発火順、TH06の最終読取までの同期sweepを同入力・同供給点で回復する。元totalの正常経路・注入先・実発火確認・各cancel後のfresh確認を記録し、内部反復数でcase数を増やさない。最後のdiscard失敗を握り潰す負対照も別に維持する。
3. 同accepted消費→上位held→sourceClosed→固定discard、元run失効・最初の診断保持・未確認責務を連続確認する。finallyの固定全解放sectionとrollback救済を独立対照で分け、観測不能は未確認として残す。元source参照や既取得copyの全graph／heap解放を主張しない。
4. worker接続はN6-W01〜05の実供給・所有・時刻／集合・一度claim・終了境界を別承認で満たすまで閉じる。[B-03](BEST_PRACTICE_RELEASE_B03_COMPILED_MIGRATION_FAULT_DESIGN.md)の専用artifact、source fallbackなしのcompiled故障対照、通常依存を欠落させない梱包正対照と禁止閉包不在の負対照も独立gateである。
5. 回復記録に元revision／TH-ID・宣言テンプレート／入力variant／正常経路と注入位置／直接assertion・artifact、新境界／同一性／新case・artifact、共有部分・未代替残差、独立oracle／負対照、実行結果と終了／cleanup確認を揃える。保証低下を受容するなら失うassertionと非提供範囲・将来回復条件を個別承認へ渡す。受容できなければ回復先行またはリリース停止とする。

NS01〜05の同constructor・core・ready／同bytes・ack／一度消費・失効／元pin・観測保証を本書だけで一括回復しない。AP01〜06の保証低下・旧試験削除・friend撤去・互換変更・設定変更・公開は未承認。新friend・診断からの昇格口・closed sessionからの再発行を回復口にしない。正式発行口閉鎖・全体受付無効・Unknown・調査保留と、実接続・実通信・Push未実施を維持する。

## 7 今回の静的確認

元TH試験・正規台帳、accepted消費／bridge／time scopeと元sessionの生成・handoff／finally／discard／stop／rollback、値単体・compiled2fixture、開発DAの該当本文、worker設計と実adapter／supervisor／worker・合成issuerの該当境界を静的に読んだ。THの直接assert、unitの保持保証、未確認の全解放sectionと未接続worker保証を分けた。今回の実装・試験再実行・製品moduleのimport／実行・build／pack・保証回復判定は行っていない。

2026-11-19の静的確認：本書とAP01親文書の2MDについて表8・ローカルlink52・明示anchor12、N6設計ID21（E10／T6／W5）、TH01〜06の対応に重複・欠落がないことを確認した。旧分類は部分対応2／未対応4のままで、移行完了・最新成功数ではない。元variant／選択点と全位置sweep・queued予約、accepted先行消費／同Oの移動・guard切替、元stopの直接失効・診断copy、通常adapterの終了順とTB-B後段未接続を静的照合した。初回の文書checkerは本文参照N6-W01〜05も宣言IDへ加算して失敗したが、表の宣言5行と本文の範囲参照を切り分け、宣言行だけの照合へ訂正して再確認した。製品の不具合・試験失敗・保証回復結果には数えない。AP01〜06未承認欄、末尾改行・表列数・差分空白を確認し、tracked差分はAP01親MD1件、新規は本書1MD、stage0、製品・試験・設定の変更0だった。各閉鎖条件・Unknown・調査保留を維持し、保証低下受容・撤去・公開可の証拠は追加しない。

## 8 非提供案の4項目（U2、2026-11-22）

2026-11-22、ユーザーが非提供案のU2（ED06のAP02差分で候補から失われる、旧synthetic経路の時刻の引渡しと取消の保証）の4項目の方針を承認した。処遇の確定は、項目1の証拠が揃った後の個別再審査で行う。

| 項目 | 内容 |
|---|---|
| 1 通常経路から切り離せることの説明 | 段階A（`7ea1102`）の候補検証（P+とP0）の結果で説明する。使う証拠は、[PK03／FX06の試験分離](BEST_PRACTICE_RELEASE_AP05_PK03_FX06_VERIFICATION_SPLIT_DESIGN.md)のP01〜P04（値kernel、通常準備、通常の実行と停止、禁止入力）とN01〜N03（N01・N02はSL20、N03はSL11・SL12）。記入は下の表（段階Aの事前実行の結果） |
| 2 責任の持ち主 | 役割：sessionの時刻と観測の持ち主、AP01のNS06の担当。人としての責任の持ち主はユーザー（担当はほかにいない）。 |
| 3 外部向けの説明 | 公開するときに、CHANGELOGとREADMEに書く。文案は[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5（ED02・ED06・U2・U3の共通） |
| 4 将来の回復条件 | 外部利用が分かった場合（利用者の申し出、ED06の外部資料の確認で見つかった場合など）は、審査を開き直す。その場合も旧friendや旧専用の口は戻さず、通常経路の上で同等の保証を提供する設計を新しく審査する。期限は付けない。 |

前提：公開済みのリリースのソース（タグ v1.15.1、v1.16.0、v1.16.1、v1.16.2）には、SAの取得口 `takeStatusAcceptanceProbe`、`synthetic_io`、`review-composition-fake-io` のどれも入っていない。外部から触れた可能性があるのは、開発branchのファイルを誤って含み非推奨にした1.16.1のtarballだけで、それも `exports` の指定がないために内部のパスを直接importした場合に限る。外部利用の実態はUnknownのまま。

### 項目1の記入（2026-11-22、段階Aの事前実行）

段階Aの事前実行の結果（候補 `7ea1102`、検査器 `35356d7`、P+とP0は系列p4、PΔは系列pd3・pd4。2026-11-22にユーザーの照会で合格、[G04](BEST_PRACTICE_RELEASE_AP05_G04_EXECUTION_CUSTODY_DESIGN.md)§13・§15、[G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§9）。G01・G02は未充足で、AP05の候補検証の入場ではない。slotの「合格」はp4で `pass`、PΔの「検出」は、判定が `fail` で理由が期待した1つだけ（許容一覧は空）だったことを指す（[変異manifest](BEST_PRACTICE_RELEASE_AP05_FIXED_SLOT_MUTATION_MANIFEST_DESIGN.md)§9）。証拠の行とslot・PΔの行の対応は、2026-11-22にユーザーが、試験分離の文書・slot表・検査器の定義から結果を見る前に決めたものを承認した。処遇の確定は、AP05の候補検証の結果で、個別再審査として行う。

| 証拠の行 | 対応するslot | 結果 | 対応するPΔの行 | 結果 |
|---|---|---|---|---|
| P01 純粋kernel | SL11 | 合格 | — | — |
| P02 通常準備 | SL08 | 合格 | — | — |
| P03 通常実行と停止 | SL12 | 合格。stopの直後にrun ownerが失効し（`stopped`、主な理由 `cancelled`、通信は `revoked`）、closeの後の資源は使ったものがすべて返却済み | — | — |
| P04 禁止入力と通常成功 | SL17、SL10 | どちらも合格 | MT11（SL17） | 検出 |
| N01 実行辺 | SL20 | 合格 | MT33〜MT40（SL20） | 8行とも検出 |
| N02 配布層 | SL20 | 合格 | MT41〜MT43（SL20） | 3行とも検出 |
| N03 保持側の欠落 | SL11、SL12 | どちらも合格 | MT44・MT45（SL11）、MT46〜MT48（SL12） | 5行とも検出 |

以前はN01〜N03をまとめて「（SL20）」と書いていたが、[PK03／FX06の試験分離](BEST_PRACTICE_RELEASE_AP05_PK03_FX06_VERIFICATION_SPLIT_DESIGN.md)のN03の定義（必要なmoduleの欠落、通常のstop・closeの削除、時刻の差替え）に当たるのはSL11・SL12のため、上の項目1の欄を改めた。

## 9 RV11の票の進め方（2026-12-02承認）

2026-12-02、ユーザーがRV11の票の進め方の判定表をおすすめ案で承認した。[旧試験切替の対応表](BEST_PRACTICE_RELEASE_AP05_OLD_TEST_SWITCH_MAPPING_DESIGN.md)§9の論点2（案B）で、RV06〜RV11はlaneごとに一度のAP01の審査とし、1件ごとの一覧を付けることを、論点3でRV11の後にRV06・RV08を続けることを決めている。RV10の票は[NS05](BEST_PRACTICE_RELEASE_AP01_NS05_OBSERVATION_COMPARISON_GUARANTEE_REVIEW.md)§8〜§10にある。判定表の材料は次のとおり。

- RV11の①-保留は6件。`release-time-handoff-session` のTH01〜06で、対応表§5の79〜84行。`m1` ではどれも `BoundedReadError: invalid_input` で失敗した。台帳の分類は、部分対応が2件（TH01・02、DA16）、未対応が4件（TH03〜06）。
- 対応表§5の組の行は、82・83行の「TH04 か TH05」（syncとqueued）の1組。
- [保証回復・互換変更レビュー案](BEST_PRACTICE_RELEASE_GUARANTEE_RECOVERY_SCOPE_REVIEW.md)§3のRV11の行は「限定公開では延期候補」で、RV09・RV10にあった、通常clock契約や純粋契約を外す但し書きはない。同じ行に「Dの最終cleanup後withheldと旧THのrejectは非同等」「sweepを単一faultで代替しない」とある。
- 本書§1は、既存の通常source→worker→出力・終了待ちを非提供・削除の対象にしない。本書§3のTH04の行は「Dの単一post fault／withheldへ縮めない」とする。§6の2は「TH04／05の選択点とqueued発火順、TH06の最終読取までの同期sweepを同入力・同供給点で回復する」とする。TH05・TH06の行は、それぞれ回復するものを書き、単一faultには触れていない。将来の回復条件は、本書§6と§8の項目4にある。
- U2（ED06の差分で候補から失われる旧時刻の引渡し・取消の保証）は、2026-11-21に非提供案として承認され、2026-11-22に4項目の方針が承認された（本書§8。項目1は段階Aの事前実行の結果で記入）。本書§8に「処遇の確定は、項目1の証拠が揃った後の個別再審査で行う」、[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5に「処遇の確定（個別再審査）は、G01・G02を満たした後のAP05の候補検証の結果で行う」とある。個別承認票§7（再審査）と§9（2026-11-27の `f1` での確定）で確定したのはEDの件で、grepで読んだ範囲では、U2の個別再審査の記録は見つからなかった。
- 純粋側（値単体）の試験は、`tests/review/release-time-handoff.test.ts` と `tests/review/release-time-owner.test.ts`（本書§4）。対応表§8では、compiledのfixture `compiled-release-time-handoff.mjs` は①-保留（族5）で、候補で合格する証拠には使えない（対応表§2の①-保留の意味からの、作業側の読み）。
- 個別承認票§5のCHANGELOGの文案に、すでにU2の行がある（「…the session's synthetic time continuation are removed… (U3, U2)」）。
- 判定表の時点のStatusは「限定リリースの公開方針だけ採用済み」「NS06の保証低下の受容は未承認」で、前置きにも「保証低下・旧試験削除…は未承認」がある。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 票の置き場所 | 案A。NS06に新しい節（§9）として足す。決まった後に、対応表§5の6件の処遇の欄だけを直す |
| 2 | U2の個別再審査との関係 | 案A。RV11の票の判定表に、U2の処遇の確定の欄も入れて一緒に決める |
| 3 | 票の前にすること | 案A。6件を、通常経路と純粋側の既存の試験と読むだけで照らし合わせる。あわせて、U2の項目1の証拠の行（P01〜P04・N01〜N03。slotはSL08・SL10〜12・SL17・SL20、PΔはMT11・MT33〜48）が `f1` でどうだったかを、記録で読む。試験は流さない。結果はチャットで報告する |
| 4 | 票の結論の形 | 案A。RV10と同じにする。fake専用の部分だけのものは、①-削除。純粋・通常の試験が同じ保証を確かめているものは、①-削除（条件付き）。確かめる試験がない純粋・通常の契約は、①-移行。TH04〜06のsweepは、単一faultの試験を同等の根拠にしない |
| 5 | 判定表の数 | 案A。RV10と同じにする（判定と一覧を1枚 → release notesの制限の文 → 対応表§5への書き写し） |
| 6 | 一覧の欄 | 案A。NS05§9と同じ欄にする（「通常経路・純粋側の試験」「純粋契約・通常の契約か」） |
| 7 | 一緒に決めること | 案A。将来の回復条件は、NS06§6と§8の項目4を引き、書き換えない。release notesの段で、個別承認票§5の文案のU2の行との重なりを扱う。Statusには最初から、RV11の処遇はAP01の個別の承認に当たり、まだ決まっていない受容はRV06・RV08を含む残りのAP01のことだと書く。Statusの「限定リリースの公開方針」の言葉は落とさない |

この承認で、6件の1件ごとの処遇、U2の確定そのもの、①-移行の試験の中身、RV06・RV08、AP02の取り込みの時期、前置きの「保証低下…は未承認」の扱いは決まらない。

## 10 RV11の票の判定と一覧（2026-12-02承認）

2026-12-02、ユーザーがRV11の判定と一覧の判定表をおすすめ案で承認した。§9の論点3のとおり、判定表の前に、6件を通常経路と純粋側の既存の試験と読むだけで照らし合わせ、U2の項目1の証拠の行が `f1` でどうだったかを記録で読み、結果をチャットで報告した。試験は流していない。判定表の材料は次のとおり。

- 時刻の引渡し（handoff・sourceClosed・discard）は、fakeの200の継続の中でだけ動く（§2のN6-E01・E03）。U2は、ED06の差分で候補から外れる、この継続の保証のことである。通常sourceには、これに当たる継続がない。`m1` では、6件とも `BoundedReadError: invalid_input` で失敗した。
- TH01・02の固定出力・会計・ISO変換の回数は、fakeの経路の形である。純粋側の `release-time-handoff.test.ts`:13・29、`release-time-owner.test.ts`:143と、通常経路の `operator-release-fallback.test.ts`:142が関連する。
- TH03の `release_not_admitted` で拒むことは、通常経路の試験（`release-gate.test.ts`:11・89、`operator-release-fallback.test.ts`:41）にあり、新しいrunのadmissionは `bounded-source.test.ts`:231にある。「handoffを呼ばない」ことは、fakeの継続の中のことである。
- TH04〜06に同じ形の通常経路の試験はない。純粋側のguardごとの試験（`release-time-handoff.test.ts`:35・60・64・79、`release-time-owner.test.ts`:30・128）は、§9の論点4により同等の根拠にしない。通常経路の取消は、特定の点の試験（`bounded-source.test.ts`:220・231）だけである。
- §9の論点4は、RV10と同じ形（fake専用の部分だけのものは①-削除、純粋・通常の試験が同じ保証を確かめているものは①-削除（条件付き）、確かめる試験がない純粋・通常の契約は①-移行）とした。RV10では、CR01・02を条件なしの①-削除とし、純粋側の試験は参照として書いた（[NS05](BEST_PRACTICE_RELEASE_AP01_NS05_OBSERVATION_COMPARISON_GUARANTEE_REVIEW.md)§9）。
- [G03](BEST_PRACTICE_RELEASE_AP05_G03_CANDIDATE_PIN_DESIGN.md)§26によると、`f1` ではP+とP0の18本がすべて `pass` で、PΔは115行すべてで検出した。判定表では、U2の行（MT11・MT33〜48）が1行ずつ理由1つちょうどだったかは、確かめていないとした。[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5は、確定を「G01・G02を満たした後のAP05の候補検証の結果で行う」とする。
- 照らし合わせは、grepで探して読んだ範囲である。見つからなかったとした試験が、ほかのファイルにある可能性はある。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | TH01・02の処遇 | 案A。条件なしの①-削除。純粋側・通常経路の関連する試験は参照として書く |
| 2 | TH03の処遇 | 案A。①-削除（条件付き）。実装の段で、挙げた通常経路・純粋側の試験が候補で合格することを確かめてから外す |
| 3 | TH04〜06の処遇 | 案A。条件なしの①-削除（fake専用の連続性の低下を受け入れる）。純粋側のguardの試験と通常経路の取消の試験は、参照として書くだけで、同等とは書かない |
| 4 | U2の処遇の確定 | 案A。`f1` の記録（G03§26）で、非提供として確定する。行ごとの理由の内訳は確かめていないことを書く |
| 5 | 記録の置き場所と、Statusの古い文言 | 案A。NS06に§10（判定と一覧、U2の確定）を足す。Statusの「切り離しの説明は候補検証の結果待ち」は、§10を指す文に改め、どのcommitで書いた文かを注記に書く。§8は変えない |
| 6 | 組の行（82・83行） | 案A。論点3でTH04・05の処遇が同じなら、そのまま書く。分かれるなら「どの行がどれかは実装の段で照合する」を書く |

一覧の「台帳の移行先の候補・差分参照（台帳のとおり）」は台帳のとおりに書いた。「通常経路・純粋側の試験」「純粋契約・通常の契約か」「根拠」の欄は、作業側が読んで書いたもので、判定表のとおりである。一覧に挙げた試験のファイルは、どれも `tests/review/` の下にある。

| ID | 旧名前（`fullName`） | 台帳の分類 | 台帳の移行先の候補・差分参照（台帳のとおり） | 通常経路・純粋側の試験 | 純粋契約・通常の契約か | 処遇 | 根拠 |
|---|---|---|---|---|---|---|---|
| TH01 | `keeps fake prepared output, clocks and accounting after the private time handoff %#`（rows=[]） | 部分対応 | DA16 | 参照：純粋は `release-time-handoff.test.ts`:13・29、`release-time-owner.test.ts`:143。通常は `operator-release-fallback.test.ts`:142 | いいえ | ①-削除 | 固定のfakeの出力・会計・ISOの回数・非公開の名前は、fakeの経路だけにある |
| TH02 | 同上（Australia） | 部分対応 | DA16 | 同上 | いいえ | ①-削除 | 同上 |
| TH03 | `cannot transfer a normal comparison candidate when legacy release is not admitted` | 未対応 | DA11 | 通常：`release-gate.test.ts`:11・89、`operator-release-fallback.test.ts`:41、`bounded-source.test.ts`:231。純粋：`release-time-handoff.test.ts`:46 | 一部（非admittedで拒む。新しいrunのadmission） | ①-削除（条件付き） | 拒むことは通常経路の試験にある。handoffを呼ばないことは、fakeの継続の中のこと |
| TH04 | `stops at late injected monotonic-clock boundaries (%s), releases admission and exposes no time authority`（sync） | 未対応 | DA09、DA21、DA24 | 参照：純粋は `release-time-handoff.test.ts`:35・60・64・79、`release-time-owner.test.ts`:30・128。通常は `bounded-source.test.ts`:220・231 | いいえ（引渡しの継続はfakeの経路だけ） | ①-削除 | 同等の試験はない。単一faultの試験を同等の根拠にしない（§9の論点4）。守る継続はU2で候補から外れる |
| TH05 | 同上（queued） | 未対応 | DA09、DA21、DA24 | 同上 | いいえ | ①-削除 | 同上（queuedの順序を含む） |
| TH06 | `stops synchronously at every post-O clock boundary, including the handoff, source-close and discard guards` | 未対応 | DA09、DA24 | 同上 | いいえ | ①-削除 | 同上（全位置のsweep） |

6件とも①-削除（条件付きが1件：TH03。条件なしが5件：TH01・02・04〜06）で、①-移行は0件。TH04〜06の条件なしの①-削除は、論点3のとおり、fake専用の連続性の保証の低下を受け入れるものである。将来の回復条件は§6と§8の項目4のとおりで、書き換えない。対応表§5の82・83行（TH04 か TH05）は、論点6のとおり、処遇が同じなのでそのまま書く。

U2の処遇の確定（個別再審査）：論点4のとおり、U2（ED06のAP02差分で候補から失われる、旧synthetic経路の時刻の引渡しと取消の保証）を、非提供として確定した。§8の4項目の方針は変えない。項目1の証拠の行の、`f1`（候補 `9ad7d6d`、検査器 `1850515`、段階 `full`）での結果は次のとおり（G03§26）。

| 証拠の行 | 対応するslot | 結果 | 対応するPΔの行 | 結果 |
|---|---|---|---|---|
| P01 純粋kernel | SL11 | 合格 | — | — |
| P02 通常準備 | SL08 | 合格 | — | — |
| P03 通常実行と停止 | SL12 | 合格 | — | — |
| P04 禁止入力と通常成功 | SL17、SL10 | どちらも合格 | MT11（SL17） | 検出 |
| N01 実行辺 | SL20 | 合格 | MT33〜MT40（SL20） | 8行とも検出 |
| N02 配布層 | SL20 | 合格 | MT41〜MT43（SL20） | 3行とも検出 |
| N03 保持側の欠落 | SL11、SL12 | どちらも合格 | MT44・MT45（SL11）、MT46〜MT48（SL12） | 5行とも検出 |

slotの「合格」は `f1` で `pass`・理由なし、PΔの「検出」はG03§26の「115行すべてで意図した失敗を検出」を指す。行ごとの理由の内訳は、封印した原記録では確かめていない。記録の際に読み直すと、G03§25の入力manifestの許容一覧は14行（MT29、MT66、MT76〜MT78、MT80、MT84〜MT86、MT100〜MT102、MT105、MT110）で、U2の17行は入っていない。G03§26は「101行は期待した1つの理由ちょうど、14行（許容一覧のある行）は許容した理由を伴った」としているので、U2の17行は理由1つちょうどの101行に入り、§8の項目1の「検出」の定義（理由が期待した1つだけ、許容一覧は空）にも当たると読める（作業側の読み）。

この承認で、release notesの制限の文（個別承認票§5の文案のU2の行との重なりを含む）、対応表§5への書き写し、TH03の条件の確認（実装の段）、RV06・RV08、AP02の取り込みの時期、前置きの「保証低下…は未承認」の扱いは決まらない。

## 11 RV11のrelease notesの制限の文（2026-12-02承認）

2026-12-02、ユーザーがRV11のrelease notesの制限の文の判定表をおすすめ案で承認した。§9の論点5のとおり、RV10と同じ順（判定と一覧 → release notesの制限の文 → 対応表§5への書き写し）で進める。判定表の材料は次のとおり。

- [NS02](BEST_PRACTICE_RELEASE_AP01_NS02_ACK_RELEASE_GUARANTEE_REVIEW.md)§12で決めた形を、[NS04](BEST_PRACTICE_RELEASE_AP01_NS04_SESSION_PROJECTION_GUARANTEE_REVIEW.md)§9と[NS05](BEST_PRACTICE_RELEASE_AP01_NS05_OBSERVATION_COMPARISON_GUARANTEE_REVIEW.md)§10も使っている。`CHANGELOG.md` はAP06の段まで変えないこと、英文の案と日本語の対訳を作ること、見出しは `### Not included in this release` とすること、試験の処遇の件数は書かないこと、通常経路は「この版の範囲に残る」とし試験し直したとは言わないこと、言わないこと（安全・移行が終わった・壊れている）を書くこと、票ごとに1項目ずつ足し公開の段でAP01の1つの段にまとめることである。
- [AP01詳細](BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md)§3のNS06／RV11の行は、非提供の範囲を「同acceptedから上位時刻owner／worker jobへ移譲する新しい本番経路」とする。本書§1は「既存の通常source→worker→出力・終了待ちを非提供／削除対象にしない」とし、§1の表は、既存のreviewed_atがT_i（取得の時刻）を使う契約で、解析終了時刻へ変更しないとする。開発中の閉じた経路の上位の時刻は固定のdiscardで終わり、§2のN6-E08は「現行はworkerへ進まない」とする。
- NS02§12・NS04§9・NS05§10の英文の案には「This is a scope decision, not a removal of its code.」の1文がある。一方、[個別承認票](BEST_PRACTICE_RELEASE_AP05_G02_ED_INDIVIDUAL_DISPOSITION_APPROVAL_DESIGN.md)§5の `### Removed` の文案には、すでにU2の行がある（「The fake I/O module … and the session's synthetic time continuation are removed; the release value modules under `dist/servicenow/review-kernel/` remain. (U3, U2)」）。RV11の守る対象の継続は、この行で「removed」と書かれる側なので、前の3つと同じ1文を置くと、この行と食い違う（作業側の読み）。AP02の取り込みの時期は決まっておらず、この版で継続が取り除かれるかは、AP06の段まで確定しない。NS02・NS04・NS05の同じ1文も、AP02（ED06・U3）が入れば同じ形で食い違う可能性がある（作業側の読み）。
- 値の部品の `src/servicenow/review-kernel/release-time-handoff.ts` と `release-time-owner.ts` は残る。NS05§10の論点5では、純粋側の値の部品には触れないとした。
- U2の確定の根拠は、§10の `f1` の候補検証の結果である。NS02§12の形では、試験の結果は書かない。

| # | 論点 | 承認した案 |
|---|---|---|
| 1 | 案を置く場所 | 案A。NS06に新しい節（§11）として記録する。`CHANGELOG.md` はAP06の段まで変えない |
| 2 | 書く中身 | 案A。NS05§10と同じ構成にする（非提供の範囲、通常経路は範囲に残り試験し直したとは言わないこと、言わないこと、AP01詳細§3への参照）。ただし、「コードを取り除いたものではない」の1文は論点5で扱う。件数、条件付き、`f1` の結果は書かない |
| 3 | 非提供の経路の書き方 | 案A。「比較で受け取った観測の時刻を、上位の時刻のownerとworker jobへ引き渡す本番の接続」を非提供とし、開発中の閉じた経路では、この時刻は固定のdiscardまで持つだけでworkerへは届かなかった、と1文足す |
| 4 | 範囲に残る通常経路の書き方 | 案B。Aに加えて、「取得の時刻を使う既存の `reviewed_at`」も挙げる |
| 5 | 「コードを取り除いたものではない」の1文と、Removedの項のU2の行との関係 | 案A。RV11の文にはこの1文を置かず、Removedも引かない（コードの扱いには触れない）。U2の行と、NS02・04・05の同じ1文との食い違いは、AP02の取り込みが決まった後、公開の段（AP06）でAP01の項目をまとめるときに扱う、と記録しておく |
| 6 | 値の部品（`review-kernel` の時刻の値）に触れるか | 案A。触れない |

論点4の案Aは「既存の通常source→worker→出力の経路と、workerの終了待ち」である。

論点5のとおり、ここに記録しておく：個別承認票§5の `### Removed` の文案のU2の行（「…the session's synthetic time continuation are removed…」）と、NS02§12・NS04§9・NS05§10の「This is a scope decision, not a removal of its code.」の1文との食い違いは、AP02の取り込みが決まった後、公開の段（AP06）でAP01の項目をまとめるときに扱う。個別承認票§5の文案と、NS02・NS04・NS05の文は、この承認では変えていない。

「この時刻は固定のdiscardまで持つだけで、workerへは届かなかった」は、本書§1の表の「固定discard」の行と§2のN6-E08から、作業側が読んで書いたものである。英文の案と対訳の言い回しは、作業側が判定表に出した案から来ている。

英文の案：

```text
### Not included in this release

- AP01 NS06/RV11: a production connection that hands the observation time of an accepted release comparison over to an upper time owner and a worker job is not offered. In the closed path under development that carries a fixed 200 transcript to the prepared state, this time was only held until a fixed discard and never reached a worker. The existing normal source → worker → output path, its wait for the worker to finish, and the existing reviewed_at, which uses the retrieval time, stay within this release's scope; this note does not claim that they were re-tested. Not offering this connection does not mean that it is safe, that its old tests have been migrated, or that it is broken. Details: docs/BEST_PRACTICE_RELEASE_AP01_LIMITED_SCOPE_DESIGN.md (§3).
```

日本語の対訳：AP01 NS06／RV11：比較で受け取った観測の時刻を、上位の時刻のownerとworker jobへ引き渡す本番の接続は、提供しない。固定の200のtranscriptをpreparedまで運ぶ開発中の閉じた経路では、この時刻は固定のdiscardまで持つだけで、workerへは届かなかった。既存の通常source→worker→出力の経路、workerの終了待ち、取得の時刻を使う既存の `reviewed_at` は、この版の範囲に残る。この文は、それらを試験し直したとは言わない。この接続を提供しないことは、安全であることも、旧試験の移行が終わったことも、壊れていることも意味しない。詳細：AP01詳細§3。

この承認で、`CHANGELOG.md` に載せる時期と版（AP06）、公開の段でAP01の項目をどうまとめるか、AP02の取り込みの時期、Removedの項との食い違いの最終的な扱い、対応表§5への書き写し、RV06・RV08は決まらない。
