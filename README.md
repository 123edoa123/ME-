# Edo · Portfolio

Sito personale in HTML, CSS e JavaScript vanilla, pronto per GitHub Pages.

## Struttura

- `index.html`: contenuto e struttura delle sezioni
- `style.css`: tema dark (nero, grigio, viola, blu neon); i colori sono nelle variabili `:root`
- `script.js`: dati modificabili (giochi, linguaggi, frasi dell'hero), effetti e protezioni leggere
- `assets/`: immagini. Inserisci qui `avatar.png` (foto o avatar)

## Cosa personalizzare

1. **Avatar**: salva la tua immagine come `assets/avatar.png`.
2. **Giochi**: compila l'array `GAMES` in `script.js`. Usa l'`appid` Steam per caricare la copertina ufficiale e `favorite: true` per evidenziare i più giocati.
3. **Linguaggi**: modifica l'array `SKILLS` in `script.js`. Per spostare un linguaggio tra "lo conosco" e "lo sto imparando" cambia `status`. I livelli sono tacche visive, non percentuali.
4. **Altri social**: nella sezione Contatti di `index.html` c'è una card di esempio da copiare.

## Pubblicazione su GitHub Pages

1. Crea un repository su GitHub e carica tutti i file (con `index.html` nella radice).
2. Vai su **Settings → Pages**.
3. In **Build and deployment** scegli **Deploy from a branch**, branch `main`, cartella `/ (root)`.
4. Dopo qualche minuto il sito sarà online su `https://<tuo-username>.github.io/<repository>/`.

## Protezione dei contenuti

Il sito disattiva il tasto destro, il trascinamento delle immagini e la selezione nelle parti decorative. Sono misure leggere contro la copia casuale: il codice di un sito pubblico resta sempre ispezionabile dal browser.

## Copyright

© 2026 123edoa. All Rights Reserved. Tutti i diritti riservati.
Nessuna licenza open source è associata a questo progetto: testi, design e contenuti originali non possono essere riutilizzati senza consenso scritto dell'autore.
