import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

// Views com Lazy Loading
const Home = React.lazy(() => import("../../views/home/home"));
const Movie = React.lazy(() => import("../../views/movie/movie"));

export function ApplicationRoutes() {
    return (
        <BrowserRouter>
          <React.Suspense fallback={<h1>Carregando página...</h1>}>
              <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/movie/:movieId" element={<Movie />} />
              </Routes>
          </React.Suspense>
      </BrowserRouter>
  );
}
