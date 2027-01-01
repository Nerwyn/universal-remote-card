import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/androidtv#androidtvadb_command
 */
export const fireTVDefaultKeys: IElementConfig[] = [
	{
		name: 'power',
		tap_action: { key: 'POWER' },
	},
	{
		name: 'sleep',
		tap_action: { key: 'SLEEP' },
	},
	{
		name: 'resume',
		tap_action: { key: 'RESUME' },
	},
	{
		name: 'wakeup',
		tap_action: { key: 'RESUME' },
	},
	{
		name: 'suspend',
		tap_action: { key: 'SUSPEND' },
	},
	{
		name: 'home',
		tap_action: { key: 'HOME' },
	},
	{
		name: 'move_home',
		tap_action: { key: 'MOVE_HOME' },
	},
	{
		name: 'end',
		tap_action: { key: 'END' },
	},
	{
		name: 'back',
		tap_action: { key: 'BACK' },
	},
	{
		name: 'exit',
		tap_action: { key: 'ESCAPE' },
	},
	{
		name: 'top',
		tap_action: { key: 'TOP' },
		icon: 'mdi:arrow-collapse-up',
	},
	{
		name: 'menu',
		tap_action: { key: 'MENU' },
	},
	{
		name: 'settings',
		tap_action: { key: 'SETTINGS' },
	},
	{
		name: 'volume_up',
		tap_action: { key: 'VOLUME_UP' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_down',
		tap_action: { key: 'VOLUME_DOWN' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_mute',
		tap_action: { key: 'MUTE' },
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
		tap_action: { key: 'UP' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'down',
		tap_action: { key: 'DOWN' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'left',
		tap_action: { key: 'LEFT' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'right',
		tap_action: { key: 'RIGHT' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'center',
		tap_action: { key: 'CENTER' },
	},
	{
		name: 'sys_up',
		tap_action: { key: 'SYSUP' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'sys_down',
		tap_action: { key: 'SYSDOWN' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'sys_left',
		tap_action: { key: 'SYSLEFT' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'sys_right',
		tap_action: { key: 'SYSRIGHT' },
		hold_action: { action: 'repeat' },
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
			key: 'CENTER',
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
				key: 'REWIND',
			},
		},
		right: {
			styles: '.icon {\n  translate: var(--icon-offset) var(--icon-offset);\n}',
			tap_action: {
				key: 'FAST_FORWARD',
			},
		},
		drag_action: {
			key: 'VOLUME_{{"UP" if clockwise else "DOWN"}}',
		},
		tap_action: {
			key: 'CENTER',
		},
	},
	{
		type: 'touchpad',
		name: 'touchpad',
		tap_action: {
			key: 'CENTER',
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
		type: 'touchpad',
		name: 'dragpad',
		tap_action: {
			key: 'CENTER',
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
			action: 'perform-action',
			perform_action: 'media_player.media_play',
		},
	},
	{
		name: 'pause',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.media_pause',
		},
	},
	{
		name: 'rewind',
		tap_action: { key: 'REWIND' },
	},
	{
		name: 'fast_forward',
		tap_action: { key: 'FAST_FORWARD' },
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
		tap_action: { key: 'input keyevent 67' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'enter',
		tap_action: { key: 'ENTER' },
	},
	{
		name: 'text',
		tap_action: { key: 'TEXT' },
	},
	{
		name: 'red',
		tap_action: { key: 'RED' },

		styles: ':host {\n  --icon-color: var(--red-color);\n}',
	},
	{
		name: 'green',
		tap_action: { key: 'GREEN' },

		styles: ':host {\n  --icon-color: var(--green-color);\n}',
	},
	{
		name: 'yellow',
		tap_action: { key: 'YELLOW' },

		styles: ':host {\n  --icon-color: var(--yellow-color);\n}',
	},
	{
		name: 'blue',
		tap_action: { key: 'BLUE' },

		styles: ':host {\n  --icon-color: var(--blue-color);\n}',
	},
	{
		name: 'source',
		tap_action: { key: 'INPUT' },
	},
	{
		name: 'pairing',
		tap_action: { key: 'PAIRING' },
	},
	{
		name: 'component_1',
		tap_action: { key: 'COMPONENT1' },
		icon: 'component',
	},
	{
		name: 'component_2',
		tap_action: { key: 'COMPONENT2' },
		icon: 'component',
	},
	{
		name: 'composite_1',
		tap_action: { key: 'COMPOSITE1' },
		icon: 'component',
	},
	{
		name: 'composite_2',
		tap_action: { key: 'COMPOSITE2' },
		icon: 'component',
	},
	{
		name: 'hdmi_1',
		tap_action: { key: 'HDMI1' },
		icon: 'hdmi',
	},
	{
		name: 'hdmi_2',
		tap_action: { key: 'HDMI2' },
		icon: 'hdmi',
	},
	{
		name: 'hdmi_3',
		tap_action: { key: 'HDMI3' },
		icon: 'hdmi',
	},
	{
		name: 'hdmi_4',
		tap_action: { key: 'HDMI4' },
		icon: 'hdmi',
	},
	{
		name: 'vga',
		tap_action: { key: 'VGA' },
	},
];
