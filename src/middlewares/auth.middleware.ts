import { Context } from '../bot/bot.interface';
import { BaseMiddleware } from '../common/base.middleware';
import { isUpdateWithCallbackUser, isUpdateWithMessageUser } from '../typeguards/update.typeguard';

export class AuthMiddleware extends BaseMiddleware {
	override execute(ctx: Context, next: () => Promise<void>): void | Promise<void> {
		let username: string | undefined;
		if (isUpdateWithCallbackUser(ctx.update)) {
			username = ctx.update.callback_query.from.username;
		}
		if (isUpdateWithMessageUser(ctx.update)) {
			username = ctx.update.message.from.username;
		}
		ctx.username = username;
		next();
	}
}
