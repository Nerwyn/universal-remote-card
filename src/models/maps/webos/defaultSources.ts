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
		icon: 'appletv',
	},
	{
		name: 'disney',
		tap_action: {
			action: 'source',
			source: 'Disney+',
		},
		icon: 'disney',
	},
	{
		name: 'dropout',
		tap_action: {
			action: 'source',
			source: 'Dropout',
		},
		icon: 'dropout',
	},
	{
		name: 'max',
		tap_action: {
			action: 'source',
			source: 'HBO Max',
		},
		icon: 'hbomax',
	},
	{
		name: 'nebula',
		tap_action: {
			action: 'source',
			source: 'Nebula',
		},
		icon: 'nebula',
	},
	{
		name: 'netflix',
		tap_action: {
			action: 'source',
			key: 'Netflix',
		},
		icon: 'mdi:netflix',
	},
	{
		name: 'nuvio',
		tap_action: {
			action: 'source',
			source: 'Nuvio',
		},
		icon: 'nuvio',
	},
	{
		name: 'primevideo',
		tap_action: {
			action: 'key',
			key: 'Prime Video',
		},
		icon: 'primevideo',
	},
	{
		name: 'rakutentv',
		tap_action: {
			action: 'source',
			source: 'Rakuten TV',
		},
		icon: 'rakutentv',
	},
	{
		name: 'twitch',
		tap_action: { action: 'source', source: 'Twitch' },
		icon: 'mdi:twitch',
	},
	{
		name: 'waiputv',
		tap_action: {
			action: 'source',
			source: 'waipu.tv',
		},
		icon: 'waiputv',
	},
	{
		name: 'wow',
		tap_action: {
			action: 'source',
			source: 'WOW',
		},
		icon: 'wow',
	},
	{
		name: 'youtube',
		tap_action: {
			action: 'source',
			source: 'YouTube',
		},
		icon: 'mdi:youtube',
	},
];
