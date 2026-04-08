import React from "react";
import "../styles.css";
import MovieCard from "./MovieCard";

export default function Watchlist({ movies, watchlist, toggleWatchlist }) {
  return (
    <div>
      <h1 className="title">Your Watchlist</h1>
      <div className="watchlist">
        {/* jsx code to add the watchlisted moviecards into watchlist screen */}
        {watchlist.map((id) => {
          const movie = movies.find((movie) => movie.id === id);
          return (
            <MovieCard
              key={id}
              movie={movie}
              toggleWatchlist={toggleWatchlist}
              isWatchlisted={true}
            ></MovieCard>
          );
          //  we use toggleWatchlist here in Watchlist componet bcz this allows us to add and remove movies from watchlist page
          //  here isWatchlisted is always true bcz we are in Watchlist component and here we will only see watchlisted movies.All the movie cards that we see in  watchlist page are Watchlisted movies so it is always true here
        })}
      </div>
    </div>
  );
}
