# Appizza kod

Ovo je kompletan skup fajlova za `Appizza` primer iz poglavlja 15-18.

Kako da pokrenes projekat u Android Studio:

1. Napravi novi projekat preko `Empty Activity` sablona.
2. Koristi paket `rs.ac.ftn.appizza`.
3. Minimum SDK moze da bude `25`.
4. Iz novog projekta prekopiraj ove fajlove preko odgovarajucih putanja u `app/src/main/`.
5. Ako Android Studio generise svoje `Theme.kt`, `Color.kt` i slicno, mozes da ih zamenis ovim fajlovima iz `ui/theme/`.

Fajlovi koje treba prekopirati:

- `app/src/main/java/rs/ac/ftn/appizza/MainActivity.kt`
- `app/src/main/java/rs/ac/ftn/appizza/model/Dodatak.kt`
- `app/src/main/java/rs/ac/ftn/appizza/model/DodatakPolozaj.kt`
- `app/src/main/java/rs/ac/ftn/appizza/model/Pizza.kt`
- `app/src/main/java/rs/ac/ftn/appizza/ui/DodatakPrikaz.kt`
- `app/src/main/java/rs/ac/ftn/appizza/ui/DodatakPolozajDialog.kt`
- `app/src/main/java/rs/ac/ftn/appizza/ui/PizzaHeroImage.kt`
- `app/src/main/java/rs/ac/ftn/appizza/ui/PizzaScreen.kt`
- `app/src/main/java/rs/ac/ftn/appizza/ui/theme/AppizzaTheme.kt`
- `app/src/main/java/rs/ac/ftn/appizza/ui/theme/Color.kt`
- `app/src/main/res/values/strings.xml`
- svi fajlovi iz `app/src/main/res/drawable/`

Napomena:

- Ovde koristim `rememberSaveable` sa prilagodjenim `Saver`-om za klasu `Pizza`, tako da nije potreban `kotlin-parcelize` plugin.
- Kod je uskladjen sa srpskim imenima iz skripte: `Dodatak`, `DodatakPolozaj`, `ListaDodataka`, `DodatakPrikaz`.
- Kod pretpostavlja moderan `Empty Activity` Compose projekat sa Material 3 podrskom.



[ ] ovo je task
