"use client";
import { useState, useEffect } from "react";
import "./App.css";

async function fetchPokemons() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");

  const data = await res.json();

  const details = await Promise.all(
    data.results.map((p) => fetch(p.url).then((r) => r.json())),
  );

  details.sort((a, b) => a.name.localeCompare(b.name));

  return details;
}

function App() {
  const [pokemons, setPokemons] = useState([]);

  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchPokemons();

      setPokemons(data);
    };

    loadData();
  }, []);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase()),
  );

  const pokemonCards = [];

  for (let i = 0; i < filteredPokemons.length; i++) {
    const pokemon = filteredPokemons[i];

    const id = pokemon.id;

    const paddedId = `#${String(id).padStart(3, "0")}`;

    const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

    pokemonCards.push(
      <div key={id} className="card">
        <img src={imgUrl} alt={pokemon.name} className="card-img" />
        <span className="card-id">{paddedId}</span>
        <p className="card-name">{pokemon.name}</p>
      </div>,
    );
  }

  return (
    <div className="pokedex-container">
      <h1>Pokédex</h1>

      <p>The first 100 pokemons, straight from PokéAPI.</p>

      <input
        type="text"
        placeholder="Rechercher un pokémon..."
        value={search}
        onChange={handleSearchChange}
        className="search-input"
      />

      <div className="pokedex-grid">{pokemonCards}</div>
    </div>
  );
}

export default App;
