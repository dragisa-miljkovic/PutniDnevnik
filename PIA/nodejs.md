# Node.js

* ##### **NAPOMENA: Primeri vezani za ovaj modul se nalaze u direktorijumu `pr1_uvod_os_path`**


Pokretanjem komande `node` u terminalu aktivira se interaktivni mod u kojem se mogu kucati JavaScript kodovi:

```node
  Welcome to Node.js v20.12.0.      
  Type ".help" for more information.
  >1+3
  3
  >const poruka = 'Zdravo svima!';
  undefined
  >poruka
  'Zdravo svima!'
  >.exit
```

Naredbom `.exit` se izlazi iz interaktivnog moda Node.js okruženja. Moguće je izaći i dvostrukim pritiskom tastera `CTL+c`.
Node.js se češće koristi tako što se prosledi putanja do fajla u kojem se nalazi JavaScript kod i, eventualno, argumenti neophodni za njegovo izvršavanje. Napravite datoteku `pr1_hello_world.js` sa sledećim sadržajem:

```javascript
  // argv[0] je `node`, argv[1] je `ime_skripte`
  const ime = process.argv[2];
  const poruka = `Pozdrav, ${ime}!`;
  console.log(poruka);
```

U terminalu pozovite naredbu:

```
  node pr1_hello_world.js svima
```

ispisuje poruka `Pozdrav svima!`. Navođenje ekstenzije `.js` na nivou JavaScript fajlova nije obavezno pa bi komanda ```node pr1_hello_world svima``` dala isti rezultat. 

Node.js objekat  `process` referiše na proces koji izvršava sam kod. Njegovo svojstvo `argv` predstavlja niz svih argumenata koji se prosleđuju programu. 
Objekat `process` ima polja `stdin`, `stdout` i `stderr` za pristup tokovima za čitanje, pisanje i izlaz za greške. Funkcija `console.log` predstavlja drugo ime za funkciju `process.stdout.write`.


## Alat npm

Uz okruženje Node.js dolazi i alat `npm` (akronim od *Node Package Manager*) koji omogućava rukovanje paketima nephodnim za razvoj aplikacija. 
Komandom `npm init` se tekući direktorijum inicijalizuje za rad. Biće kreiran i `package.json` fajl u kojem se kroz seriju interakcija mogu uneti ime projekta (paketa), njegova verzija, opis, ime početnog fajla projekta (podrazumevano `index.js`), adresa GitHub repozitorijuma za koji se projekat veže, ključne reči, ime autora i licenca. Sve ove informacije se čuvaju u JSON formatu. Primer inicijalne verzije `package.json` fajla možete videti u nastavku.

```json
  {
    "name": "demo-projekat",
    "version": "1.0.0",
    "description": "Node.js demo projekat",
    "main": "index.js",
    "scripts": {
      "test": "echo \"Error: no test specified\" && exit 1"
    },
    "author": "ftnkm ri",
    "license": "ISC"
  }
```

Ukoliko želite da preskočite korake zadavanja ovih parametara, dodajte '-y' na kraju naredbe, tj. `npm init -y`.
Komandom `npm install ime-paketa` vrši se instaliranje paketa navedenog imena. Nakon instalacije prvog paketa u radnom direktorijumu će se automatski kreirati direktorijum `node_modules` u kojem će se naći kod instaliranog paketa. Takođe, automatski će se ažurirati i `package.json` fajl informacijama o instaliranom paketu. Biće dodata sekcija sa imenom `dependences` u kojoj će biti navedeno ime instaliranog paketa i njegova verzija u formatu koji prati semantičko verzionisanje. 

Pošto se zavisnosti na nivou Node.js projekata čuvaju rekurzivno, nakon inicijalne instalacije primetićemo da se kreirao i `package-lock.json` fajl koji čuva informacije o instaliranom paketu, ali i o svim paketima od kojih on zavisi. Kodovi ovih projekata će se naći i u `node_modules` direktorijumu. Sve instalacije na nivou jednog projekta su lokalnog karaktera. Ukoliko se prilikom instalacije navede komanda `npm install -g ime-paketa` sa opcijom `-g` paket će biti instaliran globalno i biće dostupan svim projektima iz bilo kog dela sistema.

Glavna prednost ovake organizacije projekata je u tome što je za pokretanje projekta na drugoj mašini dovoljno podeliti kod i `package.json` datoteku. Komandom `npm install` će se instalirati svi paketi navedeni u `package.json` datoteci i kreirati celokupno okruženje za rad. Zato se, po pravilu, direktorijum `node_modules` nikada ne deli.

