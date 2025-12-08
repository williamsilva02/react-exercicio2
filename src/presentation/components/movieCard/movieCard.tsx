import { Button, Card } from "antd";
import { Link } from "react-router-dom";
import type { MovieSummary } from "../../../domain/entities/movie-summary";
import { usePrefetchGetMovieById } from "../../../application/queries/get-movie-by-id/usePrefetchGetMovieById";

interface MovieCardProps {
    movie: MovieSummary;
}

export function MovieCard({ movie }: MovieCardProps) {
    const { prefetchGetMovieById } = usePrefetchGetMovieById();

    return (
      <Card
          variant="borderless"
          cover={
              <img
                  draggable={false}
                  alt={movie.title}
                  src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
              />
          }
      >
          <Card.Meta title={movie.title} />

          <Button
              type="link"
              size="large"
              onMouseEnter={() => prefetchGetMovieById(movie.id)}
          >
              <Link to={`/movie/${movie.id}`}>Ver detalhes</Link>
          </Button>
      </Card>
  );
}
