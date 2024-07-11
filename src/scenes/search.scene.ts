import { IBotService } from '../bot/bot.service.interface';
import { BaseScene } from '../common/base.scene';
import { IHandlerParams } from '../common/base.handler.interface';
import { InlineQueryListener } from '../listeners/inline-query.listener';
import { GetAliasListener } from '../listeners/get-alias.listener';

export class SearchScene extends BaseScene {
	constructor(
		id: string,
		private botService: IBotService,
		options: IHandlerParams
	) {
		super(id, options);
	}

	async initHandlers(): Promise<void> {
		this.handlers.push(
			new InlineQueryListener(this.botService, {
				bot: this.bot,
				logger: this.logger,
				name: 'InlineQueryListener'
			})
		);
		this.handlers.push(
			new GetAliasListener(this.botService, {
				bot: this.bot,
				logger: this.logger,
				name: 'GetAliasListener'
			})
		);
	}

	protected override async handle(): Promise<void> {
		this.scene.enter(this.botService.sendSeachBlock.bind(this.botService));
	}
}
