# 2026-12-18 商業部署限制與交付驗證

來源：OPERATIONS.md、index.html、samples/pet-duo.html（blob a047f2577dccb39ff4cad72e014877c6eeee8f4f），最近提交 1b864e7eddd4b2cd3e121eff735934549f1c4d9a。

實際執行 SVG 擷取及尺寸/外部引用檢查：
```json
[
  {
    "id": 0,
    "dimensions": [
      1536,
      2048
    ],
    "bytes": 2030,
    "external": false
  },
  {
    "id": 1,
    "dimensions": [
      2048,
      1536
    ],
    "bytes": 2021,
    "external": false
  }
]
```

新增可執行的離線交付檢查工具：見下方。尚未執行瀏覽器 JPG 匯出。

Cloudflare 自助服務條款 2.2.1(a)(h)：不可替第三方註冊，免費服務網站不可處理或收集信用卡資料。https://www.cloudflare.com/terms-update/ 。2026-12-16 更新的直接上傳文件：https://developers.cloudflare.com/workers/static-assets/direct-upload/ 。採用持有人授權帳戶、外部金流託管付款頁（仍需確認適用條款）、不自行收集卡號；尚未部署或開通金流。零新增支出，未接單，營收未驗證。
