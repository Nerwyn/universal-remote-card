import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/roku/#remote
 */
export const rokuDefaultKeys: IElementConfig[] = [
	{
		name: 'power',
		tap_action: { key: 'power' },
	},
	{
		name: 'home',
		tap_action: { key: 'home' },
	},
	{
		name: 'back',
		tap_action: { key: 'back' },
	},
	{
		name: 'volume_up',
		tap_action: { key: 'volume_up' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_down',
		tap_action: { key: 'volume_down' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_mute',
		tap_action: { key: 'volume_mute' },
	},
	{
		name: 'volume_buttons',
	},
	{
		type: 'slider',
		name: 'slider',
		range: [0, 1],
		step: 0.01,
		value_attribute: 'volume_level',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.volume_set',
			data: {
				volume_level: '{{ value | float }}',
			},
		},
	},
	{
		name: 'up',
		tap_action: { key: 'up' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'down',
		tap_action: { key: 'down' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'left',
		tap_action: { key: 'left' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'right',
		tap_action: { key: 'right' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'center',
		tap_action: { key: 'select' },
	},
	{
		name: 'navigation_buttons',
	},
	{
		name: 'dpad',
	},
	{
		type: 'circlepad',
		name: 'circlepad',
		tap_action: {
			key: 'select',
		},
		up: {
			tap_action: { key: 'up' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { key: 'down' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { key: 'left' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { key: 'right' },
			hold_action: { action: 'repeat' },
		},
	},
	{
		type: 'circlepad',
		name: 'clickwheel',
		styles:
			'.circlepad {\n  outline: none;\n\n  --label-color: var(--icon-color);\n  --icon-size: min(32px, 12vw);\n  --icon-offset: min(20px, 4vw);\n}\n#center::part(button) {\n  outline: none;\n}',
		up: {
			styles:
				'.label {\n  font-size: min(18px, 6vw);\n  translate: var(--icon-offset) calc(-1 * var(--icon-offset));\n}',
			label: 'MENU',
			tap_action: {
				key: 'info',
			},
		},
		down: {
			styles:
				'.icon {\n  translate: calc(-1 * var(--icon-offset)) var(--icon-offset);\n\n}',

			tap_action: {
				key: 'play',
			},
		},
		left: {
			styles:
				'.icon {\n  translate: calc(-1 * var(--icon-offset)) calc(-1 * var(--icon-offset));\n}',
			tap_action: {
				key: 'reverse',
			},
		},
		right: {
			styles: '.icon {\n  translate: var(--icon-offset) var(--icon-offset);\n}',
			tap_action: {
				key: 'forward',
			},
		},
		drag_action: {
			key: 'volume_{{"up" if clockwise else "down"}}',
		},
		tap_action: {
			key: 'select',
		},
	},
	{
		type: 'touchpad',
		name: 'touchpad',
		tap_action: {
			key: 'select',
		},
		up: {
			tap_action: { key: 'up' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { key: 'down' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { key: 'left' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { key: 'right' },
			hold_action: { action: 'repeat' },
		},
	},
	{
		type: 'touchpad',
		name: 'dragpad',
		tap_action: {
			key: 'select',
		},
		drag_action: {
			key: '{{ ("right" if deltaX > 0 else "left") if (deltaX | abs) > (deltaY | abs) else ("down" if deltaY > 0 else "up") }}',
			repeat_delay: 100,
		},
		multi_drag_action: {
			key: '{{ ("right" if deltaX > 0 else "left") if (deltaX | abs) > (deltaY | abs) else ("down" if deltaY > 0 else "up") }}',
			repeat_delay: 50,
		},
		up: {},
		down: {},
		left: {},
		right: {},
	},
	{
		name: 'play_pause',
		tap_action: { key: 'play' },
	},
	{
		name: 'play',
		tap_action: { key: 'play' },
	},
	{
		name: 'pause',
		tap_action: { key: 'play' },
	},
	{
		name: 'rewind',
		tap_action: { key: 'reverse' },
	},
	{
		name: 'fast_forward',
		tap_action: { key: 'forward' },
	},
	{
		name: 'replay',
		tap_action: { key: 'replay' },
	},
	{
		name: 'keyboard',
		tap_action: { action: 'keyboard' },
	},
	{
		name: 'textbox',
		tap_action: { action: 'textbox' },
	},
	{
		name: 'search',
		tap_action: { action: 'search' },
	},
	{
		name: 'delete',
		tap_action: { key: 'backspace' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'enter',
		tap_action: { key: 'enter' },
	},
	{
		name: 'channel_up',
		tap_action: { key: 'channel_up' },
	},
	{
		name: 'channel_down',
		tap_action: { key: 'channel_down' },
	},
	{
		name: 'find_remote',
		tap_action: { key: 'find_remote' },
		icon: 'mdi:remote-tv',
	},
	{
		name: 'info',
		tap_action: { key: 'info' },
		icon: 'mdi:asterisk',
	},
	{
		name: 'av_1',
		tap_action: { key: 'input_av1' },
		icon: 'avr',
	},
	{
		name: 'hdmi_1',
		tap_action: { key: 'input_hdmi1' },
		icon: 'hdmi',
	},
	{
		name: 'hdmi_2',
		tap_action: { key: 'input_hdmi2' },
		icon: 'hdmi',
	},
	{
		name: 'hdmi_3',
		tap_action: { key: 'input_hdmi3' },
		icon: 'hdmi',
	},
	{
		name: 'hdmi_4',
		tap_action: { key: 'input_hdmi4' },
		icon: 'hdmi',
	},
	{
		name: 'tuner',
		tap_action: { key: 'input_tuner' },
	},
	{
		name: 'literal',
		tap_action: { key: 'literal' },
		icon: 'mdi:alphabetical',
	},
];
