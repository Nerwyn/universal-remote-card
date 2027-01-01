import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/androidtv#media_playerselect_source
 */
export const fireTVDefaultSources: IElementConfig[] = [
	{
		name: 'acorntv',
		tap_action: { source: 'com.acorn.tv' },
	},
	{
		name: 'appletv',
		tap_action: {
			source: 'com.apple.atve.amazon.appletv',
		},
	},
	{
		name: 'britbox',
		tap_action: { source: 'com.britbox.us.firetv' },
	},
	{
		name: 'crunchyroll',
		tap_action: {
			source: 'com.crunchyroll.crunchyroid',
		},
	},
	{
		name: 'dazn',
		tap_action: {
			source: 'com.dazn',
		},
	},
	{
		name: 'discoveryplus',
		tap_action: {
			source: 'com.discovery.discoveryplus.firetv',
		},
	},
	{
		name: 'disney',
		tap_action: {
			source: 'com.disney.disneyplus',
		},
	},
	{
		name: 'dropout',
		tap_action: { source: 'vhxdropout://' },
	},
	{
		name: 'emby',
		tap_action: {
			source: 'tv.emby.embyatv',
		},
	},
	{
		name: 'f1tv',
		tap_action: {
			source: 'com.formulaone.production',
		},
	},
	{
		name: 'foxsports',
		tap_action: {
			source: 'com.foxsports.videogo',
		},
	},
	{
		name: 'hulu',
		tap_action: {
			source: 'com.hulu.plus',
		},
	},
	{
		name: 'jellyfin',
		tap_action: {
			source: 'org.jellyfin.androidtv',
		},
	},
	{
		name: 'kodi',
		tap_action: {
			source: 'org.xbmc.kodi',
		},
	},
	{
		name: 'max',
		tap_action: {
			source: 'com.hbo.hbonow',
		},
	},
	{
		name: 'mlbtv',
		tap_action: {
			source: 'com.bamnetworks.mobile.android.gameday.atbat',
		},
	},
	{
		name: 'nebula',
		tap_action: { source: 'https://nebula.tv' },
	},
	{
		name: 'netflix',
		tap_action: {
			source: 'com.netflix.ninja',
		},
	},

	{
		name: 'nrktv',
		tap_action: {
			source: 'no.nrk.tv',
		},
	},
	{
		name: 'pandora',
		tap_action: {
			source: 'com.pandora.android.gtv',
		},
	},
	{
		name: 'paramount',
		tap_action: {
			source: 'com.cbs.ott',
		},
	},
	{
		name: 'pbs',
		tap_action: { source: 'com.pbs.video' },
	},
	{
		name: 'peacock',
		tap_action: {
			source: 'com.peacocktv.peacockfiretv',
		},
	},
	{
		name: 'pia',
		tap_action: {
			source: 'com.privateinternetaccess.android',
		},
	},
	{
		name: 'plex',
		tap_action: {
			source: 'com.plexapp.android',
		},
	},
	{
		name: 'primevideo',
		tap_action: {
			source: 'com.amazon.firebat',
		},
	},
	{
		name: 's0undtv',
		tap_action: { source: 'com.s0und.s0undtv' },
	},
	{
		name: 'skyshowtime',
		tap_action: {
			source: 'com.skyshowtime.skyshowtime.google',
		},
	},
	{
		name: 'spotify',
		tap_action: {
			source: 'com.spotify.tv.android',
		},
	},
	{
		name: 'steam',
		tap_action: {
			source: 'com.valvesoftware.steamlink',
		},
	},
	{
		name: 'stremio',
		tap_action: {
			source: 'com.stremio.tv',
		},
	},
	{
		name: 'surfshark',
		tap_action: {
			source: 'com.surfshark.vpnclient.android',
		},
	},
	{
		name: 'twitch',
		tap_action: { source: 'tv.twitch.android.app' },
	},
	{
		name: 'viaplay',
		tap_action: {
			source: 'com.viaplay.android',
		},
	},
	{
		name: 'videoland',
		tap_action: {
			source: 'nl.rtl.videoland.v2.firetv',
		},
	},
	{
		name: 'vlc',
		tap_action: {
			source: 'org.videolan.vlc',
		},
	},
	{
		name: 'vudu',
		tap_action: {
			source: 'com.fandango.vudu.firetv',
		},
	},
	{
		name: 'waiputv',
		tap_action: {
			source: 'de.exaring.waipu.firetv.live',
		},
	},
	{
		name: 'wow',
		tap_action: {
			source: 'de.sky.online',
		},
	},
	{
		name: 'youtube',
		tap_action: {
			source: 'com.amazon.firetv.youtube',
		},
	},
	{
		name: 'youtubetv',
		tap_action: {
			source: 'com.amazon.firetv.tv',
		},
	},
];
