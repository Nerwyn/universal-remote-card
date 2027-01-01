import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/androidtv#media_playerselect_source
 */
export const fireTVDefaultSources: IElementConfig[] = [
	{
		name: 'acorntv',
		tap_action: { action: 'source', source: 'com.acorn.tv' },
	},
	{
		name: 'appletv',
		tap_action: {
			action: 'source',
			source: 'com.apple.atve.amazon.appletv',
		},
	},
	{
		name: 'britbox',
		tap_action: { action: 'source', source: 'com.britbox.us.firetv' },
	},
	{
		name: 'crunchyroll',
		tap_action: {
			action: 'source',
			source: 'com.crunchyroll.crunchyroid',
		},
	},
	{
		name: 'dazn',
		tap_action: {
			action: 'source',
			source: 'com.dazn',
		},
	},
	{
		name: 'discoveryplus',
		tap_action: {
			action: 'source',
			source: 'com.discovery.discoveryplus.firetv',
		},
	},
	{
		name: 'disney',
		tap_action: {
			action: 'source',
			source: 'com.disney.disneyplus',
		},
	},
	{
		name: 'dropout',
		tap_action: { action: 'source', source: 'vhxdropout://' },
	},
	{
		name: 'emby',
		tap_action: {
			action: 'source',
			source: 'tv.emby.embyatv',
		},
	},
	{
		name: 'f1tv',
		tap_action: {
			action: 'source',
			source: 'com.formulaone.production',
		},
	},
	{
		name: 'foxsports',
		tap_action: {
			action: 'source',
			source: 'com.foxsports.videogo',
		},
	},
	{
		name: 'hulu',
		tap_action: {
			action: 'source',
			source: 'com.hulu.plus',
		},
	},
	{
		name: 'jellyfin',
		tap_action: {
			action: 'source',
			source: 'org.jellyfin.androidtv',
		},
	},
	{
		name: 'kodi',
		tap_action: {
			action: 'source',
			source: 'org.xbmc.kodi',
		},
	},
	{
		name: 'max',
		tap_action: {
			action: 'source',
			source: 'com.hbo.hbonow',
		},
	},
	{
		name: 'mlbtv',
		tap_action: {
			action: 'source',
			source: 'com.bamnetworks.mobile.android.gameday.atbat',
		},
	},
	{
		name: 'nebula',
		tap_action: { action: 'source', source: 'https://nebula.tv' },
	},
	{
		name: 'netflix',
		tap_action: {
			action: 'source',
			source: 'com.netflix.ninja',
		},
	},

	{
		name: 'nrktv',
		tap_action: {
			action: 'source',
			source: 'no.nrk.tv',
		},
	},
	{
		name: 'pandora',
		tap_action: {
			action: 'source',
			source: 'com.pandora.android.gtv',
		},
	},
	{
		name: 'paramount',
		tap_action: {
			action: 'source',
			source: 'com.cbs.ott',
		},
	},
	{
		name: 'pbs',
		tap_action: { action: 'source', source: 'com.pbs.video' },
	},
	{
		name: 'peacock',
		tap_action: {
			action: 'source',
			source: 'com.peacocktv.peacockfiretv',
		},
	},
	{
		name: 'pia',
		tap_action: {
			action: 'source',
			source: 'com.privateinternetaccess.android',
		},
	},
	{
		name: 'plex',
		tap_action: {
			action: 'source',
			source: 'com.plexapp.android',
		},
	},
	{
		name: 'primevideo',
		tap_action: {
			action: 'source',
			source: 'com.amazon.firebat',
		},
	},
	{
		name: 's0undtv',
		tap_action: { action: 'source', source: 'com.s0und.s0undtv' },
	},
	{
		name: 'skyshowtime',
		tap_action: {
			action: 'source',
			source: 'com.skyshowtime.skyshowtime.google',
		},
	},
	{
		name: 'spotify',
		tap_action: {
			action: 'source',
			source: 'com.spotify.tv.android',
		},
	},
	{
		name: 'steam',
		tap_action: {
			action: 'source',
			source: 'com.valvesoftware.steamlink',
		},
	},
	{
		name: 'stremio',
		tap_action: {
			action: 'source',
			source: 'com.stremio.tv',
		},
	},
	{
		name: 'surfshark',
		tap_action: {
			action: 'source',
			source: 'com.surfshark.vpnclient.android',
		},
	},
	{
		name: 'twitch',
		tap_action: { action: 'source', source: 'tv.twitch.android.app' },
	},
	{
		name: 'viaplay',
		tap_action: {
			action: 'source',
			source: 'com.viaplay.android',
		},
	},
	{
		name: 'videoland',
		tap_action: {
			action: 'source',
			source: 'nl.rtl.videoland.v2.firetv',
		},
	},
	{
		name: 'vlc',
		tap_action: {
			action: 'source',
			source: 'org.videolan.vlc',
		},
	},
	{
		name: 'vudu',
		tap_action: {
			action: 'source',
			source: 'com.fandango.vudu.firetv',
		},
	},
	{
		name: 'waiputv',
		tap_action: {
			action: 'source',
			source: 'de.exaring.waipu.firetv.live',
		},
	},
	{
		name: 'wow',
		tap_action: {
			action: 'source',
			source: 'de.sky.online',
		},
	},
	{
		name: 'youtube',
		tap_action: {
			action: 'source',
			source: 'com.amazon.firetv.youtube',
		},
	},
	{
		name: 'youtubetv',
		tap_action: {
			action: 'source',
			source: 'com.amazon.firetv.tv',
		},
	},
];
