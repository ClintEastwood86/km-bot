import { inject, injectable } from 'inversify';
import { IConfigService } from './config.service.interface';
import { DotenvParseOutput, config } from 'dotenv';
import 'reflect-metadata';
import { TYPES } from '../types';
import { ILoggerService } from '../logger/logger.service.interface';

@injectable()
export class ConfigService implements IConfigService {
	private parsedData: DotenvParseOutput;

	constructor(@inject(TYPES.ILoggerService) private logger: ILoggerService) {
		const { error, parsed } = config();
		if (error) {
			throw this.logger.fatal('[ConfigService] Не найден файл .env');
		}
		if (!parsed) {
			throw this.logger.fatal('[ConfigService] Файл .env пустой');
		}
		this.parsedData = parsed;
		this.logger.log('[ConfigService] Файл .env успешно прочитан');
	}

	get(name: string): string {
		const value = this.parsedData[name];
		if (!value) {
			throw this.logger.fatal(`[ConfigService] Значение по ключу ${name} не найдено`);
		}
		return value;
	}
}
