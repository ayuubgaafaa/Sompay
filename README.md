# Laki Store — Tilmaamaha Rakibaadda

## 1. Daalac Website-ka (Bilaash)
Isticmaal Netlify ama GitHub Pages si aad u daalacdo folder-kan oo dhan (`index.html` + `assets/`).

## 2. Xir Backend-ka (Google Sheets — kaydinta xogta macaamiisha)

Faylka `google-apps-script.gs` wuxuu ku jira dhammaan tilmaamaha, laakiin si kooban:

1. Tag sheets.google.com → samee spreadsheet cusub, u bixi "Laki Store Orders"
2. Extensions → Apps Script → tirtir koodhkii hore → ku dheji koodhka `google-apps-script.gs`
3. Beddel `EMAIL_TO` ee koodhka gudihiisa — geli email-kaaga dhabta ah
4. Deploy → New deployment → Web app → Execute as: **Me** → Who has access: **Anyone** → Deploy
5. Nuqul URL-ka laguu siiyay (wuxuu u eg yahay `https://script.google.com/macros/s/.../exec`)
6. Fur `assets/js/checkout-config.js` → ku beddel `PASTE_YOUR_URL_HERE` URL-kaas aad nuqushay

## 3. Sida ay u shaqeyso

- Macaamilku wuxuu dooranayaa alaab (+ button) → gujiyaa icon-ka gaariga (🛒) kor
- Wuxuu buuxinayaa: Magaca, Telefoonka, Magaalada, Cinwaanka, Fariin
- Marka uu gujiyo "Dir Dalabka":
  - Xogtiisu waxay si toos ah ugu dhici doontaa Google Sheet-kaaga
  - Email ayaa kuu iman doonta (adiga) oo leh dhammaan faahfaahinta dalabka
- Adiga ayaa markaas la soo xiriiri kara macaamilka (wac ama WhatsApp) si aad u dhiibto alaabta

## 4. Muhiim ah
- Ha ilaawin in aad "EMAIL_TO" ku beddesho email-kaaga dhabta ah faylka `.gs`
- Ha ilaawin in aad URL-ka Apps Script ku dhejiso `checkout-config.js`
- Google Apps Script waa 100% bilaash — xad ma laha dalabyo (submissions)

## 5. Bogagga Products-ka (product.html)

Product kasta wuxuu leeyahay bog gaar ah oo leh gallery/slideshow (left/right arrows + dots).
Xogta products-ka (magaca, qiimaha, sharaxaadda, sawirrada) waxaa lagu maareeyaa hal fayl:
`assets/js/products-data.js`

Sawirrada waxaa lagu kaydiyaa folder gaar ah oo product kasta leeyahay:
```
assets/images/collagen/1.png, 2.png, 3.png, 4.png
assets/images/pcos-tea/1.png, 2.png, 3.png
assets/images/hair-growth/1.png ... 5.png
assets/images/prime-test/1.png ... 4.png
assets/images/ginseng-tea/1.png ... 6.png
assets/images/hismiles/1.png ... 5.png
```

**Si aad product cusub ugu darto:**
1. Samee folder cusub `assets/images/magaca-productka/` oo ku rido sawirrada (1.png, 2.png, ...)
2. Ku dar product-kaas `assets/js/products-data.js` (id, name, price, description, images)
3. Ku dar product card cusub `index.html` gudaha `.product-grid` (nuqul mid jira, beddel `data-id`)

## 6. Social Media

- WhatsApp: https://wa.me/+254746969072 (floating button + footer)
- Facebook: https://www.facebook.com/share/1Do1H9b1ra/
- TikTok: https://tiktok.com/@laki_online1

Dhammaan link-yadaas waxaa lagu isticmaalay icons SVG dhab ah (ma aha emoji), waxayna ku yaalliin footer-ka index.html iyo product.html labadaba.
