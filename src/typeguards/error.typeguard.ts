import { IHTTPError } from '../interfaces/error.interface';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const isHttpError = (dataOrUnknown: any): dataOrUnknown is IHTTPError => {
	if (
		dataOrUnknown &&
		dataOrUnknown.code &&
		typeof dataOrUnknown.code == 'number' &&
		dataOrUnknown.data.error &&
		dataOrUnknown.context &&
		dataOrUnknown.message
	) {
		return true;
	}
	return false;
};
