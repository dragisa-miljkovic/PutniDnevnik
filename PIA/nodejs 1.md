# Node.js

```javascript
  // argv[0] je `node`, argv[1] je `ime_skripte`
  const ime = process.argv[2];
  const poruka = `Pozdrav, ${ime}!`;
  console.log(poruka);
```

```javascript
    const http = require('http'); // Učitavanje ugrađenog 'http' modula
```

```javascript
    const logger = require('../public/logger.js'); // Učitavanje korisnički-definisanog modula sa putanjom
```

```javascript
  import http from 'http'; // Uvoz ugrađenog 'http' modula
```

# Modul `path`

```javascript
// Uvozimo 'path' modul koji nam omogućava rad sa putanjama fajlova i direktorijuma
const path = require('path');
// Definišemo putanju do fajla
const testPath = 'tmp/test.txt';
// Dobijamo osnovno ime fajla (bez putanje)
const name = path.basename(testPath);
console.log('Ime fajla: ', name);
// Dobijamo ekstenziju fajla
const extension = path.extname(testPath);
console.log('Ekstenzija fajla: ', extension);
// Dobijamo roditeljski direktorijum fajla
const parent = path.dirname(testPath);
console.log('Roditeljski direktorijum: ', parent);
// Parsiramo putanju i dobijamo informacije o fajlu kao objekat
const pathInfo = path.parse(testPath);
console.log('Informacije o fajlu: ', pathInfo);
// Normalizujemo putanju (uklanjamo suvišne delove kao što su ./ ili ../)
const normalizedPath = path.normalize('tmp/../tmp/test.txt');
console.log('Normalizovana putanja: ', normalizedPath);
// Spajamo delove putanje u jednu putanju
const joinedPath = path.join('tmp', 'folder', 'subfolder', 'file.txt');
console.log('Spojena putanja: ', joinedPath);
// Dobijamo apsolutnu putanju (relativnu prema trenutnom radnom direktorijumu)
const absolutePath = path.resolve('tmp/test.txt');
console.log('Apsolutna putanja: ', absolutePath);
// Proveravamo da li je data putanja apsolutna
const isAbsolutePath = path.isAbsolute(testPath);
console.log('Da li je apsolutna putanja: ', isAbsolutePath);
// Pravljenje putanje uz korišćenje parametara direktorijuma, imena i ekstenzije fajla
const formattedPath = path.format({
    dir: 'tmp',
    name: 'test',
    ext: '.txt'
});
console.log('Formatirana putanja: ', formattedPath);
```

```javascript
  const learningJSPath = path.join(parent, 'programming', 'learning_js.txt');
  console.log(learningJSPath);
```
# Modul `os`

