import { IBotService } from '../bot/bot.service.interface';
import { BaseHandler } from '../common/base.handler';
import { IHandlerParams } from '../common/base.handler.interface';

export class InlineSearchListener extends BaseHandler {
	constructor(
		private botService: IBotService,
		options: IHandlerParams
	) {
		super(options);
	}

	protected override async handle(): Promise<void> {
		this.bot.on('inline_query', this.botService.onSearchMovies.bind(this.botService));
	}
}
