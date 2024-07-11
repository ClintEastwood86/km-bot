/* eslint-disable @typescript-eslint/no-explicit-any */
import { InlineKeyboardButton, User } from 'telegraf/typings/core/types/typegram';
import { IPhoto } from '../bot/bot.interface';

type UpdateWithPhoto = {
	callback_query: {
		message: {
			photo?: IPhoto[];
		};
	};
};

type Message = {
	reply_markup?: {
		inline_keyboard?: InlineKeyboardButton[];
	};
};

type UpdateWithCallbackUser = {
	callback_query: {
		from: User;
		message: Message;
	};
};

type UpdateWithMessageUser = {
	message: {
		from: User;
	};
};

export const isUpdateWithPhoto = (data: any): data is UpdateWithPhoto => {
	if (
		'callback_query' in data &&
		'message' in data.callback_query &&
		'photo' in data.callback_query.message &&
		Array.isArray(data.callback_query.message.photo)
	) {
		return true;
	}
	return false;
};

export const isUpdateWithCallbackUser = (data: any): data is UpdateWithCallbackUser => {
	if (
		'callback_query' in data &&
		'from' in data.callback_query &&
		'id' in data.callback_query.from &&
		'is_bot' in data.callback_query.from &&
		'first_name' in data.callback_query.from &&
		'username' in data.callback_query.from &&
		typeof data.callback_query.from.id == 'number' &&
		typeof data.callback_query.from.is_bot == 'boolean' &&
		typeof data.callback_query.from.first_name == 'string' &&
		typeof data.callback_query.from.username == 'string' &&
		'message' in data.callback_query &&
		'reply_markup' in data.callback_query.message
	) {
		return true;
	}
	return false;
};

export const isUpdateWithMessageUser = (data: any): data is UpdateWithMessageUser => {
	if (
		'message' in data &&
		'from' in data.message &&
		'id' in data.message.from &&
		'is_bot' in data.message.from &&
		'first_name' in data.message.from &&
		'username' in data.message.from &&
		typeof data.message.from.id == 'number' &&
		typeof data.message.from.is_bot == 'boolean' &&
		typeof data.message.from.first_name == 'string' &&
		typeof data.message.from.username == 'string'
	) {
		return true;
	}
	return false;
};
