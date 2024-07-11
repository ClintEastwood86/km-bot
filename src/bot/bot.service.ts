import { inject, injectable } from 'inversify';
import { IBotService } from './bot.service.interface';
import { Context, SceneContext } from './bot.interface';
import { BOT_PHRASES } from '../constants/bot-phrases.constants';
import { TYPES } from '../types';
import { IConfigService } from '../config/config.service.interface';
import { BOT_KEYBOARDS } from '../constants/bot-keyboards.contants';
import { BOT_SCENES } from '../constants/bot-scenes.constants';
import { IGatewayService } from '../gateway/gateway.service.interface';
import { InlineKeyboardButton, InlineQueryResult } from 'telegraf/typings/core/types/typegram';
import { getNameGenresOrCountries } from '../helpers/movies';
import { isUpdateWithCallbackUser, isUpdateWithPhoto } from '../typeguards/update.typeguard';
import { IGenre, IMovie } from '../interfaces/movie.interface';
import { BOT_INLINE_QUERY_CODES } from '../constants/bot-inline-codes.constants';
import { ILoggerService } from '../logger/logger.service.interface';
import { Markup } from 'telegraf';
import { BOT_ACTIONS } from '../constants/bot-actions.constants';
import dayjs from 'dayjs';

@injectable()
export class BotService implements IBotService {
	constructor(
		@inject(TYPES.ILoggerService) private logger: ILoggerService,
		@inject(TYPES.IConfigService) private configService: IConfigService,
		@inject(TYPES.IGatewayService) private gatewayService: IGatewayService
	) {}

	sendMainBlock(editMessage: boolean): (ctx: Context) => void {
		const domain = this.configService.get('DOMAIN');
		const args = [BOT_PHRASES.Hello(domain), BOT_KEYBOARDS.Main(domain)] as const;

		return (ctx: Context) => {
			if (editMessage) {
				ctx.scene.leave();
				try {
					return ctx.editMessageText(...args);
				} catch (error) {
					return ctx.reply(...args);
				}
			}
			return ctx.reply(...args);
		};
	}

	sendHelpBlock(editMessage: boolean): (ctx: Context) => void {
		const args = [BOT_PHRASES.Help(this.configService.get('DOMAIN')), BOT_KEYBOARDS.Help] as const;
		return (ctx: Context) => {
			if (editMessage) {
				try {
					return ctx.editMessageText(...args);
				} catch (error) {
					return ctx.reply(...args);
				}
			}
			return ctx.reply(...args);
		};
	}

	sendSeachBlock(ctx: SceneContext): void {
		if (isUpdateWithPhoto(ctx.update)) {
			ctx.reply(BOT_PHRASES.Search, BOT_KEYBOARDS.Search);
			return;
		}
		try {
			ctx.editMessageText(BOT_PHRASES.Search, BOT_KEYBOARDS.Search);
		} catch (error) {
			ctx.reply(BOT_PHRASES.Search, BOT_KEYBOARDS.Search);
		}
	}

	enterSearchScene(ctx: Context): void {
		ctx.scene.enter(BOT_SCENES.Search);
	}

	async onInlineQuery(ctx: Context): Promise<void> {
		if (!ctx.inlineQuery) return;
		const code = ctx.inlineQuery.query.split(' ')[0];
		switch (code) {
			case BOT_INLINE_QUERY_CODES.Premieres: {
				return await this.sendPremieres(ctx);
			}
			default: {
				return await this.onSearchMovies(ctx);
			}
		}
	}

	async onSearchMovies(ctx: Context): Promise<void> {
		if (!ctx.inlineQuery?.query.includes(BOT_INLINE_QUERY_CODES.Search.trimEnd())) {
			return;
		}
		ctx.inlineQuery.query = ctx.inlineQuery.query.replace(BOT_INLINE_QUERY_CODES.Search, '');
		const movies = await this.gatewayService.getMoviesByQuery(ctx.inlineQuery?.query || '');
		const genres = await this.gatewayService.getGenres();

		const result = movies.map<InlineQueryResult>((movie) => this.constructMovieCard(movie, genres));
		await ctx.answerInlineQuery(result);
	}

