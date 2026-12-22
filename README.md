# 04｜帳票の Web 化（単位量計量印字記録）

2026-12-23 AIハンズオン、15:10 からのグループワークで使います。データはすべて架空です。

## クローンする

```powershell
cd C:\20261223\git
git clone https://github.com/rmahara/namacon-legacy-shukka.git
git clone https://github.com/rmahara/04-20261223-shukka-practice.git
```

`namacon-legacy-shukka` が今のシステム（Windows アプリ）、`04-20261223-shukka-practice` が新しいシステムを作るフォルダです。

## 中身

| 場所 | 内容 |
|---|---|
| `db/shukka.db` | 今のシステムと同じデータが入った SQLite |
| `pdf/` | 今のシステムが出した帳票の見本 |
| `docs/er.html` | ER図、列の意味、SQLite の注意点 |
| `docs/screen.png` | 作る画面の見本 |
| `AGENTS.md` | AI が最初に読む決まり |

## 演習

1. **分析**: Claude アプリで `namacon-legacy-shukka` を開き、帳票と今のシステムを調べます。このときだけ、元のソースコードを AI に読ませて OK です。
2. **仕様書**: このフォルダ（04）を開いて、新しいチャットで始めます。ここからは、元のソースコードを AI に読ませません。
3. **実装・テスト**: 新しいチャットで、出力条件の画面を1つ作ります。「プレビュー」を押すと、PDF を画面の中か別タブに表示します。マスタなどの画面は作りません。

## SQLite の注意点

- decimal 型がないので、小数は文字列で入っています。浮動小数点にせず、10進数の型で計算します。
- 日付型もないので、日付は `yyyy-MM-dd`、時刻は `HH:mm` の文字列です。
- ほかの注意点は `docs/er.html` にあります。
- データを最初の状態に戻すときは、`git restore db/shukka.db` を実行します。
