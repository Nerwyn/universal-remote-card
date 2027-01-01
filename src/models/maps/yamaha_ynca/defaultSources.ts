import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://github.com/mvdwetering/yamaha_ynca?tab=readme-ov-file#presets
 */
export const yamahaYNCADefaultSources: IElementConfig[] = [
	{
		name: 'napster',
		tap_action: { source: 'napster:preset:1' },
	},
	{
		name: 'netradio',
		tap_action: { source: 'netradio:preset:1' },
		icon: 'mdi:web',
	},
	{
		name: 'pandora',
		tap_action: { source: 'pandora:preset:1' },
	},
	{
		name: 'pc',
		tap_action: { source: 'pc:preset:1' },
		icon: 'mdi:desktop-classic',
	},
	{
		name: 'rhapsody',
		tap_action: { source: 'rhap:preset:1' },
		icon: 'napster',
	},
	{
		name: 'sirius',
		tap_action: { source: 'sirius:preset:1' },
	},
	{
		name: 'siriusir',
		tap_action: { source: 'siriusis:preset:1' },
		icon: 'sirius',
	},
	{
		name: 'tuner',
		tap_action: { source: 'tun:preset:1' },
		icon: 'mdi:radio',
	},
	{
		name: 'fm',
		tap_action: { source: 'dab:fmpreset:1' },
		icon: 'mdi:radio-fm',
	},
	{
		name: 'dab',
		tap_action: { source: 'dab:dabpreset:1' },
		icon: 'mdi:radio-tower',
	},
	{
		name: 'usb',
		tap_action: { source: 'usb:preset:1' },
		icon: 'mdi:usb',
	},
];
