import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/kodi/#action-kodicall_method
 * https://kodi.wiki/view/JSON-RPC_API/v13
 */
export const kodiDefaultSources: IElementConfig[] = [
	{
		name: 'crunchyroll',
		tap_action: {
			action: 'source',
			source: 'plugin.video.crunchyroll',
		},
	},
	{
		name: 'discoveryplus',
		tap_action: {
			action: 'source',
			source: 'plugin.video.discoveryplus',
		},
	},
	{
		name: 'disney',
		tap_action: {
			action: 'source',
			source: 'slyguy.disney.plus',
		},
	},
	{
		name: 'espn',
		tap_action: {
			action: 'source',
			source: 'slyguy.espn',
		},
	},
	{
		name: 'hulu',
		tap_action: {
			action: 'source',
			source: 'slyguy.hulu',
		},
	},
	{
		name: 'max',
		tap_action: {
			action: 'source',
			source: 'slyguy.max',
		},
	},
	{
		name: 'netflix',
		tap_action: {
			action: 'source',
			source: 'plugin.video.netflix',
		},
	},
	{
		name: 'paramount',
		tap_action: {
			action: 'source',
			source: 'slyguy.paramount.plus',
		},
	},
	{
		name: 'peacock',
		tap_action: {
			action: 'source',
			source: 'plugin.video.skyott',
		},
	},
	{
		name: 'primevideo',
		tap_action: {
			action: 'source',
			source: 'plugin.video.amazon-test',
		},
	},
	{
		name: 'twitch',
		tap_action: {
			action: 'source',
			source: 'plugin.video.twitch',
		},
	},
	{
		name: 'youtube',
		tap_action: {
			action: 'source',
			source: 'plugin.video.youtube',
		},
	},
];
