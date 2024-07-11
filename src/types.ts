export const TYPES = {
	Application: Symbol.for('Application'),
	ILoggerService: Symbol.for('ILoggerService'),
	IConfigService: Symbol.for('IConfigService'),
	IBotService: Symbol.for('IBotService'),
	IGatewayService: Symbol.for('IGatewayService')
} satisfies Record<string, symbol>;
