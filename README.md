# Uputstvo za prebacivanje na HostGator (`digitalsecurity.me`)

Ovaj paket (`digitalsecurity-hostgator.zip` / folder `public_html/`) je 100% statički HTML + CSS + JS + PHP sajt bez WordPress-a, bez baze podataka i bez spoljašnjih zavisnosti za slike — radi direktno na standardnom HostGator cPanel hostingu.

## Koraci za postavljanje na HostGator (cPanel)

1. **Bekap starog sajta (preporučeno):**
   - Prijavite se u **HostGator cPanel → File Manager**.
   - Otvorite `public_html/` i sačuvajte postojeće WordPress fajlove u podfolder npr. `_stari_wp_backup/` (ili napravite ZIP bekap).
2. **Upload novog sajta:**
   - U `public_html/` kliknite **Upload** i otpremite fajl `digitalsecurity-hostgator.zip`.
   - Desni klik na ZIP → **Extract** direktno u `public_html/` (tako da se `index.html`, `contact.php`, `.htaccess` i folder `assets/` nalaze direktno u `public_html/`).
   - Nakon raspakivanja obrišite `digitalsecurity-hostgator.zip` sa servera.
3. **Provjera kontakt forme (`contact.php`):**
   - Forma automatski šalje upite na **`info@digitalsecurity.me`**.
   - U HostGator cPanel-u (**Email Accounts**) provjerite da postoji adresa `noreply@digitalsecurity.me` ili promijenite `$from` u `contact.php` na postojeći mail nalog na domenu (npr. `info@digitalsecurity.me`) radi najbolje SPF/DKIM isporuke.
4. **SSL / HTTPS:**
   - Fajl `.htaccess` uključuje automatsko preusmjeravanje na `https://`. Ako vaš SSL certifikat na HostGatoru još nije aktivan, privremeno zakomentarišite `RewriteCond` i `RewriteRule` linije u `.htaccess`.
