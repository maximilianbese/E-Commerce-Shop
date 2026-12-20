# Wohlfühlatmosphäre – Online-Shop

Ein Online-Shop für handgemachte Deko aus Raysin, bedruckte Kerzen und Plotter-Artikel. Kundinnen stöbern nach Kategorien, wählen Ausführungen mit eigenen Preisen und Bildern, sammeln Produkte im Warenkorb und bestellen über ein geprüftes Formular.

> **Status:** Demo-Version. Bestellungen werden nicht ausgeführt. Admin-Bereich in Arbeit, Bezahlung folgt.

**Live-Demo:** https://wohlfuehlatmosphaere.maximilian-bese.de

## Funktionen

### Shop
- [x] Startseite mit Begrüßung und Kategorie-Kacheln (führen gefiltert in den Shop)
- [x] Produktübersicht mit 174 Produkten im responsiven Raster
- [x] Filter nach Kategorie (Kerzen, Raysin, Plotter), auch per Link (`/shop?kategorie=kerzen`)
- [x] Produkt-Detailseite unter `/produkt/:id` mit Maßen (Breite, Höhe, Länge, Durchmesser)
- [x] Varianten mit eigenen Preisen, Bildern und Maßen (günstigste zuerst)
- [x] Bildergalerie auf der Detailseite
- [x] „Preis auf Anfrage“ für Produkte ohne Preis

### Warenkorb und Kasse
- [x] Warenkorb als Schublade, die sich auf jeder Seite von rechts hereinschiebt (Klick auf die Tasche im Header): Mengen (+ / −), Entfernen, Gesamtpreis. Schließt mit Esc, Klick daneben oder beim Seitenwechsel
- [x] Varianten werden im Warenkorb getrennt geführt
- [x] Warenkorb bleibt nach dem Neuladen erhalten (localStorage)
- [x] Rückmeldung beim Hinzufügen: kurze Meldung unten (Toast) und die Tasche im Header hüpft
- [x] Kasse in Schritten (Warenkorb → Kasse → Fertig) mit Karten für Kontakt, Lieferadresse, Versand und Zahlung
- [x] Bestellübersicht rechts mit Mengen-Bläschen, Zwischensumme, Versand und Gesamt direkt vor „Zahlungspflichtig bestellen“, „Ändern“ öffnet den Warenkorb
- [x] Prüfung der Eingaben (E-Mail, Vor- und Nachname, Adresse)

### Allgemein
- [x] Für Handys optimiert (2-Spalten-Raster, wischbare Filter, handyfreundliche Kasse)
- [x] Sanfte Übergänge zwischen den Seiten (View Transitions)
- [x] Fußzeile mit Impressum und Datenschutz, Demo-Hinweis oben und an der Kasse
- [x] Produkte kommen aus einer Datenbank (Supabase)
- [x] Admin-Anmeldung unter `/admin/login`, der Bereich `/admin` ist durch einen Route Guard geschützt
- [x] Schnelles Laden: kleine Vorschaubilder (480 px) auf den Karten, `loading="lazy"`, feste Bildmaße, „Mehr laden“ (12 pro Schritt), Cache-Header in der `.htaccess`
- [x] Automatische Veröffentlichung bei jedem Push

### Geplant

**Aus dem Nutzer-Feedback (Dezember 2026):**
- [ ] Später prüfen lassen: SEO und Barrierefreiheit

**Weitere Pläne:**
- [ ] Admin: Produkte anlegen, bearbeiten, löschen, Bilder hochladen
- [ ] Seite „Neuheiten“: neu angelegte Produkte für eine bestimmte Zeit gesondert zeigen
- [ ] Admin: Rabatt-Aktionen selbst einstellen
- [ ] Bezahlung und vollständige Rechtstexte

## Technik

| Bereich | Werkzeug |
| --- | --- |
| Frontend | Angular 22 (Standalone-Komponenten, Signals, zoneless) |
| Sprache | TypeScript 6 |
| Styling | Tailwind CSS 4, selbst gehostete Schriften (Fraunces, Nunito Sans) |
| Datenbank, Anmeldung, Bilder | Supabase (PostgreSQL, Auth, Storage), Region Frankfurt |
| Hosting | Netcup-Webspace (Apache) |
| Veröffentlichung | GitHub Actions per FTPS |

## Projekt starten

