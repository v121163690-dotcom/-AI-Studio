# 2026-12-22 金流成本實測（離線模型）
來源：https://www.ecpay.com.tw/Business/payment_fees 及 https://support.ecpay.com.tw/4809/ ，2026-12-22 查閱。一般賣家國內卡2.75%未稅、固定1元含稅；ATM最低15元未稅；超商代碼31元未稅。保守逐筆向上取整，非實際日結算法。
假設生成60元、人工5元/分鐘，售價299元；不含稅務、退款、提領、獲客及固定成本。以下四組在 JS 執行環境以相同邏輯實際比對預期值，全部通過；未執行儲存庫 Node 檔本身。
card 25min: {"fee":10,"contribution":104}
atm 25min: {"fee":16,"contribution":98}
code 25min: {"fee":33,"contribution":81}
card 30min: {"fee":10,"contribution":79}
信用卡25分鐘情境貢獻104元，ATM及超商不足100元；不代表真實淨利。未開通金流或交易。下一步實測完整客製時間及帳戶持有人驗證。昨日 JPG 報告已回讀。
