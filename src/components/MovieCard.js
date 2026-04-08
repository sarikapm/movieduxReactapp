import React from "react";
import "../styles.css";

//creating MovieCard props
export default function MovieCard({ movie, isWatchlisted, toggleWatchlist }) {
  //movieCard shld also know whether it is watchlisted or not, so we add toggle here too
  //to pass on to onError
  const handleError = (e) => {
    e.target.src = "images/default.jpg";
  };

  //to color the rating
  const getRatingClass = (rating) => {
    if (rating >= 8) {
      return "rating-good"; //return green
    } else if (rating >= 5 && rating < 8) {
      return "rating-ok"; //yello
    } else {
      return "rating-bad"; //red
    }
  };

  return (
    <div key={movie.id} className="movie-card">
      {/* whenever we right the js code, we use the {} to write js code in react */}
      {/* here we have to use backtick `` for interpreating */}
      <img
        src={`images/${movie.image}`}
        alt={movie.title}
        onError={handleError} //onError is a js event used when the specified image is not getting loaded, whatever is assigned to onError will gets executed
      ></img>
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.title}</h3>
        <div>
          <span className="movie-card-genre">{movie.genre}</span>{" "}
          {/* The <span> tag is an inline container used to mark up a part of a text, or a part of a document. */}
          {/* <p className="movie-card-rating">{movie.rating}</p> */}
          {/* to add color the rating */}
          {/* we have {} to className is bcz we are writing a js code */}
          <span className={`movie-card-rating ${getRatingClass(movie.rating)}`}>
            {movie.rating}
          </span>
        </div>

        {/* label for toggling the movie card to add or remove to watchlist */}
        <label className="switch">
          <input
            type="checkbox"
            checked={isWatchlisted}
            onChange={() => toggleWatchlist(movie.id)}
          ></input>

          <span className="slider">
            <span className="slider-label">
              {isWatchlisted ? "In Watchlist" : "Add to Watchlist"}
            </span>
          </span>
        </label>
      </div>
    </div>
  );
}
