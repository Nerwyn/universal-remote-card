import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/apple_tv/#remote
 */
export const appleTVDefaultKeys: IElementConfig[] = [
	{
		name: 'power',
		tap_action: { action: 'key', key: 'wakeup' },
		hold_action: { action: 'key', key: 'suspend' },
	},
	{
		name: 'wakeup',
		tap_action: {
			action: 'key',
			key: 'wakeup',
		},
	},
	{
		name: 'suspend',
		tap_action: {
			action: 'key',
			key: 'suspend',
		},
	},
	{
		name: 'home',
		tap_action: {
			action: 'key',
			key: 'home',
		},
	},
	{
		name: 'menu',
		tap_action: {
			action: 'key',
			key: 'menu',
		},
	},
	{
		name: 'top_menu',
		tap_action: {
			action: 'key',
			key: 'top_menu',
		},
		icon: 'mdi:apple',
	},
	{
		name: 'volume_up',
		tap_action: {
			action: 'key',
			key: 'volume_up',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_down',
		tap_action: {
			action: 'key',
			key: 'volume_down',
		},
		hold_action: { action: 'repeat' },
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
		tap_action: {
			action: 'key',
			key: 'up',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'down',
		tap_action: {
			action: 'key',
			key: 'down',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'left',
		tap_action: {
			action: 'key',
			key: 'left',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'right',
		tap_action: {
			action: 'key',
			key: 'right',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'center',
		tap_action: {
			action: 'key',
			key: 'select',
		},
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
			action: 'key',
			key: 'select',
		},
		up: {
			tap_action: { action: 'key', key: 'up' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { action: 'key', key: 'down' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { action: 'key', key: 'left' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { action: 'key', key: 'right' },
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
				action: 'key',
				key: 'menu',
			},
		},
		down: {
			styles:
				'.icon {\n  translate: calc(-1 * var(--icon-offset)) var(--icon-offset);\n\n}',
			tap_action: {
				action: 'perform-action',
				perform_action: 'media_player.media_play_pause',
			},
		},
		left: {
			styles:
				'.icon {\n  translate: calc(-1 * var(--icon-offset)) calc(-1 * var(--icon-offset));\n}',
			tap_action: {
				action: 'key',
				key: 'previous',
			},
		},
		right: {
			styles: '.icon {\n  translate: var(--icon-offset) var(--icon-offset);\n}',
			tap_action: {
				action: 'key',
				key: 'next',
			},
		},
		drag_action: {
			action: 'key',
			key: 'volume_{{"up" if clockwise else "down"}}',
		},
		tap_action: {
			action: 'key',
			key: 'select',
		},
	},
	{
		type: 'touchpad',
		name: 'touchpad',
		tap_action: {
			action: 'key',
			key: 'select',
		},
		up: {
			tap_action: { action: 'key', key: 'up' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { action: 'key', key: 'down' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { action: 'key', key: 'left' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { action: 'key', key: 'right' },
			hold_action: { action: 'repeat' },
		},
	},
	{
		type: 'touchpad',
		name: 'dragpad',
		tap_action: {
			action: 'key',
			key: 'select',
		},
		drag_action: {
			action: 'key',
			key: '{{ ("right" if deltaX > 0 else "left") if (deltaX | abs) > (deltaY | abs) else ("down" if deltaY > 0 else "up") }}',
			repeat_delay: 100,
		},
		multi_drag_action: {
			action: 'key',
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
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.media_play_pause',
		},
	},
	{
		name: 'play',
		tap_action: {
			action: 'key',
			key: 'play',
		},
	},
	{
		name: 'pause',
		tap_action: {
			action: 'key',
			key: 'pause',
		},
	},
	{
		name: 'skip_backward',
		tap_action: {
			action: 'key',
			key: 'skip_backward',
		},
	},
	{
		name: 'skip_forward',
		tap_action: {
			action: 'key',
			key: 'skip_forward',
		},
	},
	{
		name: 'previous',
		tap_action: {
			action: 'key',
			key: 'previous',
		},
	},
	{
		name: 'next',
		tap_action: {
			action: 'key',
			key: 'next',
		},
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
		name: 'delete',
		tap_action: {
			action: 'perform-action',
			perform_action: 'apple_tv.clear_keyboard_text',
		},
	},
];
