import { COLORS } from '../logger/logger.constants';

export const colorsConfig = {
	info: COLORS.fgBlue,
	warn: COLORS.fgYellow,
	error: COLORS.fgRed,
	fatal: COLORS.fgMagenta
} satisfies Record<string, (typeof COLORS)[keyof typeof COLORS]>;