```javascript
// Uvoz modula os
const os = require('os');
// Ispisuje platformu operativnog sistema (npr. 'win32', 'linux')
console.log(os.platform());
// Ispisuje ukupnu memoriju sistema u bajtovima
console.log(os.totalmem());
// Ispisuje slobodnu memoriju sistema u bajtovima
console.log(os.freemem());
// Ispisuje arhitekturu procesora (npr. 'x64', 'arm')
console.log(os.arch());
// Ispisuje informacije o svim CPU jezgrima
console.log(os.cpus());
// Ispisuje vreme rada sistema u sekundama
console.log(os.uptime());
// Ispisuje informacije o korisniku koji je trenutno prijavljen
console.log(os.userInfo());
// Ispisuje naziv hosta sistema
console.log(os.hostname());
// Ispisuje informacije o mrežnim interfejsima
console.log(os.networkInterfaces());
// Ispisuje informacije o operativnom sistemu
console.log(os.type());
// Ispisuje verziju operativnog sistema
console.log(os.release());
```
# Modul `fs`
```javascript
// Učitaj biblioteku 'fs' za rad sa fajlovima
const fs = require('fs');
// Pročitaj fajl 'tmp/test.txt' u UTF-8 enkodiranju
fs.readFile('tmp/test.txt', 'utf8', (err, data) => {
  // Proveri da li je došlo do greške pri čitanju fajla
  if (err) {
    // Ako postoji greška, baci izuzetak
    throw err;
  }
  // Ako nema greške, ispiši tekst 'Sadržaj datoteke: ' na konzoli
  console.log('Sadržaj datoteke: ');
  // Ispiši sadržaj fajla na konzoli
  console.log(data);
});
```
Skripta `fs_modul2.js`:
```javascript
fs.readFile('node_intro.txt', (err, buffer) => {
  if (err) {
    throw err;
  }
  console.log('Duzina sadrzaja datoteke: ', buffer.length);
  console.log('Prvi bajt sadrzaja: ', buffer[0]);
});
```
Skripta `fs_write.js`:
```javascript
const fs = require('fs');
const content = 'Node.js je super!';
fs.writeFile('node_description.txt', content, (err) => {
  if (err) {
    throw err;
  }
  console.log('Fajl sa novim sadrzajem je kreiran.');
});
```
# Modul `url`
Skripta `url_modul.js`:
```javascript
// Učitaj biblioteku 'url' za rad sa URL-ovima
const url = require('url');
// Kreiraj novi URL objekat sa datom URL adresom
const testURL = new url.URL('http://primer.rs:5000/info/studenti.html?brind=10&status=budzet');
// Ispiši string reprezentaciju URL-a
console.log(testURL.href);
// Ispiši mrežno ime (domen) URL-a
console.log(testURL.hostname);
// Ispiši port URL-a
console.log(testURL.port);
// Ispiši putanju do traženog fajla
console.log(testURL.pathname);
// Ispiši parametre pretrage u tekstualnoj formi
console.log(testURL.search);
// Ispiši parametre pretrage u formi niza
console.log(testURL.searchParams);
// Prođi kroz svaki parametar pretrage i ispiši njegovo ime i vrednost
testURL.searchParams.forEach((value, name) => {
    console.log(name, value);
});
```
Skripta `url_module2.js`:
```javascript
const url = require('url');
const testURL = new url.URL('http://primer.rs:5000/info/studenti.html?brind=10&status=budzet');
console.log(testURL.searchParams);
// Dodaj novi parametar pretrage
testURL.searchParams.append('prosek', 8.5);
console.log(testURL.searchParams);
// Izmeni vrednost postojećeg parametra
testURL.searchParams.set('status', 'samofinansiranje');
console.log(testURL.searchParams);
// Obrisi parametar pretrage
testURL.searchParams.delete('brind');
console.log(testURL.searchParams);
// Pretraži parametre po ključu
if (testURL.searchParams.has('status')) {
    console.log('Parametar "status" postoji');
}
// Ispiši ažurirani URL sa promenama
console.log(testURL.href);
```
---
# Modul `events`
Skripta `events_pr1.js`:
```javascript
const EventEmitter = require('events'); // Uvozimo EventEmitter klasu iz 'events' modula u Node.js
// Kreiramo klasu PageEmitter koja nasleđuje EventEmitter klasu
class PageEmitter extends EventEmitter {}
// Kreiramo instancu PageEmitter klase
const pageEmitter = new PageEmitter();
// Dodajemo slušača (listener) za 'pageLoad' događaj, koji prihvata podatke (data) kao argument
pageEmitter.on('pageLoad', (data) => {
  console.log('Stranica je učitana sa sledećim sadržajem: ', data);
});
// Emitujemo 'pageLoad' događaj sa različitim podacima
pageEmitter.emit('pageLoad', 'Naslovna stranica');
pageEmitter.emit('pageLoad', 'Kontakt stranica');
pageEmitter.emit('pageLoad', 'O nama stranica');
```
Skripta `events_podaci1.js`:
```javascript
const EventEmitter = require('events');
class MathEmitter extends EventEmitter {}
const mathEmitter = new MathEmitter();
mathEmitter.on('sum', (a, b) => {
  console.log(`${a}+${b}=${a + b}`);
});
mathEmitter.emit('sum', 15, 5);
mathEmitter.emit('sum', 10, 7);
```
skripta `events_podaci2.js`:
```javascript
import EventEmitter from 'events'; // Uvozimo klasu EventEmitter iz 'events' modula u Node.js
// Kreiramo klasu WebEmitter koja nasleđuje EventEmitter klasu
class WebEmitter extends EventEmitter {}
// Kreiramo instancu WebEmitter klase
const webEmitter = new WebEmitter();
// Dodajemo slušača (listener) za događaj 'userLogin' koji prihvata korisničko ime i vreme prijave kao argumente
webEmitter.on('userLogin', (username, time) => {
  console.log(`Korisnik ${username} se prijavio u ${time}.`);
});
// Dodajemo slušača za događaj 'pageVisit' koji prihvata korisničko ime i naziv stranice kao argumente
webEmitter.on('pageVisit', (username, page) => {
  console.log(`Korisnik ${username} je posetio stranicu ${page}.`);
});
// Dodajemo slušača za događaj 'error' koji prihvata poruku greške kao argument
webEmitter.on('error', (message) => {
  console.error(`Došlo je do greške: ${message}`);
});
// Emitujemo događaj 'userLogin' sa korisničkim imenom i vremenom prijave
webEmitter.emit('userLogin', 'marko', '10:00 AM');
webEmitter.emit('userLogin', 'jana', '10:05 AM');
// Emitujemo događaj 'pageVisit' sa korisničkim imenom i nazivom stranice
webEmitter.emit('pageVisit', 'marko', 'Naslovna');
webEmitter.emit('pageVisit', 'jana', 'Kontakt');
// Emitujemo događaj 'error' sa porukom greške
webEmitter.emit('error', 'Nevažeći token.');
```
 `setImmediate` 
