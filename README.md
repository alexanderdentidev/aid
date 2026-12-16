# AID · Immaginare gli spazi prima di arredarli

Portfolio one-page (Angular 20) che presenta il business concept **AID**: virtual staging professionale con elementi d'arredo reali e acquistabili, sviluppato nel Laboratorio di Innovazione (dicembre 2026).

## Sezioni

1. **Hero** – titolo, sottotitolo e illustrazione del progetto.
2. **Il problema e la risposta** – i tre target (privati, agenzie, property manager).
3. **Flusso di servizio** – dalla planimetria alla proposta di arredo, in tre fasi.
4. **Modello di business** – ricavi, canali di acquisizione, posizionamento e confronto con i concorrenti.
5. **Roadmap** – validazione, pilota sul campo, consolidamento, e la domanda per la classe (con scelta interattiva salvata nel browser).

## Sviluppo

Richiede Node.js 20.19+, 22.12+ o 24+.

```bash
npm install
npm start          # http://localhost:4200
npm run build      # output in dist/aid-portfolio/browser
```

## Struttura

- `src/app/content.ts` – tutti i testi del sito (modificare qui i contenuti).
- `src/app/app.html` / `app.scss` – layout e stile.
- `src/app/reveal.directive.ts` – animazione di comparsa allo scroll.
- `public/images/` – illustrazioni tratte dalla presentazione del progetto.
