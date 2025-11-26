import { useEffect, useState } from "react";
import { getMovies } from "../../../infrastructure/movies/service";
import { MovieCard } from "../../components/movieCard/movieCard";
import type { MovieSummary } from "../../../domain/entities/movie-summary";
import { Row, Col } from "antd";

export function Home() {
  const [movies, setMovies] = useState<MovieSummary[]>([]);

  useEffect(() => {
    async function loadMovies() {
      const { data } = await getMovies();
      setMovies(data.results);
    }
    loadMovies();
  }, []); // mantém apenas 1 render

  return (
    <div className="container">
      <Row gutter={[24, 24]}>
        {movies.map((movie) => (
          <Col key={movie.id} span={4}>
            <MovieCard movie={movie} />
          </Col>
        ))}
      </Row>
    </div>
  );
}
