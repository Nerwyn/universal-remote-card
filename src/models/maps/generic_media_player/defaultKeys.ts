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
	{
		name: 'volume_up',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.volume_up',
		},
	},
	{
		name: 'volume_down',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.volume_down',
		},
	},
	{
		name: 'volume_mute',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.volume_mute',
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
		type: 'circlepad',
		name: 'clickwheel',
		styles:
			'.circlepad {\n  outline: none;\n\n  --label-color: var(--icon-color);\n  --icon-size: min(32px, 12vw);\n  --icon-offset: min(20px, 4vw);\n}\n#center::part(button) {\n  outline: none;\n}',
		up: {
			styles:
				'.label {\n  font-size: min(18px, 6vw);\n  translate: var(--icon-offset) calc(-1 * var(--icon-offset));\n}',
			tap_action: {
				action: 'more-info',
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
			action: 'perform-action',
			perform_action: 'media_player.volume_{{"up" if clockwise else "down"}}',
		},
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.media_play_pause',
		},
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
		name: 'stop',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.media_stop',
		},
	},
	{
		name: 'repeat',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.repeat_set',
			data: {
				repeat:
					'{% set curr = state_attr(config.entity, "repeat")%}\n{% set options = ["off","all","one"] %}\n{%- set next = ((options.index(curr) + 1) % options | length) if curr in options else 0 %}\n{{- options[next] }}',
			},
		},
		icon: '{%- set curr = state_attr(config.entity, "repeat") %}\n{%- set icons = { "off": "-off", "all": "", "one": "-once" } %}\nmdi:repeat{{- icons[curr] }}',
	},
];
