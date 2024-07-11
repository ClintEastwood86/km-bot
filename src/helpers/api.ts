export const API = {
	movies: {
		getByQuery: (domain: string): string => `${domain}/api/movies/search/byQuery`,
		getGenres: (domain: string): string => `${domain}/api/movies/genres`,
		getCountries: (domain: string): string => `${domain}/api/movies/countries`,
		getMovie: (domain: string): string => `${domain}/api/movies/get/`,
		getByArrayId: (domain: string): string => `${domain}/api/movies/get/byArray`,
		getRandomMovie: (domain: string): string => `${domain}/api/movies/random`
	}
};
