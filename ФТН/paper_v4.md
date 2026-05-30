

## Adaptive Feedback for Object-Oriented Programming Education: A Web-Based Tutor Combining Rule-Based and AI-Generated Hints 


**Apstrakt** - Objektno-orijentisano programiranje predstavlja važan deo obrazovanja u oblasti računarstva, ali njegovo usvajanje često nije jednostavno za studente početnike. Posebne poteškoće javljaju se u razumevanju koncepata kao što su enkapsulacija, nasleđivanje, polimorfizam, kao i u pravilnom definisanju klasa, metoda i interfejsa. U radu je prikazan veb-bazirani tutorski alat za učenje objektno-orijentisanog programiranja koji kombinuje rule-based hintove i kontrolisane AI-generisane sugestije.

Alat koristi skrivene testove i stabilne kodove grešaka radi prepoznavanja tipičnih problema u studentskim rešenjima. Na osnovu vrste greške i broja pokušaja, studentima se daje postepena i prilagođena povratna informacija, dok se AI modul uključuje samo u slučaju ponovljenih neuspešnih pokušaja, kao dodatna podrška. Na taj način student zadržava aktivnu ulogu u procesu rešavanja zadatka, bez dobijanja gotovih rešenja.

Evaluacija je sprovedena analizom 808 pokušaja rešavanja zadataka, kao i anketom studenata koji su koristili alat tokom praktične nastave. Rezultati pokazuju da studenti najčešće imaju poteškoće u fazi kompajliranja i usklađivanja sa zadatim API-jem, dok nakon uspešnog kompajliranja u velikom broju slučajeva dolaze do ispravnog rešenja. Anketni rezultati ukazuju na pozitivne stavove studenata prema korisnosti hintova i dodatne AI podrške.

Rezultati istraživanja sugerišu da ovakav hibridni model povratne informacije može doprineti boljem razumevanju OOP koncepata, smanjenju frustracije kod studenata i unapređenju nastave programiranja.


## 1. Uvod 

Objektno-orijentisano programiranje (OOP) predstavlja jednu od temeljnih paradigmi savremenog razvoja softvera i čini centralni deo nastavnih planova i programa na osnovnim studijama računarstva i informacionih tehnologija. Uprkos širokoj primeni u industriji, učenje osnovnih OOP koncepata, kao što su enkapsulacija, apstrakcija, nasleđivanje, polimorfizam i interfejsi, i dalje predstavlja značajan izazov za studente početnike. Za razliku od proceduralnog programiranja, OOP zahteva istovremeno razumevanje strukture programa, međusobne interakcije objekata i dinamičkog ponašanja sistema tokom izvršavanja, što dovodi do povećanog kognitivnog opterećenja u ranim fazama učenja (Caspersen & Kölling, 2006).

Brojna istraživanja u oblasti obrazovanja u računarstvu ukazuju na to da se studenti početnici suočavaju sa ponavljajućim i predvidivim problemima prilikom savladavanja OOP-a. Na sintaksnom nivou, česte su kompajlerske greške, kao i problemi sa pravilnim definisanjem klasa, konstruktora i metoda (Jadud, 2005). Analize ponašanja studenata pokazuju da mnogi ostaju zarobljeni u ciklusima ponovljenih grešaka, bez jasnog razumevanja njihovog uzroka. Na semantičkom nivou, studenti često pogrešno definišu API potpise, ne razumeju ulogu pristupnih modifikatora ili imaju teškoće u pravilnom modelovanju odgovornosti klasa (Mannock, 2006; Jadud, 2005).

Posebno izražen problem u učenju OOP-a predstavlja nerazumevanje dinamičkog vezivanja i polimorfizma. Umesto da se oslone na mehanizme koje objektno-orijentisana paradigma nudi, studenti često pokušavaju da razlikuju ponašanje objekata pomoću uslovnih naredbi ili operatora instanceof, čime narušavaju osnovne principe dizajna (Caspersen & Kölling, 2006). Ovakvi obrasci ponašanja dovode do pojave anti-patterna karakterističnih za početnike, kao što su grananje logike na osnovu konkretnog tipa objekta ili simuliranje polimorfizma pomoću if/else struktura. Iako ovakva rešenja mogu funkcionisati na nivou izvršavanja, ona prikrivaju suštinske OOP koncepte i otežavaju kasniji prelazak na složenije softverske arhitekture (Mannock, 2006; Jadud, 2005).

U savremenoj nastavi programiranja široko se koriste različiti online sudijski i tutorski sistemi koji studentima omogućavaju automatsku proveru rešenja. Međutim, većina ovih sistema pruža isključivo binarni povratni odgovor u vidu prolaska ili pada testova, bez detaljnog pedagoškog objašnjenja grešaka. Takav pristup ograničava mogućnost učenja iz grešaka i često podstiče strategije pokušaja i greške, umesto promišljenog razumevanja problema i konceptualnog učenja (Liu et al., 2019). Iako su inteligentni tutorski sistemi (ITS) pokazali potencijal za adaptivnu podršku učenju, njihova primena u kontekstu OOP-a i dalje je ograničena i često zahteva složene modele i autorstvo (Aleven et al., 2006, Aleven et al., 2016).

Međutim, postojeća rešenja retko integrišu formalnu, stabilnu kategorizaciju grešaka sa pedagoški strukturiranom i adaptivnom povratnom informacijom, posebno u kontekstu kontrolisane upotrebe veštačke inteligencije.

Sa razvojem veštačke inteligencije i velikih jezičkih modela (LLM), otvorene su nove mogućnosti za unapređenje povratne informacije u nastavi programiranja. Recentna istraživanja ukazuju da AI sistemi mogu generisati kontekstualne sugestije i objašnjenja prilagođena konkretnim greškama u kodu (Pankiewicz et al., 2023; Jacobs & Jaschke, 2024). Međutim, nekontrolisana upotreba ovih tehnologija nosi i značajne rizike, uključujući davanje gotovih rešenja, narušavanje akademskog integriteta i razvoj zavisnosti studenata od automatizovane pomoći, što može negativno uticati na dugoročno usvajanje znanja (Alanazi et al., 2025; Lepp & Kaimre, 2025).

Cilj ovog rada je da predstavi i evaluira web-bazirani tutorski sistem za učenje objektno-orijentisanog programiranja koji kombinuje determinističke, rule-based pedagoške hintove sa pažljivo kontrolisanim AI-generisanim sugestijama. Predloženi sistem koristi formalne testove i stabilne kodove grešaka kako bi precizno identifikovao tipične greške u razumevanju OOP-a, dok se AI modul aktivira samo u ograničenim uslovima i služi kao dodatni sloj podrške, a ne kao zamena za samostalno rešavanje problema. Na taj način, sistem ima za cilj da unapredi razumevanje ključnih OOP koncepata, uz očuvanje pedagoških principa, akademske odgovornosti i aktivne uloge studenta u procesu učenja.

Predloženi sistem se razlikuje od postojećih rešenja po tome što (i) koristi stabilne, semantički značajne kodove grešaka za preciznu identifikaciju tipičnih grešaka, (ii) kombinuje determinističke, rule-based pedagoške hintove sa pažljivo ograničenim AI-generisanim sugestijama, (iii) primenjuje attempt-based model povratne informacije koji se adaptira ponašanju studenta tokom rada, i (iv) eksplicitno sprečava davanje gotovih rešenja, čime se čuva aktivna uloga studenta i pedagoški integritet procesa učenja.

U skladu sa navedenim ciljevima, ovaj rad daje sledeće doprinose:

- Strukturirani model povratnih informacija za učenje objektno-orijentisanog programiranja, zasnovan na stabilnim semantičkim kategorijama grešaka i progresivnim hintovima.

- Hibridnu arhitekturu koja razdvaja determinističku evaluaciju od kontrolisane povratne informacije zasnovane na veštačkoj inteligenciji.

- Mehanizam hintova zasnovan na pokušajima, koji prilagođava povratnu informaciju na osnovu istorije interakcija studenata.

- Modularni okvir za kreiranje zadataka, koji omogućava nastavnicima da definišu zadatke, testove, tipove grešaka i hintove.

- Eksplorativnu empirijsku studiju interakcija studenata i procene percipirane korisnosti sistema.

## 2. Related Work

