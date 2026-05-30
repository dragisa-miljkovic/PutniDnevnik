const express = require('express');
const app = express();
// Definišemo port na kojem će aplikacija slušati
const port = 3000;
// Definišemo rutu za GET zahtev na root ('/') adresi
app.get('/', (req, res) => {
  // Kada korisnik poseti root adresu, šaljemo odgovor sa tekstom 'Hello World!'
  res.send('Hello World!');
});
app.get('/about', (req, res) => {
  res.send('Ovo je About stranica.');
});
// Pokrećemo server da sluša na definisanom portu
app.listen(port, () => {
  // Ispisujemo poruku u konzoli da je aplikacija aktivna i na kojoj adresi
  console.log(`Aplikacija je aktivna na adresi http://localhost:${port}`);
});
== pr2_users.js ================================================
const users = [
    {
      id: 1,
      username: 'john',
      email: 'john@matf.bg.ac.rs',
      password: 'john123',
      status: 'active',
    },
    {
      id: 3,
      username: 'maja',
      email: 'maja@gmail.com',
      password: 'maja123',
      status: 'inactive',
    }
  ];
  module.exports = users;   //export default users;
== pr2_api.js ================================================
const express = require('express');
// Uvozimo korisnike iz lokalnog modula pr2_users.js
const users = require('./pr2_users.js');
const app = express();
const port = 3000;
// GET zahtev ka ruti http://localhost/api/users
app.get('/api/users', (req, res) => {
  res.status(200);
  res.set('Content-Type', 'application/json');
  res.send(JSON.stringify(users));
  // res.status(200);
  // res.json(users);
  // res.status(200).json(users)
});
app.listen(port, () => {
  // Ispisujemo poruku u konzoli da je aplikacija aktivna i na kojoj adresi
  console.log(`Aplikacija je aktivna na adresi http://localhost:${port}`);
});
==================================================
// GET zahtev ka ruti http://localhost/api/users/:id
app.get('/api/users/:id', (req, res) => {
  const isFound = users.some((user) => user.id === parseInt(req.params.id));
  if (isFound) {
    const user = users.filter((user) => user.id === parseInt(req.params.id));
    res.status(200);
    res.json(user);
  } else {
    res.status(404);
    res.send();    // Šaljemo prazan odgovor
    // res.status(404).send({ error: `Ne postoji korisnik sa identifikatorom ${req.params.id}!` });
  }
});
==================================================
// POST zahtev ka ruti http://localhost/api/users
const {urlencoded, json} = require('body-parser');
// Middleware za parsiranje JSON podataka iz tela zahteva
app.use(json());
// Middleware za parsiranje URL enkodovanih podataka iz tela zahteva
app.use(urlencoded({extended: false}));
app.post('/api/users/', (req, res) => {
  // Proveravamo da li su prisutni svi potrebni podaci u telu zahteva
  if (!req.body.username || !req.body.password || !req.body.email) {
    res.status(400); // 400 (Bad Request)
    res.send();
  } else { // Ako su svi podaci prisutni, kreiramo novi objekat korisnika
    const newUser = {
      id: 23, // Postavljamo ID na 23 (ovde bi obično bio generisan automatski)
      username: req.body.username,
      email: req.body.email,
      password: req.body.password,
      status: 'active',
    };
    // Dodajemo novog korisnika u niz korisnika
    users.push(newUser);
    // Vraćamo status 201 (Created) i novog korisnika kao JSON odgovor
    res.status(201).json(newUser);
  }
});
==================================================
// iz konzole
fetch('http://localhost:3000/api/users/', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    username: 'newuser',
    email: 'newuser@example.com',
    password: 'password123',
    status: 'active'
  }),
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
==================================================
// PUT zahtev ka ruti http://localhost/api/users/:id
app.put('/api/users/:id', (req, res) => {
  // Proveravamo da li postoji korisnik sa zadatim ID-jem
  const isFound = users.some((user) => user.id === parseInt(req.params.id));

  if (isFound) {
    // Uzimamo podatke za ažuriranje lozinke iz tela zahteva
    const updatePasswordInfo = req.body;

    users.forEach((user) => {
      // Proveravamo da li ID korisnika odgovara ID-ju iz zahteva
      if (user.id == parseInt(req.params.id)) {
        // Proveravamo da li trenutna lozinka iz zahteva odgovara lozinci korisnika
        if (updatePasswordInfo.currentPassword != user.password) {
          // Ako trenutna lozinka nije tačna, vraćamo status 400 (Bad Request)
          res.status(400).send();
        } else {
          // Ako je trenutna lozinka tačna, ažuriramo lozinku korisnika
          user.password = updatePasswordInfo.newPassword;
          // Vraćamo status 200 (OK)
          res.status(200).send();
        }
      }
    });
  } else {
    // Ako korisnik nije pronađen, vraćamo status 404 (Not Found)
    res.status(404).send();
  }
});
==================================================

