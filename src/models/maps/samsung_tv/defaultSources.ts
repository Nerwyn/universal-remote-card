import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://github.com/ollo69/ha-samsungtv-smart
 */
export const samsungTVDefaultSources: IElementConfig[] = [
	{
		name: 'acorntv',
		tap_action: { source: 'Acorn TV' },
	},
	{
		name: 'appletv',
		tap_action: {
			source: 'Apple TV',
		},
	},
	{
		name: 'britbox',
		tap_action: { source: 'BritBox' },
	},
	{
		name: 'dazn',
		tap_action: {
			source: 'DAZN',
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
		name: 'hulu',
		tap_action: {
			source: 'Hulu',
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
			source: 'Netflix',
		},
	},
	{
		name: 'nuvio',
		tap_action: {
			source: 'Nuvio',
		},
	},
	{
		name: 'paramount',
		tap_action: {
			source: 'Paramount+',
		},
	},
	{
		name: 'pbs',
		tap_action: { source: 'PBS Video' },
	},
	{
		name: 'peacock',
		tap_action: {
			source: 'Peacock TV',
		},
	},
	{
		name: 'primevideo',
		tap_action: {
			source: 'Prime Video',
		},
	},
	{
		name: 'twitch',
		tap_action: { source: 'Twitch' },
	},
	{
		name: 'youtube',
		tap_action: {
			source: 'YouTube',
		},
	},
	{
		name: 'youtubetv',
		tap_action: {
			source: 'YouTube TV',
		},
	},
];