Uobičajeni način programiranja je ikrementalan i podrazumava postepeno dodavanja funkcionalnosti i njihovo testiranje. To znači da nakon svake izmene polaznog JavaScript fajla, recimo index.js fajla, moramo izvršiti komandu `node index.js`. Ovaj postupak treba ponoviti nakon svake izmene, bilo male bilo velike, i najčešće podrazumeva prelazak iz editora u konzolu, prekidanje aktivnog procesa i pokretanje novog. Ovi koraci se mogu automatizovati korišćenjem `nodemon` alata. Dovoljno je nakon instalacije JavaScipt kod izvrišiti komandom `nodemon index.js` i nadalje dinamički pratiti izlaze programa. Komandom `control-C` se može prekinu izvršavanje `nodemon` alata.

---

# Moduli

Node.js u radu sa modulima koristi CommonJS konvencije, međutim, od verzije 12 i nadalje, Node.js podržava i modernije ES module, a to je pristup koji se preporučuje za korišćenje u razvoju modernog JavaScript-a. ES moduli omogućavaju korišćenje `import` i `export` sintakse, što je standardizovani način uvoza i izvoza modula u JavaScript-u.

#### CommonJS Moduli

Node.js koristi CommonJS konvencije za rad sa modulima. Moduli se učitavaju pomoću `require` funkcije. Postoji mala sintaksna razlika između učitavanja ugrađenih modula i korisnički-definisanih modula.
* Ugrađeni moduli: Ugrađeni moduli su deo Node.js runtime okruženja. Da bismo ih učitali, koristimo samo ime modula.
```javascript
    const http = require('http'); // Učitavanje ugrađenog 'http' modula
```

* Korisnički-definisani moduli: Kada učitavamo korisnički-definisane module, koristimo referentnu putanju do fajla koji sadrži modul.
```javascript
    const logger = require('../public/logger.js'); // Učitavanje korisnički-definisanog modula sa putanjom
```


#### ES Moduli

Sa podrškom za ES module u Node.js, možemo koristiti `import` i `export` sintaksu. Da bi se koristili ES module, fajlovi obično moraju imati ekstenziju `.mjs` ili **biti u projektu koji ima "type": "module" u package.json fajlu**.

##### Uvoz ES modula
*    Ugrađeni moduli: ES moduli se mogu uvoziti koristeći import ključnu reč i ime modula.
```javascript
  import http from 'http'; // Uvoz ugrađenog 'http' modula
```

* Korisnički-definisani moduli: Kada uvozimo korisnički-definisane module, koristimo referentnu putanju do modula. Važno je napomenuti da uvek moramo koristiti ekstenziju fajla.
```javascript
    import logger from '../public/logger.js'; // Uvoz korisnički-definisanog modula sa putanjom
```

##### Izvoz ES modula
* *Imenovani* *export*: Možemo izvoziti više entiteta iz modula koristeći `export` ključnu reč.
```javascript
  export function log(message) {
    console.log(message);
  }
  export const LEVEL = 'debug';
```

* *Default export*: Možemo izvoziti jedan podrazumevani entitet iz modula koristeći `export default`.
```javascript
    export default function log(message) {
      console.log(message);
    }
```

---

Svaki Node.js fajl je jedan zaseban modul pa sve promenljive i sve funkcije koje se u njemu nalaze imaju opseg važenja samog fajla. Globalni objekat Node.js okruženja koji se zove `global` (ekvialent `window` objekta u Web pregledačima) je ipak stavljen na raspolaganje i sve promenljive koje se direktno čuvaju na nivou ovog objekta su globalno vidljive. U praksi je preporučljivije da se deljenja svojstava na nivou modula realizuje preko `export` mehanizma.
Preko parametara `__filename` i `__dirname` modul raspolaže informacijama o svom imenu i fizičkoj putanji što omogućava lakše lociranje i rad sa fajl sistemom. Mi ćemo se nadalje oslanjati na dostupnost ovih informacija.

---

# Ugrađeni moduli

Node.js raspolaže kolekcijom ugrađenih modula koji olakšavaju česte zadatke. 

# Modul `path`