```javascript
const EventEmitter = require('events');
// kreiranje emitera
class MathEmitter extends EventEmitter {}
const mathEmitter = new MathEmitter();
mathEmitter.on('sum', (a, b) => {
  setImmediate(() => {
    console.log(`${a}+${b}=${a + b}`);
  });
});
mathEmitter.emit('sum', 15, 5);
mathEmitter.emit('sum', 10, 7);
```
funkcija `once`.
```javascript
const EventEmitter = require('events'); // Uvozimo EventEmitter klasu iz 'events' modula u Node.js
// Kreiramo klasu PageEmitter koja nasleđuje EventEmitter klasu
class PageEmitter extends EventEmitter {}
// Kreiramo instancu PageEmitter klase
const pageEmitter = new PageEmitter();
// Dodajemo slušača koji SAMO JEDNOM prihvata podatke (data) kao argument
pageEmitter.once('pageLoad', (data) => {
  console.log('Stranica je učitana sa sledećim sadržajem: ', data);
});
// Emitujemo 'pageLoad' događaj sa različitim podacima
pageEmitter.emit('pageLoad', 'Naslovna stranica');
// Ovo ispod se neće izvršiti
pageEmitter.emit('pageLoad', 'Kontakt stranica');
pageEmitter.emit('pageLoad', 'O nama stranica');
```
`removeListener('pageLoad', printMessage)`
```javascript
const EventEmitter = require('events'); // Uvozimo EventEmitter klasu iz 'events' modula u Node.js
// Kreiramo klasu PageEmitter koja nasleđuje EventEmitter klasu
class PageEmitter extends EventEmitter {}
// Kreiramo instancu PageEmitter klase
const pageEmitter = new PageEmitter();
// Dajemo funkciji ime da bismo je uklonili iz osluskivaca
const printMessage = (data) => {
  console.log('Stranica je učitana sa sledećim sadržajem: ', data);
};
// Dodajemo slušača (listener) za 'pageLoad' događaj, koji prihvata podatke (data) kao argument
pageEmitter.on('pageLoad', printMessage);
// Emitujemo 'pageLoad' događaj sa različitim podacima
pageEmitter.emit('pageLoad', 'Naslovna stranica');
pageEmitter.emit('pageLoad', 'Kontakt stranica');
// Uklanjamo slušača događaja
pageEmitter.removeListener('pageLoad', printMessage);
// Ovo ispod se neće izvršiti
pageEmitter.emit('pageLoad', 'O nama stranica');
```
 **`pr4_events_karte`** 
