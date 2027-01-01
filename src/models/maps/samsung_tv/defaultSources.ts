import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://github.com/ollo69/ha-samsungtv-smart
 */
export const samsungTVDefaultSources: IElementConfig[] = [
	{
		name: 'acorntv',
		tap_action: { action: 'source', source: 'Acorn TV' },
	},
	{
		name: 'appletv',
		tap_action: {
			action: 'source',
			source: 'Apple TV',
		},
	},
	{
		name: 'britbox',
		tap_action: { action: 'source', source: 'BritBox' },
	},
	{
		name: 'dazn',
		tap_action: {
			action: 'source',
			source: 'DAZN',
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
		name: 'hulu',
		tap_action: {
			action: 'source',
			source: 'Hulu',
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
			source: 'Netflix',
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
		name: 'paramount',
		tap_action: {
			action: 'source',
			source: 'Paramount+',
		},
	},
	{
		name: 'pbs',
		tap_action: { action: 'source', source: 'PBS Video' },
	},
	{
		name: 'peacock',
		tap_action: {
			action: 'source',
			source: 'Peacock TV',
		},
	},
	{
		name: 'primevideo',
		tap_action: {
			action: 'source',
			source: 'Prime Video',
		},
	},
	{
		name: 'twitch',
		tap_action: { action: 'source', source: 'Twitch' },
	},
	{
		name: 'youtube',
		tap_action: {
			action: 'source',
			source: 'YouTube',
		},
	},
	{
		name: 'youtubetv',
		tap_action: {
			action: 'source',
			source: 'YouTube TV',
		},
	},
];