Istraživanja iz oblasti obrazovanja u računarstvu već decenijama ukazuju na to da je učenje objektno-orijentisanog programiranja (OOP) posebno zahtevno za početnike. Brojni radovi analiziraju tipične greške studenata, njihove misaone modele i obrasce ponašanja prilikom programiranja, dok drugi predlažu različite alate i tutorska okruženja sa ciljem da se ovi problemi ublaže. U nastavku je dat pregled najrelevantnijih pristupa, sa posebnim fokusom na alate za učenje OOP-a, automatsku evaluaciju i povratnu informaciju, kao i novije pokušaje integracije veštačke inteligencije u proces učenja programiranja.

### 2.1 Problemi početnika u učenju OOP-a

Klasični radovi u oblasti nastave programiranja dosledno pokazuju da početnici imaju teškoće koje prevazilaze puku sintaksu jezika. Jadud (2005) analizira ponašanje studenata prilikom kompajliranja Java programa i pokazuje da se veliki broj studenata zaglavljuje u ponavljanju istih kompajlerskih grešaka, bez stvarnog razumevanja uzroka problema. Slične nalaze iznose Caspersen i Kölling (2006), koji opisuju proces razmišljanja početnika prilikom objektno-orijentisanog programiranja i ukazuju na nesklad između konceptualnog modela OOP-a i načina na koji studenti pristupaju rešavanju problema.

Analiza grešaka u OOP kontekstu dodatno je produbljena kroz radove koji koriste logove studentskih aktivnosti. Mannock (2006) pokazuju da greške početnika često prate predvidive „putanje“, što ukazuje na postojanje tipičnih nerazumevanja, naročito u vezi sa enkapsulacijom, nasleđivanjem i polimorfizmom. Ovi nalazi predstavljaju snažan argument za sisteme koji mogu da prepoznaju obrasce grešaka i pruže ciljani, pedagoški smislen feedback.

### 2.2 Edukativna okruženja i alati za učenje OOP-a

Značajan deo istraživanja fokusiran je na razvoj edukativnih okruženja koja imaju za cilj da olakšaju razumevanje OOP koncepata. Među najuticajnijim primerima su BlueJ i Greenfoot. Kölling i saradnici (2003) predstavljaju BlueJ kao okruženje dizajnirano posebno za učenje OOP-a, sa naglaskom na interakciju sa objektima i vizuelizaciju strukture programa. Kasnije, Kölling (2010) opisuje Greenfoot kao proširenje ovog pristupa, namenjeno mlađim i početnim studentima, sa snažnim osloncem na vizuelne i interaktivne elemente.

Sistemi kao što je CodeRunner (Croft & England, 2020) omogućavaju automatsko ocenjivanje programskih zadataka izvršavanjem koda nad skupom testova, ali se u velikoj meri oslanjaju na test-baziran, često binaran feedback.

Pored ovih alata, razvijani su i različiti vizuelni i metaforički pristupi učenju OOP-a, uključujući alate zasnovane na vizuelnim analogijama, igrama ili grafičkim reprezentacijama klasa i objekata. Iako ovakvi sistemi često povećavaju motivaciju studenata, istraživanja ukazuju da oni ne rešavaju uvek problem dubljeg razumevanja ponašanja programa i dinamičkog vezivanja metoda.

Pored tekstualnih i test-baziranih tutorski sistema, značajan broj radova istražuje vizuelne i metaforičke pristupe učenju objektno-orijentisanog programiranja, sa ciljem smanjenja apstraktnosti osnovnih OOP koncepata (Hosanee & Panchoo, 2015; Su & Hsu, 2017; Lian et al., 2022; Zhang et al., 2021). Iako ovi alati mogu unaprediti konceptualno razumevanje, oni često ne pružaju formalizovanu, adaptivnu povratnu informaciju zasnovanu na konkretnim greškama u kodu.

Pored desktop i web-baziranih alata, istraživanja su razmatrala i alternativne forme učenja OOP-a, kao što su mobilne edukativne igre, koje imaju za cilj povećanje motivacije i angažovanosti studenata, ali se često fokusiraju na ilustraciju koncepata, uz ograničenu podršku za formalnu analizu grešaka i adaptivnu povratnu informaciju (Singh & Nagowah, 2021).

Ipak, ovi sistemi uglavnom ne pružaju formalizovanu detekciju tipičnih grešaka niti adaptivnu povratnu informaciju zasnovanu na ponašanju studenata tokom rešavanja zadataka.


### 2.3 Automatska evaluacija i povratna informacija u programiranju

Paralelno sa razvojem edukativnih okruženja, značajan broj radova bavi se automatskom evaluacijom programskih zadataka. Tradicionalni online sistemi uglavnom se oslanjaju na skup testova koji kao rezultat daju binarni ishod (prošao/pao), što je često nedovoljno iz pedagoške perspektive. Liu i saradnici (2019) predlažu formalno zasnovan pristup automatskom ocenjivanju, ali i dalje sa ograničenim fokusom na objašnjavanje grešaka studentima.

U oblasti inteligentnih tutorski sistema (ITS), Aleven i saradnici (2006) uvode modele koji naglašavaju adaptivnu pomoć i metakognitivne aspekte učenja, posebno kroz kontrolisano pružanje pomoći i praćenje ponašanja studenata prilikom traženja pomoći. Ovi radovi postavljaju teorijsku osnovu za sisteme koji ne samo da detektuju greške, već i prilagođavaju povratnu informaciju na osnovu istorije interakcije sa studentom. Sličan pristup vidi se i u sistemima za praćenje izvršavanja programa, kao što je Unlimited Trace Tutor (Qi et al., 2020), koji se fokusira na razumevanje toka izvršavanja koda.

Caton et al. (2022) analiziraju veliki skup podataka iz CodeRunner sistema i identifikuju ponavljajuće obrasce grešaka kroz sekvence pokušaja, ukazujući na značaj analize logova za razumevanje procesa učenja programiranja. Studije koje koriste CodeRunner u nastavnom kontekstu (Haidar et al., 2023) pokazuju njegovu efikasnost kao alata za automatsku evaluaciju, ali ne adresiraju detaljno pitanje pedagoški strukturirane i adaptivne povratne informacije.

Sistemi za automatsko ocenjivanje često se oslanjaju na formalne metode i testove za proveru ispravnosti programskih rešenja (Liu et al., 2019), ali najčešće ne pružaju pedagoški strukturiranu povratnu informaciju koja bi studentima pomogla da razumeju uzrok greške.

### 2.4 Veštačka inteligencija i generativni modeli u učenju programiranja

Sa pojavom velikih jezičkih modela (LLM), u poslednjih nekoliko godina raste interesovanje za njihovu primenu u obrazovanju, posebno u nastavi programiranja. Noviji radovi ispituju mogućnost korišćenja LLM-a za generisanje povratne informacije o studentskom kodu (Pankiewicz et al., 2023; Jacobs & Jaschke, 2024). Rezultati ovih istraživanja ukazuju da AI može pružiti korisne sugestije, ali istovremeno otvaraju pitanja o prevelikom oslanjanju studenata na generisana rešenja i riziku od gubitka procesa učenja.

Sistematski pregledi i meta-analize (npr. Alanazi et al., 2025; Tsichouridis et al., 2024) dodatno naglašavaju potrebu za pažljivo dizajniranim AI-integrisanim alatima, koji bi koristili veštačku inteligenciju kao podršku učenju, a ne kao zamenu za razmišljanje i rešavanje problema. U tom kontekstu, sve više radova ističe značaj kontrolisanog, ograničenog i pedagoški utemeljenog korišćenja AI-a.

Većina postojećih AI pristupa fokusira se na generisanje odgovora ili direktne sugestije, dok pitanje kontrolisane, pedagoški usmerene integracije AI-a ostaje otvoreno.

### 2.5 Pozicioniranje predloženog sistema

Za razliku od klasičnih online judge sistema sa binarnim feedback-om, kao i od alata koji se primarno oslanjaju na vizuelizaciju ili generativne AI asistente, predloženi sistem kombinuje determinističke, rule-based pedagoške hintove sa kontrolisanim AI feedback-om. Ovakav pristup omogućava stabilnu kategorizaciju grešaka, adaptaciju povratne informacije na osnovu broja pokušaja i očuvanje aktivne uloge studenta u procesu učenja. Time se sistem pozicionira na preseku inteligentnih tutorski sistema i savremenih AI-podržanih obrazovnih alata, popunjavajući uočeni jaz između formalne evaluacije i pedagoški smislenog feedback-a.

