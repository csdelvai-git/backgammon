# Da fare

## Urgente

- **Separare il Tutor dalla Cassa.** Oggi il Tutor è a `csdelvai-git.github.io/backgammon/gioca/`: togliendo `/gioca` dall'indirizzo si arriva alla Cassa.
  I dati della Cassa non sono esposti: restano nel browser e la sincronizzazione col repo privato `backgammon-dati` richiede il token. Si vede però che la Cassa esiste.
  Idea: spostare il Tutor in un repo e in un indirizzo suoi (es. `csdelvai-git.github.io/backgammon-tutor/`), tenendo nella Cassa il collegamento all'analisi delle partite dal vivo (`registra.html`). Poi aggiornare i link già dati agli amici e le app installate.

## Idee

- **Client per FIBS** (fibs.com, porta 4321, protocollo CLIP). Serve un piccolo proxy WebSocket ↔ telnet. Tutor solo a partita finita (durante un match vero sarebbe barare); rating FIBS reale accanto a quello stimato. Prima verificare che il server sia ancora attivo (dalla rete aziendale è bloccato).
- **Elo: storici e analisi** sui dati esportati (andamento per livello, per lunghezza del match, errori nel tempo).
