import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/webostv/#action-webostvbutton
 */
export const webosDefaultSources: IElementConfig[] = [
	{
		name: 'appletv',
		tap_action: {
			action: 'source',
			source: 'Apple TV+',
		},
	},
	{
		name: 'disney',
		tap_action: {
			action: 'source',
			source: 'Disney+',
		},
	},
	{
		name: 'dropout',
		tap_action: {
			action: 'source',
			source: 'Dropout',
		},
	},
	{
		name: 'max',
		tap_action: {
			action: 'source',
			source: 'HBO Max',
		},
	},
	{
		name: 'nebula',
		tap_action: {
			action: 'source',
			source: 'Nebula',
		},
	},
	{
		name: 'netflix',
		tap_action: {
			action: 'source',
			key: 'Netflix',
		},
	},
	{
		name: 'nuvio',
		tap_action: {
			action: 'source',
			source: 'Nuvio',
		},
	},
	{
		name: 'primevideo',
		tap_action: {
			action: 'key',
			key: 'Prime Video',
		},
	},
	{
		name: 'rakutentv',
		tap_action: {
			action: 'source',
			source: 'Rakuten TV',
		},
	},
	{
		name: 'twitch',
		tap_action: { action: 'source', source: 'Twitch' },
	},
	{
		name: 'waiputv',
		tap_action: {
			action: 'source',
			source: 'waipu.tv',
		},
	},
	{
		name: 'wow',
		tap_action: {
			action: 'source',
			source: 'WOW',
		},
	},
	{
		name: 'youtube',
		tap_action: {
			action: 'source',
			source: 'YouTube',
		},
	},
];