Nedavni sistematski pregledi u oblasti obrazovnih programskih okruženja i primene veštačke inteligencije u učenju programiranja ukazuju na rastući interes za adaptivne i inteligentne sisteme podrške, ali i na nedostatak empirijski evaluiranih rešenja koja kombinuju formalne testove, pedagoške modele grešaka i kontrolisanu AI podršku (Tsichouridis et al., 2024; Alanazi et al., 2025).

Predloženi sistem adresira ovaj jaz kroz integraciju stabilnih kodova grešaka, adaptivnog modela povratne informacije zasnovanog na pokušajima i ograničene AI podrške usmerene na refleksiju, a ne na generisanje rešenja.

While existing systems provide automated assessment and, in some cases, generative feedback, they typically lack a structured representation of error types and do not systematically leverage attempt-level information to guide progressive feedback.

## 3. Arhitektura sistema (System Architecture)

Predloženi tutorski sistem realizovan je kao web-bazirana aplikacija sa jasno razdvojenim frontend i backend slojevima. Arhitektura sistema projektovana je sa ciljem da podrži jednostavnu i intuitivnu interakciju studenata sa zadacima, pouzdanu i determinističku evaluaciju programskog koda, kao i sistematsko prikupljanje podataka neophodnih za pedagošku analizu i istraživačku evaluaciju. Dizajn arhitekture oslanja se na principe inteligentnih tutorski sistema i adaptivnog feedback-a, istaknute u ranijim istraživanjima (Aleven et al., 2006).

### 3.1 Opšti pregled sistema

Frontend sloj sistema implementiran je korišćenjem standardnih web tehnologija (HTML, CSS i JavaScript) i izvršava se u okviru web pregledača. Njegova osnovna uloga je da omogući studentima izbor zadatka, pregled opisa i ishoda učenja, rad sa početnim (starter) kodom, kao i prikaz strukturisane povratne informacije nakon svake evaluacije. Dizajn korisničkog interfejsa sledi minimalni i fokusirani pristup, sa ciljem da se pažnja studenta usmeri na razumevanje problema i iterativno unapređenje rešenja.

Backend sloj sistema implementiran je u programskom jeziku Java, korišćenjem servlet tehnologije. Backend je odgovoran za obradu zahteva sa frontenda, kompajliranje i izvršavanje studentskog koda u izolovanom okruženju, pokretanje skrivenih testova, mapiranje detektovanih grešaka na stabilne kodove grešaka, generisanje povratne informacije i beleženje svih relevantnih interakcija studenata. Ovakva podela omogućava jasnu separaciju odgovornosti između prezentacionog sloja i logike evaluacije, što je u skladu sa preporukama za razvoj edukativnih sistema za programiranje (Liu et al., 2019).

### 3.2 Tok rada studenta

Interakcija studenta sa sistemom odvija se kroz jasno definisan i ponovljiv tok rada, koji podstiče iterativno učenje i eksperimentisanje. Tok rada sastoji se od sledećih koraka:

1. **Izbor zadatka** – Student bira jedan od dostupnih zadataka iz liste koja se dinamički učitava sa serverske strane.

2. **Početni kod (starter code)** – Nakon izbora zadatka, studentu se prikazuje početni kod koji sadrži osnovnu strukturu rešenja i eksplicitno označene delove koje je potrebno implementirati.

3. **Slanje rešenja (submit)** – Student unosi svoje rešenje i šalje kod na serversku evaluaciju.

4. **Kompajliranje i izvršavanje skrivenih testova** – Server najpre kompajlira studentski kod, a zatim, u slučaju uspešnog kompajliranja, izvršava skup skrivenih testova.

5. **Povratna informacija** – Sistem vraća strukturisanu povratnu informaciju koja može obuhvatiti informaciju o tipu greške, odgovarajući pedagoški hint i, u određenim slučajevima, dodatnu AI-generisanu sugestiju.

Ovakav tok rada omogućava brzu povratnu spregu i podržava ciklični proces pokušaja, refleksije i korekcije, koji se u literaturi navodi kao ključan za učenje programiranja (Jadud, 2005; Qi et al., 2020).

### 3.3 Skriveni testovi i stabilni kodovi grešaka

Centralni mehanizam evaluacije u sistemu predstavljaju skriveni testovi (hidden tests), koji se izvršavaju isključivo na serverskoj strani. Za razliku od klasičnih testova koji proveravaju samo tačnost izlaza, skriveni testovi u predloženom sistemu imaju proširenu ulogu. Oni se koriste za proveru ispravnosti javnog API-ja (npr. postojanje određenih klasa, metoda i polja), kao i za detekciju tipičnih grešaka u implementaciji OOP koncepata, uključujući pogrešnu upotrebu nasleđivanja, kršenje enkapsulacije ili simuliranje polimorfizma pomoću uslovnih struktura.

Svaka detektovana greška mapira se na stabilan kod greške (*errorType*), koji predstavlja apstraktan i semantički značajan opis problema, nezavisan od konkretnih poruka kompajlera ili okruženja. Ovakav pristup omogućava doslednu kategorizaciju grešaka i predstavlja osnovu za generisanje pedagoški smislenog feedback-a, što je u skladu sa nalazima o predvidivim obrascima grešaka kod početnika (Caspersen & Kölling (2006)).

Tipovi grešaka kodiraju se direktno u izlazu izvršavanja korišćenjem strukturiranog formata (ERR:\<CODE\>|poruka), čime se omogućava razdvojeni mehanizam klasifikacije u kome sloj za evaluaciju izdvaja stabilne semantičke kodove nezavisno od sirovih poruka kompajlera.

Na primer, greška u implementaciji apstraktne metode može biti mapirana na kod ERR:ABS\_MISSING\_OVERRIDE.

### 3.4 Model povratne informacije zasnovan na pokušajima

Na osnovu stabilnih kodova grešaka, sistem implementira model povratne informacije zasnovan na broju pokušaja (*attempt-based feedback*). Za svaki zadatak prati se broj uzastopnih neuspešnih pokušaja studenta i tip greške koji se ponavlja. U skladu sa ovim podacima, sistem adaptira nivo detaljnosti hintova koji se prikazuju studentu.

U početnim pokušajima, hintovi su opšti i usmereni na identifikaciju problema, dok se u kasnijim pokušajima postepeno pružaju konkretnije sugestije. Ovakav pristup operacionalizuje princip postepenog oslanjanja (*scaffolding*), koji je prepoznat kao efikasan u inteligentnim tutorskim sistemima (Aleven et al., 2016). Cilj nije davanje gotovih rešenja, već podsticanje studenta da samostalno analizira i razume uzrok greške.

### 3.5 AI modul kao dodatni sloj podrške

AI modul predstavlja opcionu komponentu sistema i aktivira se isključivo pod jasno definisanim uslovima, najčešće nakon više uzastopnih neuspešnih pokušaja sa istim tipom greške. Važno je naglasiti da AI modul nema pristup skrivenim testovima niti kompletnom pedagoškom modelu sistema. Njegov ulaz ograničen je na opis zadatka, stabilan kod greške i studentski kod, dok je izlaz strogo kontrolisan kako bi se izbeglo generisanje kompletnih rešenja.

Uloga AI modula nije da zameni deterministički sistem evaluacije i rule-based feedback-a, već da deluje kao dodatni sloj podrške koji studentima pomaže da sagledaju problem iz drugačije perspektive. Ovakva kontrolisana upotreba veštačke inteligencije odgovara preporukama iz savremenih istraživanja o primeni LLM-a u obrazovanju, koja naglašavaju potrebu za balansiranjem između pomoći i očuvanja aktivne uloge studenta (Jacobs & Jaschke, 2024; Alanazi et al., 2025).

### 3.6 Administratorski deo sistema

Pored studentskog interfejsa, sistem uključuje i poseban administratorski deo namenjen nastavnicima i autorima zadataka. Administratorski modul omogućava definisanje, testiranje i upravljanje zadacima bez potrebe za izmenama ili ponovnim kompajliranjem serverskog koda, čime se pedagoški sadržaj jasno razdvaja od implementacione logike sistema.

