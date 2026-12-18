"use client";

import { useState } from "react";

export default function PokemonCard({
  pokemon,
  isFavorite,
  isLiked,
  comments,
  onFavorite,
  onLike,
  onComment,
}) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [burst, setBurst] = useState(false);

  const handleLike = () => {
    setBurst(!isLiked);
    onLike();
  };

  const publish = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onComment(text.trim());
    setText("");
  };

  return (
    <div className="pk-card">
      <div className="side-actions">
        <div className="like-wrap">
          <button
            className={isLiked ? "btn-like active" : "btn-like"}
            onClick={handleLike}
            aria-label="J'aime"
          >
            ♥
          </button>
          {burst && (
            <span
              className="heart-burst"
              onAnimationEnd={() => setBurst(false)}
            >
              ♥
            </span>
          )}
        </div>
        <button
          className="btn-comment"
          onClick={() => setOpen(!open)}
          aria-label="Commentaires"
        >
          💬{comments.length}
        </button>
      </div>

      <img
        src={pokemon.sprites.other["official-artwork"].front_default}
        alt={pokemon.name}
      />
      <span>#{String(pokemon.id).padStart(3, "0")}</span>
      <strong>{pokemon.name}</strong>

      <button
        className={isFavorite ? "btn-fav active" : "btn-fav"}
        onClick={onFavorite}
      >
        {isFavorite ? "✓ Ajouté" : "☆ Ajouter"}
      </button>

      {open && (
        <div className="comments">
          <form className="comment-form" onSubmit={publish}>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Ton commentaire..."
            />
            <button type="submit">Publier</button>
          </form>

          {comments.length === 0 ? (
            <small>Aucun commentaire.</small>
          ) : (
            <ul className="comment-list">
              {comments.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
