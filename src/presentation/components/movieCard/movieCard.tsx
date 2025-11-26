import { Link } from "react-router-dom";
import type { MovieSummary } from "../../../domain/entities/movie-summary";
import { Card } from "antd";

interface MovieComponentProps {
    movie: MovieSummary;
}

export function MovieCard({ movie }: MovieComponentProps) {
    return (
        <Card title={movie.title} bordered={false}>
            <div className="movie-item">
                <div>
                    {movie.poster_path && (
                      <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} alt={movie.title} />
                    )}
                </div>
                <div className="movie-excerpt">
                    <Link to={`/movie/${movie.id}`} className="btn btn-primary">
                        Ver detalhes
                    </Link>
                </div>
            </div>
        </Card>
    );
}