Manipulacije nad putanjama su podržane modulom koji se zove `path`. Omogućava jednostavno izdvajanje imena fajlova, roditeljskih direktorijuma, ekstenzije  i slično. Pogledajmo kako možemo izdvojiti navedene informacije za putanju `tmp/test.txt`. Skripta `path_modul.js`:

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

Funkcija `parse` kreira objekat sa svojstvima `root`, `dir`, `base`, `ext` i `name` koja opisuju prosleđenu putanju.
Na nivou modula postoji funkcija `join` koja na osnovu prosleđenih parčića kreira odgovarajuću putanju. Na primer, putanju do fajla sa imenom learning_js.txt koji se nalazi u poddirektorijumu sa imenom programming :
```javascript
  const learningJSPath = path.join(parent, 'programming', 'learning_js.txt');
  console.log(learningJSPath);
```
Separator u putanji će biti prilagođen operativnom sistemu.

---

# Modul `os`

Modul `os` omogućava očitavanje informacije o sistemu na kojem se izvršava Node.js kod. Zahvaljujući raspoloživim funkcijama možemo izdvojiti ime operativnog sistema, kapacitet RAM memorije, količinu slobodne RAM memorije, informacije o procesoru, itd. Primer `os_modul.js`:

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


---

# Modul `fs`

* ##### **NAPOMENA: Primeri vezani za ovaj modul se nalaze u direktorijumu `pr2_fs_url`**

Funkcije za rad sa fajl sistemom dostupne su preko modula sa imenom `fs`. Omogućava kreiranje fajlova i direktorijuma, promenu svojstva postojećih, čitanje i izmenu  sadržaja ili brisanje. 
Za većinu ovih funkcija postoje dve forme, sinhrona i asinhrona. Sinhrone verzije funkcija imaju sufiks `Sync` u nazivu. One su po svojoj prirodi blokirajuće pa ih pažljivo treba koristiti. Takođe, dobra praksa je ne kombinovati sinhrone i asinhrone pristupe na nivou istih funkcija.
Sledeći primer ilustruje asinhrono čitanje sadržaja fajla sa imenom *test.txt* koji postoji u direktorijumu `tmp`. Skripta `fs_modul1.js`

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

Funkcija `readFile` očekuje ime fajla za čitanje, ime enkodiranja i funkciju sa povratnim pozivom koja će se izvršiti nakon čitanja sadržaja. Ova funkcija kao prvi argument ima objekat `err` tipa `Error` koji predstavlja grešku. Ukoliko je čitanje uspešno izvršeno, vrednost `err` objekta će biti `null`. U suprotnom, `err` objekat će sadržati sve neophodne informacije o grešci. Drugi argument funkcije je takozvani `data` objekat koji predstavlja, u slučaju uspešnog čitanja, pročitane podatke. U napisanoj funkciji zato prvo proveravamo uspešnost čitanja, a potom ispisujemo podatke.

Ukoliko datoteka `test.txt` ne postoji (ili ako nismo dobro naveli putanju), prijaviće nam se greška sa opisom `[Error: ENOENT: no such file or directory, open 'node_intro.txt']`. Nju je moguće generisati na osnovu koda greške i podataka koji su raspoloživi na nivou `err` objekta. U radu ćemo zbog čitljivosti programa pratiti imena grešaka pridružena odgovarajućim kodovima. Njih ćemo očitavati preko `err.code` svojstva, a biće nam zanimljive sledeće vrednosti:
- `ENOENT` sa značenjem '*No such file or directory*'
- `EACCES` sa značenjem '*Permission denied*'
- `EEXIST` sa značenjem '*File exists*'
- `EISDIR` sa značenjem '*Is a directory*'

Standardni `try-catch` mehanizam **ne može** koristiti za obradu prijavljenih grešaka u asinhronim pozivima iz prostog razloga što će u trenutku izvršenja funkcije sa povratnim pozivom polazni kod već biti izvršen.
Ovaj pristup prijavljivanja grešaka karakteriše sve asinhrone funkcije i predstavlja takozvani "prvo greška" obrazac (engl. *error-first callback pattern*).

---

Ukoliko se ne navede kodna shema sadržaja prilikom čitanja, sadržaj se ne tretira kao tekst već kao binarni bafer. Za predstavljanje bafera se koristi objekat `Buffer`, struktura nalik nizu koja sadrži numeričke reprezentacije sadržaja dužine 8 bita. Tako će sledeći kod ispisati broj bajtova sadržaja (16), kao i kod prvog pročitanog bajta (broj 78 koji odgovara ASCII kodu početnog slova N). 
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

