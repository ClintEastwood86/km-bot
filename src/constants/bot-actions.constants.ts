export const BOT_ACTIONS = {
	CallHelpCommand: 'callHelpCommand',
	CallMainWindow: 'callMainWindow',
	EnterSearchScene: 'enterSearchScene',
	SendRandomMovie: 'sendRandomMovie',
	CallMarkedMovies: 'callMarkedMovies',
	ToggleMark: 'toggleMark',
	MovieCallback: /^movie_(.+)$/,
	NextPageMarkedList: 'nextPageMarkedList',
	PrevPageMarkedList: 'prevPageMarkedList'
} satisfies Record<string, string | RegExp>;