# Modul `HTTP`
Skripta `pr1_server.mjs`:
```javascript
// Iz HTTP modula se uvozi funkcija za kreiranje HTTP servera
import { createServer } from 'http';
// Kreiramo HTTP server
const server = createServer((req, res) => {
  // Ovde pišemo posao koji server treba da obavi za svaki zahtev
});
// Server slusa na portu 5000
server.listen(5000, () => {
  // Ispisujemo poruku u konzolu kada se server pokrene
  console.log('Server je pokrenut i slusa na portu 5000!');
});
```
Skripta `pr2_server.mjs`:
```javascript
// Iz HTTP modula se uvozi funkcija za kreiranje HTTP servera
import { createServer } from 'http';
// Kreiramo HTTP server koji reaguje na dolazne zahteve (req) i odgovara (res)
const server = createServer((req, res) => {
  // Postavljamo zaglavlje odgovora sa statusnim kodom 200 (uspeh) i tipom sadržaja 'text/html'
  res.writeHead(200, {
    'Content-Type': 'text/html',
  });
  // Kreiramo promenljivu koja sadrži HTML kod za prikazivanje poruke
  const body = '<h1> Zdravo iz Node.js servera!</h1>';
  // Dodajemo funkcionalnost koja prikazuje trenutni datum i vreme
  const currentDate = new Date();
  const dateTime = `<p>Trenutni datum i vreme: ${currentDate.toLocaleString()}</p>`;
  // Upišemo telo odgovora koje uključuje HTML poruku i trenutni datum i vreme
  res.write(body + dateTime);
  // Zatvaramo odgovor
  res.end();
});
// Server slušajući zahteve na portu 5000, kada se pokrene ispisuje poruku u konzoli
server.listen(5000, () => {
  console.log('Server je pokrenut!');
});
```
`writeHead` 
```javascript
  res.status = 200;
  res.setHeader('Content-Type', 'text/html');
```
Skripta `pr3_server.mjs`:
```javascript
// Uvoz potrebnih funkcija iz odgovarajucih modula
import { createServer } from 'http'; // kreiranje servera
import { readFile } from 'fs'; // rad sa fajl sistemom
import { join } from 'path'; // rad sa putanjama fajlova
// Kreiranje HTTP servera
const server = http.createServer((req, res) => {
  // Definisanje putanje do index.html fajla
  const indexPath = path.join('public', 'index.html');
    // Čitanje sadržaja index.html fajla
  fs.readFile(indexPath, (err, content) => {
    // Provera da li je došlo do greške pri čitanju fajla
    if (err) {
      // Ako je došlo do greške, šaljemo 500 status kod i poruku o grešci
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.write('Došlo je do greške na serveru.');
      res.end();
      return;
    }
    // Ako nema greške, šaljemo sadržaj index.html fajla
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write(content);
    res.end();
  });
});
// Postavljanje servera da sluša na portu 5000
server.listen(5000, () => {
  console.log('Server je pokrenut na portu 5000!'); // Poruka za potvrdu da je server pokrenut
});
```
Datoteka `index.html`:
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>index.html</title>
  </head>
  <body>
    <h2>Zdravo svete, ja sam stranica poslata preko Node.js servera!</h2>
    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Node.js_logo.svg/1920px-Node.js_logo.svg.png" alt="HTTP response" width=50%> 
  </body>
</html>
```

```javascript
  const method = req.method;
  const userAgent = req.headers['user-agent'];
