import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/webostv/#action-webostvbutton
 */
export const webosDefaultSources: IElementConfig[] = [
	{
		name: 'appletv',
		tap_action: {
			source: 'Apple TV+',
		},
	},
	{
		name: 'disney',
		tap_action: {
			source: 'Disney+',
		},
	},
	{
		name: 'dropout',
		tap_action: {
			source: 'Dropout',
		},
	},
	{
		name: 'max',
		tap_action: {
			source: 'HBO Max',
		},
	},
	{
		name: 'nebula',
		tap_action: {
			source: 'Nebula',
		},
	},
	{
		name: 'netflix',
		tap_action: {
			key: 'Netflix',
		},
	},
	{
		name: 'nuvio',
		tap_action: {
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
			source: 'Rakuten TV',
		},
	},
	{
		name: 'twitch',
		tap_action: { source: 'Twitch' },
	},
	{
		name: 'waiputv',
		tap_action: {
			source: 'waipu.tv',
		},
	},
	{
		name: 'wow',
		tap_action: {
			source: 'WOW',
		},
	},
	{
		name: 'youtube',
		tap_action: {
			source: 'YouTube',
		},
	},
];
