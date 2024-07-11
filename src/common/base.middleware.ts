import { Context } from '../bot/bot.interface';

export abstract class BaseMiddleware {
	abstract execute(ctx: Context, next: () => Promise<void>): Promise<void> | void;
}
