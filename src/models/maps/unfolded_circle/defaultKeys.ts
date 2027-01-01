import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://github.com/JackJPowell/hass-unfoldedcircle
 */
export const unfoldedCircleDefaultKeys: IElementConfig[] = [
	{
		name: 'power',
		tap_action: { key: 'POWER' },
	},
	{
		name: 'home',
		tap_action: { key: 'HOME' },
	},
	{
		name: 'back',
		tap_action: { key: 'BACK' },
	},
	{
		name: 'volume_up',
		tap_action: { key: 'VOLUME_UP' },
	},
	{
		name: 'volume_down',
		tap_action: { key: 'VOLUME_DOWN' },
	},
	{
		name: 'volume_mute',
		tap_action: { key: 'MUTE' },
	},
	{
		name: 'volume_buttons',
	},
	{
		name: 'up',
		tap_action: { key: 'DPAD_UP' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'down',
		tap_action: { key: 'DPAD_DOWN' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'left',
		tap_action: { key: 'DPAD_LEFT' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'right',
		tap_action: { key: 'DPAD_RIGHT' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'center',
		tap_action: { key: 'DPAD_MIDDLE' },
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
			key: 'DPAD_MIDDLE',
		},
		up: {
			tap_action: { key: 'DPAD_UP' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { key: 'DPAD_DOWN' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { key: 'DPAD_LEFT' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { key: 'DPAD_RIGHT' },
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
				key: 'HOME',
			},
		},
		down: {
			styles:
				'.icon {\n  translate: calc(-1 * var(--icon-offset)) var(--icon-offset);\n\n}',

			tap_action: {
				key: 'PAUSE',
			},
			hold_action: {
				key: 'PLAY',
			},
		},
		left: {
			styles:
				'.icon {\n  translate: calc(-1 * var(--icon-offset)) calc(-1 * var(--icon-offset));\n}',
			tap_action: {
				key: 'PREV',
			},
		},
		right: {
			styles: '.icon {\n  translate: var(--icon-offset) var(--icon-offset);\n}',
			tap_action: {
				key: 'NEXT',
			},
		},
		drag_action: {
			key: 'VOLUME_{{"UP" if clockwise else "DOWN"}}',
		},
		tap_action: {
			key: 'DPAD_MIDDLE',
		},
	},
	{
		type: 'touchpad',
		name: 'touchpad',
		tap_action: {
			key: 'DPAD_MIDDLE',
		},
		up: {
			tap_action: { key: 'DPAD_UP' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { key: 'DPAD_DOWN' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { key: 'DPAD_LEFT' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { key: 'DPAD_RIGHT' },
			hold_action: { action: 'repeat' },
		},
	},
	{
		type: 'touchpad',
		name: 'dragpad',
		tap_action: {
			key: 'DPAD_MIDDLE',
		},
		drag_action: {
			key: 'DPAD_{{ ("RIGHT" if deltaX > 0 else "LEFT") if (deltaX | abs) > (deltaY | abs) else ("DOWN" if deltaY > 0 else "UP") }}',
			repeat_delay: 100,
		},
		multi_drag_action: {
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
		tap_action: { key: 'PAUSE' },
		hold_action: { key: 'PLAY' },
	},
	{
		name: 'play',
		tap_action: { key: 'PLAY' },
	},
	{
		name: 'pause',
		tap_action: { key: 'PAUSE' },
	},
	{
		name: 'previous',
		tap_action: { key: 'PREV' },
	},
	{
		name: 'next',
		tap_action: { key: 'NEXT' },
	},
	{
		name: 'channel_up',
		tap_action: { key: 'CHANNEL_UP' },
	},
	{
		name: 'channel_down',
		tap_action: { key: 'CHANNEL_DOWN' },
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
		name: 'voice',
		tap_action: { key: 'VOICE' },
		icon: 'mdi:account-voice',
	},
];