```
Skripte `pr4_server.js`:
```javascript
// Uvozimo neophodne module
import { createServer } from 'http';
import { readFile } from 'fs';
import { extname, join } from 'path';
// Kreiramo HTTP server
const server = createServer((req, res) => {
  // Deklarisanje promenljivih za fajl koji ćemo poslužiti i njegov tip sadržaja
  let contentFile;
  let contentType;
  // Dodeljujemo naziv fajla na osnovu URL zahteva
  contentFile = req.url;
  if (req.url == '/') {
    contentFile = 'index.html'; // Ako je URL root, poslužujemo 'index.html'
  }
  // Određujemo ekstenziju fajla
  const fileExtension = extname(contentFile);
  // Postavljamo tip sadržaja na osnovu ekstenzije fajla
  switch (fileExtension) {
    case '.js':
      contentType = 'text/javascript';
      break;
    case '.html':
      contentType = 'text/html';
      break;
    case '.json':
      contentType = 'application/json';
      break;
    case '.css':
      contentType = 'text/css';
      break;
    case '.jpg':
      contentType = 'image/jpg';
      break;
    default:
      contentType = 'text/html';
  }
  // Kreiramo punu putanju do sadržaja koji ćemo poslužiti
  const contentPath = join(__dirname, 'public', contentFile);
  // Čitamo sadržaj fajla i šaljemo odgovor klijentu
  readFile(contentPath, (err, content) => {
    if (err) {
      // Ako je došlo do greške, šaljemo 500 status kod i poruku o grešci
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.write('Došlo je do greške na serveru.');
      res.end();
      return;
    } else {
      // Ako je sve u redu, šaljemo sadržaj fajla
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf8');
    }
  });
});
// Pokrećemo server na portu 5000
server.listen(5000, () => {
  console.log('Server je pokrenut na portu 5000!');
});
```


Prvo proveravamo da li je putanja zahtevanog fajla '/' kako bi u oba slučaja zadavanja adresa `http://localhost:5000/` i `http://localhost:5000/index.html` isporučili sadržaj index.html stranice. Potom analiziramo ekstenziju zahtevanog fajla i u skladu sa njom pripremamo vrednost `Content-Type` odgovora.
Ostalo nam je još da dodamo proveru kojom bi u slučaju pristupa nepostojećim Veb stranicama prikazali `404.html` stranicu. Tu proveru možemo dodati u delu sa očitavanjem sadržaja fajla.
```javascript
if (err) {
      // Ako fajl ne postoji, šaljemo status 404
      if (err.code == 'ENOENT') {
        fs.readFile(path.join(__dirname, 'public', '404.html'), (err, content) => {
          res.writeHead(404, { 'Content-Type': 'text/html' });
          res.end(content, 'utf8');
        });
      } else {
        // U slučaju drugih grešaka, šaljemo status 500
       // ...
      }
    } else {
      // Ako je sve u redu, šaljemo sadržaj fajla
      // ...
    }
  });
```
Skripta `pr5_server.js`:
```javascript
// Uvozimo neophodne module
const http = require('http');
const fs = require('fs');
const path = require('path');
// Kreiramo HTTP server
const server = http.createServer((req, res) => {
  // Deklarisanje promenljivih za fajl koji ćemo poslužiti i njegov tip sadržaja
  let contentFile;
  let contentType;
  // Dodeljujemo naziv fajla na osnovu URL zahteva
  contentFile = req.url;
  if (req.url == '/') {
    contentFile = 'index.html'; // Ako je URL root, poslužujemo 'index.html'
  }
  // Određujemo ekstenziju fajla
  const fileExtension = path.extname(contentFile);
  // Postavljamo tip sadržaja na osnovu ekstenzije fajla
  switch (fileExtension) {
    case '.js':
      contentType = 'text/javascript';
      break;
    case '.html':
      contentType = 'text/html';
      break;
    case '.json':
      contentType = 'application/json';
      break;
    case '.css':
      contentType = 'text/css';
      break;
    case '.jpg':
      contentType = 'image/jpg';
      break;
    default:
      contentType = 'text/html';
  }
  // Kreiramo punu putanju do sadržaja koji ćemo poslužiti
  const contentPath = path.join(__dirname, 'public', contentFile);
  // Čitamo sadržaj fajla i šaljemo odgovor klijentu
  fs.readFile(contentPath, (err, content) => {
    if (err) {
      // Ako fajl ne postoji, šaljemo status 404
      if (err.code == 'ENOENT') {
        fs.readFile(path.join(__dirname, 'public', '404.html'), (err, content404) => {
          res.writeHead(404, { 'Content-Type': 'text/html' });
          res.end(content404, 'utf8');
        });
      } else {      
        // Ako je došlo do greške, šaljemo 500 status kod i poruku o grešci
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.write('Došlo je do greške na serveru.');
        res.end();
        return;
      }
    } else {
      // Ako je sve u redu, šaljemo sadržaj fajla
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf8');
    }
  });
});
// Pokrećemo server na portu 5000
server.listen(5000, () => {
  console.log('Server je pokrenut na portu 5000!');
});

```
Skripta `pr6_klijent.js`:
```javascript
import { request } from 'http';
// Konfiguracija opcija za HTTP zahtev
const options = {
    hostname: "localhost", // Domaćin servera
    port: 5000,            // Port servera
    path: "/about.html",   // Putanja do resursa
    method: "GET",         // HTTP metoda
    headers: {Accept: "text/html"} // Zaglavlja HTTP zahteva
};
// Kreiramo HTTP zahtev
const client = request(options, response => {
    // Prikazujemo statusni kod odgovora servera
    console.log("Statusni kod odgovora servera: ", response.statusCode);
    // Dodajemo funkcionalnost za prikaz sadržaja odgovora
    response.setEncoding('utf8'); // Postavljamo kodiranje odgovora na UTF-8
    response.on('data', data => {
        console.log('Telo odgovora: ', data); // Prikazujemo delove tela odgovora
    });
});
// Obrada grešaka
client.on('error', error => {
    console.log('Greška: ', error); // Prikazujemo grešku
});
// Zatvaramo zahtev
client.end();
```