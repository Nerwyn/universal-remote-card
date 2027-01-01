import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/kodi/#action-kodicall_method
 * https://kodi.wiki/view/JSON-RPC_API/v13
 */
export const kodiDefaultSources: IElementConfig[] = [
	{
		name: 'adultswim',
		tap_action: {
			action: 'source',
			source: 'plugin.video.aswim',
		},
		icon: 'adultswim',
	},
	{
		name: 'applemusic',
		tap_action: {
			action: 'source',
			source: 'plugin.audio.applemusic',
		},
		icon: 'applemusic',
	},
	{
		name: 'appletv',
		tap_action: {
			action: 'source',
			source: 'plugin.video.appletv',
		},
		icon: 'appletv',
	},
	{
		name: 'audiobookshelf',
		tap_action: {
			action: 'source',
			source: 'plugin.audio.audiobookshelf',
		},
		icon: 'audiobookshelf',
	},
	{
		name: 'crunchyroll',
		tap_action: {
			action: 'source',
			source: 'plugin.video.crunchyroll',
		},
		icon: 'crunchyroll',
	},
	{
		name: 'discoveryplus',
		tap_action: {
			action: 'source',
			source: 'plugin.video.discoveryplus',
		},
		icon: 'discovery',
	},
	{
		name: 'disney',
		tap_action: {
			action: 'source',
			source: 'slyguy.disney.plus',
		},
		icon: 'disney',
	},
	{
		name: 'espn',
		tap_action: {
			action: 'source',
			source: 'slyguy.espn',
		},
		icon: 'espn',
	},
	{
		name: 'fawesome',
		tap_action: {
			action: 'source',
			source: 'plugin.video.fawesome',
		},
		icon: 'fawesome',
	},
	{
		name: 'frndlytv',
		tap_action: {
			action: 'source',
			source: 'plugin.video.frndlytv',
		},
		icon: 'frndlytv',
	},
	{
		name: 'hulu',
		tap_action: {
			action: 'source',
			source: 'slyguy.hulu',
		},
		icon: 'mdi:hulu',
	},
	{
		name: 'ifoodtv',
		tap_action: {
			action: 'source',
			source: 'plugin.video.ifoodtv',
		},
		icon: 'ifoodtv',
	},
	{
		name: 'iheartradio',
		tap_action: {
			action: 'source',
			source: 'plugin.audio.iheart',
		},
		icon: 'iheartradio',
	},
	{
		name: 'jafc',
		tap_action: {
			action: 'source',
			source: 'plugin.video.jafc',
		},
		icon: 'jafc',
	},
	{
		name: 'max',
		tap_action: {
			action: 'source',
			source: 'slyguy.max',
		},
		icon: 'hbomax',
	},
	{
		name: 'nasa',
		tap_action: {
			action: 'source',
			source: 'plugin.video.nasa',
		},
		icon: 'nasa',
	},
	{
		name: 'netflix',
		tap_action: {
			action: 'source',
			source: 'plugin.video.netflix',
		},
		icon: 'mdi:netflix',
	},
	{
		name: 'netflixgames',
		tap_action: {
			action: 'source',
			source: 'plugin.program.netflixgames',
		},
		icon: 'netflixgames',
	},
	{
		name: 'paramount',
		tap_action: {
			action: 'source',
			source: 'slyguy.paramount.plus',
		},
		icon: 'paramount',
	},
	{
		name: 'peacock',
		tap_action: {
			action: 'source',
			source: 'plugin.video.skyott',
		},
		icon: 'peacock',
	},
	{
		name: 'plexondemand',
		tap_action: {
			action: 'source',
			source: 'plugin.video.plexondemand',
		},
		icon: 'mdi:plex',
	},
	{
		name: 'popcornflix',
		tap_action: {
			action: 'source',
			source: 'plugin.video.popcornflix',
		},
		icon: 'popcornflix',
	},
	{
		name: 'primevideo',
		tap_action: {
			action: 'source',
			source: 'plugin.video.amazon-test',
		},
		icon: 'primevideo',
	},
	{
		name: 'redbulltv',
		tap_action: {
			action: 'source',
			source: 'plugin.video.redbull.tv',
		},
		icon: 'redbull',
	},
	{
		name: 'shoutfactorytv',
		tap_action: {
			action: 'source',
			source: 'plugin.video.shoutfactorytv',
		},
		icon: 'shoutfactorytv',
	},
	{
		name: 'starz',
		tap_action: {
			action: 'source',
			source: 'plugin.video.starz',
		},
		icon: 'starz',
	},
	{
		name: 'steamlink',
		tap_action: {
			action: 'source',
			source: 'plugin.program.steamlink',
		},
		icon: 'mdi:steam',
	},
	{
		name: 'ted',
		tap_action: {
			action: 'source',
			source: 'plugin.video.ted.talks',
		},
		icon: 'ted',
	},
	{
		name: 'tubi',
		tap_action: {
			action: 'source',
			source: 'plugin.video.tubitv',
		},
		icon: 'tubi',
	},
	{
		name: 'tunein',
		tap_action: {
			action: 'source',
			source: 'plugin.audio.tunein',
		},
		icon: 'tunein',
	},
	{
		name: 'twitch',
		tap_action: {
			action: 'source',
			source: 'plugin.video.twitch',
		},
		icon: 'mdi:twitch',
	},
	{
		name: 'youtube',
		tap_action: {
			action: 'source',
			source: 'plugin.video.youtube',
		},
		icon: 'mdi:youtube',
	},
];
