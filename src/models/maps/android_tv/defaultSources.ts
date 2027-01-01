import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * This is a list of common streaming apps, their icons, and the deep links to open them in Android TV, mostly collected from the following Home Assistant Community Forum guide.
 * Not all have been tested, if any do not work please let me know!
 * https://community.home-assistant.io/t/android-tv-remote-app-links-deep-linking-guide/567921
 */
export const androidTVDefaultSources: IElementConfig[] = [
	{
		name: 'abciview',
		tap_action: { action: 'source', source: 'iview://' },
	},
	{
		name: 'acorntv',
		tap_action: { action: 'source', source: 'com.acorn.tv' },
	},
	{
		name: 'appletv',
		tap_action: { action: 'source', source: 'https://tv.apple.com' },
	},
	{
		name: 'britbox',
		tap_action: { action: 'source', source: 'com.britbox.tv' },
	},
	{
		name: 'crunchyroll',
		tap_action: { action: 'source', source: 'crunchyroll://' },
	},
	{
		name: 'dazn',
		tap_action: { action: 'source', source: 'https://open.dazn.com/' },
	},
	{
		name: 'discoveryplus',
		tap_action: { action: 'source', source: 'discoveryplus://' },
	},
	{
		name: 'disney',
		tap_action: { action: 'source', source: 'https://www.disneyplus.com' },
	},
	{
		name: 'dropout',
		tap_action: { action: 'source', source: 'vhxdropout://' },
	},
	{
		name: 'emby',
		tap_action: {
			action: 'source',
			source: 'embyatv://tv.emby.embyatv/startapp',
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
		name: 'filmplus',
		tap_action: {
			action: 'source',
			source: 'com.guideplus.co',
		},
	},
	{
		name: 'foxsports',
		tap_action: { action: 'source', source: 'foxsports://live' },
	},
	{
		name: 'globoplay',
		tap_action: {
			action: 'source',
			source: 'https://globoplay.globo.com/',
		},
	},
	{
		name: 'hulu',
		tap_action: { action: 'source', source: 'com.hulu.livingroomplus' },
	},
	{
		name: 'jellyfin',
		tap_action: { action: 'source', source: 'org.jellyfin.androidtv' },
	},
	{
		name: 'kijk',
		tap_action: {
			action: 'source',
			source: 'com.talpa.kijk',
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
			source: 'https://play.max.com',
		},
	},
	{
		name: 'mlbtv',
		tap_action: { action: 'source', source: 'mlbatbat://' },
	},
	{
		name: 'nba',
		tap_action: { action: 'source', source: 'gametime://' },
	},
	{
		name: 'nebula',
		tap_action: { action: 'source', source: 'https://nebula.tv' },
	},
	{
		name: 'netflix',
		tap_action: { action: 'source', source: 'netflix://' },
	},
	{
		name: 'ninenow',
		tap_action: { action: 'source', source: 'ninenow://' },
	},
	{
		name: 'nlziet',
		tap_action: {
			action: 'source',
			source: 'nlziet://',
		},
	},
	{
		name: 'npostart',
		tap_action: {
			action: 'source',
			source: 'nl.uitzendinggemist',
		},
	},
	{
		name: 'nrktv',
		tap_action: {
			action: 'source',
			source: 'nrktv://',
		},
	},
	{
		name: 'nuvio',
		tap_action: {
			action: 'source',
			source: 'com.nuvio.tv',
		},
	},
	{
		name: 'pandora',
		tap_action: { action: 'source', source: 'com.pandora.android.atv' },
	},
	{
		name: 'paramount',
		tap_action: { action: 'source', source: 'com.cbs.ca' },
	},
	{
		name: 'pbs',
		tap_action: { action: 'source', source: 'com.pbs.video' },
	},
	{
		name: 'peacock',
		tap_action: {
			action: 'source',
			source: 'com.peacocktv.peacockandroid',
		},
	},
	{
		name: 'pia',
		tap_action: { action: 'source', source: 'piavpn://' },
	},
	{
		name: 'plex',
		tap_action: { action: 'source', source: 'plex://' },
	},
	{
		name: 'primevideo',
		tap_action: { action: 'source', source: 'https://app.primevideo.com' },
	},
	{
		name: 'rakutentv',
		tap_action: { action: 'source', source: 'https://rakutentv.page.link' },
	},
	{
		name: 'rakutenviki',
		tap_action: { action: 'source', source: 'viki://home' },
	},
	{
		name: 'reshet13',
		tap_action: { action: 'source', source: 'com.applicaster.iReshet' },
	},
	{
		name: 'rtlplus',
		tap_action: { action: 'source', source: 'https://plus.rtl.de' },
	},
	{
		name: 's0undtv',
		tap_action: { action: 'source', source: 'com.s0und.s0undtv' },
	},
	{
		name: 'sbsondemand',
		tap_action: { action: 'source', source: 'com.sbs.ondemand.tv' },
	},
	{
		name: 'sevenplus',
		tap_action: { action: 'source', source: 'seven://' },
	},
	{
		name: 'skyshowtime',
		tap_action: {
			action: 'source',
			source: 'https://www.skyshowtime.com/deeplink',
		},
	},
	{
		name: 'spotify',
		tap_action: { action: 'source', source: 'spotify://' },
	},
	{
		name: 'starplus',
		tap_action: { action: 'source', source: 'https://www.starplus.com' },
	},
	{
		name: 'steam',
		tap_action: { action: 'source', source: 'com.valvesoftware.steamlink' },
	},
	{
		name: 'stremio',
		tap_action: { action: 'source', source: 'stremio://' },
	},
	{
		name: 'surfshark',
		tap_action: {
			action: 'source',
			source: 'https://surfshark.com/locations-ul',
		},
	},
	{
		name: 'tenplay',
		tap_action: { action: 'source', source: 'tenplay://' },
	},
	{
		name: 'tubi',
		tap_action: { action: 'source', source: 'tubitv://open' },
	},
	{
		name: 'tv2play',
		tap_action: {
			action: 'source',
			source: 'dk.tv2.tv2playtv://*.tv2.dk/android/dk.tv2.tv2playtv/callback',
		},
	},
	{
		name: 'twitch',
		tap_action: { action: 'source', source: 'tv.twitch.android.app' },
	},
	{
		name: 'viaplay',
		tap_action: { action: 'source', source: 'viaplay://deeplink/film' },
	},
	{
		name: 'videoland',
		tap_action: { action: 'source', source: 'videoland-v2://' },
	},
	{
		name: 'vlc',
		tap_action: { action: 'source', source: 'org.videolan.vlc' },
	},
	{
		name: 'vudu',
		tap_action: { action: 'source', source: 'vuduapp://' },
	},
	{
		name: 'waiputv',
		tap_action: { action: 'source', source: 'de.exaring.waipu' },
	},
	{
		name: 'wow',
		tap_action: { action: 'source', source: 'de.sky.online' },
	},
	{
		name: 'wuplay',
		tap_action: { action: 'source', source: 'app.wuplay.androidtv' },
	},
	{
		name: 'youtube',
		tap_action: { action: 'source', source: 'vnd.youtube://' },
	},
	{
		name: 'youtubetv',
		tap_action: { action: 'source', source: 'https://tv.youtube.com' },
	},
];
