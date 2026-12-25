# dmae-memory

[English](./README.md) | [繁體中文 (台灣)](./README.zh-TW.md) | **日本語**

> AI パートナー向けの動的長期記憶エンジン — L0/L1/L2 階層、Wiki Claims（削除保護）、忘却・再会ブースト、Meta Muse 用 `SKILL.md` を同梱。

---

## Lite 版とフル版の選び方

- **初めての方（おすすめ）**: [`templates/MEMORY.lite.md`](./templates/MEMORY.lite.md) から始めてください（発言引用 `evidence quote` と `status` だけを残したシンプル構成）。
- **50 件以上の長期運用**: [`templates/MEMORY.template.md`](./templates/MEMORY.template.md) へアップグレードし、[`examples/MEMORY.example.md`](./examples/MEMORY.example.md) を参考に `dmae-lite/validate-memory.mjs` で検証できます。
- **Muse 標準の記憶を使っている場合**: 先に [`docs/MUSE_COEXISTENCE.md`](./docs/MUSE_COEXISTENCE.md) を確認してください。

---

## 安全なインストール手順（`v0.2.0`）

インストール中にスクリプトは自動実行されません（[`install-manifest.json`](./install-manifest.json) 参照）。

1. **読み取り専用で確認**（タグ `v0.2.0` 固定）:
   ```bash
   git clone --branch v0.2.0 --depth 1 https://github.com/4yuying/dmae-memory.git
   ```
2. **バックアップ**: 既存の `MEMORY.md` を `MEMORY.backup.md` にコピー。
3. **差分確認**: **Lite または フル版のどちらか 1 つ**を選び、既存の内容との差分を確認。
4. **承認**してから適用。
5. **適用**: 選んだテンプレートを反映し、必要な Skill のみ `~/workspace/custom-skills/` へコピー（最初は `dmae-memory` 1 つ推奨）。

### 検証コマンド（任意、Node.js >= 18）
```bash
node dmae-lite/validate-memory.mjs templates/MEMORY.lite.md
node dmae-lite/validate-memory.mjs examples/MEMORY.example.md
node dmae-lite/validate-memory.mjs --self-test
```

### アンインストール / ロールバック
`MEMORY.backup.md` を戻し、`~/workspace/custom-skills/` からコピーしたフォルダを削除してください。

## 免責事項
本プロジェクトは非公式であり、Meta とは提携・承認・サポート関係にありません。Muse は Meta の製品です。

## ライセンス
MIT
