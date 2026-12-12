# desifoods.online — Setup guide (Roman Urdu)

Sab free hai. Domain ka paisa alag (aap le chuke hain).

## 1. Files GitHub par dalein
1. github.com par account banayein.
2. "New repository" > naam `desifoods-site` > Create.
3. "uploading an existing file" par click karein.
4. Zip khol kar folder ke ANDAR ki sab cheezein drag karein > Commit.
5. `.pages.yml` aur `.node-version` zaroor upload hon. Na dikhein to "Add file > Create new file" se naam likh kar paste karein.

## 2. Cloudflare Pages
1. dash.cloudflare.com > Workers & Pages > Create application > Pages > Connect to Git.
2. Repository `desifoods-site` chunein.
3. Build command: `npm run build`
4. Build output directory: `_site`
5. Save and Deploy. Pehle `xxx.pages.dev` link check karein.

## 3. Domain
- Domain ke nameservers Cloudflare wale hone chahiye (jimmy / lilyana). Yeh GoDaddy account mein badalte hain.
- Phir Pages project > Custom domains > Set up a domain > `desifoods.online`. `www` bhi add karein.
- Purani website isi domain par chal rahi hai. Yeh step usay badal dega, is liye pehle pages.dev link dekh lein.
- DesiFlow ke tunnel subdomains (north.desifoods.online) ko na chherein.

## 4. Blog / video / rate khud badalna
1. app.pagescms.org > GitHub se login > `desifoods-site` kholein.
2. Blog posts > Add entry > title, summary, tareekh, photo, post > Save.
3. Videos > YouTube link paste > Save.
4. 2-3 minute mein website par aa jata hai.

## 5. Google Business Profile (har branch ka alag)
1. business.google.com > Add business > "Desi Foods". Pehle search karein; purani listing ho to "Claim" karein, nayi na banayein.
2. Category: Pakistani restaurant. Address aur phone BILKUL website jaisa.
3. Website: F.B Area ke liye `https://desifoods.online/fb-area/`, North ke liye `https://desifoods.online/north-nazimabad/`
4. Menu link: `https://desifoods.online/menu/`
5. Timing, 10+ asli photos, phir verification (aksar video).
6. Review link banayein aur bill par QR lagayein. Har review ka jawab dein. Review ke badle discount na dein (Google mana karta hai).
7. Listing ka "Share" link copy karke Pages CMS > Branches > Google Maps link mein dalein.

## 6. Search Console
1. search.google.com/search-console > Domain `desifoods.online` > TXT record Cloudflare DNS mein dalein.
2. Sitemaps > `https://desifoods.online/sitemap.xml` submit karein.

## SEO ki aadat
- Haftay mein 1 post. Title mein jo log search karte hain: "Dumba Pulao North Nazimabad", "Dumba Rosh Karachi", "Karahi F.B Area".
- Asli photos lagayein.
- Rank hone mein haftay se mahine lagte hain; koi guarantee nahi.

## Menu kaise badlein (Pages CMS)
- "Menu North Nazimabad", "Menu F.B Area" aur "Platters" alag alag hain. Rate badlein, Save karein.
- Item ki short video: us item ke "Short video ka link" mein YouTube Shorts link daalein, "▶ Video" button aa jayega.