Putem web-baziranog administratorskog interfejsa, nastavnik definiše kompletan zadatak, uključujući identifikator zadatka, opis koji se prikazuje studentima, početni kod, skup skrivenih testova, kao i hijerarhijske pedagoške hintove vezane za stabilne kodove grešaka. Definicije zadataka serijalizuju se i trajno čuvaju u JSON formatu na serverskoj strani, što omogućava dinamičko dodavanje i izmenu zadataka, jednostavno verzionisanje i iterativno unapređenje nastavnog materijala.

Administratorski modul takođe obezbeđuje mehanizme za preliminarnu validaciju zadataka, uključujući proveru da li se početni kod i skriveni testovi uspešno kompajliraju. Ova funkcionalnost značajno smanjuje rizik od tehničkih i pedagoških grešaka koje bi se inače mogle ispoljiti tek tokom rada studenata.

Uloga administratorskog dela sistema je dvostruka. Sa jedne strane, on omogućava formalizaciju pedagoškog znanja o tipičnim greškama i nerazumevanja studenata kroz eksplicitno definisane testove i hintove. Sa druge strane, on čini sistem fleksibilnim i proširivim, omogućavajući iterativno unapređenje zadataka na osnovu empirijskih podataka prikupljenih tokom rada studenata. Na taj način, administratorski modul predstavlja ključni element ukupne arhitekture sistema, jer omogućava praktičnu operacionalizaciju pedagoškog modela na kojem se zasniva tutorski pristup.

Dijagram na slici 1 prikazuje arhitekturu web-baziranog tutorskog sistema za učenje objektno-orijentisanog programiranja, sa jasno razdvojenim fazama definisanja zadataka (authoring) i njihove izvršne evaluacije (runtime). Nastavnici koriste Authoring Module za definisanje zadataka, skrivenih testova i pedagoških hintova, koji se trajno skladište u Task Repository u JSON formatu.

Tokom rada studenta, Backend Engine učitava definisane zadatke, kompajlira i izvršava studentski kod nad Hidden Tests (execution), nakon čega se rezultati evaluacije transformišu u stabilne kodove grešaka (errorType). Ovi kodovi, zajedno sa studentskim kodom i istorijom pokušaja, prosleđuju se modelu povratne informacije.

Model povratne informacije generiše determinističke, rule-based hintove ili, u kontrolisanim uslovima, aktivira AI Hints kao dodatni sloj pedagoške podrške. Na ovaj način, sistem obezbeđuje pedagoški strukturiranu povratnu informaciju, uz strogu izolaciju skrivenih testova i ograničenu ulogu AI modula.

Razdvajanje skrivenih testova na fazu definisanja (authoring) i fazu izvršavanja (execution) omogućava jasnu separaciju pedagoškog dizajna zadataka od operativne evaluacije studentskog koda, čime se povećava modularnost sistema i transparentnost pedagoškog modela.

**Figure 1.** Architecture of the proposed web-based OOP tutoring system, illustrating the separation between task authoring, hidden test execution, and the layered feedback model combining rule-based and AI-generated hints.



## 4. Koriscenje sistema

## 4.1 Definisanje zadataka i povratne informacije 

Zadatke u sistemu definiše nastavnik putem administrativnog podsistema, koji je jasno odvojen od studentskog dela aplikacije. Svaki zadatak se opisuje deklarativno, kroz strukturisani JSON zapis, čime se omogućava jednostavno proširivanje sistema bez izmene evaluacionog mehanizma.

Definicija zadatka (slika 2.) obuhvata: identifikator zadatka, opis koji je vidljiv studentima, početni (starter) kod, listu očekivanih javnih metoda i polja, kao i skup skrivenih testova. Skriveni testovi imaju dvostruku ulogu: proveru ispravnosti rešenja i generisanje stabilnih kodova grešaka (*errorType*), koji služe kao osnova za pedagošku povratnu informaciju.

Uz svaki kod greške, nastavnik može definisati niz hijerarhijskih hintova, koji se sukcesivno prikazuju studentu u zavisnosti od broja neuspešnih pokušaja. Ovi hintovi su kratki, deterministički i usmereni na konkretne koncepte, kao što su pogrešan API potpis, nedostatak enkapsulacije ili pogrešna implementacija polimorfizma.

Definicije zadataka se čuvaju u JSON formatu i pre upisa prolaze validaciju prema unapred definisanoj JSON Schema. Time se sprečava da neispravni zadaci (npr. bez studentFile ili bez HiddenTests) dospeju do studentskog interfejsa. Šema ujedno formalizuje ugovor (contract) između admin alata i backend-a, što olakšava održavanje i omogućava reprodukovanje eksperimenata kroz polje version.

Ovakav authoring model omogućava nastavnicima da iterativno unapređuju zadatke i povratnu informaciju, bez potrebe za direktnim menjanjem programskog koda sistema.

The interface (Figure 2.) illustrates how pedagogical knowledge is externalized through explicit error codes and hierarchical hints, independently of the system’s evaluation logic.

Figure 2. Authoring interface for defining tasks, error codes, and pedagogical hints.

## 4.2. Korišćenje sistema iz perspektive studenta

Iz perspektive studenta, interakcija sa sistemom je jednostavna i linearna. Student započinje rad izborom zadatka iz liste dostupnih vežbi, nakon čega mu se prikazuje opis zadatka i početni kod koji predstavlja polaznu tačku rešenja (slika 3.).

Figure 3. Student interface showing task selection, starter code, and structured feedback.

Student zatim iterativno modifikuje kod i podnosi rešenja putem web interfejsa (Submit). Nakon svakog podnošenja, sistem automatski kompajlira kod i izvršava skrivene testove. Na osnovu rezultata evaluacije, student dobija povratnu informaciju koja se sastoji od statusa izvršavanja, opisa problema i odgovarajućeg hint-a.

U slučaju ponavljanja iste greške, povratna informacija se adaptira i postaje sve konkretnija, čime se student postepeno vodi ka ispravnom razumevanju problema. Tek nakon više neuspešnih pokušaja, i samo u definisanim situacijama, aktivira se AI modul koji dodatno usmerava studenta (slika 4.).

Ovakav tok rada podstiče aktivno razmišljanje i eksperimentisanje, umesto pasivnog traženja gotovih rešenja.

Figure 4. Example of layered feedback, where deterministic rule-based hints are always provided first, while AI-generated guidance acts only as a secondary, non-solution-giving scaffold.



## 5. Pedagoški model povratne informacije

Centralna ideja predloženog sistema jeste da povratna informacija studentima ne bude binarna (tačno/netačno), već pedagoški strukturirana, progresivna i prilagođena kako tipu greške, tako i obrascima ponašanja studenata tokom rada. Ovakav pristup zasniva se na nalazima iz oblasti inteligentnih tutorski sistema i istraživanjima o učenju programiranja, koja ukazuju da kvalitet povratne informacije ima ključnu ulogu u razumevanju i korekciji (Aleven et al., 2006; Aleven et al., 2016).

Predloženi model kombinuje determinističke, rule-based hintove, koje definiše nastavnik, i pažljivo kontrolisane AI-generisane sugestije koje se aktiviraju samo u jasno definisanim situacijama. Time se nastoji postići balans između strukture i adaptivnosti, uz očuvanje aktivne uloge studenta u procesu učenja.

### 5.1 Kategorizacija grešaka

Na osnovu analize tipičnih problema u učenju objektno-orijentisanog programiranja, kao i nalaza iz prethodnih istraživanja (Jadud, 2005; Caspersen & Kölling 2006), sistem klasifikuje greške u nekoliko osnovnih kategorija:

- **Compile errors**  
Sintaksne i semantičke greške koje onemogućavaju kompajliranje studentskog koda, kao što su pogrešni tipovi, nedostajući simboli ili nepostojeće metode. Ove greške su naročito česte kod početnika i često dovode do ponavljanja istih neuspešnih pokušaja bez jasnog razumevanja uzroka problema (Jadud, 2005).

  - **Test compile errors**  
