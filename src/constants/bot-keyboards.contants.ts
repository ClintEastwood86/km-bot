import { Markup } from 'telegraf';
import { BOT_ACTIONS } from './bot-actions.constants';
import { BOT_INLINE_QUERY_CODES } from './bot-inline-codes.constants';

type ReturnTypeKeyboard = ReturnType<typeof Markup.inlineKeyboard>;

export const BOT_KEYBOARDS = {
	Main: (domain: string): ReturnTypeKeyboard =>
		Markup.inlineKeyboard([
			[
				Markup.button.callback('🔎 Поиск фильмов', BOT_ACTIONS.EnterSearchScene),
				Markup.button.callback('🎥 Мои фильмы', BOT_ACTIONS.CallMarkedMovies),
				Markup.button.url('🔗 Смотреть', domain)
			],
			[Markup.button.callback('❔ Что умеет бот?', BOT_ACTIONS.CallHelpCommand)]
		]),
	Help: Markup.inlineKeyboard([Markup.button.callback('🔙 На главную', BOT_ACTIONS.CallMainWindow)]),
	Search: Markup.inlineKeyboard([
		[Markup.button.switchToCurrentChat('🔥 Премьеры', BOT_INLINE_QUERY_CODES.Premieres + ' ')],
		[Markup.button.callback('🎲 Рандом', BOT_ACTIONS.SendRandomMovie)],
		[Markup.button.switchToCurrentChat('🔎 Поиск', BOT_INLINE_QUERY_CODES.Search + ' ')],
		[Markup.button.callback('🔙 На главную', BOT_ACTIONS.CallMainWindow)]
	]),
	Movie: (link: string, isMarked: boolean, isRandom: boolean = false): ReturnTypeKeyboard =>
		Markup.inlineKeyboard([
			[Markup.button.callback('🔙 Назад', BOT_ACTIONS.EnterSearchScene), Markup.button.url('🔗 Смотреть', link)],
			[Markup.button.callback(isMarked ? '🟢 Убрать' : '🔴 Добавить', BOT_ACTIONS.ToggleMark)],
			isRandom ? [Markup.button.callback('🔄 Заново', BOT_ACTIONS.SendRandomMovie)] : []
		])
} satisfies Record<string, ReturnTypeKeyboard | ((...args: any[]) => ReturnTypeKeyboard)>;