// DELETE zahtev ka ruti http://localhost/api/users/:id
app.delete('/api/users/:id', (req, res) => {
  // Proveravamo da li postoji korisnik sa zadatim ID-jem
  const isFound = users.some((user) => user.id === parseInt(req.params.id));

  if (isFound) {
    // Deklarišemo promenljivu za indeks korisnika kojeg ćemo obrisati
    let deleteUserIndex;
    // Iteriramo kroz sve korisnike
    users.forEach((user, index) => {
      // Proveravamo da li ID korisnika odgovara ID-ju iz zahteva
      if (user.id === parseInt(req.params.id)) {
        // Ako ID odgovara, čuvamo indeks korisnika
        deleteUserIndex = index;
        return;
      }
    });
    // Brišemo korisnika iz niza na osnovu sačuvanog indeksa
    users.splice(deleteUserIndex, 1);
    // Vraćamo status 200 (OK)
    res.status(200).send();
  } else {
    // Ako korisnik nije pronađen, vraćamo status 404 (Not Found)
    res.status(404).send();
  }
});
== users ================================================
const uuid = require('uuid');
const users = [

  {
    id: '53eba886-e0dc-4bc6-9a75-89f66ffc0cef',
    username: 'klara',
    email: 'klara@gmail.com',
    password: 'klara123',
    status: 'active',
  },
];

const getAllUsers = () => {   return users;
};

const getUserById = (id) => {
  const findUsers = users.filter((user) => user.id == id);
  return findUsers.length > 0 ? findUsers[0] : null;
};

const getUserByUsername = (username) => {
  const findUsers = users.filter((user) => user.username == username);
  return findUsers.length > 0 ? findUsers[0] : null;
};

const getUsersByStatus = (status) => {
  const usersWithStatus = users.filter((user) => user.status == status);
  return usersWithStatus;
};

const addNewUser = (username, email, password) => {
  let isAdded = false;
  const newUser = {
    id: uuid.v4(),
    username,
    email,
    password,
    status: 'active',
  };
  const user = getUserByUsername(username);
  if (user == null) {
    users.push(newUser);
    isAdded = true;
  }
  return isAdded;
};

const changeUserPassword = (username, oldPassword, newPassword) => {
  const foundUser = users.find(user => user.username == username && user.password == oldPassword);
  if (!foundUser) {
    return false;
  }
  foundUser.password = newPassword;
  return true;
};

const deleteUser = (username) => {
  const userIndex = users.findIndex(user => user.username == username);
  if (userIndex == -1) {
    return false;
  }
  users.splice(userIndex, 1);
  return true;
};

module.exports = {
  getAllUsers,
  getUserById,
  getUserByUsername,
  getUsersByStatus,
  addNewUser,
  changeUserPassword,
  deleteUser,
};

== user_demo ================================================
const users = require('./users');
let user;
user = users.getUserById('53eba886-e0dc-4bc6-9a75-89f66ffc0cef');
console.log('By id: ', user);
user = users.getUserByUsername('pavle');
console.log('By username: ', user);
const activeUsers = users.getUsersByStatus('active');
console.log('Active users: ', activeUsers);
// users.addNewUser('marko', 'marko@gmail.com', 'snow_time');
// console.log(users.getAllUsers());
==================================================
== static content ================================================
U direktorijumu public:

style:
  *{
    background-color: orange;
    color: white;
  }
about.html
index.html
== single file delivery ================================================
const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 5000;
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
app.listen(port, () => {
  console.log(`Aplikacija je aktivna na adresi http://localhost:${port}`);
});
== static file delivery ===============================================
const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 5000;
app.use(express.static(path.join(__dirname, 'public')));
app.use(function (req, res, next) {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});
app.listen(port, () => {
  console.log(`Aplikacija je aktivna na adresi http://localhost:${port}`);
});
==================================================
ШАБЛОНИ
==================================================
dir templates
dir views
  404.html
  user.ejs

    <title>User Info</title>
      href="https://stackpath.bootstrapcdn.com/bootstrap/4.4.1/css/bootstrap.min.css"
  </head>
  <body>
    <% if (user == null ) { %>
    <div class="alert alert-info text-center" role="alert">
      Unknown user!
    </div>
    <%} else {%>
    <div class="card text-center" style="background-color: orange;">
      <div class="card-header">
        User info
      </div>
      <ul class="list-group list-group-flush">
        <li class="list-group-item">Username: <%= user.username %></li>
        <li class="list-group-item">Email: <%= user.email %></li>
        <li class="list-group-item">Password: <%= user.password %></li>
      </ul>
    </div>
    <%}%>    ------------------------------------------------
 users.ejs
    <title>Users Info</title>
      href="https://stackpath.bootstrapcdn.com/bootstrap/4.4.1/css/bootstrap.min.css"
    <h1><%=title%></h1>
    <br />
    <% users.forEach(user => { %>
    <div class="card" style="width: 25rem; background-color: orange;">
      <div class="card-header">
        User info
      </div>
      <ul class="list-group list-group-flush">
        <li class="list-group-item">Username: <%= user.username %></li>
        <li class="list-group-item">Email: <%= user.email %></li>
        <li class="list-group-item">Password: <%= user.password %></li>
      </ul>
    </div>
    <br />
    <%})%>   ------------------------------------------------
