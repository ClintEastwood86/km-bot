import { BaseHandler } from './base.handler';
import { BaseScene as Scene } from 'telegraf/typings/scenes';
import { IHandlerParams } from './base.handler.interface';
import { SceneContext } from '../bot/bot.interface';

export abstract class BaseScene extends BaseHandler {
	protected handlers: BaseHandler[] = [];
	scene: Scene<SceneContext>;

	abstract initHandlers(): Promise<void>;

	constructor(id: string, options: IHandlerParams) {
		super(options);
		this.scene = new Scene(id);
	}

	override async init(): Promise<void> {
		await this.initHandlers();

		for (const handler of this.handlers) {
			await handler.init();
		}

		super.init();
	}
}
