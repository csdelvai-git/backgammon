# Cassa Backgammon

Web-app per segnare i punti delle partite di backgammon, tenere lo storico delle giornate e la cassa per la cena.

- Ogni giornata è indipendente, con il proprio valore in € per punto; chi perde la giornata versa la differenza in cassa.
- I dati restano sul dispositivo (localStorage) e, se collegato, si sincronizzano con un file JSON in un repo GitHub privato (token fine-grained, Contents read/write). Le modifiche da più dispositivi vengono unite.
- "Invia giornata" condivide un file `giornata_AAAA-MM-GG.txt` (JSON) via WhatsApp/email, importabile nel registro.
- Installabile su Android: apri la pagina in Chrome → ⋮ → "Aggiungi a schermata Home".

## Backgammon Tutor e analisi delle partite dal vivo

Il Tutor (gioco contro gnubg con tutor) è in un repo a parte: [csdelvai-git/backgammon-tutor](https://github.com/csdelvai-git/backgammon-tutor), pubblicato su <https://csdelvai-git.github.io/backgammon-tutor/>.

- **Analisi delle partite dal vivo**: dalla scheda Giornata, «Registra e analizza una partita» apre `registra.html` del Tutor. Si inseriscono i dadi veri e le mosse di entrambi; a fine partita gnubg mostra errori, tasso d'errore e rating stimato di ciascuno, e il risultato si aggiunge alla giornata (con il collegamento 📊 all'analisi). Le analisi restano nel dispositivo che ha registrato la partita (IndexedDB) e, se la Cassa è collegata a GitHub, vanno anche in `analisi/<id>.json` nel repo privato.
- Il registratore legge e scrive i dati della Cassa nello stesso `localStorage` (giornate, stato della sincronizzazione, token): funziona perché Cassa e Tutor hanno la stessa origine, `csdelvai-git.github.io`. Non dare a uno solo dei due un dominio personalizzato. Per lo stesso motivo il service worker della Cassa tocca solo le cache `bg-cassa-…`.
- Il vecchio indirizzo del Tutor, `/backgammon/gioca/`, non ha più pagine (404). Resta solo `gioca/sw.js`, che sui telefoni con la vecchia app toglie il vecchio service worker e la sua cache.
- Prova in locale di Cassa e Tutor insieme, agli stessi indirizzi di GitHub Pages: configurazione `pages` in `.claude/launch.json` (serve questa cartella come `/backgammon/` e `../Backgammon_Tutor` come `/backgammon-tutor/`, su <http://localhost:8768/backgammon/>).
