import { Context, SceneContext } from './bot.interface';

export interface IBotService {
	sendMainBlock(editMessage: boolean): (ctx: Context) => void;
	sendHelpBlock(editMessage: boolean): (ctx: Context) => void;
	sendSeachBlock(ctx: SceneContext): void;
	enterSearchScene(ctx: Context): void;
	onSearchMovies(ctx: Context): Promise<void>;
	onInlineQuery(ctx: Context): Promise<void>;
	sendMovieBlock(ctx: Context, alias: string): Promise<void>;
	sendMovieBlock(ctx: Context): Promise<void>;
	sendMovieBlock(ctx: Context, alias?: string): Promise<void>;
	sendPremieres(ctx: Context): Promise<void>;
	sendRandomMovieBlock(ctx: Context): Promise<void>;
	sendMarkedList(ctx: Context): Promise<void>;
	toggleMark(ctx: Context): Promise<void>;
	paginationMarkedList(type: 'increment' | 'decrement'): (ctx: Context) => Promise<void>;
}
