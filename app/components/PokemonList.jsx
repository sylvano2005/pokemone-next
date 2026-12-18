"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import PokemonCard from "./PokemonCard";
import useStoredState from "./useStoredState";

const toggle = (list, id) =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

export default function PokemonList({
  onlyFavorites = false,
  onlyLikes = false,
}) {
  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useStoredState("favorites", []);
  const [likes, setLikes] = useStoredState("likes", []);
  const [comments, setComments] = useStoredState("comments", {});

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");
        const data = await res.json();
        const details = await Promise.all(
          data.results.map((p) => fetch(p.url).then((r) => r.json())),
        );
        setPokemons(details.sort((a, b) => a.name.localeCompare(b.name)));
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };
    loadData();
  }, []);

  const list = pokemons
    .filter((p) => !onlyFavorites || favorites.includes(p.id))
    .filter((p) => !onlyLikes || likes.includes(p.id))
    .filter((p) => p.name.includes(search.toLowerCase()));

  let title = "Tous les Pokémon";
  if (onlyFavorites) title = "Mes Favoris";
  if (onlyLikes) title = "Mes Pokémon aimés";

  let message = "";
  if (loading) message = "Chargement...";
  else if (pokemons.length === 0)
    message = "Erreur de chargement. Actualise la page.";
  else if (onlyFavorites && favorites.length === 0)
    message = "Ta liste de favoris est vide.";
  else if (onlyLikes && likes.length === 0)
    message = "Tu n'as encore aimé aucun Pokémon.";
  else if (list.length === 0) message = "Aucun Pokémon trouvé.";

  return (
    <main>
      {(onlyFavorites || onlyLikes) && (
        <Link href="/" className="btn-home">
          ← Retour à l'accueil
        </Link>
      )}
      <h2>{title}</h2>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Rechercher un pokémon..."
      />
      {message && <p>{message}</p>}

      <div className="pk-grid">
        {list.map((p) => (
          <PokemonCard
            key={p.id}
            pokemon={p}
            isFavorite={favorites.includes(p.id)}
            isLiked={likes.includes(p.id)}
            comments={comments[p.id] || []}
            onFavorite={() => setFavorites(toggle(favorites, p.id))}
            onLike={() => setLikes(toggle(likes, p.id))}
            onComment={(c) =>
              setComments({
                ...comments,
                [p.id]: [...(comments[p.id] || []), c],
              })
            }
          />
        ))}
      </div>
    </main>
  );
}
