import { IElementConfig } from '../../interfaces';

export const genericMediaPlayerDefaultKeys: IElementConfig[] = [
	{
		name: 'power',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.toggle',
		},
	},
	{
		name: 'power_on',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.turn_on',
		},
	},
	{
		name: 'power_off',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.turn_off',
		},
	},
];
