const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", "views");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

// In-memory store — deliberate for this project, see CURRICULUM.md.
// Module 1+ will add routes that mutate this array.
let contacts = [
  { id: 1, name: "Ada Lovelace", email: "ada@example.com", phone: "555-0101" },
  {
    id: 2,
    name: "Grace Hopper",
    email: "grace@example.com",
    phone: "555-0102",
  },
  { id: 3, name: "Alan Turing", email: "alan@example.com", phone: "555-0103" },
];

let nextId = 4;

app.get("/", (req, res) => res.redirect("/contacts"));

app.get("/contacts", (req, res) => {
  res.render("contacts/index", { contacts });
});

app.post("/contacts", (req, res) => {
  const { name, email, phone } = req.body;
  const newContact = {
    id: nextId,
    name,
    email,
    phone,
  };
  contacts.push(newContact);
  nextId = nextId + 1;
  res.render("contacts/_row", { contact: newContact }, (err, htmlA) => {
    res.render("contacts/_count", { contacts }, (err, htmlB) => {
      res.send(htmlA + htmlB);
    });
  });
});

app.get("/contacts/search", (req, res) => {
  const query = req.query.search;
  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(query.toLowerCase()),
  );
  res.render("contacts/_rows", { contacts: filteredContacts });
});

app.delete("/contacts/:id", (req, res) => {
  const id = Number(req.params.id);
  contacts = contacts.filter((contact) => contact.id !== id);
  res.render("contacts/_count", { contacts }, (err, html) => {
    res.send(html);
  });
});

app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});
