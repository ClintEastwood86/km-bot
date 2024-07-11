export interface IMovieShort {
	id: number;
	poster?: string;
	genres: number[];
	timeMinutes?: number;
	premiere?: Date;
	alias: string;
	nameOriginal?: string;
	nameRussian?: string;
}

export interface IMovie extends IMovieShort {
	kinopoiskId: number;
	imdbId?: string;
	ratingKp?: number;
	ratingImdb?: number;
	ageRestriction: number;
	description: string;
	slogan?: string;
	budget?: string;
	trailer?: string;
	secondPoster?: string;
	type: 'Serial' | 'Film';
	countries: number[];
}

export interface IGenre {
	id: number;
	name: string;
}

export interface ICountry {
	id: number;
	name: string;
}
