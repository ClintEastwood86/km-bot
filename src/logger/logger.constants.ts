export const COLORS = {
	dim: (str: string): string => `\x1b[2m${str}\x1b[0m`,

	fgBlack: (str: string): string => `\x1b[30m${str}\x1b[0m`,
	fgRed: (str: string): string => `\x1b[31m${str}\x1b[0m`,
	fgGreen: (str: string): string => `\x1b[32m${str}\x1b[0m`,
	fgYellow: (str: string): string => `\x1b[33m${str}\x1b[0m`,
	fgBlue: (str: string): string => `\x1b[34m${str}\x1b[0m`,
	fgMagenta: (str: string): string => `\x1b[35m${str}\x1b[0m`,
	fgCyan: (str: string): string => `\x1b[36m${str}\x1b[0m`,
	fgWhite: (str: string): string => `\x1b[37m${str}\x1b[0m`,

	bgBlack: (str: string): string => `\x1b[40m${str}\x1b[0m`,
	bgRed: (str: string): string => `\x1b[41m${str}\x1b[0m`,
	bgGreen: (str: string): string => `\x1b[42m${str}\x1b[0m`,
	bgYellow: (str: string): string => `\x1b[43m${str}\x1b[0m`,
	bgBlue: (str: string): string => `\x1b[44m${str}\x1b[0m`,
	bgMagenta: (str: string): string => `\x1b[45m${str}\x1b[0m`,
	bgCyan: (str: string): string => `\x1b[46m${str}\x1b[0m`,
	bgWhite: (str: string): string => `\x1b[47m${str}\x1b[0m`
} satisfies Record<string, (str: string) => string>;
