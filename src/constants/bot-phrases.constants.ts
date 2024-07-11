import { FmtString, bold, join, link } from 'telegraf/format';
import { ICountry, IGenre, IMovie } from '../interfaces/movie.interface';
import { getNameGenresOrCountries, getTypeMovie } from '../helpers/movies';
import dayjs from 'dayjs';

export const BOT_PHRASES = {
	Hello: (domain: string): FmtString =>
		join([
			'Привет, дружище! 😊🎬\nЯ - твой надежный кинобот 🤖🍿. \n\nГотов помочь тебе найти самые крутые фильмы, сохранять их и получить ссылки для просмотра на ',
			link(bold('KingMovies'), domain),
			'! 🎥🔗\n\nЧтобы узнать, что я могу, нажми кнопку "Что умеет бот?"'
		]),
	Help: (domain: string): string =>
		`🎬 Что я могу?\n\n🔍 Поиск фильмов: Просто скажи мне название фильма, и я найду его для тебя.\n\n📑 Закладки: Сохраняй свои любимые фильмы, чтобы всегда знать, что посмотреть в следующий раз.\n\n🔗 Ссылки для просмотра: Получи удобные ссылки для онлайн-просмотра фильмов на ${domain}.\n\nТак что давай начнем исследовать мир кино вместе! 🍿👀✨`,
	Search:
		'🎬 Добро пожаловать в поиск фильма! 🍿\nВыберите одну из опций ниже:\n\n🔥 Премьеры - самые новые фильмы.\n\n🎲 Рандом - случайный фильм.\n\n🔎 Поиск - Введите название фильма или запрос, чтобы найти конкретное кино.\n\nПросто нажмите на одну из кнопок ниже, и мы начнем! 🚀',
	UseInlineMode: '❗️ Используйте поиск через кнопку "🔎 Поиск" ❗️',
	NotFound: '❗️ Фильм не найден ❗️',
	Empty: '❗️ Список пуст ❗️',
	MarkedList:
		'🎬 Здесь хранятся ваши любимые фильмы, которые вы отметили или добавили в свой список.\n🍿 Приятного просмотра!',
	Movie: (domain: string, genres: IGenre[], countries: ICountry[], movie: IMovie): FmtString =>
		join([
			bold(
				join([
					link((movie.nameRussian || movie.nameOriginal) as string, `${domain}/movie/${movie.alias}`),
					` • ${getTypeMovie(movie.type)} ${movie.ageRestriction}+`
				])
			),
			'\n\n',
			'🎭 ' + getNameGenresOrCountries(movie.genres, genres).join(' '),
			'\n',
			'🏳️ ' + getNameGenresOrCountries(movie.countries, countries).join(' '),
			'\n',
			'🕖 ' + dayjs(movie.premiere).format('YYYY-MM-DD'),
			'\n\n',
			movie.ratingImdb ? `${movie.ratingImdb} • ` : '-- ',
			bold('IMDB'),
			' | ',
			movie.ratingKp ? `${movie.ratingKp} • ` : '-- ',
			bold('КиноПоиск'),
			'\n\n',
			movie.description.length > 695 ? movie.description.slice(0, 692) + '...' : movie.description
		])
} satisfies Record<string, string | FmtString | ((...args: any[]) => string | FmtString)>;
