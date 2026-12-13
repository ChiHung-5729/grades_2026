# 課程成績查詢與互動留言板系統

以 **Next.js (App Router) + Tailwind CSS + Supabase** 開發的課程成績查詢與互動留言板系統，融入「紙本手寫批改作業（Handwritten Grading Paper）」視覺風格，可直接部署至 **Vercel**。教師不需額外管理後台，直接透過 Supabase Table Editor 維護 `students` 與 `messages` 資料表即可。

---

## 功能亮點

- **安全驗證與連線架構**：
  - 使用 `SUPABASE_SECRET_KEY` 僅於 Next.js Server Actions / Server Components 存取資料庫，前端完全不暴露金鑰。
  - 學生以「姓名 + 電子信箱 + 學號」登入，自動去除前後空白、忽略姓名中間多餘空格、信箱轉小寫比對。
  - 登入狀態以 AES-256-GCM 加密並存於 `HTTP-only` Cookie。
- **即時個人成績單（6 大項目）**：
  1. **出席總分數（滿分 15 分）**：14 個計分週次（第 1 週 `9/9` 與第 10 週 `11/11` 不計分），`true` 得 1 分 + 基本分 1 分；`null` 視為尚未上課（不加分亦不計入缺席）；`false` 達 5 次（含以上）歸零並顯示紅筆警示與未出席週次明細。
  2. **五次小作業（滿分 40 分）**：取最高 4 次加總，以紅筆刪除線劃掉最低分（支援未來擴充超過 5 次仍自動取最高 4 次）；0 分標註為 `0 分 / 未交`。
  3. **期中分數（滿分 20 分）**
  4. **期末分數（滿分 20 分）**
  5. **額外加分項目**：顯示加分數、備註及競賽 / 課外自學加分規則。
  6. **學期總分與清華大學等級制換算彈窗**：紅筆手繪圓圈呈現總分與等第，點擊按鈕可開啟對照表並以螢光筆與紅框標亮目前落點。
- **便利貼風格課程留言板**：
  - 支援實名或勾選「以匿名方式顯示」（前台顯示 `匿名同學`，資料庫仍保留真實 `student_id` 供教師查閱）。
  - 讀取 `is_visible = true` 的留言（依時間新到舊），若教師於 Supabase 填寫 `teacher_reply`，將於留言下方顯示紅筆手寫批註回覆框。

---

## 環境變數設定

請複製 `.env.example` 為 `.env.local` 並填入您的 Supabase 專案資訊：

```bash
cp .env.example .env.local
```

| 變數名稱 | 必填 | 說明 |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | 是 | Supabase 專案 URL（位於 Project Settings → API） |
| `SUPABASE_SECRET_KEY` | 是 | Supabase Secret Key（`sb_secret_...` 或 `service_role` key），**僅在伺服器端使用，切勿加上 `NEXT_PUBLIC_` 前綴** |
| `SESSION_SECRET` | 建議 | 用於加密 HTTP-only 登入 Cookie 的 32 字元以上隨機字串（若未設定，將自動以 `SUPABASE_SECRET_KEY` 衍生） |

---

## Supabase 資料表需求

請確認 Supabase 中已建立以下兩張資料表：

1. **`students`**：
   - `id` (`uuid`), `name` (`text`), `email` (`text`), `student_id` (`text`)
   - `w2_0916`, `w3_0923`, `w4_0930`, `w5_1007`, `w6_1014`, `w7_1021`, `w8_1028`, `w9_1104`, `w11_1118`, `w12_1125`, `w13_1202`, `w14_1209`, `w15_1216`, `w16_1223` (`boolean`，允許 `null` 代表尚未上課)
   - `hw1`, `hw2`, `hw3`, `hw4`, `hw5` (`numeric`)
   - `midterm` (`numeric`), `final` (`numeric`)
   - `bonus_points` (`numeric`), `bonus_note` (`text`)
2. **`messages`**：
   - `id` (`uuid`), `student_id` (`text`), `display_name` (`text`), `content` (`text`), `teacher_reply` (`text`), `is_visible` (`boolean`), `created_at` (`timestamptz`)

---

## 本機開發與測試

```bash
# 安裝相依套件
npm install

# 啟動開發伺服器（預設 http://localhost:3000）
npm run dev

# 執行計分與字串正規化單元測試
npm test

# 正式環境建置檢查
npm run build
```

---

## 部署至 Vercel 步驟

1. 將本專案推送至 GitHub / GitLab / Bitbucket 儲存庫。
2. 登入 [Vercel](https://vercel.com/)，點擊 **Add New… → Project** 並匯入該儲存庫。
3. Framework Preset 保持預設 **Next.js**。
4. 展開 **Environment Variables**，新增以下環境變數（勾選 Production / Preview）：
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SECRET_KEY`
   - `SESSION_SECRET`（建議設定一組高強度隨機字串）
5. 點擊 **Deploy**，待建置完成即可取得正式網址供學生使用。
