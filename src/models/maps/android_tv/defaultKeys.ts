import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * This is the list of most common commands from the Android TV Remote integration page.
 * Not all are ensured to work, and if they do not it is likely an issue with the underlying package used by the Android TV Remote integration or the Android TV Remote Protocol V2 itself.
 * https://www.home-assistant.io/integrations/androidtv_remote/#remote
 */
export const androidTVDefaultKeys: IElementConfig[] = [
	{
		name: 'power',
		tap_action: { action: 'key', key: 'POWER' },
	},
	{
		name: 'home',
		tap_action: { action: 'key', key: 'HOME' },
	},
	{
		name: 'back',
		tap_action: { action: 'key', key: 'BACK' },
	},
	{
		name: 'menu',
		tap_action: { action: 'key', key: 'MENU' },
	},
	{
		name: 'top_menu',
		tap_action: { action: 'key', key: 'MEDIA_TOP_MENU' },
	},
	{
		name: 'settings',
		tap_action: { action: 'key', key: 'SETTINGS' },
	},
	{
		name: 'volume_up',
		tap_action: { action: 'key', key: 'VOLUME_UP' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_down',
		tap_action: { action: 'key', key: 'VOLUME_DOWN' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_mute',
		tap_action: { action: 'key', key: 'MUTE' },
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
		tap_action: { action: 'key', key: 'DPAD_UP' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'down',
		tap_action: { action: 'key', key: 'DPAD_DOWN' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'left',
		tap_action: { action: 'key', key: 'DPAD_LEFT' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'right',
		tap_action: { action: 'key', key: 'DPAD_RIGHT' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'center',
		tap_action: { action: 'key', key: 'DPAD_CENTER' },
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
			key: 'DPAD_CENTER',
		},
		up: {
			tap_action: { action: 'key', key: 'DPAD_UP' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { action: 'key', key: 'DPAD_DOWN' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { action: 'key', key: 'DPAD_LEFT' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { action: 'key', key: 'DPAD_RIGHT' },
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
				key: 'MENU',
			},
		},
		down: {
			styles:
				'.icon {\n  translate: calc(-1 * var(--icon-offset)) var(--icon-offset);\n\n}',
			tap_action: {
				action: 'key',
				key: 'MEDIA_PLAY_PAUSE',
			},
		},
		left: {
			styles:
				'.icon {\n  translate: calc(-1 * var(--icon-offset)) calc(-1 * var(--icon-offset));\n}',
			tap_action: {
				action: 'key',
				key: 'MEDIA_PREVIOUS',
			},
		},
		right: {
			styles: '.icon {\n  translate: var(--icon-offset) var(--icon-offset);\n}',
			tap_action: {
				action: 'key',
				key: 'MEDIA_NEXT',
			},
		},
		drag_action: {
			action: 'key',
			key: 'VOLUME_{{"UP" if clockwise else "DOWN"}}',
		},
		tap_action: {
			action: 'key',
			key: 'DPAD_CENTER',
		},
	},
	{
		type: 'touchpad',
		name: 'touchpad',
		tap_action: {
			action: 'key',
			key: 'DPAD_CENTER',
		},
		up: {
			tap_action: { action: 'key', key: 'DPAD_UP' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { action: 'key', key: 'DPAD_DOWN' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { action: 'key', key: 'DPAD_LEFT' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { action: 'key', key: 'DPAD_RIGHT' },
			hold_action: { action: 'repeat' },
		},
	},
	{
		type: 'touchpad',
		name: 'dragpad',
		tap_action: {
			action: 'key',
			key: 'DPAD_CENTER',
		},
		drag_action: {
			action: 'key',
			key: 'DPAD_{{ ("RIGHT" if deltaX > 0 else "LEFT") if (deltaX | abs) > (deltaY | abs) else ("DOWN" if deltaY > 0 else "UP") }}',
			repeat_delay: 100,
		},
		multi_drag_action: {
			action: 'key',
			key: 'DPAD_{{ ("RIGHT" if deltaX > 0 else "LEFT") if (deltaX | abs) > (deltaY | abs) else ("DOWN" if deltaY > 0 else "UP") }}',
			repeat_delay: 50,
		},
		up: {},
		down: {},
		left: {},
		right: {},
	},
	{
		name: 'play_pause',
		tap_action: { action: 'key', key: 'MEDIA_PLAY_PAUSE' },
	},
	{
		name: 'play',
		tap_action: { action: 'key', key: 'MEDIA_PLAY' },
	},
	{
		name: 'pause',
		tap_action: { action: 'key', key: 'MEDIA_PAUSE' },
	},
	{
		name: 'rewind',
		tap_action: { action: 'key', key: 'MEDIA_REWIND' },
	},
	{
		name: 'fast_forward',
		tap_action: { action: 'key', key: 'MEDIA_FAST_FORWARD' },
	},
	{
		name: 'previous',
		tap_action: { action: 'key', key: 'MEDIA_PREVIOUS' },
	},
	{
		name: 'next',
		tap_action: { action: 'key', key: 'MEDIA_NEXT' },
	},
	{
		name: 'stop',
		tap_action: { action: 'key', key: 'MEDIA_STOP' },
	},
	{
		name: 'record',
		tap_action: { action: 'key', key: 'MEDIA_RECORD' },
	},
	{
		name: 'page_up',
		tap_action: { action: 'key', key: 'PAGE_UP' },
	},
	{
		name: 'page_down',
		tap_action: { action: 'key', key: 'PAGE_DOWN' },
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
		icon: 'mdi:star-four-points',
	},
	{
		name: 'delete',
		tap_action: { action: 'key', key: 'DEL' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'forward_delete',
		tap_action: { action: 'key', key: 'FOWARD_DEL' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'enter',
		tap_action: { action: 'key', key: 'ENTER' },
	},
	{
		name: 'move_home',
		tap_action: { action: 'key', key: 'MOVE_HOME' },
	},
	{
		name: 'move_end',
		tap_action: { action: 'key', key: 'MOVE_END' },
	},
	{
		name: 'channel_up',
		tap_action: { action: 'key', key: 'CHANNEL_UP' },
	},
	{
		name: 'channel_down',
		tap_action: { action: 'key', key: 'CHANNEL_DOWN' },
	},
	{
		name: 'red',
		tap_action: { action: 'key', key: 'PROG_RED' },
		styles: ':host {\n  --icon-color: var(--red-color);\n}',
	},
	{
		name: 'green',
		tap_action: { action: 'key', key: 'PROG_GREEN' },
		styles: ':host {\n  --icon-color: var(--green-color);\n}',
	},
	{
		name: 'yellow',
		tap_action: { action: 'key', key: 'PROG_YELLOW' },
		styles: ':host {\n  --icon-color: var(--yellow-color);\n}',
	},
	{
		name: 'blue',
		tap_action: { action: 'key', key: 'PROG_BLUE' },
		styles: ':host {\n  --icon-color: var(--blue-color);\n}',
	},
	{
		name: 'a',
		tap_action: { action: 'key', key: 'BUTTON_A' },
		styles: ':host {\n  --icon-color: var(--green-color);\n}',
	},
	{
		name: 'b',
		tap_action: { action: 'key', key: 'BUTTON_B' },
		styles: ':host {\n  --icon-color: var(--red-color);\n}',
	},
	{
		name: 'c',
		tap_action: { action: 'key', key: 'BUTTON_C' },
		styles: ':host {\n  --icon-color: var(--yellow-color);\n}',
	},
	{
		name: 'x',
		tap_action: { action: 'key', key: 'BUTTON_X' },
		styles: ':host {\n  --icon-color: var(--blue-color);\n}',
	},
	{
		name: 'y',
		tap_action: { action: 'key', key: 'BUTTON_Y' },
		styles: ':host {\n  --icon-color: var(--yellow-color);\n}',
	},
	{
		name: 'z',
		tap_action: { action: 'key', key: 'BUTTON_Z' },
		styles: ':host {\n  --icon-color: var(--purple-color);\n}',
	},
	{
		name: 'l1',
		tap_action: { action: 'key', key: 'BUTTON_L1' },
	},
	{
		name: 'l2',
		tap_action: { action: 'key', key: 'BUTTON_L2' },
	},
	{
		name: 'l3',
		tap_action: { action: 'key', key: 'BUTTON_L3' },
	},
	{
		name: 'l_thumb',
		tap_action: { action: 'key', key: 'BUTTON_THUMBL' },
	},
	{
		name: 'r1',
		tap_action: { action: 'key', key: 'BUTTON_R1' },
	},
	{
		name: 'r2',
		tap_action: { action: 'key', key: 'BUTTON_R2' },
	},
	{
		name: 'r3',
		tap_action: { action: 'key', key: 'BUTTON_R3' },
	},
	{
		name: 'r_thumb',
		tap_action: { action: 'key', key: 'BUTTON_THUMBR' },
	},
	{
		name: 'start',
		tap_action: { action: 'key', key: 'BUTTON_START' },
	},
	{
		name: 'select',
		tap_action: { action: 'key', key: 'BUTTON_SELECT' },
	},
	{
		name: 'xpad',
	},
	{
		name: 'npad',
	},
	{
		name: 'n0',
		tap_action: { action: 'key', key: '0' },
	},
	{
		name: 'n1',
		tap_action: { action: 'key', key: '1' },
	},
	{
		name: 'n2',
		tap_action: { action: 'key', key: '2' },
	},
	{
		name: 'n3',
		tap_action: { action: 'key', key: '3' },
	},
	{
		name: 'n4',
		tap_action: { action: 'key', key: '4' },
	},
	{
		name: 'n5',
		tap_action: { action: 'key', key: '5' },
	},
	{
		name: 'n6',
		tap_action: { action: 'key', key: '6' },
	},
	{
		name: 'n7',
		tap_action: { action: 'key', key: '7' },
	},
	{
		name: 'n8',
		tap_action: { action: 'key', key: '8' },
	},
	{
		name: 'n9',
		tap_action: { action: 'key', key: '9' },
	},
	{
		name: 'numpad',
	},
	{
		name: 'dialpad',
	},
	{
		name: 'f1',
		tap_action: { action: 'key', key: 'F1' },
	},
	{
		name: 'f2',
		tap_action: { action: 'key', key: 'F2' },
	},
	{
		name: 'f3',
		tap_action: { action: 'key', key: 'F3' },
	},
	{
		name: 'f4',
		tap_action: { action: 'key', key: 'F4' },
	},
	{
		name: 'f5',
		tap_action: { action: 'key', key: 'F5' },
	},
	{
		name: 'f6',
		tap_action: { action: 'key', key: 'F6' },
	},
	{
		name: 'f7',
		tap_action: { action: 'key', key: 'F7' },
	},
	{
		name: 'f8',
		tap_action: { action: 'key', key: 'F8' },
	},
	{
		name: 'f9',
		tap_action: { action: 'key', key: 'F9' },
	},
	{
		name: 'f10',
		tap_action: { action: 'key', key: 'F10' },
	},
	{
		name: 'f11',
		tap_action: { action: 'key', key: 'F11' },
	},
	{
		name: 'f12',
		tap_action: { action: 'key', key: 'F12' },
	},
	{
		name: 'info',
		tap_action: { action: 'key', key: 'INFO' },
	},
	{
		name: 'window',
		tap_action: { action: 'key', key: 'WINDOW' },
	},
	{
		name: 'guide',
		tap_action: { action: 'key', key: 'GUIDE' },
	},
	{
		name: 'captions',
		tap_action: { action: 'key', key: 'CAPTIONS' },
	},
	{
		name: 'button_mode',
		tap_action: { action: 'key', key: 'BUTTON_MODE' },
	},
	{
		name: 'explorer',
		tap_action: { action: 'key', key: 'EXPLORER' },
	},
	{
		name: 'teletext',
		tap_action: { action: 'key', key: 'TV_TELETEXT' },
	},
	{
		name: 'tv',
		tap_action: { action: 'key', key: 'TV' },
	},
	{
		name: 'tv_power',
		tap_action: { action: 'key', key: 'TV_POWER' },
	},
	{
		name: 'source',
		tap_action: { action: 'key', key: 'TV_INPUT' },
	},
	{
		name: 'dvr',
		tap_action: { action: 'key', key: 'DVR' },
	},
	{
		name: 'stb_power',
		tap_action: { action: 'key', key: 'STB_POWER' },
	},
	{
		name: 'stb_input',
		tap_action: { action: 'key', key: 'STB_INPUT' },
	},
	{
		name: 'avr_power',
		tap_action: { action: 'key', key: 'AVR_POWER' },
	},
	{
		name: 'avr_input',
		tap_action: { action: 'key', key: 'AVR_INPUT' },
	},
	{
		name: 'hdmi_1',
		tap_action: { action: 'key', key: 'TV_INPUT_HDMI_1' },
	},
	{
		name: 'hdmi_2',
		tap_action: { action: 'key', key: 'TV_INPUT_HDMI_2' },
	},
	{
		name: 'hdmi_3',
		tap_action: { action: 'key', key: 'TV_INPUT_HDMI_3' },
	},
	{
		name: 'hdmi_4',
		tap_action: { action: 'key', key: 'TV_INPUT_HDMI_4' },
	},
	{
		name: 'composite_1',
		tap_action: { action: 'key', key: 'TV_INPUT_COMPOSITE_1' },
	},
	{
		name: 'composite_2',
		tap_action: { action: 'key', key: 'TV_INPUT_COMPOSITE_2' },
	},
	{
		name: 'component_1',
		tap_action: { action: 'key', key: 'TV_INPUT_COMPONENT_1' },
	},
	{
		name: 'component_2',
		tap_action: { action: 'key', key: 'TV_INPUT_COMPONENT_2' },
	},
	{
		name: 'audio_track',
		tap_action: { action: 'key', key: 'MEDIA_AUDIO_TRACK' },
	},
];
