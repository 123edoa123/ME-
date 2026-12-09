# Edo · Portfolio

Questo è il mio sito personale. Ci ho messo dentro chi sono, i giochi che gioco di più, i linguaggi che conosco (e quelli che sto ancora imparando) e il mio modo di programmare: sono un Vibe Coder, quindi uso l'AI per costruire i miei progetti.

È fatto solo con HTML, CSS e JavaScript, senza framework e senza backend. Lo tengo online con GitHub Pages.

## Cosa c'è dentro

- **Home**: presentazione con effetto macchina da scrivere e sfondo animato
- **Chi sono**: due righe su di me, con il mio avatar
- **Interessi**: gaming, informatica, AI, siti web, community
- **Gaming**: i miei giochi più giocati con le copertine, più la libreria completa e il mio profilo Steam
- **Tech Stack**: HTML e Python che conosco, JavaScript, Java, C# e C++ che sto imparando
- **Vibe Coding**: la parte dedicata a come lavoro con l'AI, in versione terminale
- **Contatti**: Steam e Discord
- **Footer**: copyright e proprietà intellettuale

## Struttura

```
index.html      struttura e testi
style.css       tema dark, colori nelle variabili :root
script.js       dati (giochi, linguaggi, frasi) ed effetti
assets/         immagini, tra cui avatar.png
.github/        workflow per la pubblicazione su GitHub Pages
```

## Come lo modifico

- **Giochi**: array `GAMES` in `script.js` per quelli con la copertina, array `LIBRARY` per i soli nomi. La copertina si carica dall'`appid` di Steam.
- **Linguaggi**: array `SKILLS` in `script.js`. Per spostarne uno tra "lo conosco" e "lo sto imparando" cambio `status`. Le tacche sono solo un indicatore visivo, non percentuali.
- **Colori**: variabili all'inizio di `style.css`.
- **Avatar**: sostituisco `assets/avatar.png`.

## Pubblicazione

1. Carico tutto su un repository pubblico, branch `main`.
2. In **Settings → Pages → Source** scelgo **GitHub Actions**.
3. Ad ogni push il workflow in `.github/workflows/main.yml` aggiorna il sito.

## Nota sulla protezione

Ho disattivato il tasto destro, il trascinamento delle immagini e la selezione del testo nelle parti decorative, per scoraggiare la copia casuale. Ma HTML, CSS e JavaScript di un sito pubblico si possono sempre ispezionare dal browser, quindi è solo una protezione leggera.

## Copyright

© 2026 Edo. All Rights Reserved.
Tutti i diritti riservati.

Testi, design, codice e contenuti originali di questo progetto sono di mia proprietà. Non è permesso copiarli, modificarli, riutilizzarli o distribuirli senza il mio consenso scritto. Questo progetto non ha nessuna licenza open source.

Marchi, loghi e copertine dei videogiochi appartengono ai rispettivi proprietari e li uso solo per mostrare i giochi che mi piacciono. Il sito non è affiliato a Valve, a Steam o ai publisher citati.
