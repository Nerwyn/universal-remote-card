import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://github.com/ollo69/ha-samsungtv-smart
 */
export const samsungTVDefaultSources: IElementConfig[] = [
	{
		name: 'acorntv',
		tap_action: { action: 'source', source: 'Acorn TV' },
		icon: 'acorntv',
	},
	{
		name: 'appletv',
		tap_action: {
			action: 'source',
			source: 'Apple TV',
		},
		icon: 'appletv',
	},
	{
		name: 'britbox',
		tap_action: { action: 'source', source: 'BritBox' },
		icon: 'britbox',
	},
	{
		name: 'dazn',
		tap_action: {
			action: 'source',
			source: 'DAZN',
		},
		icon: 'dazn',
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
		name: 'hulu',
		tap_action: {
			action: 'source',
			source: 'Hulu',
		},
		icon: 'mdi:hulu',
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
			source: 'Netflix',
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
		name: 'paramount',
		tap_action: {
			action: 'source',
			source: 'Paramount+',
		},
		icon: 'paramount',
	},
	{
		name: 'pbs',
		tap_action: { action: 'source', source: 'PBS Video' },
		icon: 'pbs',
	},
	{
		name: 'peacock',
		tap_action: {
			action: 'source',
			source: 'Peacock TV',
		},
		icon: 'peacock',
	},
	{
		name: 'primevideo',
		tap_action: {
			action: 'source',
			source: 'Prime Video',
		},
		icon: 'primevideo',
	},
	{
		name: 'twitch',
		tap_action: { action: 'source', source: 'Twitch' },
		icon: 'mdi:twitch',
	},
	{
		name: 'youtube',
		tap_action: {
			action: 'source',
			source: 'YouTube',
		},
		icon: 'mdi:youtube',
	},
	{
		name: 'youtubetv',
		tap_action: {
			action: 'source',
			source: 'YouTube TV',
		},
		icon: 'mdi:youtube-tv',
	},
];
