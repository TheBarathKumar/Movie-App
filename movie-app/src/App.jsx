import { useState } from 'react'
import "./css/App.css";
import Favorites from "./pages/Favorites";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import  {MovieProvider} from "./Context";
import {NavBar} from "./components";

function App() {
  return (
    <MovieProvider>
      {/* <NavBar onSearchResults={handleSearchResults} /> */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App;