import { Markup } from 'telegraf';
import { Context } from '../bot/bot.interface';
import { BaseMiddleware } from '../common/base.middleware';

export class ClearKeyboardMiddleware extends BaseMiddleware {
	override execute(ctx: Context, next: () => Promise<void>): void | Promise<void> {
		Markup.removeKeyboard();
		next();
	}
}