#### Upisivanje 

Pogledajmo sada kako možemo kreirati fajl sa imenom *node_description.txt* i u njemu upisati poruku "Node.js je super!".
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
Funkcija `writeFile` kao prvi argument očekuje ime fajla nad kojim se vrši upis, zatim sadržaj koji se upisuje i funkciju sa povratnim pozivom koju treba izvršiti posle upisa. Opciono, nakon sadržaja koji je tekstualnog tipa se može navesti enkodiranje sadržaja, podrazumevano je **UTF-8**.

---

# Modul `url`

Modul `url` omogućava parsiranje i analiziranje URL adresa. Sledeći primer ilustruje kako pomoću odgovarajućih svojstava možemo izdvojiti mrežno ime, port, putanju i parametre pretrage za zadatu adresu.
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

Vidi se da se parametri pretrage mogu izdvojiti u formi stringa, svojstvom `search`, ili u formi niza, svojstvom `searchParams`. Drugi pristup omogućava lakšu manipulaciju, a na nivou modula postoje i funkcije za efikasno pretraživanje niza parametara po ključevima i vrednostima i njegovo dopunjavanje, menjanje i brisanje.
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

* ##### **NAPOMENA: Primeri vezani za ovaj modul se nalaze u direktorijumima `pr3_events` i `pr4_events_karte`**

Node.js je zasnovan na događajima, ovaj modul je zato veoma važan u razvoju Node.js aplikacija. Dozvoljava kreiranje objekata emitera koji imaju mogućnost emitovanja događaja. Glavne karakterizacije događaja su imena i podaci. Ove događaje dalje mogu da prate objekti osluškivači i da reaguju na njih (ove akcije su obično opisane funkcijama nad podacima koje emiteri generišu).

Sledeći primer ilustruje kreiranje emitera i osluškivača.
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

Emiteri se kreiraju proširivanjem klase `EventEmitter` i predstavljaju njene instance. Oni funkcijom `emit` dalje objavljuju imenovane događaje uz podatke koji ih opciono prate. Funkcijom `on` se vrši registrovanje osluškivača za događaje emitera. 

Pogledajte i složenije primere:
* `events_pr2.js`
* `events_pr3.js`

U opštem slučaju podaci koji emiteri emituju mogu biti i objekti i nizovi vrednosti. U tom slučaju, potrebno je usaglasiti potpise funkcija osluškivača. Sledeći primer ilustruje sabiranje brojeva pomoću emitera i osluškivača.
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

Malo složeniji primer, skripta `events_podaci2.js`:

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


Napomenuli smo da se funkcijom `on` vrši registrovanje osluškivača za navedeni imenovani događaj. Nakon što se događaj desi, svi registrovani osluškivači se izvršavaju sinhrono i to redosledom kojim su i navedeni. Ovo treba da predupredi logičke greške i utrkivanje događaja. Ukoliko je ipak potrebno anishrono ponašanje ovakvih funkcija, može se navesti omotač sa imenom `setImmediate` oko tela funkcije. Sledeći primer ilustruje takvo ponašanje:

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
Zbog asinhrone prirode registrovanih funkcija, mogući su ispisi 20, 17 i 17, 20.

Ukoliko je potrebno na neki događaj odreagovati najviše jednom, umesto funkcije `on` za prijavljivanje se može iskoristiti funkcija `once`.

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

Sada će biti ispisana samo poruka "*Stranica je učitana sa sledećim sadržajem: Naslovna stranica*".

Brisanje osluškivača moguće je funkcijama `removeListener` ili `removeAllListener`. Ako u prethodnom primeru anonimnu funkciju sa povratnim pozivom zamenimo ekvivalentnom imenovanom funkcijom `printMessage` i obrišemo osluškivač pozivom `removeListener('pageLoad', printMessage)` biće ispisane samo prve dve poruke.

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

**Napomena**:
Ukoliko je osluškivače potrebno samo privremeno suspendovati može se koristiti funkcija `off`.

#### Primer projekta: prodaja karata

