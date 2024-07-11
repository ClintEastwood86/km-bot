import { IGenre, IMovie } from '../interfaces/movie.interface';

export const getTypeMovie = (code: IMovie['type']): string => {
	switch (code) {
		case 'Film': {
			return 'Фильм';
		}
		case 'Serial': {
			return 'Сериал';
		}
	}
};

export const getNameGenresOrCountries = (id: number[], genres: IGenre[]): string[] => {
	return id.reduce<string[]>((p, id) => {
		const genre = genres.find((g) => g.id == id);
		return !genre ? p : p.concat(genre.name);
	}, []);
};
