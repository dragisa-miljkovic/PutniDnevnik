### Шта је  XML?

XML - *Extensible Markup Language* - сличан је HTML, оба су језици за представљање података.
Код XML тагови представљају податке, немају предефинисана имена као код HTML.
Равијен из *Standard Generalized Markup Language* (SGML).
Једноставан је, скалабилан, у Андрод програмирању служи да раздвоји дизајн интерфејса од логике апликације.
XML се код Андроид ОС користи за имплементацију података везаних за кориснички интерфејс.
```xml
<ime_taga>Hello World!</ime_taga>
```
---
### Улога XML у дизајну UI за Андроид
Користи се за имплементирање корисничког интерфејса андроид апликација.
UI је изграђен у виду хијерархије:
- Креира се помоћу  **ViewGroups** (нпр. `LinearLayout`, `RelativeLayout`) и **Views** (нпр. `TextView`, `Button`).
- ViewGroups организује у оквиру себе друге "погледе"  (нпр. може се угнездити `RelativeLayout` унутар `LinearLayout`).
        
- Пример креирања вертикалног распореда са текстуелним пољима и пољима за унос:
```xml
<LinearLayout>
  <TextView ... />
  <RelativeLayout>
    <EditText ... />
    <Button ... />
  </RelativeLayout>
</LinearLayout>
```

---
### Пример мапирања XML у UI 

```xml
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:orientation="vertical"
    android:gravity="right"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <!-- Slika -->
       <ImageView
       android:gravity="center"
       android:src="@drawable/ftnkmlogo"
       android:padding="10dp"
       android:layout_width="match_parent"
       android:layout_height="100dp" />

    <!-- Tekst -->
        <TextView
        android:text="ftn.pr.ac.rs"
        android:padding="10dp"
        android:textColor="#f00"
        android:gravity="center"
        android:fontFamily="sans-serif-light"
        android:textSize="36sp"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"/>

    <!-- Dugme -->
       <Button
       android:text="ФТНКМ"
       android:gravity="center"
       android:background="#58f"
       android:padding="10dp"
       android:textSize="36sp"
       android:textColor="#fff"
       android:layout_width="match_parent"
       android:layout_height="wrap_content"/>

</LinearLayout>
```

---
### Пример мапирања XML у UI 
![[Pasted image 20250215234808.png]]

---
### XML фајлови који се користе приликом развоја Андроид апликација

1. **Layout XML** (`res/layout/`):
    - Дефинише UI елементе (нпр. `activity_main.xml`)
2. **AndroidManifest.xml** (`app/src/main/`):
    - Декларише компоненете апликације (активности, дозволе)
3. **strings.xml** (`res/values/`):
    - Чува стрингове који се користе за локализацију        
4. **themes.xml** (`res/values/`):
    - Дефинише стилове и теме на нивоу целе апликације (нпр. теме, боје, итд)
5. **Drawable XML** (`res/drawable/`):
    - Креирање графичких елемената (нпр. градијенти, иконице, итд)
6. **colors.xml** (`res/values/`):
    - Централизује кодове боја зарад конзинтентности

---
### Предност коришћења XML за Андроид

- **Раздвајање задужења**: дизајн UI (XML) се раздваја од пословне логике (Java/Kotlin)
- **Ефикасност**: једноставна синтакса која чини распоређивање елемената брзим и лако измењивим
- **Скалабилност**: лако је изменити распоред без потребе за мењањем програмског кода    

---
### Практични пример: израда једноставног корисничког интерфејса

- **Кораци**:
    1. Креирајте `LinearLayout` са вертикалном оријентацијом        
    2. Додајте `TextView` за наслове     
    3. Угнездите `RelativeLayout` за поља за унос (`EditText`) и `Button`

Приступ који се прпоручује:        
    - Користите `wrap_content` и `match_parent` за респонзивно мењање величине
    - Користите `strings.xml`/`colors.xml` за поновно коришћење стрингова и боја

---
# 