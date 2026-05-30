> ***4Navigacija***

  

Današnju vežbu počinjemo od kreirane aplikacije, koju možete naći na

adresi Potrebno da da se raspakuje u folder u kome se nalaze ostali

projekti. Nakon toga ga otvoriti izborom Open (izabrati fajl

*build.gradle.kts*)

  

> ![](vertopal_28b610a6ba834b3284830b71566f9a69/media/image1.png){width="3.859721128608924in"

> height="2.827777777777778in"}

  

Gotov projekat ima početnu stranicu koja prikazuje pozdravnu poruku, ali

poseduje i gotove fragmente, koje ćemo koristiti u toku ovog bloka.

  

> Pokrenite aplikaciju da bi potvrdili ispravnost.

>

> **4.1** **Fragmenti**

  

Aktivnost služi kao okvir koji sadrži UI fragmente i obezbeđuje UI

elemente oko fragmenata. Fragment obično funkcioniše kao *View* unutar

*layout*-a aktivnosti. Međutim, kao kod aktivnosti, moraju da naslede

klasu *Fragment* da bi mogli da se koriste.

  

> ***Dodavanje novog fragmenta-a***

>

> Novi fragment se dodaje na sledeći način:

>

> U *Project* okviru izabrati *java* folder i desnim klikom prikazati

> padajući meni. Potrebno je izabrati *New-\>Fragment-\>Fragment(Blank)*

>

> U *New Android Component* dijalogu za ime fragmenta uneti

> *TitleFragment*, a za ime *layout*-a uneti *fragment_title*.

  

![](vertopal_28b610a6ba834b3284830b71566f9a69/media/image2.png){width="3.859721128608924in"

height="2.672221128608924in"}

  

> *Programiranje mobilnih uređaja*

>

> Vidimo da je Android studio generisao puno novog koda, koji nam nije

> potrebno. Zamenite

>

> generisan .xml kod sledećim:

>

> ***\<?*xml version=\"1.0\" encoding=\"utf-8\"*?\> ***\

> **\<layout

> xmlns:android=\"http://schemas.android.com/apk/res/android\"**

> **xmlns:app=\"http://schemas.android.com/apk/res-auto\"**\

> **xmlns:tools=\"http://schemas.android.com/tools\"**\

> **tools:context=\"com.example.android.navigation.TitleFragment\"\>**

> **\<androidx.constraintlayout.widget.ConstraintLayout**\

> **android:id=\"@+id/titleConstraint\"**\

> **android:layout_width=\"match_parent\"**\

> **android:layout_height=\"match_parent\"\>**\

> **\<Button**\

> **android:id=\"@+id/playButton\"**\

> **android:layout_width=\"wrap_content\"**\

> **android:layout_height=\"wrap_content\"**\

> **android:layout_marginStart=\"@dimen/horizontal_margin\"**

> **android:layout_marginEnd=\"@dimen/horizontal_margin\"**

> **android:paddingStart=\"@dimen/button_padding\"**\

> **android:paddingEnd=\"@dimen/button_padding\"**\

> **android:text=\"Play\"**\

> **android:textColor=\"@color/colorAccent\"**\

> **android:textSize=\"@dimen/button_text_size\"**\

> **android:textStyle=\"bold\"**\

> **app:layout_constraintBottom_toBottomOf=\"parent\"**\

> **app:layout_constraintEnd_toEndOf=\"parent\"**\

> **app:layout_constraintStart_toStartOf=\"parent\"**\

> **app:layout_constraintTop_toBottomOf=\"@+id/titleImage\" /\>**

> **\<ImageView**\

> **android:id=\"@+id/titleImage\"**\

> **android:layout_width=\"0dp\"**\

> **android:layout_height=\"@dimen/image_header_height\"**

> **android:layout_marginStart=\"@dimen/horizontal_margin\"**

> **android:layout_marginEnd=\"@dimen/horizontal_margin\"**

> **android:scaleType=\"fitCenter\"**\

> **app:layout_constraintBottom_toTopOf=\"@+id/playButton\"**

> **app:layout_constraintEnd_toEndOf=\"parent\"**\

> **app:layout_constraintHorizontal_bias=\"1.0\"**\

> **app:layout_constraintStart_toStartOf=\"parent\"**\

> **app:layout_constraintTop_toTopOf=\"parent\"**\

> **app:srcCompat=\"@drawable/android_trivia\" /\>**\

> **\</androidx.constraintlayout.widget.ConstraintLayout\>**\

> **\</layout\>**

>

> Generisan je, takođe i Kotlin kod, koga treba ispraviti, na sledeći

> način:

>

> Obrisati pomoćne *par* promenljive i kod koji ih obradjuje

> (deklaracija parametara u klasi *Fragment*,

>

> funkcija *onCreate, companionObject* i funkcija *newInstance*).

> Ostaviti samo funkciju *onCreateView()*.

>

> Sada je jos samo potrebno povezati fragment sa *layout*-om u glavnom

