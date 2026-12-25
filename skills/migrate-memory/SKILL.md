---
name: migrate-memory
description: Provide a bilingual (English / Traditional Chinese) prompt that users can paste into ChatGPT, Claude, Gemini, DeepSeek, or Grok to export their personal context with evidence quotes, then normalize the output into dmae-memory's MEMORY.md format.
---

# Migrate Memory From Another AI App

Help users move their existing memory from another AI assistant into Meta Muse cleanly without losing evidence or importing fluff.

## When NOT to use
- Importing a SillyTavern / Character Card V2/V3 JSON or PNG (use `muse-card-converter`).
- Routine updates to an already-set-up `MEMORY.md` (use `dmae-memory`).
- Copying raw secrets or private chats you do not want stored in Muse.

## Step 1: Give the User the Export Prompt
Offer the prompt in the user's preferred language:

### English Prompt (paste into old AI)
```text
Help me move my context to another AI assistant. Review our past chats and your stored memory, and summarize what you know about me.

Do not use first-person or second-person pronouns in sections 1 to 5. Call the person "the user" or use neutral phrasing. Keep the user's original wording where possible, especially for instructions and preferences. Do not invent facts.

Use these exact headings:
## 1. Demographics
Preferred name, occupation, education, and location/timezone.
## 2. Interests and preferences
Long-term interests and stable tastes (skip single purchases).
## 3. Relationships
Confirmed, stable people, pets, or teams.
## 4. Dated events, projects, and plans
Recent projects, milestones, and active plans.
## 5. Instructions
Persistent rules the user gave you for future chats ("always do X" / "never do Y").
## 6. About you
One short paragraph describing the tone, style, and role that worked best with this user.

Write each item in sections 1 to 5 as one complete sentence with a short evidence quote and date when known:
* <Complete fact sentence.>
    * Evidence: The user said "<quote>". Date: [YYYY-MM-DD].
```

### 繁體中文提示詞（貼給原本的 AI）
```text
請幫我把我的長期記憶整理成可以搬家到另一個 AI 助理的格式。請回顧我們的歷史對話與你的記憶，只寫有根據的內容，不要編造。

第 1～5 節請不要用「你/我」，改用「使用者」或中性描述，並盡量保留使用者的原話（特別是偏好與指令規則）。

請依序使用以下標題：
## 1. 基本資料
稱呼、職業、學歷、所在地與時區。
## 2. 長期興趣與偏好
穩定的興趣與品味（略過單次購買或一次性雜事）。
## 3. 人際關係
已確認且穩定的家人、朋友、寵物或合作對象。
## 4. 近期事件、專案與計畫
重要的專案進度、里程碑與進行中計畫。
## 5. 長期互動規則
使用者要求未來每次對話都遵守的規則（例如「總是用…」「不要…」）。
## 6. 適合你的語氣與角色
用一小段描述過去與這位使用者相處最合適的語氣、節奏與角色定位。

第 1～5 節每條請寫成完整一句，並在下方附上簡短原話證據與日期：
* <完整事實句>
    * 證據：使用者說過「<原話>」。日期：[YYYY-MM-DD]。
```

## Step 2: Import Into `MEMORY.md`
When the user pastes the old AI's reply back:
1. Map sections `1` → `L0`, `4` → `L1` / `L2` / `Open Loops`, `2 & 3` → `L0` / `L2`, `5` → `Wiki Claims` (`current`) or `SOUL.md`.
2. Run a `facts-review` pass to merge split items, remove noise, and drop anything conflicting with a `revoked` claim.
3. Present section `6` as a suggested tweak for `SOUL.md`—ask before overwriting.