U direktorijumu **`pr4_events_karte`** su smeštene datoteke vezane za projekat koji implementira sistem za upravljanje prodajom karata koristeći Node.js i `EventEmitter` modul. Ključna komponenta projekta je klasa `TicketManager`, koja omogućava korisnicima kupovinu karata, proveru trenutnog stanja dostupnih karata, kao i dodavanje novih karata u ponudu. Događaji poput kupovine (`kupiKartu`) i grešaka (`error`) se emituju kako bi se obradile različite situacije, kao što su uspešna kupovina karte ili pokušaj kupovine kada nema više dostupnih karata.
Projekat takođe uključuje `EmailService` i `DatabaseService` klase. `EmailService` simulira slanje email obaveštenja korisnicima nakon kupovine karata, dok `DatabaseService` čuva informacije o kupovini u bazi podataka. Ovi servisi rade zajedno sa `TicketManager` klasom kako bi pružili potpunu funkcionalnost sistema za upravljanje prodajom karata. 


---

# Modul `HTTP`

* ##### **NAPOMENA: Primeri vezani za ovaj modul se nalaze u direktorijumu `pr5_http`**


Modul `http` omogućava obradu i generisanje HTTP zahteva. Kako je primarna funkcija Veb servera prijem HTTP zahteva, njihova obrada, pokretanje očekivanih radnji i generisanje rezultata u formi HTTP odgovora, kroz funkcionalnosti ovog modula proći će se praktično kroz implementaciju jednog Node.js Veb servera. Veb server koji će biti implementiran će biti u stanju da na zahtev klijenta isporuči stranice index.html i about.html. Svaki resurs koji se koristi u kreiranju Veb stranica (npr. CSS, slike, skripte) generiše po jedan HTTP zahtev ka serveru. Zato ćemo podržati i isporučivanje ovakvih vrsta fajlova. U slučaju kada se zahteva stranica koja ne postoji, preusmerićemo korisnika na `404.html` stranicu.

Za kreiranje Veb servera se može koristiti funkcija `createServer`. Njen argument je funkcija sa povratnim pozivom nad argumentima koji predstavljaju pristigli HTTP zahtev i delimično konfigurisani HTTP odgovor. Po pravilu serveri su javni tj. operišu na poznatim adresama i portovima. Naš server će biti dostupan na adresi `localhost` i portu `5000.` Ovo podešavanje će omogućiti funkcija `listen` čijim izvršavanjem se server aktivira. Svaki put kada HTTP zahtev stigne do Veb servera, izvršiće se funkcija sa povratnim pozivom zadata kao argument `createServer` funkcije.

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


Ukoliko prethodni kod sačuvamo u datoteci `pr1_server.js`, izvršavanje komande `nodemon pr1_server.js` će omogućiti da se prate dalje aktivnosti u Veb pregledaču na adresi `http://localhost:5000/`. (Ukoliko nije već instaliran, instalirati `nodemon` preko `npm install -g nodemon`).

HTTP odgovor predstavlja se klasom `ServerResponse`. Metode i svojstva na nivou ove klase omogućavaju podešavanje statusa odgovora, konfigurisanje polja zaglavlja i navođenja samog tela odgovora. Vrednosti statusnog koda i sama zaglavlja treba da budu usaglašena sa HTTP protokolom, dok telo odgovora treba da bude na nivo tehnologija koje pregledači mogu da prikažu. Sledeći fragment koda postavlja u odgovoru statusni kod `200`, zaglavlje `Content-Type: text/html` i telo odgovora (poruku i trenutno vreme).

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

Funkcija `writeHead` očekuje statusni kod i objekat sa vrednostima polja zaglavlja. Isti zadatak se mogao postići kombinovanjem sledećih naredbi kojima se podešavaju pojedinačne vrednosti.

```javascript
  res.status = 200;
  res.setHeader('Content-Type', 'text/html');
```

Funkcijom `write` se ispisuje telo odgovora. Ispisivanje se može uraditi jednom ili kroz nekoliko manjih poziva ove funkcije. Sadržaje koji se ispisuju treba birati i formatirati tako da ih klijenti mogu interpretirati. To će za najčešće biti tekstualni sadržaji u HTML ili JSON formatu ili binarne reprezentacije multimedija. Podrazumevana kodna šema sadržaja je UTF-8, ali se ona može promeniti navođenjem opcionog `encoding` parametra.

Funkcijom `end` se završava slanje odgovora. Opciono joj se kao argument može zadati funkcija sa povratnim pozivom (*callback*) koju treba izvršiti nakon slanja odgovora. Treba imati na umu da ukoliko se ovaj poziv izostavi - odgovor neće biti poslat.

