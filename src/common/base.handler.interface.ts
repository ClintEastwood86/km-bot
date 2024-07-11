import { Telegraf } from 'telegraf';
import { Context } from '../bot/bot.interface';
import { ILoggerService } from '../logger/logger.service.interface';

export interface IHandlerParams {
	name: string;
	logger: ILoggerService;
	bot: Telegraf<Context>;
}
