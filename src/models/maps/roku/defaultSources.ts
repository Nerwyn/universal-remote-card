import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/roku/#source-automation
 */
export const rokuDefaultSources: IElementConfig[] = [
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
		name: 'crunchyroll',
		tap_action: {
			source: 'Crunchyroll',
		},
	},
	{
		name: 'dazn',
		tap_action: {
			source: 'DAZN Live Sports Streaming',
		},
	},
	{
		name: 'discoveryplus',
		tap_action: {
			source: 'discovery+ | Stream TV Shows',
		},
	},
	{
		name: 'disney',
		tap_action: {
			source: 'Disney Plus',
		},
	},
	{
		name: 'dropout',
		tap_action: {
			source: 'Dropout',
		},
	},
	{
		name: 'emby',
		tap_action: {
			source: 'Emby',
		},
	},
	{
		name: 'f1tv',
		tap_action: {
			source: 'F1 TV',
		},
	},
	{
		name: 'foxsports',
		tap_action: {
			source: 'FOX Sports',
		},
	},
	{
		name: 'hulu',
		tap_action: {
			source: 'Hulu',
		},
	},
	{
		name: 'jellyfin',
		tap_action: {
			source: 'Jellyfin',
		},
	},
	{
		name: 'max',
		tap_action: {
			source: 'HBO Max',
		},
	},
	{
		name: 'mlbtv',
		tap_action: {
			source: 'MLB',
		},
	},
	{
		name: 'nba',
		tap_action: {
			source: 'NBA',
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
		name: 'pandora',
		tap_action: {
			source: 'Pandora',
		},
	},
	{
		name: 'paramount',
		tap_action: {
			source: 'Paramount Plus',
		},
	},
	{
		name: 'pbs',
		tap_action: { source: 'PBS' },
	},
	{
		name: 'peacock',
		tap_action: {
			source: 'Peacock TV',
		},
	},
	{
		name: 'plex',
		tap_action: {
			source: 'Plex - Free Movies & TV',
		},
	},
	{
		name: 'primevideo',
		tap_action: {
			source: 'Prime Video',
		},
	},
	{
		name: 'spotify',
		tap_action: {
			source: 'Spotify',
		},
	},
	{
		name: 'vudu',
		tap_action: {
			source: 'Fandango at Home',
		},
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
