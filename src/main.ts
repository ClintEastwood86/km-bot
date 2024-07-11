import { Container } from 'inversify';
import { TYPES } from './types';
import { App } from './app';
import { LoggerService } from './logger/logger.service';
import { ILoggerService } from './logger/logger.service.interface';
import { ConfigService } from './config/config.service';
import { IConfigService } from './config/config.service.interface';
import { BotService } from './bot/bot.service';
import { IBotService } from './bot/bot.service.interface';
import { IGatewayService } from './gateway/gateway.service.interface';
import { GatewayService } from './gateway/gateway.service';

export const container = new Container();
container.bind<App>(TYPES.Application).to(App).inSingletonScope();
container.bind<ILoggerService>(TYPES.ILoggerService).to(LoggerService).inSingletonScope();
container.bind<IConfigService>(TYPES.IConfigService).to(ConfigService).inSingletonScope();
container.bind<IBotService>(TYPES.IBotService).to(BotService).inSingletonScope();
container.bind<IGatewayService>(TYPES.IGatewayService).to(GatewayService).inSingletonScope();

const bootstrap = async (): Promise<void> => {
	const app = container.get<App>(TYPES.Application);
	await app.init();
};

bootstrap();
