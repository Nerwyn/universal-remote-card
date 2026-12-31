import { IElementConfig } from '../../interfaces/IElementConfig';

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
		type: 'slider',
		name: 'media_position',
		value_attribute: 'media_position',
		value_from_hass_delay: 2000,
		range: [
			0,
			'{{ state_attr(config.entity, "media_duration") }}' as unknown as number,
		],
		step: 1,
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.media_seek',
			data: {
				seek_position: '{{ value | float }}',
			},
		},
		styles:
			':host {\n  justify-content: flex-start;\n  font-size: 12px;\n  font-weight: 300;\n  height: 24px;\n  \n  --height: 6px;\n  --thumb-width: 4px;\n  --tooltip-display: none;\n}\n\n.thumb {\n  height: 100%;\n}\n.thumb .active {\n  height: 100%;\n}\n\n.background {\n  background: white;\n  opacity: 0.2;\n}\n\n:host::before {\n  content: \'{% set minutes = (value / 60) | int %}{% set seconds = (value - 60 * minutes)\n  | int %}{{ minutes }}:{{ 0 if seconds < 10 else "" }}{{ seconds | int }}\';\n  position: absolute;\n  left: 0;\n  bottom: 8px;\n}\n:host::after {\n  content: \'{% set duration = state_attr(config.entity, "media_duration") %}{% set minutes = (duration / 60) | int %}{% set seconds = (duration - 60 * minutes)\n  | int %}{{ minutes }}:{{ 0 if seconds < 10 else "" }}{{ seconds | int }}\';\n  position: absolute;\n  right: 0;\n  bottom: 8px;\n}',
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
		type: 'touchpad',
		name: 'album_art',
		value_attribute: 'entity_picture',
		tap_action: {
			action: 'more-info',
		},
		styles:
			':host {\n  display: flex;\n}\ntoucharea {\n  content: url("{{ value }}");\n  display: flex;\n  background: transparent;\n  height: fit-content;\n  width: fit-content;\n  max-width: 100%;\n  max-height: var(--max-album-height, 50vh);\n  border-radius: 8px;\n  --ha-ripple-hover-color: transparent;\n}',
	},
	{
		type: 'touchpad',
		name: 'media_info',
		value_attribute: 'media_title',
		tap_action: {
			action: 'more-info',
		},
		label: '{{ value | safe }}',
		styles:
			'toucharea {\n  background: none;\n  height: 50px;\n  border-radius: 0;\n  justify-content: center;\n  gap: 4px;\n  --ha-ripple-color: none;\n  : 0px;\n}\n.toucharea-row {\n  justify-content: flex-start;\n  min-height: min-content;\n}\n#left, #right {\n  display: none;\n}\nremote-icon-label {\n  width: stretch;\n  width: -webkit-fill-available;\n  width: -moz-available;\n  align-items: flex-start;\n}\n.label {\n  font-size: 18px;\n  line-height: 18px;\n  height: 22px;\n  width: -webkit-fill-available;\n  width: -moz-available;\n  justify-content: flex-start;\n  font-weight: 900;\n  display: block;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  text-align: left;\n}',
		down: {
			label:
				'{{ state_attr(config.entity, "media_artist") | safe }} - {{ state_attr(config.entity, "media_album_name") | safe }}',
			styles:
				'.label {\n  font-size: 16px;\n  line-height: 16px;\n  height: 20px;\n  color: var(--icon-color);\n  font-weight: 500;\n  width: stretch;\n  width: -webkit-fill-available;\n  width: -moz-available;\n  justify-content: flex-start;\n  display: block;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  text-align: left;\n}',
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
		value_attribute: 'repeat',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.repeat_set',
			data: {
				repeat:
					'{%- set options = ["off","all","one"] %}\n{%- set next = ((options.index(value) + 1) % options | length) if value in options else 0 %}\n{{- options[next] }}',
			},
		},
	},
	{
		name: 'shuffle',
		value_attribute: 'shuffle',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.shuffle_set',
			data: {
				shuffle: '{{ not value }}',
			},
		},
	},
	{
		name: 'clear_playlist',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.clear_playlist',
		},
		icon: 'mdi:playlist-remove',
	},
];