> prozoru:

>

> Otvoriti *activity_main.xml*. Potrebno je umesto *TextView*-a dodati

> tag fragment koji prikazuje

>

> *TitleFragment*. Potrebno je uneti sledeći kod:

>

> **\<fragment**\

> **android:id=\"@+id/titleFragment\"**\

> **android:name=\"com.example.android.navigation.TitleFragment\"

> android:layout_width=\"match_parent\"**\

> **android:layout_height=\"match_parent\"/\>**

>

> Pokrenuti aplikaciju da bi potvrdili ispravnost.

  

2

  

> *3. Navigacija*

  

+-----------------------------------+-----------------------------------+

| **4.2**                           | > **Navigacija**                  |

+===================================+===================================+

+-----------------------------------+-----------------------------------+

  

> Navigation komponenta pojednostavljuje mnoge zadatke navigacije. Ovo

> omogućava

  

konzistentan princip navigacije, tako da programeri mogu da prave

različite aplikacije kod kojih će

  

navigacija raditi po istim pravilima. Jos važnije, ovim se omogućava

jednostavniji rad korisnicima. Da bi

  

> ovo bilo moguće, potrebno je poštovati univerzalne principe

> navigacije:

>

> 1.Uvek postoji jedna, početna tačka za ulazak u aplikaciju (uz mali

> izuzetak aplikacija koje zahtevaju logovanje)\

> 2.Navigacija je organizovana u vidu steka (LIFO strukture, eng.

> *BackStack*), za aktivnosti i fragmente\

> 3.UP dugme u aplikaciji funkcionalno odgovara BACK dugmetu na androidu

>

> Sada ćemo dodati dva fragmenta i povezati iz pomoću akcija.

  

<table>

<colgroup>

<col style="width: 9%" />

<col style="width: 9%" />

<col style="width: 9%" />

<col style="width: 9%" />

<col style="width: 9%" />

<col style="width: 9%" />

<col style="width: 9%" />

<col style="width: 9%" />

<col style="width: 9%" />

<col style="width: 9%" />

<col style="width: 9%" />

</colgroup>

<thead>

<tr class="header">

<th>Prvo</th>

<th>je</th>

<th>potrebno</th>

<th>dodati</th>

<th><em>gradle</em></th>

<th><em>depenendenies</em></th>

<th>za</th>

<th><em>navigation</em></th>

<th>biblioteku.</th>

<th>U</th>

<th><blockquote>

<p>fajl</p>

</blockquote></th>

</tr>

</thead>

<tbody>

</tbody>

</table>

  

> *build.gradle.kts(Module:app)* ubaciti sledeći kod:

>