Situacije u kojima se studentski kod uspešno kompajlira, ali skriveni testovi ne mogu da se kompajliraju. Ovakve greške najčešće ukazuju na pogrešne API potpise,cnedostajuće javne metode ili klase i neodgovarajuće modifikatore pristupa.

Ova kategorija grešaka posebno je značajna u kontekstu OOP-a, jer reflektuje nesklad između očekivanog dizajna i studentske implementacije.

- **Logical errors**  
Greške u implementaciji poslovne logike, gde se program izvršava bez grešaka, ali proizvodi netačne rezultate. Ove greške zahtevaju dublje razumevanje toka izvršavanja i stanja objekata.

- **OOP design errors**  
Greške koje se odnose na konceptualno razumevanje OOP-a, uključujući neispravno korišćenje nasleđivanja, izostanak polimorfizma ili primenu anti-patterna poput instanceof i grananja logike na osnovu tipa objekta. Ovakvi obrasci ponašanja identifikovani su kao česti kod početnika i predstavljaju indikator površnog razumevanja paradigme (Caspersen & Kölling, 2006).

Svaka greška mapira se na stabilan kod greške (*errorType*), koji se generiše u okviru skrivenih testova i koristi kao ključni element za dalje upravljanje povratnom informacijom.

### 5.2 Rule-based hintovi

U sistemu su hintovi organizovani kroz tri jasno definisana nivoa pomoći. Prvi deo pruža kratku i preciznu dijagnozu problema u kodu, omogućavajući studentu da brzo uoči grešku. Drugi deo usmerava pažnju na relevantan deo rešenja, bez otkrivanja konkretnog odgovora, čime se podstiče samostalna analiza i razmišljanje. Treći deo daje eksplicitan predlog ispravke u vidu konkretnog koda, koji student može primeniti ukoliko ne uspe da samostalno reši zadatak. Ovakva struktura hintova omogućava postepeno vođenje kroz proces učenja, balansirajući između podrške i očuvanja aktivne uloge studenta u rešavanju problema. 

Primeri hintova su dati u nastavku:

C\_FIELD\_MISSING = The class must declare a field named 'value'. | Check the class fields. | Add: private int value;

C\_FIELD\_PRIVATE = The field 'value' must be private. | Check the field visibility. | Declare it as: private int value;

C\_FIELD\_TYPE = The field 'value' must be of type int. | Check the field type. | Use: private int value;

Važno je istaći da su svi hintovi pod punom kontrolom nastavnika, što omogućava njihovo precizno usklađivanje sa nastavnim ciljevima i sadržajem kursa.


### 5.3 Adaptacija povratne informacije zasnovana na pokušajima

Sistem prati broj uzastopnih pokušaja studenta za svaki zadatak, kao i tip greške koji se ponavlja. Na osnovu ovih podataka primenjuje se *attempt-based feedback* model, u kome se:

- brojač pokušaja resetuje pri promeni tipa greške,

- nivo detaljnosti hintova povećava za ponovljene greške istog tipa.

Ovakav pristup omogućava razlikovanje između studenata koji prave prolazne početničke greške i onih koji su „zaglavili“ u istom nerazumevanju. Time se izbegava prerano pružanje previše detaljnih objašnjenja, ali i smanjuje frustracija kod studenata koji imaju kontinuirane poteškoće. Slični principi adaptivne pomoći opisani su u literaturi o inteligentnim tutorskim sistemima (Aleven et al., 2016).

### 5.4 AI hintovi kao sekundarni sloj podrške

AI modul u sistemu predstavlja sekundarni, dopunski sloj povratne informacije. Njegova aktivacija je strogo ograničena i uslovljena sledećim pravilima:

- aktivira se tek nakon više uzastopnih neuspešnih pokušaja,

- nikada nema pristup skrivenim testovima niti kompletnom pedagoškom modelu,

- ne generiše kompletna rešenja niti gotov kod.

AI hintovi su dizajnirani tako da sugerišu naredne korake u razmišljanju, a ne konkretne implementacije. Njihova uloga je da podstaknu refleksiju i preusmere pažnju studenta na relevantne aspekte problema. Ovakav dizajn odgovara preporukama savremenih istraživanja o primeni velikih jezičkih modela u obrazovanju, koja naglašavaju potrebu za kontrolisanom i pedagoški utemeljenom upotrebom AI-a (Pankiewicz et al., 2023; Jacobs & Jaschke, 2024; Alanazi et al., 2025).

### 5.5 Scaffolding pristup učenju

Celokupan model povratne informacije zasniva se na principima *scaffolding*-a, gde se pomoć studentima pruža postupno i u skladu sa njihovim trenutnim nivoom razumevanja. Umesto direktnog odgovora na pitanje „kako da rešim zadatak“, sistem se fokusira na pitanje „šta bi trebalo proveriti u sledećem koraku“.

Ovakav pristup podstiče aktivno učenje, refleksiju o sopstvenim greškama i dublje razumevanje OOP koncepata. Time se sistem udaljava od paradigme puko automatizovanog ocenjivanja i približava modelu inteligentne, pedagoški vođene podrške učenju, što je u skladu sa savremenim pristupima u oblasti obrazovanja u računarstvu.

Savremena istraživanja ukazuju da generativni modeli mogu pružiti korisnu povratnu informaciju u učenju programiranja, ali istovremeno ističu rizike od prevelike pomoći i narušavanja procesa učenja, što zahteva pažljivo ograničavanje njihove uloge u tutorskim sistemima (Pankiewicz et al., 2023; Chen et al., 2025; Yousef et al., 2025; Lepp & Kaimre, 2025).



## 6. Metodologija evaluacije (Methodology)

Evaluacija predloženog tutorski sistema sprovedena je korišćenjem **kombinovanog (mixed-methods) pristupa**, koji objedinjuje kvantitativnu analizu sistemskih logova i subjektivne podatke prikupljene putem ankete studenata. Ovakav pristup omogućava triangulaciju podataka i predstavlja uobičajenu metodologiju u istraživanjima iz oblasti obrazovanja u računarstvu i inteligentnih tutorski sistema (Aleven et al., 2016; Qi et al., 2020).

Cilj evaluacije nije bio da se utvrdi kauzalni efekat sistema u poređenju sa alternativnim pristupima, već da se ispita način na koji studenti interaguju sa sistemom, koje greške najčešće prave, kao i kako percipiraju korisnost povratne informacije i AI-podrške u kontekstu učenja OOP koncepata.

### 6.1 Učesnici 

U evaluaciji je učestvovalo 27 studenata osnovnih akademskih studija iz oblasti računarstva i informacionih tehnologija. Studenti su pohađali kurs koji obuhvata osnovne koncepte objektno-orijentisanog programiranja, uključujući rad sa klasama, metodama, nasleđivanjem i polimorfizmom. Svi učesnici imali su prethodno iskustvo sa osnovama programiranja u Javi, ali nisu imali značajno iskustvo sa naprednim OOP konceptima niti sa sličnim tutorskim sistemima.

Učešće studenata u studiji bilo je dobrovoljno, a svi prikupljeni podaci su anonimizovani. Sistem ne prikuplja lične identifikacione podatke, već koristi nasumično generisane identifikatore sesija, čime su ispunjeni osnovni etički zahtevi za istraživanja u obrazovanju.

### 6.2 Kontekst i način korišćenja sistema 

Evaluacija je sprovedena u okviru redovnih nastavnih aktivnosti, tokom praktičnih vežbi iz objektno-orijentisanog programiranja. Studenti su koristili tutorski sistem kako bi rešavali skup zadataka koji pokrivaju osnovne OOP koncepte, kao što su enkapsulacija, pravilno definisanje klasa i metoda, kao i jednostavne primere polimorfizma i apstrakcije.

Svaki zadatak je sadržao opis problema, početni (starter) kod i jasno definisane zahteve u pogledu javnog API-ja. Studenti su radili samostalno, uz mogućnost neograničenog broja pokušaja, pri čemu su nakon svakog slanja rešenja dobijali povratnu informaciju generisanu od strane sistema. AI-generisani hintovi bili su dostupni samo u slučajevima višestrukih neuspešnih pokušaja, u skladu sa pravilima opisanima u Poglavlju 5.

### 6.3 Prikupljanje i analiza sistemskih logova (Log Data Collection)

