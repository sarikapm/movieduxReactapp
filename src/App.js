import logo from "./logo.svg";
import "./App.css";
import "./styles.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MovieGrid from "./components/MovieGrid";
import Watchlist from "./components/Watchlist";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";

function App() {
  //we have moved this movies state and useEffect from MovieGrid component to App.js bcz this movies state shld also be accessable to watchlist component
  const [movies, setMovies] = useState([]); //here by default we have to specify empty array as value ro useState
  useEffect(() => {
    //manually setting the data
    // const m = ['a','b','c','d'];
    // setMovies(m)   //this re-renders the state

    //get the movies data from json file
    fetch("movies.json")
      .then((response) => response.json())
      .then((data) => setMovies(data));
  }, []); // [] is used to specify the any info on when this effect shld appear again

  //create watchlist state
  const [watchlist, setWatchlist] = useState([]);

  //handle toggle for adding n removing the movie id's to watchlist
  const toggleWatchlist = (movieId) => {
    // prev is the previous state of setWatchlist hook
    //what we are doing - checking if previous state includes that movieId? if it does include then we are filtering to removing it and if the movieId is not present in the previous state of watchlist then we are adding the movieId to prev state
    // [..prev, movieId] we are amking use of spread operator for taking all the id's in the watchlist and adding a new id. bcz state is immutable. we cannot change the state directly. First we have to take the old state, copy it using spread operator and then edit
    setWatchlist((prev) =>
      prev.includes(movieId)
        ? prev.filter((id) => id != movieId)
        : [...prev, movieId],
    );
  };

  return (
    <div className="App">
      {/* <header className="header">    {/* In React we use "className" to get the css classes for styling instead of "class" keyword*/}
      {/* <h1>Welcome to MovieDux</h1> */}
      {/* </header> */}
      <div className="container">
        <Header></Header>
        {/*here instead of defining all the header content, we can make use of Header component*/}
        {/* Router for navigating */}
        <Router>
          {/* Router shld contain Navigation bar and Routes */}
          {/* Navih=gation bar to to display in UI for user */}
          <nav>
            <ul>
              <li>
                {/* we have to specify the url which has been defined in the Route tag */}
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/watchlist">WatchList</Link>
              </li>
            </ul>
          </nav>

          <Routes>
            {/* one route is to navigate to main page - moviegrid page and another is to go to watchlist page */}
            {/* Path and elemnt are used to say if you go to this path, show this component */}
            {/* we have to pass movies argument to the MovieGrid componet, here movies={movies} movies is the argument name from MovieGrid compoent and {movies is the value of the argument}  */}
            <Route
              path="/"
              element={
                <MovieGrid
                  movies={movies}
                  watchlist={watchlist}
                  toggleWatchlist={toggleWatchlist}
                />
              }
            ></Route>{" "}
            {/* MovieGrid component shld know abt the movies, watchlist, togglewatchlist, so we include these 3 in the element section */}
            <Route
              path="/watchlist"
              element={
                <Watchlist
                  watchlist={watchlist}
                  movies={movies}
                  toggleWatchlist={toggleWatchlist}
                />
              }
            ></Route>{" "}
            {/* Watchlist component shld know abt the movies, watchlist, togglewatchlist, so we include these 3 in the element section */}
          </Routes>
        </Router>
        {/* <MovieGrid></MovieGrid>  we now can remove this as we have included this in Router */}
      </div>
      {/* <footer className='footer'>
        <p>Footer content here</p>
      </footer> */}

      <Footer></Footer>
    </div>
  );
}

export default App;
