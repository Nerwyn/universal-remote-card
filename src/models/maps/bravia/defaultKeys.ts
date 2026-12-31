import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * This list contains commands listed by the Sony BRAVIA KD-55X750H used during development.
 * Additional commands may be supported.
 *
 * https://www.home-assistant.io/integrations/braviatv/#remote
 */
export const braviaTVDefaultKeys: IElementConfig[] = [
	{
		name: 'power',
		tap_action: { action: 'key', key: 'TvPower' },
	},
	{
		name: 'home',
		tap_action: { action: 'key', key: 'Home' },
	},
	{
		name: 'back',
		tap_action: { action: 'key', key: 'Return' },
	},
	{
		name: 'menu',
		tap_action: { action: 'key', key: 'ActionMenu' },
	},
	{
		name: 'source',
		tap_action: { action: 'key', key: 'Input' },
	},
	{
		name: 'volume_up',
		tap_action: { action: 'key', key: 'VolumeUp' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_down',
		tap_action: { action: 'key', key: 'VolumeDown' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_mute',
		tap_action: { action: 'key', key: 'Mute' },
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
		tap_action: { action: 'key', key: 'Up' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'down',
		tap_action: { action: 'key', key: 'Down' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'left',
		tap_action: { action: 'key', key: 'Left' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'right',
		tap_action: { action: 'key', key: 'Right' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'center',
		tap_action: { action: 'key', key: 'Confirm' },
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
			key: 'Confirm',
		},
		up: {
			tap_action: { action: 'key', key: 'Up' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { action: 'key', key: 'Down' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { action: 'key', key: 'Left' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { action: 'key', key: 'Right' },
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
				key: 'ActionMenu',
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
				key: 'Prev',
			},
		},
		right: {
			styles: '.icon {\n  translate: var(--icon-offset) var(--icon-offset);\n}',
			tap_action: {
				action: 'key',
				key: 'Next',
			},
		},
		drag_action: {
			action: 'key',
			key: 'Volume{{"Up" if clockwise else "Down"}}',
		},
		tap_action: {
			action: 'key',
			key: 'Confirm',
		},
	},
	{
		type: 'touchpad',
		name: 'touchpad',
		tap_action: {
			action: 'key',
			key: 'Confirm',
		},
		up: {
			tap_action: { action: 'key', key: 'Up' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { action: 'key', key: 'Down' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { action: 'key', key: 'Left' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { action: 'key', key: 'Right' },
			hold_action: { action: 'repeat' },
		},
	},
	{
		type: 'touchpad',
		name: 'dragpad',
		tap_action: {
			action: 'key',
			key: 'Confirm',
		},
		drag_action: {
			action: 'key',
			key: '{{ ("Right" if deltaX > 0 else "Left") if (deltaX | abs) > (deltaY | abs) else ("Down" if deltaY > 0 else "Up") }}',
			repeat_delay: 100,
		},
		multi_drag_action: {
			action: 'key',
			key: '{{ ("Right" if deltaX > 0 else "Left") if (deltaX | abs) > (deltaY | abs) else ("Down" if deltaY > 0 else "Up") }}',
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
		tap_action: { action: 'key', key: 'Play' },
	},
	{
		name: 'pause',
		tap_action: { action: 'key', key: 'Pause' },
	},
	{
		name: 'rewind',
		tap_action: { action: 'key', key: 'Rewind' },
	},
	{
		name: 'fast_forward',
		tap_action: { action: 'key', key: 'Forward' },
	},
	{
		name: 'previous',
		tap_action: { action: 'key', key: 'Prev' },
	},
	{
		name: 'next',
		tap_action: { action: 'key', key: 'Next' },
	},
	{
		name: 'stop',
		tap_action: { action: 'key', key: 'Stop' },
	},
	{
		name: 'record',
		tap_action: { action: 'key', key: 'Rec' },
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
		tap_action: { action: 'key', key: 'input keyevent 67' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'enter',
		tap_action: {
			action: 'perform-action',
			perform_action: 'remote.send_command',
			data: {
				command: 'input keyevent 66',
			},
		},
	},
	{
		name: 'channel_up',
		tap_action: { action: 'key', key: 'ChannelUp' },
	},
	{
		name: 'channel_down',
		tap_action: { action: 'key', key: 'ChannelDown' },
	},
	{
		name: 'red',
		tap_action: { action: 'key', key: 'Red' },
		styles: ':host {\n  --icon-color: var(--red-color);\n}',
	},
	{
		name: 'green',
		tap_action: { action: 'key', key: 'Green' },
		styles: ':host {\n  --icon-color: var(--green-color);\n}',
	},
	{
		name: 'yellow',
		tap_action: { action: 'key', key: 'Yellow' },
		styles: ':host {\n  --icon-color: var(--yellow-color);\n}',
	},
	{
		name: 'blue',
		tap_action: { action: 'key', key: 'Blue' },
		styles: ':host {\n  --icon-color: var(--blue-color);\n}',
	},
	{
		name: 'n0',
		tap_action: { action: 'key', key: 'Num0' },
	},
	{
		name: 'n1',
		tap_action: { action: 'key', key: 'Num1' },
	},
	{
		name: 'n2',
		tap_action: { action: 'key', key: 'Num2' },
	},
	{
		name: 'n3',
		tap_action: { action: 'key', key: 'Num3' },
	},
	{
		name: 'n4',
		tap_action: { action: 'key', key: 'Num4' },
	},
	{
		name: 'n5',
		tap_action: { action: 'key', key: 'Num5' },
	},
	{
		name: 'n6',
		tap_action: { action: 'key', key: 'Num6' },
	},
	{
		name: 'n7',
		tap_action: { action: 'key', key: 'Num7' },
	},
	{
		name: 'n8',
		tap_action: { action: 'key', key: 'Num8' },
	},
	{
		name: 'n9',
		tap_action: { action: 'key', key: 'Num9' },
	},
	{
		name: 'numpad',
	},
	{
		name: 'dialpad',
	},
	{
		name: 'captions',
		tap_action: { action: 'key', key: 'SubTitle' },
	},
	{
		name: 'explorer',
		tap_action: { action: 'key', key: 'ApplicationLauncher' },
	},
	{
		name: 'teletext',
		tap_action: { action: 'key', key: 'Teletext' },
	},
	{
		name: 'tv',
		tap_action: { action: 'key', key: 'Tv' },
	},
	{
		name: 'audio_track',
		tap_action: { action: 'key', key: 'MediaAudioTrack' },
	},
];
