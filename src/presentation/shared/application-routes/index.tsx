import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "../../views/home/home";
import { Movie } from "../../views/movie/movie";

export function ApplicationRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/movie/:movieId" element={<Movie />} />
            </Routes>
        </BrowserRouter>
    );
}