> ***implementation*(\"androidx.navigation:navigation-fragment-ktx:2.8.3\")**

>

> Sledeći korak je da se kreira graf za navigaciju (nov resurs). Da bi

> ovo uradili, idite u *res* folder i

  

desnim klikom izaberite *New-\>Android Resource File*. Izaberite

*Navigation* za tip i unesite naziv

  

*navigation.xml*. Možete primetiti da se otvorio graf za navigaciju i da

se žali da ne može da pronađe

  

> *NavHostFragment.*

>

> ![](vertopal_28b610a6ba834b3284830b71566f9a69/media/image3.png){width="5.361111111111111in"

> height="2.473610017497813in"}

  

Da bi rešili ovaj problem, potrebno je povezati navigaciju sa *main

activity.* To znači da ćemo zameniti

  

> *fragmentTitle* fragmentom za navigaciju:

>

> **\<fragment**\

> **android:id=\"@+id/myNavHostFragment\"**\

> **android:name=\"androidx.navigation.fragment.NavHostFragment\"

> android:layout_width=\"match_parent\"**\

> **android:layout_height=\"match_parent\"**\

> **app:defaultNavHost=\"true\"**\

> **app:navGraph=\"@navigation/navigation\"/\>**

>

> I sada je graf za navigaciju spreman za kreiranje.

>

> 1.Da bi dodali fragment navigaciji, potrebno je da izaberete alatku

> koja ima zeleni plus sa vrha ekrana i da izaberete željeni fragment.

> Dodajte *TitleFragment* i *GameFragment*.

>

> 2.Da bi povezali ove fragmente (dodali odgovarajuću akciju, potrebno

> je povezati krug na sredini desne ivice izvorišta (u ovom slučaju

> *TitleFragment*) sa odredišnim fragmentom (u ovom slučaju

> *GameFragment*).

  

3

  

> *Programiranje mobilnih uređaja*

>

> 3.Da bi zaista moglo da se kreće kroz aplikaciju, potrebno je još

> dodati akciju za *onClickListener* kad se pritisne dugme. Postupak je

> sledeći: Otvoriti *TitleFragment.kt* i zameniti originalni kod

>

> **return inflater.inflate(R.layout.*fragment_title*, container,

> false)**

>

> sledećim kodom u onCreateView ():

>

> **val binding = DataBindingUtil.inflate\<FragmentTitleBinding\>(**\

> **inflater, R.layout.*fragment_title*, container, false)

> binding.playButton.setOnClickListener(**\

> **Navigation.createNavigateOnClickListener(**\

> **R.id.*action_titleFragment_to_gameFragment*)) return

> binding.*root***

>

> Ovim se postavlja *onClickListener*, za dugme *playButton*, tako što

> nam navigacija kreira akciju kad je kliknuto dugme, a to je da promeni

> fragment (akcija *action_titleFragment_to_gameFragment* je automatski

> kreirana kada smo povezali dva fragmenta u nav. Grafu. Njen tačan

> naziv dobijate selektovanjem veze u navigation.xml).

>

> **Napomena:** Originalno kreiran kod za inflater je morao da se

> razdvoji na dva dela: prvi koji kreira promenljivu *binding*, prilikom

> *inflate*, i drugi koji vraća. U protivnom, ne bi bilo mesta za poziv

> metoda *setOnClickListener*.

>

> ***Uslovna navigacija***

>

> U nastavku ćemo dodati uslovnu navigaciju, u zavisnosti od toga da li

> je igrač pobedio ili izgubio.

>

> Za početak, potrebno je u nav. Graf dodati dva postojeća fragmenta:

> *GameOverFragment* i *GameWonFragment*.

>

> Nakon toga, potrebno je povezati *GameFragment* sa oba nova fragmenta

> (ovo dodaje odgovarajuće akcije).

>

> Na kraju je potrebno dodati kod koji poziva jednu ili drugu akciju, u

> zavisnosti od ishoda igre. Kod se dodaje u *GameFragment.kt.* Potrebno

> je pronaći komentare sa game won i game over, da bi dodali

> odgovarajuće akcije.

>

> Ispod *Game Won* komentara dodati sledeći kod:

>

> **view.*findNavController*().navigate(R.id.*action_gameFragment_to_gameWonFragme

> nt*)**

>

> Ispod Game Over komentara dodati sličan kod:

>

> **view.*findNavController*().navigate(R.id.*action_gameFragment_to_gameOverFragm

> ent2*)**

>

> Sada je igra funkcionalna. Moguće je i kretanje kroz nju, ali samo uz

> pomoć BACK dugmeta.

>

> ***Upravljanje BackSteck-om***

>

> Sam princip kretanja kroz otvorene aktivnosti ili Fragmente se zasniva

> na principu STECK-a. Međutim, u nekim slučajevima nije potrebno da se

> vraćamo nazad kroz sve korake, već je zgodnije da povratak bude u neki

> od početnih položaja. Da bi ovo olakšali, postoji mogućnost da se zada

> vrednost argumentima akcija. Ovo je najbolje pokazati na konkretnom

> primeru: Kako trenutno stoje stvari, ukoliko ste izgubili i želite da

> se vratite na početak, potrebno je da idete unazad kroz sve otvorene

> frejmove. Lakše bi bilo da se odmah pređe na početni frejm. Ovo ćemo

> uraditi tako što ćemo kod oba prelaza sa *gameFrame* za vrednost

> atributa *popUpTo* zadati vrednost *titleFrame* (ili zadati vrednost

> *gameFrame*, a za vrednost *popUpToInclusive* izabrati *true)*.

  

4

  

> *3. Navigacija*

>

> Ovim se sa steka izbacuju redom svi frejmovi dok se ne dodje do frejma

> *TitleFrame,* pa pritiskom

>

> na UP ili Back, idete odmah na *TitleFrame*.

  

![](vertopal_28b610a6ba834b3284830b71566f9a69/media/image4.png){width="4.8861100174978125in"

height="1.8583333333333334in"}

  

Za kraj, dodaćemo akciju za kliknuto dugme u *GameOverFrame* i

*GameWonFrame*, u okviru navigacije,

  

> i dodati sledeći kod u odgovarajuće kotlin fajlove:

>

> **binding.nextMatchButton.setOnClickListener { view:View-\>**\

> **view.*findNavController*().navigate(R.id.*action_gameWonFragment_to_gameFragme

> nt*) }// dodati u GameWonFrame.kt**

>

> **binding.tryAgainButton.setOnClickListener { view:View -\>**\

> **view.*findNavController*().navigate(R.id.*action_gameOverFragment2_to_gameFrag

> ment*) } // dodati u GameOverFrame.kt**

>

> Pokrenuti aplikaciju da bi joj proverili ispravnost.

>

> ***Prikazivanje Toolbar-a (ActionBar u starijim verzijama Androida)***

>

> Ukoliko kreirana aplikacija ne prikazuje *Toolbar* (što zavisi od

> izabranog stila), potrebno ga je

>

> dodati. Procedura je sledeća:

>

> 1.Dodati *toolbar* u *activity_main layout*, na vrh, iznad nav.

> fragmenta:

>

> **\<androidx.appcompat.widget.Toolbar**\

> **android:id=\"@+id/my_toolbar\"**\

> **android:layout_width=\"match_parent\"**\

> **android:layout_height=\"?attr/actionBarSize\"**\

> **android:background=\"?attr/colorPrimary\"**\

> **android:theme=\"@style/ThemeOverlay.AppCompat.ActionBar\"

> app:popupTheme=\"@style/ThemeOverlay.AppCompat.Light\"/\>**

>

> 2.U *MainActivity* klasu dodati sledeći kod na kraj funkcije

> *onCreate*:

>

> **setSupportActionBar(findViewById(R.id.*my_toolbar*)) var bar =

> this.getSupportActionBar()**\

> **if (bar != null) {**\

> **bar.setDisplayHomeAsUpEnabled(true)**\

> **}**

>

> Pokrenite aplikaciju da bi proverili njenu ispravnost.

>

> ***Dodavanje overflow menija***

>

> Sledeći korak je dodavanje *overflow* menija koji sadrži stavku

> *About* (meni koji se otvara klikom na

>

> tri tackice u gornjem desnom uglu). Prvo je potrebno kreirati meni.

> Postupak je sledeći:

>

> 1.Dodajemo *AboutFragment* u nav. graf.

>

> • *Id* mu je već dodeljen. Potrebno mu je dodeliti ime. Za ime

> (*label*) biramo već kreiran string *title_about_trivia*.

  

5

  

> *Programiranje mobilnih uređaja*

>

> 2.Kreiramo meni. Meni je takođe resurs, pa se kreira na poznati način,

> izborom *New-\>Android* *Resource File*. Za tip izabrati *Menu* i

> uneti ime *overflow_menu*\

> 3.Dodavanje stavke (*Manu Item*) iz palete u *Design* prikazu fajla

> *overflow_menu.xml*.\

> • Za *id* uneti *aboutFragment* (što je id fragmenta koji želimo da

> prikažemo, ovaj naziv mora tačno da se napiše)\

> • Za *title* izabrati postojeći string *about*.

>

> Ovim je meni kreiran. Da bi mogao da se prikaže u okviru aplikacije,

> potrebno je da ga stavimo u

  

neki *layout*. Ako ga stavimo u *activity_main*, prikazivaće se u svakom

prozoru aplikacije. To ne želimo

  

u konkretnoj aplikaciji, pa ćemo ga staviti samo u *TitleFragment*, da

bi se prikazivao samo u njemu.

  

> Postupak je sledeći:

>

> 1.u *TitleFragment,* u metod *onCreateView* dodati sledeći kod:

>

> **setHasOptionsMenu(true)**

>

> 2.*Override* funkciju *onCreateOptionsMenu:* (postaviti kursor unutar

> klase; kombinacijom tastera Ctrl+O se dobija spisak metoda koje se

> mogu *override*-ovati; pretraživanje se vrši kucanjem naziva funkcije

> i pomoću strelica; metod se bira pritiskom na *Enter*).

>

> **override fun onCreateOptionsMenu(menu: Menu, inflater: MenuInflater)

> {** **super.onCreateOptionsMenu(menu, inflater)**\

> **inflater?.inflate(R.menu.*overflow_menu*,menu) }**

>

> 3.Override funkciju *onOptionsItemSelected*:

>

> **override fun onOptionsItemSelected(item: MenuItem): Boolean {**

> **return NavigationUI.onNavDestinationSelected(item!!,**

> **requireView().*findNavController*())**\

> **\|\| super.onOptionsItemSelected(item)}**

>

> Kao što može da se primeti, u navigaciji nije dodata veza, veće je

> odlazak u *AboutFragmet* odredjen

>

> automatski.

>

> Pokrenuti aplikaciju.

>

> ***Dodavanje podrške za UP dugme***

>

> Do sada smo koristili BACK dugme za kretanje kroz stek. Android

> aplikacija treba da poseduje i UP

  

dugme za navigaciju (strelica u gornjem levom uglu).

*NavigationControler* poseduje podršku za

  

navigaciju, u obliku biblioteke *NavigationUI*. Ova biblioteka, između

ostalog, nudi podršku za UP

  

dugme. Da bi povezali *Toolbar* na *navigation, NavigationUI* je

potreban pristup *navigation* kontroleru.

  

Potrebno je *override*-ovati metod *OnSupportNavigateUp* u okviru

*MainActivity klase.* Dopuniti funkciju

  

> na sledeći način:

>

> **override fun onSupportNavigateUp(): Boolean {**\

> **val navController=this.*findNavController*(R.id.*myNavHostFragment*)

> return navController.navigateUp() }**

>

> **Napomena:** Ako je tekst *NavigationUI* crven, izabrati prvu opciju

> pod crvenom sijalicom.

>

> Pokrenuti aplikaciju.

>

> ***Dodavanje NavigationDrawer-a \****

>

> Da bi dodali *navigationDraver*, potrebno je kreirati novi meni. Zatim

> se postojeći *layout* (u nasem

>

> slučaju *LinearLayout*) zajedno sa kreiranim menijem okruži sa

> *navigationLayout*.

>

> U nastavku vežbe dodaćemo *NavigationDrawer*, koji sadrži dve stavke.

> Prva stavka je link ka

>

> *AboutFragment*-u, a druga ka *RulesFragment*-u. Koraci su sledeći:

  

6

  

> *3. Navigacija*

>

> 1.Za početak je potrebno kreirati novi meni, *navdrawer_menu*, koji će

> da sadrži dve stavke, pod

>

> nazivom *Rules* i *About*.

>

> • Pre svega, potrebno je dodati *RulesFragment* u nav.graf\

> • Prva stavka menija treba da ima id *rulesFragment* (identičan kao

> fragment na koji

>

> ukazuje), title: \@string/rules ,\

> • Druga stavka menija je id: aboutFragment i title: \@string/about

>

> 2.Sada se kreira *navigationDrawer*, tako što se tab *drawerLayout*

> dodaje u *activity_main*, tako

>

> da obuhvati postojeći *LinearLayout* glavne aktivnosti:

>

> • Iskopirati sledeći tekst početak, pre taba *LinearLayout*

>

> **\<androidx.drawerlayout.widget.DrawerLayout

> android:id=\"@+id/drawerLayout\"**\

> **android:layout_width=\"match_parent\"

> android:layout_height=\"match_parent\"\>**

>

> • Zatvoriti tab, tako što ćete iskopirati sledeći tekst na kraj, nakon

> zatvorenog taba

>

> *LinearLayout*

>

> **\</androidx.drawerlayout.widget.DrawerLayout\>**

>

> 3.Sledeći korak je da se kreiran meni doda na kraj *drawerLayout*-a,

> posle *LinearLayout*-a:

>

> **\<com.google.android.material.navigation.NavigationView

> android:id=\"@+id/navView\"**\

> **android:layout_width=\"wrap_content\"**\

> **android:layout_height=\"match_parent\"**\

> **android:layout_gravity=\"start\"**\

> **app:menu=\"@menu/navdrawer_menu\" /\>**

>

> 4.Naredni koraci menjaju MainActivity.kt. Za početak, dodati novu

> *lateinit var* promenljivu u

>

> glavnu aktivnost:

>

> **private lateinit var drawerLayout: DrawerLayout**\

> **private lateinit var appBarConfiguration: AppBarConfiguration**

>

> 5.Proširiti kod metoda *onCreate()*:

>

> **override fun onCreate(savedInstanceState: Bundle?) {**\

> **super.onCreate(savedInstanceState)**\

> **\@Suppress(\"UNUSED_VARIABLE\")**\

> **binding =

> DataBindingUtil.setContentView\<ActivityMainBinding\>(this,

> R.layout.*activity_main*)**\

> **drawerLayout = binding.drawerLayout**\

> **val

> navController=this.*findNavController*(R.id.*myNavHostFragment*)**

> ***// The Toolbar defined in the layout has the id \"my_toolbar\".***

>

> **setSupportActionBar(findViewById(R.id.*my_toolbar*))**\

> **NavigationUI.setupActionBarWithNavController(this,navController,

> drawerLayout)**\

> ***//appBarConfiguration = AppBarConfiguration(navController.graph,

> drawerLayout)***\

> **NavigationUI.setupWithNavController(binding.navView,

> navController)** **var bar=this.getSupportActionBar()**\

> **if (bar != null) {**\

> **bar.setDisplayHomeAsUpEnabled(true)**\

> **}**\

> **}**

>

> 6.proširiti metod *onSupportNavigateUp()*, sledećim kodom:

>

> **override fun onSupportNavigateUp(): Boolean {**\

> **val

> navController=this.*findNavController*(R.id.*myNavHostFragment*)**

  

7

  

> *Programiranje mobilnih uređaja*

>

> **return NavigationUI.navigateUp(navController,drawerLayout) }**

>

> Pokrenuti aplikaciju. *Drawer* sada funkcioniše, ali ne izgleda

> najlepše. Možemo da mu dodamo još i zaglavlje.

>

> 7.Zaglavlje je tipa *layout*, pa ćemo koristiti već kreiran layout

> *nav_header*. Dodati *headerLayout* atribut na kraj *NavigationView* u

> *activity_main*. Ovim zadajemo kako će izgledati zaglavlje *Drawer*-a.

>

> **app:headerLayout=\"@layout/nav_header\"**

>

> Pokrenuti aplikaciju. Sada sve izgleda i funkcioniše kako treba.

>

> ***3.3*** ***SafeArgs***

>

> Da bi demonstrirali rad sa bezbednim argumentima, prosledićemo

> rezultate tekuće partije prilikom prelaska sa *GameFragment* na

> *GameWonFragment*. Fragmenti mogu da čuvaju argumente u obliku

> *Bundle* strukture podataka (rečnik, asocijativno polje). U *Bundle*

> se podaci čuvaju u obliku parova (ključ, vrednost). Tipovi podataka

> koji mogu da se čuvaju u *Bundle* su primitivni tipovi podataka

> (*Char*, *Int, Float*), polja...\

> Ukoliko zelimo da *fragmentA* prenese *fragmentB* dve sledeće

> vrednosti, potrebno je da prvo kreira novi *Bundle* (*argBundle*) i da

> u njega ubaci oba argumenta, u obliku parova, a zatim da kreira

> *fragmentB* i da mu prosledi argumente kao *Bundle*, kao što je

> prikazano na sledećoj slici.

>

> ![](vertopal_28b610a6ba834b3284830b71566f9a69/media/image5.png){width="4.461111111111111in"

> height="3.0166666666666666in"}

>

> Ovakav način prosleđivanja podataka ima dva problema: prvo, nije

> sigurno da odredišno fragment zna koji je tip podatka smešten u

> argument i, drugo, nije sigurno da je izvorište prosledilo ispravan

> podatak. Ove probleme uspešno rešava deo Navigacije: *SafeArgs*.

>

> *SafeArgs* je *Gradle plug-in* koji generiše kod koji olakšava

> prosleđivanje argumenata i garantuje da se argumenti uklapaju na obe

> strane. Ovaj *plug-in* se dodaje u dva koraka:\

> 1.U *build.gradle(project:TriviaGame*) se doda *dependency*:

>

> **buildscript {**\

> ***repositories* {**\

> **google()**\

> **}**\

> **dependencies {**\

> ***classpath*(\"androidx.navigation:navigation-safe-args-gradle-plugin:2.7.5\")**

  

8

  

> *3. Navigacija*

>

> **}**\

> **}**\

> 2. U build.gradle(Module:app) se dodaje *plug-in* u *plugins*, na vrhu

> fajla:

>

> **id(\"androidx.navigation.safeargs.kotlin\")**

>

> Izabrati *Build/Clean Project*, i zatim *RebuildProject*.(ili kod

> svake promene prihvatiti predlog za sinhronizaciju) Ovo će kreirati

> nove klase tipa *NavDirection*, po jednu za navigaciju iz svakog

> fragmenta. (za fragment *GameFragment*, kreirana je klasa

> *GameFragmentDirection*, sa funkcijama

> *actionGameFragmentToGameWonFragment(),

> actionGameFragmentToGameOverFragment()*). Generalno, za svaki fragment

> pod imenom *ImeFragmenta*, kreira se klasa pod imenom:

> *ImeFragmentaDirection* i sa funkcijama za sve akcije, cije se ime

> kreira (za prelaz iz frejma *ImePrvog* u frejm *ImeDrugo*) u obliku

> *actionImePrvogToImeDrugog().*

>

> Zameniti u fragmentu *GameFragment* obe instrukcije za navigaciju,

> koje koriste akcije. Umesto:

>

> **view.*findNavController*().navigate(R.id.*action_gameFragment_to_gameWonFragme

> nt*)**\

> Treba da stoji:\

> **view.*findNavController*().navigate(GameFragmentDirections.actionGameFragment

> ToGameWonFragment())**

>

> I umesto:

>

> **view.*findNavController*().navigate(R.id.*action_gameFragment_to_gameOverFragm

> ent2*)**

>

> Treba da stoji:

>

> **view.*findNavController*().navigate(GameFragmentDirections.actionGameFragment

> ToGameOverFragment2())**

>

> Svim *NavDirection* klasama je moguće dodati argumente. Za ovo je

> potrebno otvoriti navigation editor. Dodaćemo dva argumenta

> *GameWonFragment*-u.

>

> Potrebno je selektovati *GameWonFragment*. Među atributima pronaći

> Arguments i kliknuti na +.

>

> U dijalogu koji se pojavio treba uneti ime prvog argumenta,

> *numQuestions* (tipa *integer*) - ukupan broj postavljenih pitanja.

>

> I dodati još jedan argument, *numCorrect* (tipa *integer*) - broj

> tačno odgovorenih pitanja.

>

> Zbog toga što su argumenti dodati bez inicijalizacije, program neće

> moći da se kompajlira, jer sada klase za akcije traže argumente. Sada

> se pojavljuje greška u *GameFragment.kt.*

>

> Da bi prosledili argumente, potrebno ih je dodati u poziv:

>

> ![](vertopal_28b610a6ba834b3284830b71566f9a69/media/image6.png){width="2.4416655730533683in"

> height="0.8166666666666667in"}

>

> ![](vertopal_28b610a6ba834b3284830b71566f9a69/media/image7.png){width="2.448610017497813in"

> height="1.9416655730533683in"}

>

> **view.*findNavController*().navigate(GameFragmentDirections.actionGame

> FragmentToGameWonFragment(numQuestions,questionIndex))**

>

> U pozadini *NavDirections Action* klasa kreira za nas odgovarajući

> *Bundle* sa argumentima.

>

> Sa druge strane, *GameWonFragment* treba da preuzme vrednosti

> argumenata da bi mogao da ih koristi. Da bi proverili kako ovo radi,

> dodati sledeći kod u *onCreateView(*) metod u *GameWonFragment*:

  

9

  

> *Programiranje mobilnih uređaja*

>

> **val args=GameWonFragmentArgs.fromBundle(requireArguments())**\

> **Toast.makeText(*context*, \"NumCorrect: \${args.numCorrect},

> NumQuestions: \${args.numQuestions}\", Toast.*LENGTH_LONG*).show()**

>

> Prva naredba koda čita argumente iz *Bundle* (*gameWonFragmentArgs* je

> klasa koju kreira *SafeArgs*), a zatim ih prikazuje u jednostavnoj

> poruci.

>

> Kada smo se uverili da ovo radi, obrisati obe linije koda.

>

> Zameniti navigation pozive sa ID-evima akcija pozivima dgovarajucih

> *NavDirectionAction* klasa, kod *GameOverFragment*, *GameWonFragment*

> i *TitleFragment*. Pokrenite aplikaciju i proverite da li navigacija i

> dalje radi kako bi trebalo.

>

> **3.4** **Intenti**

>

> Naš primer je, do sada, radio sa navigacijom između različitih

> fragmenata. Osim toga, moguća je i navigacija između različitih

> aktivnosti u okviru aplikacija, pa čak i navigacija ka aktivnostima

> druge aplikacije.

>

> Intent ukazuje na nameru aplikacije, poput opisa akcije za koju

> aplikacija želi da bude izvršena. Intenti mogu da budu:\

> • **Eksplicitni**- koriste se za pokretanje aktivnosti koristeći

> konkretan naziv klase ciljane aktivnosti (tipično se koristi za

> aktivnosti unutar iste aplikacije). Ovim se bavi navigaciona

> komponenta.

>

> •**Implicitni**- sadrže apstraktni opis operacije koja treba da se

> izvrši (tipično za aktivnosti iz drugih aplikacija). Android je

> zadužen za biranje aplikacije koja može da izvrši traženu operaciju.

>

> Ukoliko postoji više aplikacija koje to mogu da urade, Android

> prikazuje dijalog sa listom kompatibilnih aplikacija.

>

> Intent je klasa koja koordinira prenošenje poruka između komponenti

> aplikacije, koja sadrži opis pojedine akcije koja treba da se izvrši.

>

> Ukoliko aplikacija ima više aktivnosti, potrebno je napraviti vezu

> između njih, i po potrebi preneti određene podatke. Što znači, da se

> iz jedne aktivnosti može pokrenuti (prikazati) druga aktivnost, na

> neki događaj (npr. klik dugmeta), i u tu svrhu se koristi klasa

> Intent. Ova klasa ima i druge namene, pre svega, za pokretanje

> servisa, *content provider*-a, *broadcast receiver*-a, kao i

> prenošenje podataka između aktivnosti.

>

> Svaki implicitni intent mora da sadrži:\

> • **akciju** (potpuno različita od akcija unutar nav. grafa). Neke

> opšte akcije su definisane u Intent klasi (ACTION_VIEW, ACTION_DIAL,

> ACTION_EDIT\...)

  

+-----------+-----------+-----------+-----------+-----------+-----------+

| •         | > **kat   | (definiše | podk      | akcije,   | > C       |

|           | egoriju** |           | ategoriju |           | ATEGORY_A |

|           |           |           |           |           | PP_MUSIC, |

+===========+===========+===========+===========+===========+===========+

+-----------+-----------+-----------+-----------+-----------+-----------+

  

> CATEGORY_APP_MAPS, CATEGORY_APP_GALERY, CATEGORI_APP_CALENDAR\...).

>

> • **MIME tip podatka**\

> Da bi mogle da se koriste, sve aktivnosti moraju da se registruju u

> manifestu. Eksplicitne aktivnosti se registruju u okviru activity

> taga, dok implicitno pokrenute aplikacije zahtevaju intent filter.

>

> ***Dodavanje share opcije korišćenjem Intent-a***

>

> U primeru naše aplikacije, dugme share bi trebalo da podeli sadržaj,

> koristeći drugu aplikaciju, za šta će biti potreban implicitni intent.

> U aplikaciji već postoji intent filer:

>

> \<**intent-filter**\>\

> \<**action android:name=\"android.intent.action.MAIN\"** /\>\

> \<**category android:name=\"android.intent.category.LAUNCHER\"**

> /\>\</**intent-filter**\>

  

10

  

> *3. Navigacija*

>

> Ovaj intent filter prvo registruje našu aplikaciju kao ulaznu tački za

> android (i main akciju). Takođe,

>

> definiše se da je pokreće Launcher.

>

> Koristićemo postojeći meni *winner_menu*, koji sadrži samo jednu

> stavku, koja će biti prikazana u

>

> *Action bar*-u ako ima mesta. Sada ćemo dodati ovaj meni i intent

> *GameWonFragment*-u.

>

> 1.prvo dodajemo opciju u metod *onCreateViewGameWonFragment*-a, da bi

> mogao da prikaže meni:

>

> **setHasOptionsMenu(true)**

>

> 2.Zatim *override* metoda *onCreateOptionsMenu()*, tako da *inflate*

> meni *winner_menu*:

>

> **override fun onCreateOptionsMenu(menu: Menu, inflater: MenuInflater)

> {** **super.onCreateOptionsMenu(menu, inflater)**\

> **inflater?.inflate(R.menu.*winner_menu*, menu) }**

>

> 3.Potrebno je još *override*-ovati metod *onOptionsItemSelected()*.

> Ovaj put ne koristimo nav.kontroler za kretanje u okviru naše

> aplikacije, već idemo u drugu aplikaciju korišćenjem intenta.

>

> **override fun onOptionsItemSelected(item: MenuItem): Boolean {**

> **when(item!!.*itemId*){**\

> **R.id.*share*-\>shareSuccess() }**\

> **return super.onOptionsItemSelected(item) }**

>

> 4.Zatim kreiramo metod shareSuccess(), koji zaista radi share. Metod

> prvo poziva *getShareIntent()*, koji kreira intent a zatim poziva

> *startActivity()* (za naš kreiran intent):

>

> **private fun shareSuccess(){**\

> **startActivity(getShareIntent())}**

>

> 5.Na kraju je potrebno kreirati privatan metod *GetShareIntent()* koja

> će da kreira Intent. Metod prvo čita argumente prosleđene iz

> *GameFragment* koristeći *SafeArgs* bundle i smešta ih u promenljivu

> *args*. Zatim kreira intent *shareIntent*, za akciju SEND (ovo kaže

> Androidu da se traže aplikacije registrovane sa intent filterom SEND,

> tj. za *share*). Onda postavlja tip podataka koji će biti šerovan na

> tekst, intent, tako da prikazuje tekst i postavlja extra, pratično

> tipove podataka koji će biti šerovani):

>

> **private fun getShareIntent(): Intent {**\

> **var args=GameWonFragmentArgs.fromBundle(requireArguments())** **val

> shareIntent=Intent(Intent.*ACTION_SEND*)**\

> **shareIntent.setType(\"text/plain\")**\

> **.putExtra(Intent.*EXTRA_TEXT*,**\

> **getString(R.string.*share_success_text*, args.numCorrect,**

> **args.numQuestions))**\

> **return shareIntent }**

>

> Ako pokrenemo aplikaciju, vidimo da deljenje radi kako bi trebalo.

>

> **3.5** **Dozvole (*Permissions*)**

>

> Svaki put kada Android aplikacija pristupa osetljivim informacijama

> ili ugrađenim komponentama

  

uređaja, potrebno je da zatraži autorizaciju od strane korisnika za

njihovo korišćenje. Korisnik odobrava

  

pristup nad tim resursima, najčešće prilikom same instalacije aplikacije

ili ukoliko ta aplikacija

  

> neposredno zatraži pristup informacijama za vreme aktivnog korišćenja.

>

> Dozvole (engl. *permissions*) su važne zbog sigurnosti sistema i

> privatnih resursa koje korisnik ne

  

želi da deli sa drugim aplikacijama. U slučaju da aplikacija koristi

takve podatke, potrebno je definisati

  

11

  

> *Programiranje mobilnih uređaja*

>

> dozvole u *AndroidManifest.xml* fajlu koje daju uvid korisniku nad

> kojim resursima ta aplikacija traži pristup.

>

> Sledi primer dodavanja dozvole za pristup kameri:

>

> **\<manifest xlmns:android\...\> \<uses-permission**\

> **android:name=\"android.permission.CAMERA\"/\> \</uses-permission\>

> \</manifest\>**

>

> Dozvole se klasifikuju u odnosu na nivo pristupa resursima, među

> kojima su najvažnije normalne i opasne dozvole.

>

> Kod normalnih dozvola postoji veoma mali rizik da se naruši

> korisnikova privatnost, funkcije drugih aplikacija ili operativnog

> sistema. Primer ovakvih dozvola su: pristup alarmima, WiFi-u,

> *Bluetooth*-u, informacijama kao što je vremenska zona i sl. Ako

> aplikacija definiše normalnu dozvolu, sistem automatski odobrava njeno

> korišćenje.

>

> Opasne dozvole pristupaju resursima koji potencijalno mogu da naruše

> korisnikovu privatnost ili funkcionisanje nekih drugih komponenti

> uređaja. Primer ovakvih dozvola su: pristup kontaktima, pozivima, SMS

> porukama, eksternoj ili internoj memoriji, lokaciji, kameri i sl.

> Ovakve dozvole nisu automatski odobrene od strane sistema već korisnik

> mora eksplicitno da ih potvrdi.

  

12