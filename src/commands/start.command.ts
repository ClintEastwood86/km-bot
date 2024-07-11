import { BaseHandler } from '../common/base.handler';
import { IBotService } from '../bot/bot.service.interface';
import { IHandlerParams } from '../common/base.handler.interface';

export class StartCommand extends BaseHandler {
	constructor(
		private botService: IBotService,
		options: IHandlerParams
	) {
		super(options);
	}

	protected override async handle(): Promise<void> {
		this.bot.start(this.botService.sendMainBlock.call(this.botService, false));
	}
}
