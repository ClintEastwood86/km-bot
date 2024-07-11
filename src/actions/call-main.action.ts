import { IBotService } from '../bot/bot.service.interface';
import { BaseHandler } from '../common/base.handler';
import { BOT_ACTIONS } from '../constants/bot-actions.constants';
import { IHandlerParams } from '../common/base.handler.interface';

export class CallMainAction extends BaseHandler {
	constructor(
		private botService: IBotService,
		options: IHandlerParams
	) {
		super(options);
	}

	protected override async handle(): Promise<void> {
		this.bot.action(BOT_ACTIONS.CallMainWindow, this.botService.sendMainBlock.call(this.botService, true));
	}
}
