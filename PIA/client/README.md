# Studentski frontend

Ovo je staticki korisnicki frontend za studente. Nema dodatnih npm zavisnosti.

Frontend omogucava:

- unos i pamcenje ID-ja studenta u browseru;
- pregled otvorenih ponuda;
- filtriranje ponuda po tipu, vestini i radu na daljinu;
- pregled detalja ponude;
- slanje prijave na izabranu ponudu;
- pregled prijava za sacuvanog studenta;
- slanje izvestaja za prihvacenu prijavu.

## Pokretanje

Prvo pokrenuti MongoDB i backend server iz `server/` direktorijuma:

```bash
npm run dev
```

Zatim otvoriti fajl `client/index.html` direktno u browseru.

Ako browser blokira zahteve iz lokalnog fajla, pokrenuti staticki server iz `PIA/client` direktorijuma:

```bash
python3 -m http.server 8080
```

Potom otvoriti:

```text
http://localhost:8080
```

Frontend salje zahteve na:

```text
http://localhost:5000
```

Za smislen prikaz potrebno je da u bazi vec postoje kompanije i ponude. Studenti se prijavljuju unosom svog korisnickog ID-ja u sekciji "Moj profil".
