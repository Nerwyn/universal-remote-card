import { IElementConfig } from '../../interfaces/IElementConfig';

export const genericRemoteDefaultKeys: IElementConfig[] = [
	{
		type: 'circlepad',
		name: 'circlepad',
		tap_action: {
			key: 'center',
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
				key: 'menu',
			},
		},
		down: {
			styles:
				'.icon {\n  translate: calc(-1 * var(--icon-offset)) var(--icon-offset);\n\n}',
			tap_action: {
				key: 'play_pause',
			},
		},
		left: {
			styles:
				'.icon {\n  translate: calc(-1 * var(--icon-offset)) calc(-1 * var(--icon-offset));\n}',
			tap_action: {
				key: 'previous',
			},
		},
		right: {
			styles: '.icon {\n  translate: var(--icon-offset) var(--icon-offset);\n}',
			tap_action: {
				key: 'next',
			},
		},
		drag_action: {
			key: 'volume_{{"up" if clockwise else "down"}}',
		},
		tap_action: {
			key: 'center',
		},
	},
	{
		type: 'touchpad',
		name: 'touchpad',
		tap_action: {
			key: 'center',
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
			key: 'center',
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
];