Tokom rada studenata, sistem je automatski beležio podatke o svakom pokušaju rešavanja zadatka u CSV formatu. Za svaki pokušaj zabeleženi su sledeći podaci: vremenska oznaka, identifikator sesije, identifikator zadatka, redni broj pokušaja, status kompajliranja, ishod izvršavanja skrivenih testova, faza u kojoj je došlo do greške, kao i stabilan kod greške (*errorType*).

Ovi logovi omogućili su kvantitativnu analizu:

- broja pokušaja po zadatku,

- distribucije tipova grešaka,

- učestalosti pojedinih kategorija grešaka (npr. compile errors, OOP design errors),

- obrasca ponavljanja istih grešaka kroz više pokušaja.

Sličan pristup analizi logova korišćen je u ranijim istraživanjima ponašanja početnika u programiranju (Jadud, 2005), kao i u savremenim tutorskim sistemima zasnovanim na praćenju pokušaja i izvršavanja programa (Qi et al., 2020).

### 6.4 Anketa studenata 

Pored objektivnih podataka iz sistemskih logova, prikupljeni su i subjektivni podaci o iskustvu studenata korišćenjem kratke ankete sprovedene nakon završetka rada sa sistemom. Anketa je sadržala dve komponente.

Prva komponenta bila je standardizovana **System Usability Scale (SUS)** anketa, koja se sastoji od 10 tvrdnji i široko se koristi za procenu upotrebljivosti softverskih sistema. SUS omogućava dobijanje jedinstvenog kvantitativnog skora, koji olakšava poređenje sa postojećim sistemima i referentnim vrednostima.

Druga komponenta ankete sastojala se od dodatnih pitanja specifičnih za ovaj sistem, sa ciljem da se ispita:

- percepcija korisnosti povratne informacije,

- razumevanje grešaka nakon dobijenih hintova,

- stavovi studenata prema AI-generisanim sugestijama,

- subjektivni osećaj podrške u procesu učenja.

Ovakva kombinacija standardizovanih i prilagođenih pitanja u skladu je sa preporukama iz literature o evaluaciji edukativnih sistema i AI-podržanih alata za učenje programiranja (Jacobs & Jaschke, 2024; Alanazi et al., 2025).

### 6.5 Istraživačka pitanja (Research Questions)

Na osnovu dizajna sistema i prikupljenih podataka, evaluacija je vođena sledećim istraživačkim pitanjima:

- **RQ1:** Kako studenti interaguju sa tutorskim sistemom prilikom rešavanja OOP zadataka?

- **RQ2:** Koje vrste grešaka su najčešće tokom rada sa zadacima iz objektno-orijentisanog programiranja?

- **RQ3:** Kako studenti percipiraju korisnost pedagoški strukturirane povratne informacije i AI hintova?

Odgovori na ova pitanja omogućavaju procenu efikasnosti predloženog sistema iz perspektive ponašanja studenata, kao i njihove subjektivne percepcije podrške u procesu učenja.

**7. Rezultati (Results)**

**7.1. Statistika iz logova**

Evaluacija sistema OOPTutor zasniva se na analizi podataka prikupljenih od januara do aprila 2026. godine. Skup podataka obuhvata **808 pokušaja rešavanja zadataka**, realizovanih kroz više korisničkih sesija, na ukupno 9 zadataka iz objektno orijentisanog programiranja različite složenosti.

Za svaki pokušaj evidentirani su ključni parametri: uspešnost kompajliranja, rezultati izvršavanja testova, faza greške (kompajliranje studentskog koda, kompajliranje testova, izvršavanje testova), identifikacioni kod greške i aktivacija AI generisanog hint-a. Ovakva struktura omogućava kvantitativnu analizu kako sintaksičkih, tako i semantičkih aspekata studentskog rada. Osnovne metrike sistema prikazane su u Tabeli 1.

**Tabela 1. Ukupne performanse sistema**

|          **Metrika**           | **Vrednost** |
| :----------------------------: | :----------: |
|      Ukupan broj pokušaja      |     808      |
| Compilation Success Rate (CSR) |    56.4%     |
|    Test Success Rate (TSR)     |    37.1%     |
|   Hint Activation Rate (HAR)   |    30.0%     |

Rezultati ukazuju da studenti i dalje češće imaju poteškoće sa sintaksičkom ispravnošću i usklađenošću sa zadatim API-jem nego sa samom logikom zadatka, što potvrđuje postojanje jaza između konceptualnog razumevanja i njegove precizne implementacije.

Radi procene stabilnosti dobijenih rezultata, izračunati su 95% intervali poverenja za osnovne metrike, na osnovu binomne raspodele.

**Tabela 2. Intervali poverenja (95%)**

| **Metrika** | **Procena** | **95% CI** |
| :-: | :-: | :-: |
| CSR | 0.564 | \[0.529, 0.599\] |
| TSR | 0.371 | \[0.338, 0.404\] |

Relativno uski intervali poverenja ukazuju na stabilnost procena i potvrđuju da je veličina uzorka dovoljna za pouzdanu deskriptivnu analizu performansi sistem

Distribucija grešaka po fazama prikazana je u Tabeli 3.

**Tabela 3. Distribucija grešaka po fazama**

| **Faza** | **Broj** | **Udeo** |
| :-: | :-: | :-: |
| STUDENT\_COMPILE | 352 | 43.6% |
| TEST\_RUN | 389 | 48.1% |
| TEST\_COMPILE | 67 | 8.3% |

Dominacija grešaka u fazi kompajliranja potvrđuje da studenti najčešće imaju probleme sa definisanjem API-ja, potpisima metoda, konstruktorima i modifikatorima pristupa. Međutim, značajan udeo pokušaja koji dolaze do faze izvršavanja testova ukazuje da studenti u velikom broju slučajeva uspevaju da prevaziđu inicijalne sintaksičke prepreke.

Greške u fazi izvršavanja testova ukazuju na situacije u kojima je struktura koda ispravna, ali implementacija nije u potpunosti funkcionalno korektna.

Dodatno, definisana je metrika:

**Conditional Test Success (CTS) = P(test pass | compile success) ≈ 0.658**

Ova vrednost pokazuje da, nakon uspešnog kompajliranja, studenti sa relativno visokom verovatnoćom dolaze do ispravnog rešenja, što potvrđuje da faza kompajliranja predstavlja ključnu prepreku u procesu učenja.

Tabela 4. Uspešnost po zadacima (po sesijama)

| **Zadatak** | **Uspešnost** |
| :-: | :-: |
| counter | 82.6% |
| delivery | 81.8% |
| order\_items | 77.8% |
| payments | 75.0% |
| bankaccount | 66.7% |
| animal | 64.3% |
| person\_student | 61.5% |
| zoo\_abstract | 61.5% |
| point2d | 54.3% |

Rezultati uspešnosti po zadacima ukazuju na jasnu progresiju složenosti zadataka. Jednostavniji zadaci imaju visoku stopu uspešnosti, dok složeniji zadaci, koji zahtevaju integraciju više objektno orijentisanih koncepata, pokazuju niže vrednosti uspešnosti.

AI generisani hintovi aktivirani su u 30.0% pokušaja, pretežno u situacijama višestrukih neuspeha i kod složenijih zadataka. Ovakva distribucija ukazuje da sistem primenjuje adaptivni pristup, pružajući dodatnu podršku kada studenti nailaze na veće poteškoće.

Iako evaluacija ne uključuje kontrolnu grupu, uočeni obrasci – odnos između kompajlerskih i funkcionalnih grešaka, kao i vrednost CTS metrike – ukazuju da kombinacija rule-based i AI feedback-a omogućava postepeno unapređenje rešenja i podržava proces učenja kroz iteraciju.

**7.2. Anketa**

The survey included 27 students who used the system during practical exercises. The survey consisted of 10 closed-ended questions on a five-point Likert scale, divided into three thematic categories (usability and clarity, pedagogical hints, AI hints). This was followed by three open-ended questions, which were answered by a slightly smaller number of students, which is typical for this type of survey. 

The survey results were analyzed using a Likert scale, with all items being formulated positively. For each item, a value was calculated (answer – 1), and the total sum was then multiplied by 2.5, resulting in a total score on a scale from 0 to 100. This resulted in an average score of 82.78 (SD = 12.39), with a median of 85, a minimum value of 50, and a maximum of 100. The values ​​obtained in this way indicate a high level of perceived usability of the system. These results indicate giving instructional assistance (Koedinger & Aleven, 2007) goes toward justification of the feedback based approach.

