import { ICountry, IGenre, IMovie, IMovieShort } from '../interfaces/movie.interface';

export interface IGatewayService {
	getMoviesByQuery(q: string): Promise<IMovie[]>;
	getGenres(): Promise<IGenre[]>;
	getCountries(): Promise<ICountry[]>;
	getMovie(alias: string): Promise<IMovie | null>;
	getRandomMovie(): Promise<IMovieShort>;
	getByArray(id: number[], take?: number, skip?: number): Promise<IMovieShort[]>;
}
