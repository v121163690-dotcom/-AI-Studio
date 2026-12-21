# 2026-12-21 寵物雙幅 JPG 實測
已讀取 OPERATIONS.md、index.html、samples/pet-art0.svg、samples/pet-art1.svg。直接下載因 DNS 失敗，改以 GitHub connector 取得文字重建，兩份 Git blob SHA 均與原始檔完全一致（9aec05769e60d16dbd698245564e6f098b24f4bb、62e3109e2a6dc4ce96afeaabcd17c7ab541a33d5）。
實際在本機執行 CairoSVG 2.8.2 SVG→PNG、Pillow 12.3.0 RGB JPEG quality 95 subsampling 0；重新開啟 verify/load、檢查尺寸及每色通道標準差 >5，兩張通過。
|檔案|尺寸|bytes|轉檔及驗證秒數|SHA256|
|---|---|---:|---:|---|
|pet-art0.jpg|1536×2048|363126|0.652|832485e74b91279ab65691071a1bc7c9b3ad1b5a41d25a90e3bf02b88bc5e53e|
|pet-art1.jpg|2048×1536|329912|0.374|27bbdc99b204cba48b5b09fb40a26573fac03641040382d6575a2784af358e19|
實際 JPG 保存在本次工作環境；本提交僅為驗證紀錄，不是二進位檔上傳。無新增付費服務。耗時不含客製設計、人工審核或修改，不能當作完整訂單成本。未測客戶照片相似度、正式交付、付款、部署。真實營收未驗證。下一步：客製流程實測及商業託管授權。參考 https://cairosvg.org/documentation/ （2026-12-21 查閱）。
