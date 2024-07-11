import { Telegraf } from 'telegraf';
import { Context } from '../bot/bot.interface';
import { ILoggerService } from '../logger/logger.service.interface';
import { IHandlerParams } from './base.handler.interface';

export abstract class BaseHandler {
	private name: string;
	protected logger: ILoggerService;
	protected bot: Telegraf<Context>;

	constructor({ name, bot, logger }: IHandlerParams) {
		this.bot = bot;
		this.logger = logger;
		this.name = name;
	}

	protected abstract handle(): Promise<void>;

	async init(): Promise<void> {
		await this.handle();
		this.logger.log(`[${this.name}] Handler инициализирован`);
	}
}
