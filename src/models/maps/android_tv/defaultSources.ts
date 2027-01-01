import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * This is a list of common streaming apps, their icons, and the deep links to open them in Android TV, mostly collected from the following Home Assistant Community Forum guide.
 * Not all have been tested, if any do not work please let me know!
 * https://community.home-assistant.io/t/android-tv-remote-app-links-deep-linking-guide/567921
 */
export const androidTVDefaultSources: IElementConfig[] = [
	{
		name: 'abciview',
		tap_action: { source: 'iview://' },
	},
	{
		name: 'acorntv',
		tap_action: { source: 'com.acorn.tv' },
	},
	{
		name: 'appletv',
		tap_action: { source: 'https://tv.apple.com' },
	},
	{
		name: 'britbox',
		tap_action: { source: 'com.britbox.tv' },
	},
	{
		name: 'crunchyroll',
		tap_action: { source: 'crunchyroll://' },
	},
	{
		name: 'dazn',
		tap_action: { source: 'https://open.dazn.com/' },
	},
	{
		name: 'discoveryplus',
		tap_action: { source: 'discoveryplus://' },
	},
	{
		name: 'disney',
		tap_action: { source: 'https://www.disneyplus.com' },
	},
	{
		name: 'dropout',
		tap_action: { source: 'vhxdropout://' },
	},
	{
		name: 'emby',
		tap_action: {
			source: 'embyatv://tv.emby.embyatv/startapp',
		},
	},
	{
		name: 'f1tv',
		tap_action: {
			source: 'com.formulaone.production',
		},
	},
	{
		name: 'filmplus',
		tap_action: {
			source: 'com.guideplus.co',
		},
	},
	{
		name: 'foxsports',
		tap_action: { source: 'foxsports://live' },
	},
	{
		name: 'globoplay',
		tap_action: {
			source: 'https://globoplay.globo.com/',
		},
	},
	{
		name: 'hulu',
		tap_action: { source: 'com.hulu.livingroomplus' },
	},
	{
		name: 'jellyfin',
		tap_action: { source: 'org.jellyfin.androidtv' },
	},
	{
		name: 'kijk',
		tap_action: {
			source: 'com.talpa.kijk',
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
			source: 'https://play.max.com',
		},
	},
	{
		name: 'mlbtv',
		tap_action: { source: 'mlbatbat://' },
	},
	{
		name: 'nba',
		tap_action: { source: 'gametime://' },
	},
	{
		name: 'nebula',
		tap_action: { source: 'https://nebula.tv' },
	},
	{
		name: 'netflix',
		tap_action: { source: 'netflix://' },
	},
	{
		name: 'ninenow',
		tap_action: { source: 'ninenow://' },
	},
	{
		name: 'nlziet',
		tap_action: {
			source: 'nlziet://',
		},
	},
	{
		name: 'npostart',
		tap_action: {
			source: 'nl.uitzendinggemist',
		},
	},
	{
		name: 'nrktv',
		tap_action: {
			source: 'nrktv://',
		},
	},
	{
		name: 'nuvio',
		tap_action: {
			source: 'com.nuvio.tv',
		},
	},
	{
		name: 'pandora',
		tap_action: { source: 'com.pandora.android.atv' },
	},
	{
		name: 'paramount',
		tap_action: { source: 'com.cbs.ca' },
	},
	{
		name: 'pbs',
		tap_action: { source: 'com.pbs.video' },
	},
	{
		name: 'peacock',
		tap_action: {
			source: 'com.peacocktv.peacockandroid',
		},
	},
	{
		name: 'pia',
		tap_action: { source: 'piavpn://' },
	},
	{
		name: 'plex',
		tap_action: { source: 'plex://' },
	},
	{
		name: 'primevideo',
		tap_action: { source: 'https://app.primevideo.com' },
	},
	{
		name: 'rakutentv',
		tap_action: { source: 'https://rakutentv.page.link' },
	},
	{
		name: 'rakutenviki',
		tap_action: { source: 'viki://home' },
	},
	{
		name: 'reshet13',
		tap_action: { source: 'com.applicaster.iReshet' },
	},
	{
		name: 'rtlplus',
		tap_action: { source: 'https://plus.rtl.de' },
	},
	{
		name: 's0undtv',
		tap_action: { source: 'com.s0und.s0undtv' },
	},
	{
		name: 'sbsondemand',
		tap_action: { source: 'com.sbs.ondemand.tv' },
	},
	{
		name: 'sevenplus',
		tap_action: { source: 'seven://' },
	},
	{
		name: 'skyshowtime',
		tap_action: {
			source: 'https://www.skyshowtime.com/deeplink',
		},
	},
	{
		name: 'spotify',
		tap_action: { source: 'spotify://' },
	},
	{
		name: 'starplus',
		tap_action: { source: 'https://www.starplus.com' },
	},
	{
		name: 'steam',
		tap_action: { source: 'com.valvesoftware.steamlink' },
	},
	{
		name: 'stremio',
		tap_action: { source: 'stremio://' },
	},
	{
		name: 'surfshark',
		tap_action: {
			source: 'https://surfshark.com/locations-ul',
		},
	},
	{
		name: 'tenplay',
		tap_action: { source: 'tenplay://' },
	},
	{
		name: 'tubi',
		tap_action: { source: 'tubitv://open' },
	},
	{
		name: 'tv2play',
		tap_action: {
			source: 'dk.tv2.tv2playtv://*.tv2.dk/android/dk.tv2.tv2playtv/callback',
		},
	},
	{
		name: 'twitch',
		tap_action: { source: 'tv.twitch.android.app' },
	},
	{
		name: 'viaplay',
		tap_action: { source: 'viaplay://deeplink/film' },
	},
	{
		name: 'videoland',
		tap_action: { source: 'videoland-v2://' },
	},
	{
		name: 'vlc',
		tap_action: { source: 'org.videolan.vlc' },
	},
	{
		name: 'vudu',
		tap_action: { source: 'vuduapp://' },
	},
	{
		name: 'waiputv',
		tap_action: { source: 'de.exaring.waipu' },
	},
	{
		name: 'wow',
		tap_action: { source: 'de.sky.online' },
	},
	{
		name: 'wuplay',
		tap_action: { source: 'app.wuplay.androidtv' },
	},
	{
		name: 'youtube',
		tap_action: { source: 'vnd.youtube://' },
	},
	{
		name: 'youtubetv',
		tap_action: { source: 'https://tv.youtube.com' },
	},
];