== user ================================================
const express = require('express');
const users = require('../users/users');
const app = express();
const port = process.env.PORT || 3000;
app.set('view engine', 'ejs');
app.set('views', 'views/');
app.get('/api/users/:id', (req, res) => {
  const user = users.getUserById(req.params.id);
  res.render('user.ejs', { user: user });
});
app.listen(port, () => {
  console.log(`Aplikacija je aktivna na adresi http://localhost:${port}`);
});
== all users ================================================
const express = require('express');
const users = require('../users/users');
const app = express();
const port = process.env.PORT || 3000;
app.set('view engine', 'ejs');
app.set('views', 'views/');
app.get('/api/users', (req, res) => {
  const allUsers = users.getAllUsers();
  res.render('users.ejs', { title: 'All users', users: allUsers });
});

app.listen(port, () => {
  console.log(`Aplikacija je aktivna na adresi http://localhost:${port}`);
});

==================================================

==================================================

==================================================

==================================================

==================================================

==================================================
ROUTER
==================================================
U fajlu `users.js` prvo ćemo učitati modul sa podacima, a potom i kreirati ruter i pridružiti mu akcije. Akcije na nivou rutera ćemo sada zadavati relativno u odnosu na putanju `/api/users/` pa će tako, na primer, prethodnom pozivu `app.get('/api/users', (req, res)=>{...})` odgovarati poziv `router.get('/api/users', (req, res)=>{...})`, a pozivu `app.get('/api/users/:id', (req, res)=>{...})` poziv `router.get('/api/users/:id', (req, res)=>{...})`. Kodovi koje ove funkcije treba da sadrže će biti istovetni kodovima koje smo do sada implementirali. Da bi ruter bilo moguće koristiti, ostaje još izvesti ga na nivou modula naredbom `module.exports=router;`. Sledeći kod sadrži kostur opisanog rutera.
== routes/api/users.js  ================================================
const users = require('../../users.js');

const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  // kod za obradu 
});

router.get('/:id', (req, res) => {
  // kod za obradu 
});

router.post('/', (req, res) => {
  // kod za obradu 
});

router.put('/:id', (req, res) => {
  // kod za obradu 
});

router.delete('/:id', (req, res) => {
  // kod za obradu 
});

module.exports = router;
=== home/app.js ===============================================
const express = require('express');
const {urlencoded, json} = require('body-parser');

const app = express();
const port = 3000;

app.use(json());
app.use(urlencoded({extended: false}));

const usersRoutes = require('./routes/api/users');
app.use('/api/users', usersRoutes);

app.listen(port, () => {
  console.log(`Aplikacija je aktivna na adresi http://localhost:${port}`);
});
==================================================
Jedan način nadgradnje ovakvog ponašanje je korišćenje regularnih
 izraza za opisivanje ruta kojima se mogu ignorisati nepotrebna 
 proširenja. Na primer, zadavanjem putanje u obliku `/:id/?.*` 
Ukoliko ovo nije smisleno na nivou same aplikacije može se, u duhu 
REST arhitekture, vratiti statusni kod iz kategorije kodova većih 
ili jednakih od `500` i odgovarajući opis greške.
== middle ================================================
const app = express();
const port = 3000;

const logger = (req, res, next) => {
  console.log('Zahtev je generisan!');
  next();
};

app.use(logger);

app.get('/api/users', (req, res) => {
  res.status(200).json(users);
});

app.listen(port, () => {
  console.log(`Aplikacija je aktivna na adresi http://localhost:${port}`);
});
== static ================================================
const express = require('express');
const path = require('path');

const app = express();
const port = 4000;

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`Aplikacija je aktivna na adresi http://localhost:${port}`);
});
== static ================================================
app.use(express.static(path.join(__dirname, 'public')));

app.use(function (req, res, next) {
  res.status(404).sendFile(path.join(__dirname, '404.html'));
});
==================================================

==================================================

==================================================

==================================================

==================================================

==================================================

==================================================

==================================================

==================================================
