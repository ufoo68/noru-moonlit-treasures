# ノルと月あかりの落としもの

猫のノルと、お部屋に落ちた5つの星を探すレトロ探索ゲーム。5つ集めて青い椅子へ戻るとエンディングです。時間制限・ゲームオーバーはありません。

## 遊び方

- 矢印キー / WASD：移動
- Z / J：調べる・会話を進める
- スマートフォン：十字キーとAボタン
- 「はじめから遊ぶ」：リセット

ゲーム内の会話は英語、公開ページの案内は日本語です。

## ローカル起動

Node.js 22以上で `npm run dev` を実行し、表示されるURLを開きます。依存パッケージのインストールは不要です。

## GitHub → Vercel

VercelでリポジトリをImport。FrameworkはOther、Build Commandは `npm run build`、Output Directoryは `public`。設定は `vercel.json` に含まれます。

`public/game` は公式GB Studio 4.3.2の `make:web` 出力です。WASMエミュレーターと実際のGame Boy Color ROMを含み、外部ゲームサーバーは不要です。書き出し済みファイルをGit管理するため、VercelでGBDKを用意する必要もありません。

## ゲームを編集する

`project.gbsproj` をGB Studioで開きます。シーン・アクター・イベントは `project/`、画像は `assets/` に保存されています。

```powershell
node <gb-studio-cli.jsのパス> make:web project.gbsproj build/web
npm run export
npm run build
```

`create-art.mjs` は部屋・ノルの6フレーム・星のドット絵を生成する編集可能なソースです。元の写真はリポジトリに含めていません。

## クレジット

Noru character and room artwork: created for this project. GB Studio / Binjgbのライセンスは `LICENSE` と `public/game/js/README.md` を参照。フォントと会話UIはModRetroのオリジナルスターターを使用しています。公開ページはGoogle FontsのNoto Sans JPとShippori Minchoを使用し、オフラインでは代替フォントで表示されます。

## 公開先

- ゲーム：https://noru-moonlit-treasures.vercel.app
- GitHub：https://github.com/ufoo68/noru-moonlit-treasures

mainへのpushでVercelが自動デプロイします。公式プレイヤーには、埋め込み画面で操作ボタンを表示するCSSを追加しています。

検証：ブラウザで移動・5つの星の回収・青い椅子でのTHE ENDまで通しプレイ済み。公開URLでゲームの起動と390px幅のレイアウトを確認済み。実機スマートフォンのタッチ操作は未検証です。
