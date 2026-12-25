# V0.9 雲端登入（待部署及驗收）
此分支不修改原本的教材、圖示、站點或考題。正式網站 main 維持 V0.8，直到驗收完成。

## Supabase 設定
1. 已存在的教師 auth UID 對應 profiles.role=teacher、active=true；不要刪除或重建。
2. Authentication / Sign In / Providers 關閉 Allow new users to sign up 及 anonymous sign-in。
3. 以 SQL Editor 執行 supabase/migrations/202612260001_cloud_support.sql。此交易只增設索引、登入節流及必要權限，不刪除資料。
4. Edge Functions 建立 science-auth，貼上 supabase/functions/science-auth/index.ts。由於未登入使用者要呼叫 login，因此此函式需關閉平台 Verify JWT（所有非登入操作在伺服器端自行驗證 token、active 及 teacher role）。使用 Edge Function 內建的 SUPABASE_SERVICE_ROLE_KEY、SUPABASE_ANON_KEY、SUPABASE_URL；不得加入 GitHub 或前端。
5. 確認 Edge Function 已部署，URL 為 /functions/v1/science-auth。
6. 在測試網站驗證下列項目，才發布 main：
   - Sophie 帳號原密碼登入，僅見教師端。
   - 教師建立不需信箱的學生帳號；學生不能使用教師管理 API。
   - 學生答題、探索上色、登出並在另一瀏覽器登入後仍保留。
   - 教師查看該學生答題紀錄、首次答對率與弱點。
   - 無效帳號、錯誤密碼、停用帳號、未授權讀取及網路中斷重試。
   - 確認 profiles 資料不可由學生更新、各表 RLS 的 is_teacher/is_active_user 定義正確。
   
## 歷史資料
- V0.8 的匿名本機 localStorage 原封不動；不會自動將匿名歷史指派給新登入者。需要遷移時先由教師確認身分。
- V0.9 使用 u01–u27 和各單元 s01、s02 等為固定 ID，順序以 V0.8 的 data.js / course-map-v06.js 為基準，不可直接重排或重用 ID；新增內容則另行分配 ID。
- 題目固定 ID 為單元/站點/q01；修改題意、答案或選項必須分配新 question_version；若增設新題另用新 question_id。作答快照保留題幹、答案、正解、解析，避免日後教材替換改變歷史紀錄。
- 雲端紀錄只涵蓋探索測驗與正式練習、地圖進度；觀念複習挖空即時回饋、學習時長、作業指派以及自動補強排程尚未全面接入。
- 練習正確率為診斷參考，不用它直接推估 B++；目前每站固定一題，正式練習每單元一題。
