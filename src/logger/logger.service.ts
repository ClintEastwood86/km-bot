import { injectable } from 'inversify';
import { ILoggerService } from './logger.service.interface';
import { format, createLogger, Logger, transports } from 'winston';
import { TransformableInfo } from 'logform';
import { COLORS } from './logger.constants';
import 'reflect-metadata';
import { colorsConfig } from '../config/colors.config';

@injectable()
export class LoggerService implements ILoggerService {
	private logger: Logger;

	constructor() {
		const { combine, timestamp, metadata, align, printf } = format;
		this.logger = createLogger({
			transports: [new transports.Console()],
			level: 'info',
			format: combine(timestamp({ format: 'DD-MM HH:mm:ss' }), align(), metadata(), printf(this.setFormat))
		});
	}

	log(...args: unknown[]): void {
		this.logger.log('info', args.join(' '), { type: 'info' });
	}

	warn(...args: unknown[]): void {
		this.logger.warn(args.join(' '), { type: 'warn' });
	}

	error(...args: unknown[]): void {
		this.logger.error(args.join(' '), { type: 'error' });
	}

	fatal(reason: string): void {
		this.logger.error(reason, { type: 'fatal' });
		process.exit(1);
	}

	private setFormat(info: TransformableInfo): string {
		const timestamp = COLORS.dim(info.metadata.timestamp);
		const setType = colorsConfig[info.metadata.type as 'info' | 'warn' | 'error'] ?? colorsConfig.info;
		const message = COLORS.fgWhite(info.message);
		return `${timestamp} ${setType(info.metadata.type.toUpperCase())} ${message}`;
	}
}