Voraussetzung: [Node.js](https://nodejs.org) (LTS) und die Angular CLI.

```bash
cd client
npm install
ng serve -o
```

Die Seite öffnet sich unter `http://localhost:4200`.

## Datenbank einrichten

Die SQL-Dateien liegen im Ordner `supabase/`. Für eine neue Datenbank im Supabase **SQL Editor** in dieser Reihenfolge ausführen:

| Schritt | Datei | Was passiert |
| --- | --- | --- |
| 1 | `01-schema.sql` | Tabelle `products`, Bild-Speicher `product-images` und Sicherheitsregeln (RLS) |
| 2 | `02-seed.sql` | Die 174 Start-Produkte |
| 3 | `03-make-admin.sql` | Einen Nutzer zum Admin machen (vorher unter *Authentication → Users* anlegen und die E-Mail in der Datei eintragen) |

Außerdem in Supabase unter *Authentication* die Option **„Allow new users to sign up“** ausschalten, damit sich niemand selbst ein Konto anlegen kann.

**Sicherheitsregeln:** Jeder darf Produkte und Bilder lesen. Anlegen, Ändern und Löschen darf nur, wer angemeldet ist **und** in `app_metadata` die Rolle `admin` hat. Diese Rolle kann nur der Server setzen.

**Zugangsdaten:** Projekt-URL und *publishable Key* stehen in `client/src/app/shared/supabase/supabase.config.ts`. Beide dürfen öffentlich sein. Der *secret Key* gehört **niemals** in den Code.

## Veröffentlichung

Bei jedem Push auf `main` baut GitHub Actions das Projekt (`.github/workflows/deploy.yml`) und lädt den Inhalt von `client/dist/client/browser/` per FTPS auf den Netcup-Webspace. Die Zugangsdaten liegen als Repository-Secrets (`FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`). Die `.htaccess` in `client/public/` leitet alle Adressen auf `index.html` um, damit Unterseiten auch nach dem Neuladen funktionieren.

Die Demo ist per `noindex` von Suchmaschinen ausgeschlossen. Vor dem echten Start: `noindex` und Demo-Hinweis entfernen, Rechtstexte der Kundin eintragen.

**Platzhalter, die die Kundin bestätigen muss** (in `client/src/app/features/checkout/shipping-options.ts` und `order-summary.html`): Versandkosten (4,90 €), Abholung in Lübbecke, kostenloser Versand ab einem Betrag?, Hinweis „inkl. MwSt.“ oder Kleinunternehmerregelung (§ 19 UStG), Zahlungsarten.

## Ordnerstruktur

```
client/src/app/
├── shared/                 # wird an vielen Stellen gebraucht
│   ├── layout/             # Kopfzeile, Fußzeile, Demo-Hinweis
│   ├── ui/                 # Knopf (primary / secondary, fullWidth), Toast-Meldung
│   ├── models/             # Baupläne: Product, ProductVariant, Dimensions, CartItem, Category
│   ├── services/           # CartService (Warenkorb), ProductService (Produkte laden), AuthService (Anmeldung), ToastService (kurze Meldungen), CartDrawerService (Schublade auf/zu)
│   ├── guards/             # adminGuard (Türsteher für /admin)
│   ├── pipes/              # thumbnail (großes Bild → Vorschaubild)
│   └── supabase/           # Verbindung zu Supabase und Übersetzer für Datenbank-Zeilen
└── features/               # gehört zu genau einem Bereich
    ├── home/               # Startseite
    ├── shop/               # Shop-Seite, Produktkarte, Detailseite, Maße
    ├── cart/               # Warenkorb-Schublade und Warenkorb-Zeile (auch an der Kasse benutzt)
    ├── checkout/           # Kasse: Schritte, Formular, Bestellübersicht, Versandarten
    ├── admin/              # Anmeldung und Admin-Bereich
    └── legal/              # Impressum, Datenschutz

client/public/
└── images/products/        # Produktfotos (WebP, max. 1200 px) + Vorschaubild daneben (`-sm.webp`, 480 px)

supabase/                   # SQL zum Einrichten der Datenbank
```

## Produktdaten

Die Start-Produkte wurden aus den Produktübersichten der Kundin und den Produktfotos erzeugt und stehen in `supabase/02-seed.sql`. Produkte ohne bekannten Preis haben `price = null` und zeigen „Preis auf Anfrage“. Offene Punkte (fehlende Preise, Sets, Varianten) stehen in `_material/_uebersicht/preise-pruefen.csv` und werden mit der Kundin geklärt.

Der Ordner `_material/` enthält die Originaldateien der Kundin und ist per `.gitignore` aus dem Repository ausgeschlossen.

## Konventionen

- Code-Namen auf Englisch, Texte für Kundinnen auf Deutsch
- Kleine Dateien mit genau einer Aufgabe
- Commit-Nachrichten: `feat:` (neu), `fix:` (Bug), `refactor:` (Umbau), `style:` (Optik), `docs:` (Doku), `chore:` (Aufräumen, Einstellungen), `ci:` (Automatisierung)
