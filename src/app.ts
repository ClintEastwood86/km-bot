import { inject, injectable } from 'inversify';
import 'reflect-metadata';
import { Telegraf, session } from 'telegraf';
import { TYPES } from './types';
import { ILoggerService } from './logger/logger.service.interface';
import { IConfigService } from './config/config.service.interface';
import { Context, SceneContext } from './bot/bot.interface';
import { BaseHandler } from './common/base.handler';
import { StartCommand } from './commands/start.command';
import { IBotService } from './bot/bot.service.interface';
import { HelpCommand } from './commands/help.command';
import { BOT_MENU } from './constants/bot-menu.constants';
import { CallHelpAction } from './actions/call-help.action';
import { CallMainAction } from './actions/call-main.action';
import { IHandlerParams } from './common/base.handler.interface';
import { SearchScene } from './scenes/search.scene';
import { BOT_SCENES } from './constants/bot-scenes.constants';
import { Stage } from 'telegraf/typings/scenes';
import { EnterSearchSceneAction } from './actions/enter-search-scene.action';
import { SendRandomAction } from './actions/send-random.action';
import { CallMarkedAction } from './actions/call-marked.action';
import { AuthMiddleware } from './middlewares/auth.middleware';
import { ToggleMarkAction } from './actions/toggle-mark.action';
import { MovieCallbackAction } from './actions/movie-callback.action';
import { NextMarkedListAction } from './actions/next-marked-list.action';
import { PrevMarkedListAction } from './actions/prev-marked-list.action';

@injectable()
export class App {
	private bot: Telegraf<Context>;
	private stage: Stage<SceneContext>;
	private handlers: BaseHandler[] = [];
	private handleCommonArgs: Omit<IHandlerParams, 'name'>;

	constructor(
		@inject(TYPES.ILoggerService) private logger: ILoggerService,
		@inject(TYPES.IConfigService) private configService: IConfigService,
		@inject(TYPES.IBotService) private botService: IBotService
	) {
		this.bot = new Telegraf<Context>(this.configService.get('TOKEN'));
		this.handleCommonArgs = {
			bot: this.bot,
			logger: this.logger
		};
		this.stage = new Stage();
	}

	async useMiddlewares(): Promise<void> {
		this.bot.use(session({ defaultSession: () => ({ marks: [], selectPage: 1 }) }));
		this.bot.use(new AuthMiddleware().execute);
		this.bot.use(this.stage.middleware());
	}

	handleScenes(): void {
		const search = new SearchScene(BOT_SCENES.Search, this.botService, {
			...this.handleCommonArgs,
			name: 'SearchScene'
		});
		this.handlers.push(search);
		this.stage.scenes.set(search.scene.id, search.scene);
	}

	handleActions(): void {
		this.handlers.push(new CallHelpAction(this.botService, { ...this.handleCommonArgs, name: 'CallHelpAction' }));
		this.handlers.push(new CallMainAction(this.botService, { ...this.handleCommonArgs, name: 'CallMainAction' }));
		this.handlers.push(new CallMarkedAction(this.botService, { ...this.handleCommonArgs, name: 'CallMarkedAction' }));
		this.handlers.push(new ToggleMarkAction(this.botService, { ...this.handleCommonArgs, name: 'ToggleMarkAction' }));
		this.handlers.push(new SendRandomAction(this.botService, { ...this.handleCommonArgs, name: 'SendRandomAction' }));
		this.handlers.push(new MovieCallbackAction(this.botService, { ...this.handleCommonArgs, name: 'MovieCbAction' }));
		this.handlers.push(
			new EnterSearchSceneAction(this.botService, { ...this.handleCommonArgs, name: 'EnterSearchSceneAction' })
		);
		this.handlers.push(
			new NextMarkedListAction(this.botService, { ...this.handleCommonArgs, name: 'NextMarkedListAction' })
		);
		this.handlers.push(
			new PrevMarkedListAction(this.botService, { ...this.handleCommonArgs, name: 'PrevMarkedListAction' })
		);
	}

	setCommands(): void {
		this.handlers.push(new StartCommand(this.botService, { ...this.handleCommonArgs, name: 'StartCommand' }));
		this.handlers.push(new HelpCommand(this.botService, { ...this.handleCommonArgs, name: 'HelpCommand' }));
	}

	async init(): Promise<void> {
		this.handleActions();
		this.setCommands();
		this.handleScenes();
		await this.useMiddlewares();

		for (const command of this.handlers) {
			await command.init();
		}

		await this.bot.telegram.setMyCommands(BOT_MENU);

		this.bot.launch();
		this.logger.log('[App] Приложение запущено');
	}
}
