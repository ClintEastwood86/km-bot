import { Context as BaseContext } from 'telegraf';
import { User } from 'telegraf/typings/core/types/typegram';
import { SceneContextScene } from 'telegraf/typings/scenes';

interface ISessionData {
	marks: number[];
	selectPage: number;
}

export interface Context extends BaseContext {
	session: ISessionData;
	username?: string;
	message: (BaseContext['message'] & { via_bot?: User; text?: string }) | undefined;
	scene: SceneContextScene<SceneContext, SceneSessionData>;
}

type SceneSessionData = {
	current?: string;
	expires?: number;
	state?: {
		lastMessageId?: number;
	};
};

export interface SceneContext extends Context {
	session: ISessionData & {
		__scenes?: SceneSessionData;
	};
}

export interface IPhoto {
	file_id: string;
	file_unique_id: string;
	file_size: number;
	width: number;
	height: number;
}