	async sendPremieres(ctx: Context): Promise<void> {
		if (!ctx.inlineQuery?.query.includes(BOT_INLINE_QUERY_CODES.Premieres.trimEnd())) {
			return;
		}
		ctx.inlineQuery.query = ctx.inlineQuery.query.replace(BOT_INLINE_QUERY_CODES.Premieres, '');

		const movies = await this.gatewayService.getMoviesByQuery('');
		const genres = await this.gatewayService.getGenres();

		const result = movies.map<InlineQueryResult>((movie) => this.constructMovieCard(movie, genres));
		await ctx.answerInlineQuery(result);
	}

	async sendMovieBlock(ctx: Context, alias: string): Promise<void>;
	async sendMovieBlock(ctx: Context): Promise<void>;
	async sendMovieBlock(ctx: Context, alias?: string): Promise<void> {
		if (!alias && (ctx.message?.via_bot?.id !== ctx.botInfo.id || !ctx.message.text)) {
			await ctx.reply(BOT_PHRASES.UseInlineMode);
			return;
		}

		const movie = await this.gatewayService.getMovie((typeof alias == 'string' ? alias : ctx.message?.text) as string);
		if (!movie) {
			await ctx.reply(BOT_PHRASES.NotFound);
			return this.logger.error('[sendMovieBlock] Фильм не найден');
		}

		await this.replyMovie(ctx, movie);
	}

	async sendRandomMovieBlock(ctx: Context): Promise<void> {
		const movieShort = await this.gatewayService.getRandomMovie();
		const movie = await this.gatewayService.getMovie(movieShort.alias);
		if (!movie) {
			return;
		}
		await this.replyMovie(ctx, movie, true);
		this.logger.log(`Пользователь ${ctx.username} запросил рандомный фильм`);
	}

	paginationMarkedList(type: 'increment' | 'decrement'): (ctx: Context) => Promise<void> {
		return async (ctx: Context) => {
			const maxPages = Math.ceil(ctx.session.marks.length / Number(this.configService.get('MOVIES_IN_PAGE')));
			if (type == 'increment') {
				if (ctx.session.selectPage == maxPages) return;
				ctx.session.selectPage = ctx.session.selectPage + 1;
			} else {
				if (ctx.session.selectPage <= 1) return;
				ctx.session.selectPage = ctx.session.selectPage - 1;
			}
			if (!ctx.session.marks.length) {
				await ctx.reply(BOT_PHRASES.Empty);
				return;
			}

			const keyboard = await this.drawPaginationKeyboard(ctx, maxPages);

			if (isUpdateWithCallbackUser(ctx.update)) {
				console.log(ctx.editedMessage, keyboard);
			}

			ctx.editMessageReplyMarkup({ inline_keyboard: keyboard.reply_markup.inline_keyboard });
		};
	}

	async sendMarkedList(ctx: Context): Promise<void> {
		if (!ctx.session.marks.length) {
			await ctx.reply(BOT_PHRASES.Empty);
			return;
		}

		const maxPages = Math.ceil(ctx.session.marks.length / Number(this.configService.get('MOVIES_IN_PAGE')));
		const keyboard = await this.drawPaginationKeyboard(ctx, maxPages);

		try {
			await ctx.reply(BOT_PHRASES.MarkedList, keyboard);
		} catch (error) {
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			this.logger.error(`[sendMarkedMovies] ${(error as any).response.description}`);
		}
	}

