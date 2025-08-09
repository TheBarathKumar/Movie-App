import { Link } from "react-router-dom";
import { useState } from "react";
import { searchMovies } from "./ApiKey";
import { useMovieContext } from "./Context"
import "./css/MovieCard.css"
import "./css/NavBar.css"

// Movie card comp

function MovieCard({movie}) {
    const {isFavorite, addToFavorites, removeFromFavorites} = useMovieContext()
    const favorite = isFavorite(movie.id)

    function onFavoriteClick(e) {
        e.preventDefault()
        if (favorite) removeFromFavorites(movie.id)
        else addToFavorites(movie)
    }

    return <div className="movie-card">
        <div className="movie-poster">
            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title}/>
            <div className="movie-overlay">
                <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}>
                    ♥
                </button>
            </div>
        </div>
        <div className="movie-info">
            <h3>{movie.title}</h3>
            <p>{movie.release_date?.split("-")[0]}</p>
            <p>⭐ {movie.vote_average?.toFixed(1)}</p>
            {/* <p>{movie_id}</p> */}
           
        </div>
    </div>
}

// Nav comp

// function NavBar() {
//     return <nav className="navbar">
//         <div className="navbar-brand">
//             <Link to="/">Movie App</Link>
//         </div>
//          //here  
//         <div className="navbar-links">
//             <Link to="/" className="nav-link">Home</Link>
//             <Link to="/favorites" className="nav-link">Favorites</Link>
//         </div>
//     </nav>
// }









function NavBar({ onSearchResults }) {
  const [searchQuery, setSearchQuery] = useState("");

//   const handleSearch = async (e) => {
//     e.preventDefault();
//     if (!searchQuery.trim()) return;

//     try {
//       const results = await searchMovies(searchQuery);
//       onSearchResults(results); // Pass results back to parent
//     } catch (err) {
//       console.error("Search failed:", err);
//     }
//   };



    // const handleSearch = async (e) => {
    // e.preventDefault();
    // if (!searchQuery.trim()) return
    // if (loading) return

    // setLoading(true)
    // try {
    //     const searchResults = await searchMovies(searchQuery)
    //     setMovies(searchResults)
    //     setError(null)
    // } catch (err) {
    //     console.log(err)
    //     setError("Failed to search movies...")
    // } finally {
    //     setLoading(false)
    // }
  



    // ✅ Clean working version
const handleSearch = async (e) => {
  e.preventDefault();
  if (!searchQuery.trim()) return;

  try {
    const results = await searchMovies(searchQuery);
    onSearchResults(results);
  } catch (err) {
    console.error("Search failed:", err);
  }
};




  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="logoTitle"> 
         <img src={"Filmokaaran logo without Title1.png"} alt="Filmokaaran Logo" className="logo" />
         FILMOKAARAN
        </Link>
      </div>

      {/* ✅ Search bar inside navbar */}
      <form onSubmit={handleSearch} className="navbar-search">
        <input
          type="text"
          placeholder="Search movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">Search</button>
      </form>

      <div className="navbar-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/favorites" className="nav-link">Favorites</Link>
      </div>
    </nav>
  );
} 


export {MovieCard, NavBar};