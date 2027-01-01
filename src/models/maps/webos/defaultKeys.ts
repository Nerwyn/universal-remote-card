import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/webostv/#generic-commands-and-buttons
 */
export const webosDefaultKeys: IElementConfig[] = [
	{
		name: 'power',

		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.toggle',
		},
	},
	{
		name: 'wake_on_lan',
		tap_action: {
			action: 'perform-action',
			perform_action: 'wake_on_lan.send_magic_packet',
		},
	},
	{
		name: 'home',
		tap_action: {
			key: 'HOME',
		},
	},
	{
		name: 'back',
		tap_action: {
			key: 'BACK',
		},
	},
	{
		name: 'menu',
		tap_action: {
			key: 'MENU',
		},
	},
	{
		name: 'dash',
		tap_action: {
			key: 'DASH',
		},
		icon: 'mdi:view-dashboard-variant',
	},
	{
		name: 'exit',
		tap_action: {
			key: 'EXIT',
		},
	},
	{
		name: 'volume_up',
		tap_action: {
			key: 'VOLUMEUP',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_down',
		tap_action: {
			key: 'VOLUMEDOWN',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_mute',
		tap_action: {
			key: 'MUTE',
		},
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
		tap_action: {
			key: 'UP',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'down',
		tap_action: {
			key: 'DOWN',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'left',
		tap_action: {
			key: 'LEFT',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'right',
		tap_action: {
			key: 'RIGHT',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'center',
		tap_action: {
			key: 'ENTER',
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
			key: 'ENTER',
		},
		up: {
			tap_action: { key: 'UP' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { key: 'DOWN' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { key: 'LEFT' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { key: 'RIGHT' },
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
				key: 'MENU',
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
				action: 'perform-action',
				perform_action: 'media_player.media_previous_track',
			},
		},
		right: {
			styles: '.icon {\n  translate: var(--icon-offset) var(--icon-offset);\n}',
			tap_action: {
				action: 'perform-action',
				perform_action: 'media_player.media_next_track',
			},
		},
		drag_action: {
			key: 'VOLUME{{"UP" if clockwise else "DOWN"}}',
		},
		tap_action: {
			key: 'ENTER',
		},
	},
	{
		type: 'touchpad',
		name: 'touchpad',
		tap_action: {
			key: 'ENTER',
		},
		up: {
			tap_action: {
				key: 'UP',
			},
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: {
				key: 'DOWN',
			},
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: {
				key: 'LEFT',
			},
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: {
				key: 'RIGHT',
			},
			hold_action: { action: 'repeat' },
		},
	},
	{
		type: 'touchpad',
		name: 'dragpad',
		tap_action: {
			key: 'ENTER',
		},
		drag_action: {
			key: '{{ ("RIGHT" if deltaX > 0 else "LEFT") if (deltaX | abs) > (deltaY | abs) else ("DOWN" if deltaY > 0 else "UP") }}',
			repeat_delay: 100,
		},
		multi_drag_action: {
			key: '{{ ("RIGHT" if deltaX > 0 else "LEFT") if (deltaX | abs) > (deltaY | abs) else ("DOWN" if deltaY > 0 else "UP") }}',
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
			key: 'PLAY',
		},
	},
	{
		name: 'pause',
		tap_action: {
			key: 'PAUSE',
		},
	},
	{
		name: 'stop',
		tap_action: {
			action: 'perform-action',
			perform_action: 'webostv.command',
			data: {
				command: 'media.controls/stop',
			},
		},
	},
	{
		name: 'rewind',
		tap_action: {
			action: 'perform-action',
			perform_action: 'webostv.command',
			data: {
				command: 'media.controls/rewind',
			},
		},
	},
	{
		name: 'fast_forward',
		tap_action: {
			action: 'perform-action',
			perform_action: 'webostv.command',
			data: {
				command: 'media.controls/fastForward',
			},
		},
	},
	{
		name: 'previous',

		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.media_previous_track',
		},
	},
	{
		name: 'next',

		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.media_next_track',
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
			perform_action: 'webostv.command',
			data: {
				command: 'com.webos.service.ime/deleteCharacters',
			},
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'enter',
		tap_action: {
			action: 'perform-action',
			perform_action: 'webostv.command',
			data: {
				command: 'com.webos.service.ime/sendEnterKey',
			},
		},
	},
	{
		name: 'channel_up',
		tap_action: {
			key: 'CHANNELUP',
		},
	},
	{
		name: 'channel_down',
		tap_action: {
			key: 'CHANNELDOWN',
		},
	},
	{
		name: 'red',
		tap_action: {
			key: 'RED',
		},
		styles: ':host {\n  --icon-color: var(--red-color);\n}',
	},
	{
		name: 'green',
		tap_action: {
			key: 'GREEN',
		},
		styles: ':host {\n  --icon-color: var(--green-color);\n}',
	},
	{
		name: 'yellow',
		tap_action: {
			key: 'YELLOW',
		},
		styles: ':host {\n  --icon-color: var(--yellow-color);\n}',
	},
	{
		name: 'blue',
		tap_action: {
			key: 'BLUE',
		},
		styles: ':host {\n  --icon-color: var(--blue-color);\n}',
	},
	{
		name: 'n0',
		tap_action: {
			key: '0',
		},
	},
	{
		name: 'n1',
		tap_action: {
			key: '1',
		},
	},
	{
		name: 'n2',
		tap_action: {
			key: '2',
		},
	},
	{
		name: 'n3',
		tap_action: {
			key: '3',
		},
	},
	{
		name: 'n4',
		tap_action: {
			key: '4',
		},
	},
	{
		name: 'n5',
		tap_action: {
			key: '5',
		},
	},
	{
		name: 'n6',
		tap_action: {
			key: '6',
		},
	},
	{
		name: 'n7',
		tap_action: {
			key: '7',
		},
	},
	{
		name: 'n8',
		tap_action: {
			key: '8',
		},
	},
	{
		name: 'n9',
		tap_action: {
			key: '9',
		},
	},
	{
		name: 'numpad',
	},
	{
		name: 'dialpad',
	},
	{
		name: 'asterisk',
		tap_action: {
			key: 'ASTERISK',
		},
		icon: 'mdi:asterisk',
	},
	{
		name: 'info',
		tap_action: {
			key: 'INFO',
		},
	},
	{
		name: 'guide',
		tap_action: {
			key: 'GUIDE',
		},
	},
	{
		name: 'captions',
		tap_action: {
			key: 'CC',
		},
	},
];