	async toggleMark(ctx: Context): Promise<void> {
		if (!isUpdateWithCallbackUser(ctx.update)) {
			return this.logger.error('[toggleMark] Отправленное сообщение не имеет в себе пользователя');
		}
		const buttons = ctx.update.callback_query.message.reply_markup?.inline_keyboard?.flat();
		const urlButton = buttons?.find((btn) => 'url' in btn) as InlineKeyboardButton.UrlButton | undefined;

		if (!buttons || !urlButton) {
			return this.logger.error('[toggleMark] Не удалось найти кнопку url');
		}
		const alias = urlButton.url.split('/').at(-1);
		if (!alias) {
			return this.logger.error('[toggleMark] Не найден alias');
		}

		const movie = await this.gatewayService.getMovie(alias);
		if (!movie) {
			return this.logger.error(`[toggleMark] Не найден фильм ${alias}`);
		}

		const domain = this.configService.get('DOMAIN');
		const link = `${domain}/movie/${movie.alias}`;
		const isRandom = buttons.some((btn) => btn.text.includes('Заново'));

		try {
			if (ctx.session.marks.includes(movie.id)) {
				ctx.session.marks = ctx.session.marks.filter((m) => m !== movie.id);
				return this.logger.log(`[toggleMark] Пользователь ${ctx.username} убрал фильм с id ${movie.id}`);
			}
			ctx.session.marks = ctx.session.marks.concat(movie.id);
			this.logger.log(`[toggleMark] Пользователь ${ctx.username} добавил фильм с id ${movie.id}`);
		} finally {
			const isMarked = ctx.session.marks.some((id) => id == movie.id);
			const keyboard = BOT_KEYBOARDS.Movie(link, isMarked, isRandom);
			try {
				ctx.editMessageReplyMarkup({
					inline_keyboard: keyboard.reply_markup.inline_keyboard
				});
			} catch (error) {
				this.logger.error('[toggleMark] Нет изменений в клавиатуре');
			}
		}
	}

	private constructMovieCard(movie: IMovie, genres: IGenre[]): InlineQueryResult {
		const title = (movie.nameRussian ?? movie.nameOriginal) as string;
		const nameGenres = getNameGenresOrCountries(movie.genres, genres);

		return {
			type: 'article',
			description: `${dayjs(movie.premiere).format('YYYY-MM-DD')}\n${nameGenres.join(' ')}`,
			id: movie.id.toString(),
			thumbnail_url: movie.secondPoster ?? undefined,
			title,
			input_message_content: {
				message_text: movie.alias
			}
		};
	}

	private async replyMovie(ctx: Context, movie: IMovie, isRandom: boolean = false): Promise<void> {
		const domain = this.configService.get('DOMAIN');
		const genres = await this.gatewayService.getGenres();
		const countries = await this.gatewayService.getCountries();
		const link = `${domain}/movie/${movie.alias}`;

		this.logger.log(`Пользователь ${ctx.username} выбрал фильм ${movie.nameRussian} (${movie.alias})`);

		await ctx.replyWithPhoto(movie.secondPoster ?? `${domain}/og_preview.png`, {
			caption: BOT_PHRASES.Movie(domain, genres, countries, movie),
			...BOT_KEYBOARDS.Movie(
				link,
				ctx.session.marks.some((id) => id == movie.id),
				isRandom
			)
		});
	}

	private async drawPaginationKeyboard(
		ctx: Context,
		maxPages: number
	): Promise<ReturnType<typeof Markup.inlineKeyboard>> {
		const page = ctx.session.selectPage;
		const moviesInPage = Number(this.configService.get('MOVIES_IN_PAGE'));
		const movies = await this.gatewayService.getByArray(
			ctx.session.marks.slice(moviesInPage * (page - 1), moviesInPage * page)
		);

		const buttons = movies.reduce<Parameters<typeof Markup.inlineKeyboard>[0][]>((prev, movie) => {
			const lastArray = prev.at(-1) || [];
			const btn = Markup.button.callback(movie.nameRussian || movie.alias, `movie_${movie.alias}`);
			if (lastArray.length >= 3 || lastArray.length == 0) {
				prev[prev.length] = [btn];
			} else {
				prev[prev.length - 1] = lastArray.concat(btn);
			}
			return prev;
		}, []);

		const navigationButtons: InlineKeyboardButton.CallbackButton[][] = [
			[
				Markup.button.callback(page <= 1 ? '🚫' : '<<', BOT_ACTIONS.PrevPageMarkedList),
				Markup.button.callback(
					`${page} / ${Math.ceil(ctx.session.marks.length / moviesInPage)} (${Math.random().toFixed(2)})`,
					'void'
				),
				Markup.button.callback(page == maxPages ? '🚫' : '>>', BOT_ACTIONS.NextPageMarkedList)
			]
		];
		return Markup.inlineKeyboard(buttons.concat(navigationButtons));
	}
}
