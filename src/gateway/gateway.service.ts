import { inject, injectable } from 'inversify';
import { IGatewayService } from './gateway.service.interface';
import { API } from '../helpers/api';
import { TYPES } from '../types';
import { IConfigService } from '../config/config.service.interface';
import { ICountry, IGenre, IMovie, IMovieShort } from '../interfaces/movie.interface';
import { IHTTPError } from '../interfaces/error.interface';
import { isHttpError } from '../typeguards/error.typeguard';

@injectable()
export class GatewayService implements IGatewayService {
	private domain: string;
	constructor(@inject(TYPES.IConfigService) private configService: IConfigService) {
		this.domain = this.configService.get('DOMAIN');
	}

	async getMoviesByQuery(q: string): Promise<IMovie[]> {
		const body = JSON.stringify({ q: q.trim() });
		const queries = new URLSearchParams({ take: this.configService.get('LIMIT_MOVIES_PER_REQUEST') });
		const res = await fetch(`${API.movies.getByQuery(this.domain)}?${queries.toString()}`, {
			headers: { 'Content-Type': 'application/json' },
			method: 'POST',
			body
		});
		const movies: IMovie[] = await res.json();
		return movies;
	}

	async getGenres(): Promise<IGenre[]> {
		const res = await fetch(API.movies.getGenres(this.domain));
		const genres: IGenre[] = await res.json();
		return genres;
	}

	async getCountries(): Promise<ICountry[]> {
		const res = await fetch(API.movies.getCountries(this.domain));
		const countries: ICountry[] = await res.json();
		return countries;
	}

	async getMovie(alias: string): Promise<IMovie | null> {
		const res = await fetch(API.movies.getMovie(this.domain) + alias);
		const movie: IHTTPError | IMovie = await res.json();
		return isHttpError(movie) ? null : movie;
	}

	async getRandomMovie(): Promise<IMovieShort> {
		const res = await fetch(API.movies.getRandomMovie(this.domain));
		const movie: IMovie = await res.json();
		return movie;
	}

	async getByArray(id: number[], take: number = 25, skip: number = 0): Promise<IMovieShort[]> {
		const body = JSON.stringify({
			movies: id,
			take,
			skip
		});
		const res = await fetch(API.movies.getByArrayId(this.domain), {
			method: 'POST',
			body,
			headers: { 'Content-Type': 'application/json' }
		});
		const movies: IMovie[] = await res.json();
		return movies;
	}
}
