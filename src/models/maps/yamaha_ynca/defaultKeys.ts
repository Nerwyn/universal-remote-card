import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://github.com/mvdwetering/yamaha_ynca?tab=readme-ov-file#remote
 */
export const yamahaYNCADefaultKeys: IElementConfig[] = [
	{
		name: 'power',
		tap_action: { key: 'receiver_power_toggle' },
	},
	{
		name: 'power_on',
		tap_action: { key: 'on' },
	},
	{
		name: 'power_off',
		tap_action: { key: 'standby' },
	},
	{
		name: 'power_source',
		tap_action: { key: 'source_power_toggle' },
		icon: 'mdi:power-cycle',
	},
	{
		name: 'back',
		tap_action: { key: 'return' },
	},
	{
		name: 'menu',
		tap_action: { key: 'menu' },
	},
	{
		name: 'popup_menu',
		tap_action: { key: 'popup_menu' },
		icon: 'mdi:dots-horizontal',
	},
	{
		name: 'option',
		tap_action: { key: 'option' },
	},
	{
		name: 'volume_up',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.volume_up',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_down',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.volume_down',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_mute',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.volume_mute',
			data: {
				is_volume_muted:
					'{{ not state_attr(config.media_player, "is_volume_muted") }}',
			},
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
		tap_action: { key: 'enter' },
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
			key: 'enter',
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
			label: 'menu',
			tap_action: {
				key: 'top_menu',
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
				key: 'rewind',
			},
		},
		right: {
			styles: '.icon {\n  translate: var(--icon-offset) var(--icon-offset);\n}',
			tap_action: {
				key: 'fast_forward',
			},
		},
		drag_action: {
			action: 'perform-action',
			perform_action: 'media_player.volume_{{ "up" if clockwise else "down" }}',
		},
		tap_action: {
			key: 'enter',
		},
	},
	{
		type: 'touchpad',
		name: 'touchpad',
		tap_action: {
			key: 'enter',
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
			key: 'enter',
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
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.media_play_pause',
		},
	},
	{
		name: 'play',
		tap_action: { key: 'play' },
	},
	{
		name: 'pause',
		tap_action: { key: 'pause' },
	},
	{
		name: 'rewind',
		tap_action: { key: 'rewind' },
	},
	{
		name: 'fast_forward',
		tap_action: { key: 'fast_forward' },
	},
	{
		name: 'previous',
		tap_action: { key: 'previous' },
	},
	{
		name: 'next',
		tap_action: { key: 'next' },
	},
	{
		name: 'stop',
		tap_action: { key: 'stop' },
	},
	{
		name: 'n0',
		tap_action: { key: '0' },
	},
	{
		name: 'n1',
		tap_action: { key: '1' },
	},
	{
		name: 'n2',
		tap_action: { key: '2' },
	},
	{
		name: 'n3',
		tap_action: { key: '3' },
	},
	{
		name: 'n4',
		tap_action: { key: '4' },
	},
	{
		name: 'n5',
		tap_action: { key: '5' },
	},
	{
		name: 'n6',
		tap_action: { key: '6' },
	},
	{
		name: 'n7',
		tap_action: { key: '7' },
	},
	{
		name: 'n8',
		tap_action: { key: '8' },
	},
	{
		name: 'n9',
		tap_action: { key: '9' },
	},
	{
		name: 'n10',
		tap_action: { key: '+10' },
	},
	{
		name: 'info',
		tap_action: { key: 'info' },
	},
	{
		name: 'osd',
		tap_action: { key: 'on_screen' },
	},
	{
		name: 'display',
		tap_action: { key: 'display' },
		icon: 'mdi:television',
	},
	{
		name: 'scene_1',
		tap_action: { key: 'scene_1' },
		icon: 'mdi:numeric-1-box',
	},
	{
		name: 'scene_2',
		tap_action: { key: 'scene_2' },
		icon: 'mdi:numeric-2-box',
	},
	{
		name: 'scene_3',
		tap_action: { key: 'scene_3' },
		icon: 'mdi:numeric-3-box',
	},
	{
		name: 'scene_4',
		tap_action: { key: 'scene_4' },
		icon: 'mdi:numeric-4-box',
	},
	{
		name: 'ent',
		tap_action: { key: 'ent' },
		icon: 'mdi:pine-tree',
	},
	{
		name: 'hdmi_1',
		tap_action: { key: 'hdmi1' },
		icon: 'hdmi',
	},
	{
		name: 'hdmi_2',
		tap_action: { key: 'hdmi2' },
		icon: 'hdmi',
	},
	{
		name: 'hdmi_3',
		tap_action: { key: 'hdmi3' },
		icon: 'hdmi',
	},
	{
		name: 'hdmi_4',
		tap_action: { key: 'hdmi4' },
		icon: 'hdmi',
	},
	{
		name: 'hdmi_5',
		tap_action: { key: 'hdmi5' },
		icon: 'hdmi',
	},
	{
		name: 'hdmi_6',
		tap_action: { key: 'hdmi6' },
		icon: 'hdmi',
	},
	{
		name: 'hdmi_7',
		tap_action: { key: 'hdmi7' },
		icon: 'hdmi',
	},
	{
		name: 'av_1',
		tap_action: { key: 'av1' },
		icon: 'avr',
	},
	{
		name: 'av_2',
		tap_action: { key: 'av2' },
		icon: 'avr',
	},
	{
		name: 'av_3',
		tap_action: { key: 'av3' },
		icon: 'avr',
	},
	{
		name: 'av_4',
		tap_action: { key: 'av4' },
		icon: 'avr',
	},
	{
		name: 'av_5',
		tap_action: { key: 'av5' },
		icon: 'avr',
	},
	{
		name: 'av_6',
		tap_action: { key: 'av6' },
		icon: 'avr',
	},
	{
		name: 'av_7',
		tap_action: { key: 'av7' },
		icon: 'avr',
	},
	{
		name: 'audio_1',
		tap_action: { key: 'audio1' },
		icon: 'aux',
	},
	{
		name: 'audio_2',
		tap_action: { key: 'audio2' },
		icon: 'aux',
	},
	{
		name: 'audio_3',
		tap_action: { key: 'audio3' },
		icon: 'aux',
	},
	{
		name: 'audio_4',
		tap_action: { key: 'audio4' },
		icon: 'aux',
	},
	{
		name: 'audio_5',
		tap_action: { key: 'audio5' },
		icon: 'aux',
	},
	{
		name: 'record_player',
		tap_action: { key: 'phono' },
	},
	{
		name: 'movie',
		tap_action: { key: 'movie' },
		icon: 'mdi:movie',
	},
	{
		name: 'music',
		tap_action: { key: 'music' },
		icon: 'mdi:music',
	},
	{
		name: 'classical',
		tap_action: { key: 'classical' },
		icon: 'mdi:violin',
	},
	{
		name: 'live_club',
		tap_action: { key: 'live_club' },
		icon: 'mdi:saxophone',
	},
	{
		name: 'entertainment',
		tap_action: { key: 'entertainment' },
		icon: 'mdi:theater',
	},
	{
		name: 'surround_decode',
		tap_action: { key: 'surround_decode' },
		icon: 'mdi:surround-sound',
	},
	{
		name: 'stereo',
		tap_action: { key: 'stereo' },
		icon: 'mdi:surround-sound-2-0',
	},
	{
		name: 'pure_direct',
		tap_action: { key: 'pure_direct' },
		icon: 'mdi:surround-sound-5-1-2',
	},
	{
		name: 'enhancer',
		tap_action: { key: 'enhancer' },
		icon: 'mdi:quality-high',
	},
];