Looking at the individual items, all arithmetic means are high and range from 4.07 to 4.48. This means that on average, students answered all statements between “agree” and “strongly agree”. The highest rated items were those related to AI hints, especially the statements that AI hints were useful (M = 4.48) and safe for learning (M = 4.48), as well as the statement that they did not provide a ready-made solution, but guided the student (M = 4.44). The statement that hints encouraged understanding of OOP concepts, and not just passing the test (M = 4.44), was also very highly rated. In terms of the distribution of responses, between 88% and 96% of students rated each of these questions with a score of 4 or 5.

Regarding to usability and clarity of the system, the results are also high. Students positively assessed the clarity of the interface (M = 4.15), the clarity of task descriptions (M = 4.19) and the comprehensibility of the feedback (M = 4.19). It is particularly significant that the statement that the system helped to see where the problem was in the code received an average score of 4.41, indicating that the feedback was functionally useful in the process of solving the tasks. The block related to rule-based hints also shows consistently positive results. The lowest, but still high average score in the entire questionnaire, was given to the statement that rule-based hints helped the student take the next step without getting a ready-made solution (M = 4.07). This suggests that these elements of the system were evaluated somewhat more critically in relation to the AI ​​component. At the same time, the claims that the hints were well “dosed” (M = 4.26) and that they encouraged understanding of the concept (M = 4.44) show that the pedagogical logic of gradually guiding the student was clearly recognized. Thus, we have properly answered **RQ1 **and clearly emphasized that our approach positively affects student learning contributing consequently to gradually acquire knowledge. Ma et al. (2014) claim that intelligent tutoring systems can successfully complement traditional instructional models, and keeping in mind obtained results it can be concluded that our approach of adaptive feedback-based tutoring in combination with intelligent tools is justified. Furthermore, if we observe the level of thematic units, the average values ​​are as follows:

- Usability and clarity: M = 4.23

- Quality of rule-based hints: M = 4.26

- AI hints: M = 4.47

This ratio shows that all three components of the system were evaluated positively, but that the AI ​​layer received the highest marks. This is an important finding because it indicates that students experienced the AI ​​hints not as a replacement for their own work, but as a useful and acceptable form of additional support. In addition, the internal consistency of the entire instrument is high (Cronbach α = 0.89), which means that the items in the questionnaire are well aligned with each other and that they, as a whole, stably measure the general student perception of the system and positively goes toward **RQ3**. These observations are further confirmed by the qualitative part of the survey which deals with closed questions. When asked what was most useful to them, among the others, students most often highlighted the AI hints. One of the students points out: “The most useful thing for me was that I received immediate feedback on errors and hints that showed me where I was wrong. The AI ​​hint definitely helped me because it gave me solutions directly through errors, so I understood the tasks better and learned through my own thinking.” Another comment announces the pedagogical aspect: “The AI ​​hints that gradually led to the solution did not give a ready-made solution, which is great.”

Answering the **RQ2** which is related to the most problematic aspects, lies in open-ended responses. Their summarization indicates is as follows:

- lack of line numbering in the editor,

- less clear interface (absence of syntax highlighting with colors),

- ambiguities in individual task texts,

- difficulty in locating the exact line of error

 Interestingly, the largest number of comments does not relate to the feedback logic or AI hints, but to the technical and user-friendly aspects of working in the editor. This means that students generally positively assessed the pedagogical support mechanism itself, while they more often recognized problems in the practical typing and code review environment.

As suggestions for future improvements, the introduction of an option for translating tasks into Serbian and the implementation of a short interactive tutorial when starting the tool for the first time were mentioned in order to further facilitate the initial adaptation to the interface.

**8. Diskusija (Discussion)**

The results of this study indicate a clear pattern in the behavior of students during solving tasks from object-oriented programming. The dominance of errors in the compilation phase, combined with the relatively high value of the conditional test success metric (**CTS ≈ 0.66**), suggests that the primary obstacle in learning is not understanding the concepts, but their precise implementation through the formal structure of the programming language.

This finding indicates the existence of a gap between declarative knowledge and its operational realization. Students often understand what needs to be done, but have difficulty properly defining classes, methods, and interfaces, as well as respecting the strict syntactic and structural requirements of the programming language. This pattern is consistent with previous research that points out that novice programmers often make mistakes in formalizing solutions, even when they have a correct mental representation of the problem.

From a pedagogical point of view, these results have significant implications. Traditional automated evaluation systems, which rely on binary test outcomes, are not sufficient to address such problems. The proposed approach, based on stable error categorization and a multi-layer hint model, allows students to identify the specific cause of the error and gradually improve their solution. It is particularly important that the system differentiates the types of errors and adapts the feedback to the number of attempts, thus encouraging reflection instead of mechanical trying.

The results also indicate the role of adaptive feedback in the learning process. The activation of AI hints in later attempts suggests that students seek additional support only after initial failures, which is consistent with the principles of the scaffolding approach. The controlled use of AI components allows for a balance between assistance and preserving the active role of the student in solving the problem.

The survey results show that students rated the system very positively. The overall positive SUS score of 82.78 indicates a high level of acceptance of the system and a favorable assessment of its usability. At the same time, high average scores on all individual items show that the system is recognized as clear, understandable and useful in the process of solving OOP tasks. It is particularly significant that AI hints were rated the highest (Figure 5). Students experienced them as useful support that guides, explains and helps in understanding, but does not provide a ready-made solution. This means that the AI ​​component, at least from a user experience perspective, has been successfully integrated into the pedagogical model of the system. 

Figure 5. Distribution of answers on question regarding AI hints.

At the same time, the results show that rule-based hints were also positively accepted, especially in their role of gradually guiding students towards a solution. Students recognized that hints serve not only for passing the test, but also for a better understanding of OOP concepts, which is an important indicator of the pedagogical value of the system. The qualitative responses confirm the quantitative findings. The greatest value of the system, from the students’ perspective, lies in the fact that it quickly points out an error, offers understandable feedback, and gradually guides them towards a correction. The most frequently observed problems do not relate to the concept of hints themselves, but to the technical aspects of the editor and individual elements of the user interface. 

Overall, the survey shows that the system elicited a high degree of positive perception among students, both in terms of usability and in terms of the pedagogical usefulness of the feedback. Of particular importance is the finding that AI hints were assessed as useful, guiding, and safe for learning (Figure 6.), which is a strong indicator that this component of the system is accepted as a meaningful part of the learning process, and not as a mechanism for circumventing independent work.

Figure 6. Distribution of answers on question regarding safety of AI hints for learning.

The limitations of obtained results primarily stem from its pilot nature. The sample is relatively small and includes a limited number of students, which may affect the statistical power of the analysis and reduce the possibility of generalizing the results to a wider population of students of different profiles and levels of prior knowledge. In addition, the research was conducted within a single group, without a control or comparison group, which prevents a reliable comparison of the effects of the system with traditional teaching approaches or alternative digital tools. This setup makes it difficult to clearly separate the impact of the system itself from other factors, such as the teaching context, teacher work style, or student motivation. Additionally, as a pilot study, the research aimed primarily at initial concept testing and gathering first impressions from users, so the timeframe for implementing the system and monitoring the effects was not long enough to assess long-term impacts on learning and the development of programming competencies. All of the above indicates that the results obtained should be understood as preliminary and indicative, with a clear need for future research that would encompass larger and more diverse samples, include control groups, and enable a more detailed and reliable evaluation of the effects of the system.

**9. Zaključak **

In this paper we presented a web-based tutoring system designed to support the learning of OOP concepts through adaptive and pedagogically structured feedback. The proposed approach combines deterministic, rule-based hints with carefully controlled AI-generated suggestions, aiming to balance structured guidance with adaptive support while preserving the active role of the student in the learning process. The system introduces a formalized mechanism for error detection based on stable semantic error codes, enabling consistent classification of common mistakes in OOP. This is complemented by an attempt-based feedback model, which progressively adapts the level of guidance according to student behavior. Such design supports scaffolding principles and encourages iterative learning through reflection and gradual problem understanding.

