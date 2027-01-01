import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/kodi/#action-kodicall_method
 * https://kodi.wiki/view/JSON-RPC_API/v13
 */
export const kodiDefaultSources: IElementConfig[] = [
	{
		name: 'crunchyroll',
		tap_action: {
			source: 'plugin.video.crunchyroll',
		},
	},
	{
		name: 'discoveryplus',
		tap_action: {
			source: 'plugin.video.discoveryplus',
		},
	},
	{
		name: 'disney',
		tap_action: {
			source: 'slyguy.disney.plus',
		},
	},
	{
		name: 'espn',
		tap_action: {
			source: 'slyguy.espn',
		},
	},
	{
		name: 'hulu',
		tap_action: {
			source: 'slyguy.hulu',
		},
	},
	{
		name: 'max',
		tap_action: {
			source: 'slyguy.max',
		},
	},
	{
		name: 'netflix',
		tap_action: {
			source: 'plugin.video.netflix',
		},
	},
	{
		name: 'paramount',
		tap_action: {
			source: 'slyguy.paramount.plus',
		},
	},
	{
		name: 'peacock',
		tap_action: {
			source: 'plugin.video.skyott',
		},
	},
	{
		name: 'primevideo',
		tap_action: {
			source: 'plugin.video.amazon-test',
		},
	},
	{
		name: 'twitch',
		tap_action: {
			source: 'plugin.video.twitch',
		},
	},
	{
		name: 'youtube',
		tap_action: {
			source: 'plugin.video.youtube',
		},
	},
];