Uobičajeno je da se HTML stranice koje se isporučuju klijentima čuvaju u `public` direktorijumu Veb servera. U ovom direktorijumu se mogu naći i poddirektorijumi sa imenima `assets`, `images`, `css` ili `js` u kojima se grupišu resursi potrebni za kreiranje Veb aplikacije.

U direktorijumu `public` su smeštene stranice koje će biti isporučivane korisnicima na njihov zahtev. Sledećim kodom se dohvata stranica sa imenom `index.html` direktorijuma `public` i šalje korisniku.
Praksa je da se sve greške koje nastanu na serveru proprate odgovorima sa statusnim kodovima čije su vrednosti od `500` pa naviše. Tako umesto ispaljivanja izuzetka, možemo generisati HTTP odgovor sa kodom `500` i odgovarajućom statusnom porukom.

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

Prethodni kod kombinuje znanja vezana za rad sa fajl sistemom i samo generisanje HTTP odgovora. Na osnovu putanje tekućeg direktorijuma evaluiramo putanju zahtevanog fajla, a zatim navodimo fragment koda kojim se generiše HTTP odgovor. Sam sadržaj index.html stranice je krajnje jednostavan.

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

Funkcionalnost servera da šalje HTTP odgovor 500 kod neuspešnih zahteva se može proveriti izmenom putanje (u kodu) tako da vodi do pogrešnog fajla. Pritisniti dugme `F12` na tastaturi da se otvore alati za developere, a potom u jezičku *Networks* i u sekciji *Headers* uočiti da je stigao HTTP kod 500 i njemu pridružena poruka.
Na sličan način se može proveriti i HTTP odgovor kod uspešnog zahteva.

Jasno je da na se ovaj način može isporučiti bilo koja stranica klijentu. Ostaje da se sazna koju tačno stranicu klijent želi da učita i kako mogu da se prilagode zaglavlja odgovora zahtevanim sadržajima. To će se postići analizom HTTP zahteva klijenata.
HTTP zahtev klijenta se u Node.js okruženju predstavlja klasom `ClientRequest`. Svojstva i metode ove klase omogućavaju očitavanje podataka zahteva. Tako se, na primer, iz zahteva `req` koji stiže do Veb servera svojstvom `method` može pročitati metoda (najčešće **GET, PUT, POST i DELETE**), a preko svojstva `headers` vrednosti polja zaglavlja. Često se očitava polje `user-agent` na osnovu kojeg se za različite operativne sisteme i korisničke agente isporučuju optimizovani sadržaji. 

```javascript
  const method = req.method;
  const userAgent = req.headers['user-agent'];
```

Putanja zahtevanog fajla se može očitati preko svojstva `url`. Na primer, za zahtev `http://localhost:5000/public/css/style.css` ovo svojstvo će imati vrednost `/public/css/style.css` tj. biće uzet u obzir ceo sadržaj nakon mrežnog imena i porta.

U kodu koji sledi se u zavisnosti od zahtevanog fajla pripremaju putanje stranica za isporučivanje i propratne informacije o tipu.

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

Ukoliko zahtevana stranica fizički ne postoji, učitaće se sadržaj stranice 404.html i isporučiti kao odgovor. Prilikom provere ispitivali smo vrednost pomenutog `code` svojstva objekta greške. 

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

U dosadašnjoj priči ulogu Veb klijenta je igrao Veb pregledač. Zadavanjem odgovarajućih Veb adresa tj. URL-ova generisani su HTTP zahtevi od strane pregledača ka serveru. U okruženju Node.js moguće je direktno implementirati i Veb klijente. Sledeći primer ilustruje kako se to može uraditi. 
NAPOMENA: Nemojte prekidati izvršavanje skripte u terminalu u kome ste pokrenuli server, već otvorite drugi terminal na računaru i okviru njega pozovite skriptu.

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

Preko objekta `options` zadaju se parametri zahteva: mrežno ime servera, putanja traženog fajla, metod i odgovarajuća polja zaglavlja. Funkcijom `request` se šalje zahtev serveru. Drugi argument ove funkcije je funkcija sa povratnim pozivom koja će se izvršiti nakon što odgovor sa servera pristigne.  Rezultat funkcije je tok podataka koji ostaje otvoren sve dok se esplicitno ne pozove funkcija `end`. Ovaj tok podataka mora da osluškuje moguće greške tj. događaje sa imenom `error` pa je zbog toga pozivom funkcije `on` ovo i realizovano. Ukoliko se ovaj fragment izostavi, prijavljivaće se greška "*Unhelded 'error' event*".  


