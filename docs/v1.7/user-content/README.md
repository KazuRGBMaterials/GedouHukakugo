# 外道不覚悟 — ユーザー制作素材 (schema 1)
公開素材は `docs/v1.7/user-content/` に集約。戦闘練習画面では、GitHubの公開ディレクトリから追加JSONを検出します。API制限・オフライン時は catalog.json を使用。公開後の反映にはGitHub Pagesの更新時間が必要です。

- `maps/*.json`: マップ（5〜15×5〜15マス、g草地／r瓦礫／u遺跡／#壁、座標は左上0,0）。開始位置playerとdummyは互いに到達可能な通行マス。
- `characters/*.json`: 既存キャラの戦闘ロジックをベースに名前、HP 1〜9999、quick/heavy/fire/jumpSlashの威力1〜300を設定（技の種類・動作はベースに依存）。
- `assets/`: 任意の画像。png/webp/jpg、8方向4列×2行のスプライト。キャラJSONの任意項目 `"sprite":{"path":"assets/example.png","frameWidth":40,"frameHeight":56}` で指定。画像実寸は160×112、この場合。
- IDは各種類内で一意、半角小文字英数字・ハイフン・アンダースコア、48文字以内。ファイル名は半角英数字・ハイフン・アンダースコア+.json。schemaとversionを維持。JSONは100KB以内。
- サンプルは maps/training-yard.json、maps/ruin-course.json、characters/practice-swordsman.json。
- 公開前に `node docs/v1.7/v1.6.22/build-content-index.mjs docs/v1.7/user-content` を実行し、catalog.jsonも一緒にコミットするとAPI制限時でも検出可能。
- ゲーム内マップエディタで登録・即試遊・JSON出力可。端末内JSONの追加だけでは公開されません。画像は別ファイルとして同時に読み込む。ユーザー作品の公開は作者の許諾と確認後に行う。
- 実行コード、HTML、外部URLは素材に含めない。素材は検証済みデータだけ受理。本編のシナリオ、ネット対戦、セーブデータは変更しない。
