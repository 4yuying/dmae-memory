# dmae-memory

[English](./README.md) | **繁體中文 (台灣)** | [日本語](./README.ja.md)

> 專為 AI 夥伴打造的動態長期記憶框架：支援 L0/L1/L2 分層、Wiki Claims 防覆蓋、遺忘與久別重逢加權，並附 Meta Muse `SKILL.md` 與驗證工具。

---

## 先選版本：Lite 還是完整版？

- **新手推薦**：先用 [`templates/MEMORY.lite.md`](./templates/MEMORY.lite.md)（保留最重要的「原話證據」與「狀態」，省去手動 ID 與 `Intrinsic` 分數）。
- **進階 / 超過 50 筆記憶**：升級到 [`templates/MEMORY.template.md`](./templates/MEMORY.template.md)，可參考填好的 [`examples/MEMORY.example.md`](./examples/MEMORY.example.md)，並用 `dmae-lite/validate-memory.mjs` 自動檢查格式。
- **已經有用 Muse 原生背景記憶？** 請先看 [`docs/MUSE_COEXISTENCE.md`](./docs/MUSE_COEXISTENCE.md)，避免與原生的 `Facts / Preferences / Commitments` 混亂或重複。

---

## 安全安裝流程（固定版本 `v0.2.0`）

本專案**不會自動執行任何腳本**（詳見 [`install-manifest.json`](./install-manifest.json)）。

1. **唯讀審查**（固定 tag `v0.2.0`）：
   ```bash
   git clone --branch v0.2.0 --depth 1 https://github.com/4yuying/dmae-memory.git
   ```
   先檢視 `install-manifest.json` 與 `docs/MUSE_COEXISTENCE.md`。
2. **備份**既有 `MEMORY.md`（例如另存為 `MEMORY.backup.md`）。
3. **檢視 diff**：比對要加入的區塊（保留 Muse 原生標題）。
4. **確認**無誤後才套用。
5. **套用**：合併選定模板，並只複製需要的 Skill 到 `~/workspace/custom-skills/`（建議先裝 `dmae-memory` 核心 1 個即可）。

### 移除與回滾
- 用 `MEMORY.backup.md` 還原 `MEMORY.md`。
- 刪除已複製到 `~/workspace/custom-skills/` 的相關資料夾。

---

## 手動工具（選用，Node.js >= 18）

```bash
node dmae-lite/validate-memory.mjs examples/MEMORY.example.md
node dmae-lite/validate-memory.mjs --self-test
node dmae-lite/dmae.mjs --demo
node dmae-lite/sim.mjs
node dmae-lite/conflict-score.mjs --demo
```

## 隱私提醒
切勿將個人 `MEMORY.md`、聊天匯出檔或 API 金鑰提交到公開 repo。

## 免責聲明
本專案為非官方開源工具，與 Meta 無關，也未獲得 Meta 認可或支持。Muse 為 Meta 之產品。

## 授權
MIT
