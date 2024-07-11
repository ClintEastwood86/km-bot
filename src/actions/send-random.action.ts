import { IBotService } from '../bot/bot.service.interface';
import { BaseHandler } from '../common/base.handler';
import { IHandlerParams } from '../common/base.handler.interface';
import { BOT_ACTIONS } from '../constants/bot-actions.constants';

export class SendRandomAction extends BaseHandler {
	constructor(
		private botService: IBotService,
		options: IHandlerParams
	) {
		super(options);
	}

	protected override async handle(): Promise<void> {
		this.bot.action(BOT_ACTIONS.SendRandomMovie, this.botService.sendRandomMovieBlock.bind(this.botService));
	}
}
