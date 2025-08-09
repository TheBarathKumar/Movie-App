import "../css/Favorites.css";
// import "../css/NavBar.css";
import {useMovieContext} from "../Context";
import { Link } from "react-router-dom";
import {MovieCard} from "../components";

function Favorites() {
  const { favorites } = useMovieContext();

  if (favorites.length > 0) {
    return (
      <div className="favorites">
        <nav className="navbar" >
          
      <div className="navbar-brand">
        <Link to="/"> 
        <h1 className="backArrow" style={{ color:"black", marginLeft: "40px", fontSize:"50px" }} >&larr;</h1>
        </Link>
        <Link to="/" className="logoTitle"> 
         <img src="Filmokaaran logo without Title1.png" alt="Filmokaaran Logo" className="logo" />
         FILMOKAARAN
        </Link>
        <h2 className="favs">Your Favorites</h2>
      </div>
      </nav>
        
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }
 else{
  return (
    <div className="favorites-empty">
      <h2>No Favorite Movies Yet</h2>
      <p>Start adding movies to your favorites and they will appear here!</p>
    </div>
  );
}
}

export default Favorites;