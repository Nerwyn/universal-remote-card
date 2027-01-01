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
			source: 'Apple TV',
		},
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
			source: 'DAZN',
		},
	},
	{
		name: 'discoveryplus',
		tap_action: {
			source: 'discovery+',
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
		name: 'emby',

		tap_action: {
			source: 'Emby',
		},
	},
	{
		name: 'filmplus',
		tap_action: {
			source: 'Filmplus',
		},
	},
	{
		name: 'foxsports',
		tap_action: {
			source: 'FOX Sports',
		},
	},
	{
		name: 'globoplay',
		tap_action: {
			source: 'Globoplay',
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
		name: 'kijk',
		tap_action: {
			source: 'KIJK',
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
		tap_action: { action: 'key', key: 'Netflix' },
	},
	{
		name: 'npostart',
		tap_action: {
			source: 'NPO Start',
		},
	},
	{
		name: 'nrktv',
		tap_action: {
			source: 'NRK TV',
		},
	},
	{
		name: 'paramount',
		tap_action: {
			source: 'Paramount+',
		},
	},
	{
		name: 'peacock',
		tap_action: {
			source: 'Peacock',
		},
	},
	{
		name: 'pia',
		tap_action: {
			source: 'Private Internet Access VPN',
		},
	},
	{
		name: 'plex',
		tap_action: {
			source: 'Plex',
		},
	},
	{
		name: 'primevideo',
		tap_action: {
			source: 'Amazon Prime Video',
		},
	},
	{
		name: 'rakutentv',
		tap_action: {
			source: 'Rakuten',
		},
	},
	{
		name: 'rakutenviki',
		tap_action: {
			source: 'Viki',
		},
	},
	{
		name: 'skyshowtime',
		tap_action: {
			source: 'SkyShowtime',
		},
	},
	{
		name: 'spotify',
		tap_action: {
			source: 'Spotify',
		},
	},
	{
		name: 'starplus',
		tap_action: {
			source: 'Star+',
		},
	},
	{
		name: 'stremio',
		tap_action: {
			source: 'Stremio',
		},
	},
	{
		name: 'surfshark',
		tap_action: {
			source: 'Surfshark',
		},
	},
	{
		name: 'tv2play',
		tap_action: {
			source: 'TV2 Play', // or "TV 2 Play" ?
		},
	},
	{
		name: 'twitch',
		tap_action: { source: 'Twitch' },
	},
	{
		name: 'viaplay',
		tap_action: {
			source: 'Viaplay',
		},
	},
	{
		name: 'videoland',
		tap_action: {
			source: 'Videoplay',
		},
	},
	{
		name: 'vudu',
		tap_action: {
			source: 'Vudu',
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
