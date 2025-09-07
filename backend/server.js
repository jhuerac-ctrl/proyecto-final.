const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

let pokemons = [
  { id: 1, nombre: "Pikachu", tipo: "Eléctrico", imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png" },
  { id: 2, nombre: "Charmander", tipo: "Fuego", imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png" },
];

app.get("/pokemons", (req, res) => res.json(pokemons));

app.post("/pokemons", (req, res) => {
  const nuevo = { id: Date.now(), ...req.body };
  pokemons.push(nuevo);
  res.json(nuevo);
});

app.put("/pokemons/:id", (req, res) => {
  const id = parseInt(req.params.id);
  pokemons = pokemons.map(p => p.id === id ? { ...p, ...req.body } : p);
  res.json({ message: "Pokemon actualizado" });
});

app.delete("/pokemons/:id", (req, res) => {
  const id = parseInt(req.params.id);
  pokemons = pokemons.filter(p => p.id !== id);
  res.json({ message: "Pokemon eliminado" });
});

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
