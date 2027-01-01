import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/philips_js/
 */
export const philipsTVDefaultKeys: IElementConfig[] = [
	{
		name: 'power',
		tap_action: { key: 'PowerOn' },
		hold_action: { key: 'PowerOff' },
	},
	{
		name: 'power_on',
		tap_action: { key: 'PowerOn' },
	},
	{
		name: 'power_off',
		tap_action: { key: 'PowerOff' },
	},
	{
		name: 'standby',
		tap_action: { key: 'Standby' },
	},
	{
		name: 'list',
		tap_action: { key: 'List' },
		icon: 'mdi:format-list-bulleted',
	},
	{
		name: 'find',
		tap_action: { key: 'Find' },
		icon: 'mdi:tag-search',
	},

	{
		name: 'home',
		tap_action: { key: 'Home' },
	},
	{
		name: 'back',
		tap_action: { key: 'Back' },
	},
	{
		name: 'exit',
		tap_action: { key: 'Exit' },
	},

	{
		name: 'option',
		tap_action: { key: 'Options' },
	},
	{
		name: 'adjust',
		tap_action: { key: 'Adjust' },
		icon: 'mdi:adjust',
	},
	{
		name: 'volume_up',
		tap_action: { key: 'VolumeUp' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_down',
		tap_action: { key: 'VolumeDown' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_mute',
		tap_action: { key: 'Mute' },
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
		tap_action: { key: 'CursorUp' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'down',
		tap_action: { key: 'CursorDown' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'left',
		tap_action: { key: 'CursorLeft' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'right',
		tap_action: { key: 'CursorRight' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'center',
		tap_action: { key: 'Confirm' },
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
			key: 'Confirm',
		},
		up: {
			tap_action: { key: 'CursorUp' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { key: 'CursorDown' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { key: 'CursorLeft' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { key: 'CursorRight' },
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
				key: 'PhilipsMenu',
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
				key: 'Rewind',
			},
		},
		right: {
			styles: '.icon {\n  translate: var(--icon-offset) var(--icon-offset);\n}',
			tap_action: {
				key: 'FastForward',
			},
		},
		drag_action: {
			key: 'Volume{{"Up" if clockwise else "Down"}}',
		},
		tap_action: {
			key: 'Confirm',
		},
	},
	{
		type: 'touchpad',
		name: 'touchpad',
		tap_action: {
			key: 'Confirm',
		},
		up: {
			tap_action: { key: 'CursorUp' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { key: 'CursorDown' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { key: 'CursorLeft' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { key: 'CursorRight' },
			hold_action: { action: 'repeat' },
		},
	},
	{
		type: 'touchpad',
		name: 'dragpad',
		tap_action: {
			key: 'Confirm',
		},
		drag_action: {
			key: 'Cursor{{ ("Right" if deltaX > 0 else "Left") if (deltaX | abs) > (deltaY | abs) else ("Down" if deltaY > 0 else "Up") }}',
			repeat_delay: 100,
		},
		multi_drag_action: {
			key: 'Cursor{{ ("Right" if deltaX > 0 else "Left") if (deltaX | abs) > (deltaY | abs) else ("Down" if deltaY > 0 else "Up") }}',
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
		tap_action: { key: 'Play' },
	},
	{
		name: 'pause',
		tap_action: { key: 'Pause' },
	},
	{
		name: 'rewind',
		tap_action: { key: 'Rewind' },
	},
	{
		name: 'fast_forward',
		tap_action: { key: 'FastForward' },
	},
	{
		name: 'stop',
		tap_action: { key: 'Stop' },
	},
	{
		name: 'record',
		tap_action: { key: 'Record' },
	},
	{
		name: 'channel_up',
		tap_action: { key: 'ChannelStepUp' },
	},
	{
		name: 'channel_down',
		tap_action: { key: 'ChannelStepDown' },
	},
	{
		name: 'red',
		tap_action: { key: 'RedColour' },
		styles: ':host {\n  --icon-color: var(--red-color);\n}',
	},
	{
		name: 'green',
		tap_action: { key: 'GreenColour' },
		styles: ':host {\n  --icon-color: var(--green-color);\n}',
	},
	{
		name: 'yellow',
		tap_action: { key: 'YellowColour' },
		styles: ':host {\n  --icon-color: var(--yellow-color);\n}',
	},
	{
		name: 'blue',
		tap_action: { key: 'BlueColour' },
		styles: ':host {\n  --icon-color: var(--blue-color);\n}',
	},
	{
		name: 'n0',
		tap_action: { key: 'Digit0' },
	},
	{
		name: 'n1',
		tap_action: { key: 'Digit1' },
	},
	{
		name: 'n2',
		tap_action: { key: 'Digit2' },
	},
	{
		name: 'n3',
		tap_action: { key: 'Digit3' },
	},
	{
		name: 'n4',
		tap_action: { key: 'Digit4' },
	},
	{
		name: 'n5',
		tap_action: { key: 'Digit5' },
	},
	{
		name: 'n6',
		tap_action: { key: 'Digit6' },
	},
	{
		name: 'n7',
		tap_action: { key: 'Digit7' },
	},
	{
		name: 'n8',
		tap_action: { key: 'Digit8' },
	},
	{
		name: 'n9',
		tap_action: { key: 'Digit9' },
	},
	{
		name: 'numpad',
	},
	{
		name: 'dialpad',
	},
	{
		name: 'info',
		tap_action: { key: 'Info' },
	},
	{
		name: 'teletext',
		tap_action: { key: 'Teletext' },
	},
	{
		name: 'subtitle',
		tap_action: { key: 'Subtitle' },
	},

	{
		name: 'guide',
		tap_action: { key: 'TvGuide' },
	},
	{
		name: 'captions',
		tap_action: { key: 'ClosedCaption' },
	},
	{
		name: 'smart_tv',
		tap_action: { key: 'SmartTV' },
		icon: 'mdi:television',
	},
	{
		name: 'source',
		tap_action: { key: 'Source' },
	},
	{
		name: 'tv',
		tap_action: { key: 'WatchTV' },
	},
	{
		name: 'ambient',
		tap_action: { key: 'AmbilightOnOff' },
	},
	{
		name: 'viewmode',
		tap_action: { key: 'Viewmode' },
		icon: 'mdi:view-column-outline',
	},
	{
		name: '3d_format',
		tap_action: { key: '3dFormat' },
		icon: 'mdi:video-3d',
	},
	{
		name: 'multiview',
		tap_action: { key: 'Multiview' },
		icon: 'mdi:picture-in-picture-top-right-outline',
	},
	{
		name: 'picturestyle',
		tap_action: { key: 'PictureStyle' },
		icon: 'mdi:panorama-variant-outline',
	},
	{
		name: '3d_depth',
		tap_action: { key: '3dDepth' },
		icon: 'mdi:video-3d-variant',
	},
	{
		name: 'sound_style',
		tap_action: { key: 'SoundStyle' },
		icon: 'mdi:volume-low',
	},
	{
		name: 'surround_mode',
		tap_action: { key: 'SurroundMode' },
		icon: 'mdi:surround-sound',
	},
	{
		name: 'headphones_volume',
		tap_action: { key: 'HeadphonesVolume' },
		icon: 'mdi:headphones-settings',
	},
	{
		name: 'two_player_gaming',
		tap_action: { key: '2PlayerGaming' },
		icon: 'mdi:gamepad-variant',
	},
	{
		name: 'setup',
		tap_action: { key: 'Setup' },
		icon: 'mdi:application-settings',
	},
	{
		name: 'white_color',
		tap_action: { key: 'WhiteColour' },
		icon: 'mdi:white-balance-incandescent',
	},
	{
		name: 'online',
		tap_action: { key: 'Online' },
		icon: 'mdi:web',
	},
	{
		name: 'philips_menu',
		tap_action: { key: 'PhilipsMenu' },
		icon: 'mdi:menu',
	},
	{
		name: 'dot',
		tap_action: { key: 'Dot' },
		icon: 'mdi:dots-circle',
	},
];
