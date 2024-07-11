import { IBotService } from '../bot/bot.service.interface';
import { BaseHandler } from '../common/base.handler';
import { IHandlerParams } from '../common/base.handler.interface';

export class GetAliasListener extends BaseHandler {
	constructor(
		private botService: IBotService,
		options: IHandlerParams
	) {
		super(options);
	}

	protected async handle(): Promise<void> {
		this.bot.on('message', this.botService.sendMovieBlock.bind(this.botService));
	}
}
