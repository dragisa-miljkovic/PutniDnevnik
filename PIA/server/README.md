# Platforma za studentske prakse i projekte

REST API aplikacija za upravljanje korisnicima, studentskim profilima, kompanijama, ponudama, prijavama i izvestajima.

## Pokretanje

```bash
npm install
npm run dev
```

Primer `.env` fajla nalazi se u `.env.example`.

## API rute

```text
GET    /api/korisnici
GET    /api/korisnici/:id
POST   /api/korisnici
PUT    /api/korisnici/:id
DELETE /api/korisnici/:id

GET    /api/studentski-profili
GET    /api/studentski-profili/:id
POST   /api/studentski-profili
PUT    /api/studentski-profili/:id
DELETE /api/studentski-profili/:id

GET    /api/kompanije
GET    /api/kompanije/:id
POST   /api/kompanije
PUT    /api/kompanije/:id
DELETE /api/kompanije/:id

GET    /api/ponude
GET    /api/ponude/:id
POST   /api/ponude
PUT    /api/ponude/:id
DELETE /api/ponude/:id

GET    /api/prijave
GET    /api/prijave/:id
POST   /api/prijave
PUT    /api/prijave/:id/status
DELETE /api/prijave/:id

GET    /api/izvestaji
GET    /api/izvestaji/:id
POST   /api/izvestaji
PUT    /api/izvestaji/:id
DELETE /api/izvestaji/:id
```

## Primer query zahteva

```text
GET /api/korisnici?uloga=student&status=aktivan
GET /api/ponude?status=otvorena&tip=praksa
GET /api/ponude?vestina=JavaScript&radNaDaljinu=true
GET /api/ponude?strana=1&limit=10&sortiranje=rokZaPrijavu
```

## Statusni kodovi

- `200` za uspesno citanje i azuriranje.
- `201` za kreiranje.
- `204` za brisanje bez tela odgovora.
- `400` za neispravne podatke ili nevalidan `ObjectId`.
- `404` za nepostojeci resurs.
- `409` za konflikt, npr. duplu prijavu ili unique vrednost.
- `500` za neocekivanu serversku gresku.
