import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/roku/#source-automation
 */
export const rokuDefaultSources: IElementConfig[] = [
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
		name: 'crunchyroll',
		tap_action: {
			action: 'source',
			source: 'Crunchyroll',
		},
	},
	{
		name: 'dazn',
		tap_action: {
			action: 'source',
			source: 'DAZN Live Sports Streaming',
		},
	},
	{
		name: 'discoveryplus',
		tap_action: {
			action: 'source',
			source: 'discovery+ | Stream TV Shows',
		},
	},
	{
		name: 'disney',
		tap_action: {
			action: 'source',
			source: 'Disney Plus',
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
		name: 'emby',
		tap_action: {
			action: 'source',
			source: 'Emby',
		},
	},
	{
		name: 'f1tv',
		tap_action: {
			action: 'source',
			source: 'F1 TV',
		},
	},
	{
		name: 'foxsports',
		tap_action: {
			action: 'source',
			source: 'FOX Sports',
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
		name: 'jellyfin',
		tap_action: {
			action: 'source',
			source: 'Jellyfin',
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
		name: 'mlbtv',
		tap_action: {
			action: 'source',
			source: 'MLB',
		},
	},
	{
		name: 'nba',
		tap_action: {
			action: 'source',
			source: 'NBA',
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
		name: 'pandora',
		tap_action: {
			action: 'source',
			source: 'Pandora',
		},
	},
	{
		name: 'paramount',
		tap_action: {
			action: 'source',
			source: 'Paramount Plus',
		},
	},
	{
		name: 'pbs',
		tap_action: { action: 'source', source: 'PBS' },
	},
	{
		name: 'peacock',
		tap_action: {
			action: 'source',
			source: 'Peacock TV',
		},
	},
	{
		name: 'plex',
		tap_action: {
			action: 'source',
			source: 'Plex - Free Movies & TV',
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
		name: 'spotify',
		tap_action: {
			action: 'source',
			source: 'Spotify',
		},
	},
	{
		name: 'vudu',
		tap_action: {
			action: 'source',
			source: 'Fandango at Home',
		},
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
