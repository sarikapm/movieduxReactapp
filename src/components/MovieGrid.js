import React from "react";
import { useState, useEffect } from "react";
import "../styles.css";
import MovieCard from "./MovieCard";

//after moving the movie state n useEffect we have to pass the movies as argument to MovieGrid Componet
export default function MovieGrid({ movies, watchlist, toggleWatchlist }) {
  //we have moved this movies state and movie useEffect from MovieGrid component to App.js bcz this movies state shld also be accessable to watchlist component
  //   const [movies, setMovies] = useState([]); //here by default we have to specify empty array as value ro useState

  //for search
  const [searchTerm, setSearchTerm] = useState("");
  //func to handle search
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const [genre, setGenre] = useState("All genres");
  const handleGenreChange = (e) => setGenre(e.target.value);

  const [rating, setRating] = useState("All");
  const handleRatingChange = (e) => setRating(e.target.value);
  //filtering the genre
  const matchesGenre = (movie, genre) => {
    return (
      genre === "All genres" ||
      movie.genre.toLowerCase() === genre.toLowerCase()
    );
  };

  //filtering the searchTerm
  const matchesSearchTerm = (movie, searchTerm) => {
    return movie.title.toLowerCase().includes(searchTerm.toLowerCase());
  };

  const matchesRating = (movie, rating) => {
    switch (rating) {
      case "All":
        return true;
      case "Good":
        return movie.rating >= 8;
      case "OK":
        return movie.rating >= 5 && movie.rating < 8;
      case "Bad":
        return movie.rating < 5;
      default:
        return false;
    }
  };

  //for filtering the movie when search is performed
  const filteredMovies = movies.filter(
    (movie) =>
      // movie.title.toLowerCase().includes(searchTerm.toLowerCase())
      matchesGenre(movie, genre) &&
      matchesSearchTerm(movie, searchTerm) &&
      matchesRating(movie, rating),
  );

  //we have moved this movies state and movie useEffect from MovieGrid component to App.js bcz this movies state shld also be accessable to watchlist component

  //   useEffect(() => {
  //     //manually setting the data
  //     // const m = ['a','b','c','d'];
  //     // setMovies(m)   //this re-renders the state

  //     //get the movies data from json file
  //     fetch("movies.json")
  //       .then((response) => response.json())
  //       .then((data) => setMovies(data));
  //   }, []); // [] is used to specify the any info on when this effect shld appear again

  // return (<div>{movies.length}</div>);

  //   return (
  //     <div className="movies-grid">
  //       {movies.map((movie) => (
  //         // we create key - react to know the Unique identifier for each movie
  //         <div key={movie.id} className="movie-card">
  //           {/* whenever we right the js code, we use the {} to write js code in react */}
  //           {/* here we have to use backtick `` for interpreating */}
  //           <img src={`images/${movie.image}`} alt={movie.title}></img>
  //           <div className="movie-card-info">
  //             <h3 className="movie-card-title">{movie.title}</h3>
  //             <p className="movie-card-genre">{movie.genre}</p>
  //             <p className="movie-card-rating">{movie.rating}</p>
  //           </div>
  //         </div>
  //       ))}
  //     </div>
  //   );

  //using props - MovieCard
  return (
    <div>
      {/* search bar */}
      <input
        type="text"
        className="search-input"
        placeholder="search moviess...."
        value={searchTerm}
        onChange={handleSearch}
      />

      <div className="filter-bar">
        <div className="filter-slot">
          <label>Genre</label>
          <select
            className="filter-dropdown"
            value={genre}
            onChange={handleGenreChange}
          >
            <option>All genres</option>
            <option>Action</option>
            <option>Drama</option>
            <option>Fantasy</option>
            <option>Horror</option>
          </select>
        </div>
        <div className="filter-slot">
          <label>Rating</label>
          <select
            className="filter-dropdown"
            value={rating}
            onChange={handleRatingChange}
          >
            <option>All</option>
            <option>Good</option>
            <option>OK</option>
            <option>Bad</option>
          </select>
        </div>
      </div>

      <div className="movies-grid">
        {filteredMovies.map((movie) => (
          // below movie={movie} , movie-argument name from MovieCard and {movie}-value to that argument
          //React to keep track of movies we introduce a key which stores unique value for each movie
          <MovieCard
            movie={movie}
            key={movie.id}
            toggleWatchlist={toggleWatchlist}
            isWatchlisted={watchlist.includes(movie.id)} //here isWatchlisted can be true/false bcz we are in MovieGrid component.
          ></MovieCard> //isWatchlisted will be true if movie id is present in watchlist
        ))}
      </div>
    </div>
  );
}

//state -> to maintain the component data
//when the value of the state changes, UI will re-renders and reflects the changes