The results of the exploratory evaluation indicate a high level of perceived usability and pedagogical usefulness. Students particularly valued the structured feedback and the role of AI hints as supportive, non-intrusive guidance rather than a source of ready-made solutions. At the same time, the findings suggest that the system successfully helps students identify and understand errors, contributing to deeper conceptual learning rather than superficial task completion.

Several directions for future work emerge from this study. Longitudinal studies are needed to examine how adaptive feedback and AI-supported guidance influence the development of programming skills over time. In addition, the feedback model can be further refined by improving error taxonomies, increasing the precision of error detection, and incorporating more advanced personalization based on student behavior and learning analytics. Also, enhancing the user interface and programming environment—such as adding syntax highlighting, better error localization, and onboarding support—represents an important direction for improving usability and overall learning experience.

## Acknowledgement

The authors would like to thank the Ministry of Science, Technological Development and Innovation of the Republic of Serbia for funding the scientific research work, contract no. 451-03-34/2026-03/200155, realized by the Faculty of Technical Sciences in Kosovska Mitrovica, University of Pristina.

## Literatura


[1] Kölling, M., Quig, B., Patterson, A., & Rosenberg, J. (2003). The BlueJ system and its pedagogy. Computer Science Education, 13(4), 249-268.

[2] Jadud, M. C. (2005). A first look at novice compilation behaviour using BlueJ. Computer Science Education, 15(1), 25-40.

[3] Mannock, K. (2006, January). Understanding novice errors and error paths in object-oriented programming through log analysis. In Proceedings of workshop on educational data mining at the 8th international conference on intelligent tutoring systems (ITS 2006).

[4] Aleven, V., Mclaren, B., Roll, I., & Koedinger, K. (2006). Toward meta-cognitive tutoring: A model of help seeking with a Cognitive Tutor. International Journal of Artificial Intelligence in Education, 16(2), 101-128.

[5] Caspersen, M. E., & Kölling, M. (2006). A novice's process of object-oriented programming. In Companion to the 21st acm sigplan symposium on object-oriented programming systems, languages, and applications (pp. 892-900).

[6] Kölling, M. (2010). The greenfoot programming environment. ACM Transactions on Computing Education (TOCE), 10(4), 1-21.

[7] Hosanee, Y., & Panchoo, S. (2015, December). An enhanced software tool to aid novices in learning Object Oriented Programming (OOP). In 2015 International Conference on Computing, Communication and Security (ICCCS) (pp. 1-7). IEEE.

[8] Aleven, V., Roll, I., McLaren, B. M., & Koedinger, K. R. (2016). Help helps, but only so much: Research on help seeking with intelligent tutoring systems. International Journal of Artificial Intelligence in Education, 26(1), 205-223.

[9] Su, J. M., & Hsu, F. Y. (2017, July). Building a visualized learning tool to facilitate the concept learning of object-oriented programming. In 2017 6th IIAI International Congress on Advanced Applied Informatics (IIAI-AAI) (pp. 516-520). IEEE.

[10] Liu, X., Wang, S., Wang, P., & Wu, D. (2019, May). Automatic grading of programming assignments: an approach based on formal semantics. In 2019 IEEE/ACM 41st International Conference on Software Engineering: Software Engineering Education and Training (ICSE-SEET) (pp. 126-137). IEEE.

[11] Qi, R., & Fossati, D. (2020, February). Unlimited trace tutor: Learning code tracing with automatically generated programs. In Proceedings of the 51st ACM Technical Symposium on Computer Science Education (pp. 427-433).

[12] Croft, D., & England, M. (2020, January). Computing with CodeRunner at Coventry University: Automated summative assessment of Python and C++ code. In Proceedings of the 4th Conference on Computing Education Practice (pp. 1-4).

[13] Zhang, Y., Liang, R., Li, Y., & Zhao, G. (2021, July). Improving java learning outcome with interactive visual tools in higher education. In International Conference on Artificial Intelligence in Education Technology (pp. 223-237). Singapore: Springer Nature Singapore.

[14] Singh, N., & Nagowah, L. (2021, November). OOP Codes: Teaching Object-Oriented Programming concepts through a mobile serious game. In 2021 25th International Computer Science and Engineering Conference (ICSEC) (pp. 377-382). IEEE.

[15] Lian, V., Varoy, E., & Giacaman, N. (2022). Learning object-oriented programming concepts through visual analogies. IEEE Transactions on Learning Technologies, 15(1), 78-92.

[16] Caton, S., Russell, S., & Becker, B. A. (2022, February). What fails once, fails again: Common repeated errors in introductory programming automated assessments. In *Proceedings of the 53rd ACM Technical Symposium on Computer Science Education-Volume 1* (pp. 955-961).

[17] Haidar, S., Yaacoub, A., & Ionascu, F. (2023). Evaluating the effectiveness of a new programming teaching methodology using CodeRunner. In The Learning Ideas Conference (pp. 211-223). Cham: Springer Nature Switzerland.

[18] Tsichouridis, A., Xinogalos, S., & Ampatzoglou, A. (2024). Educational Programming Environments for Enhancing Conceptual Design in the Object-Oriented Paradigm: A Systematic Mapping Study. Journal of Educational Computing Research, 62(1), 70-102.

[19] Pankiewicz, M., & Baker, R. S. (2024). Navigating compiler errors with ai assistance-a study of gpt hints in an introductory programming course. In Proceedings of the 2024 on Innovation and Technology in Computer Science Education V. 1 (pp. 94-100).

[20] Jacobs, S., & Jaschke, S. (2024). Evaluating the application of large language models to generate feedback in programming education. In 2024 IEEE Global Engineering Education Conference (EDUCON) (pp. 1-5). IEEE.

[21] Alanazi, M., Soh, B., Samra, H., & Li, A. (2025). The Influence of Artificial Intelligence Tools on Learning Outcomes in Computer Programming: A Systematic Review and Meta-Analysis. Computers (2073-431X), 14(5).

[22] Chen, L., Huang, Y., Jiang, Z., & Chen, Y. (2025, August). Generative Feedback for Code Learning: A Study on LLM-Driven Formative Assessment. In Proceedings of the 2025 International Conference on AI-enabled Education (pp. 253-259).

[23] Yousef, M., Mohamed, K., Medhat, W., Mohamed, E. H., Khoriba, G., & Arafa, T. (2025). BeGrading: large language models for enhanced feedback in programming education. Neural Computing and Applications, 37(2), 1027-1040.

[24] Lepp, M., & Kaimre, J. (2025). Does generative AI help in learning programming: Students’ perceptions, reported use and relation to performance. Computers in Human Behavior Reports, 18, 100642.



# Dodatak 1 – Anketni list


**Skala (za sva zatvorena pitanja)**

**1 – uopšte se ne slažem, 2 – ne slažem se, 3 – neutralno, 4 – slažem se, 5 – potpuno se slažem**

**A) Kratka anketa (10 zatvorenih + 3 otvorena)**

**1) Upotrebljivost i jasnoća (4 pitanja)**

1. Interfejs sistema mi je bio jasan i jednostavan za korišćenje.

2. Opisi zadataka i očekivanja (šta treba uraditi) bili su jasni.

3. Povratna informacija (status, greška, hint) bila je lako razumljiva.

4. Sistem mi je pomogao da uočim gde je problem u kodu.

**2) Kvalitet pedagoških hintova (3 pitanja)**

5. Rule-based hintovi su mi pomogli da napravim sledeći korak bez dobijanja gotovog rešenja.

6. Hintovi su bili odgovarajuće “dozirani” (prvo opšti, zatim konkretniji).

7. Hintovi su me podstakli da razumem OOP koncept, a ne samo da “prođem test”.

**3) AI hintovi (3 pitanja)**

8. AI hintovi (kada su se pojavili) bili su korisni.

9. AI hintovi nisu davali kompletno rešenje, već su me usmeravali.

10. AI hintovi su bili bezbedni za učenje (nisu me naveli da kopiram rešenje bez razumevanja).

**B) Otvorena pitanja (3)**

11. Šta ti je bilo najkorisnije u sistemu (šta ti je najviše pomoglo)?

12. Šta ti je bilo najproblematičnije ili najnejasnije?

13. Predlog: Šta bi promenio/dodao da sistem bude bolji?

