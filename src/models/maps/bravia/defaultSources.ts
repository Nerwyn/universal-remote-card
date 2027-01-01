import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * This list contains a subset of supported sources.
 * Supported sources can be added by their explicit App Name
 *
 * https://www.home-assistant.io/integrations/braviatv/#play-media-action
 */
export const braviaTVDefaultSources: IElementConfig[] = [
	{
		name: 'appletv',
		tap_action: {
			action: 'source',
			source: 'Apple TV',
		},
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
			source: 'DAZN',
		},
	},
	{
		name: 'discoveryplus',
		tap_action: {
			action: 'source',
			source: 'discovery+',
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
		name: 'emby',

		tap_action: {
			action: 'source',
			source: 'Emby',
		},
	},
	{
		name: 'filmplus',
		tap_action: {
			action: 'source',
			source: 'Filmplus',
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
		name: 'globoplay',
		tap_action: {
			action: 'source',
			source: 'Globoplay',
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
		name: 'kijk',
		tap_action: {
			action: 'source',
			source: 'KIJK',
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
		tap_action: { action: 'key', key: 'Netflix' },
	},
	{
		name: 'npostart',
		tap_action: {
			action: 'source',
			source: 'NPO Start',
		},
	},
	{
		name: 'nrktv',
		tap_action: {
			action: 'source',
			source: 'NRK TV',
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
		name: 'peacock',
		tap_action: {
			action: 'source',
			source: 'Peacock',
		},
	},
	{
		name: 'pia',
		tap_action: {
			action: 'source',
			source: 'Private Internet Access VPN',
		},
	},
	{
		name: 'plex',
		tap_action: {
			action: 'source',
			source: 'Plex',
		},
	},
	{
		name: 'primevideo',
		tap_action: {
			action: 'source',
			source: 'Amazon Prime Video',
		},
	},
	{
		name: 'rakutentv',
		tap_action: {
			action: 'source',
			source: 'Rakuten',
		},
	},
	{
		name: 'rakutenviki',
		tap_action: {
			action: 'source',
			source: 'Viki',
		},
	},
	{
		name: 'skyshowtime',
		tap_action: {
			action: 'source',
			source: 'SkyShowtime',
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
		name: 'starplus',
		tap_action: {
			action: 'source',
			source: 'Star+',
		},
	},
	{
		name: 'stremio',
		tap_action: {
			action: 'source',
			source: 'Stremio',
		},
	},
	{
		name: 'surfshark',
		tap_action: {
			action: 'source',
			source: 'Surfshark',
		},
	},
	{
		name: 'tv2play',
		tap_action: {
			action: 'source',
			source: 'TV2 Play', // or "TV 2 Play" ?
		},
	},
	{
		name: 'twitch',
		tap_action: { action: 'source', source: 'Twitch' },
	},
	{
		name: 'viaplay',
		tap_action: {
			action: 'source',
			source: 'Viaplay',
		},
	},
	{
		name: 'videoland',
		tap_action: {
			action: 'source',
			source: 'Videoplay',
		},
	},
	{
		name: 'vudu',
		tap_action: {
			action: 'source',
			source: 'Vudu',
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
