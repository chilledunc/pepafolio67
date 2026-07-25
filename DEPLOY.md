# Deploy auf Cloudflare Pages

Die Seite ist statisch (HTML/CSS/JS) — kein Build nötig, der Ordner wird 1:1 hochgeladen.

## Was ich nicht machen kann

- **Cloudflare-Account anlegen** — Accounts erstellen und Passwörter eingeben mache ich nicht.
- **Domain kaufen** — `Portfolio-Pepa.com` kostet Geld (~10–12 €/Jahr bei Cloudflare Registrar).
  Zahlungsdaten gebe ich nicht ein.

Beides musst du einmal selbst machen. Danach kann ich den Rest übernehmen.

## Schritt 1 — Account + Login (du)

1. Account auf https://dash.cloudflare.com/sign-up anlegen (kostenlos).
2. Im Terminal einloggen — öffnet ein Browser-Fenster zum Bestätigen:

```bash
npx wrangler login
```

## Schritt 2 — Hochladen (kann ich für dich ausführen)

```bash
npx wrangler pages deploy "C:\Users\ilove\OneDrive\Desktop\Minecraft Clientt\portfolio" --project-name=portfolio-pepa
```

Ergebnis: **https://portfolio-pepa.pages.dev** — kostenlos, sofort online, HTTPS inklusive.

Jedes weitere Mal reicht derselbe Befehl, um Änderungen live zu schieben.

## Schritt 3 — Eigene Domain (optional, kostet)

`portfolio-pepa.pages.dev` ist gratis. Wenn du wirklich `Portfolio-Pepa.com` willst:

1. Domain kaufen — im Cloudflare Dashboard unter **Domain Registration → Register Domain**
   nach `portfolio-pepa.com` suchen. (Ob sie frei ist, siehst du dort.)
2. Danach: **Workers & Pages → portfolio-pepa → Custom domains → Set up a custom domain**
   und `portfolio-pepa.com` eintragen. DNS wird automatisch gesetzt.

Alternativen, falls `.com` weg ist: `portfolio-pepa.de`, `pepa.gg`, `pepaedits.com`.

## Hinweis

Groß-/Kleinschreibung spielt bei Domains keine Rolle — `Portfolio-Pepa.com` und
`portfolio-pepa.com` sind dieselbe Adresse. Angezeigt wird sie kleingeschrieben.
