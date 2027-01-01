import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/kodi/#action-kodicall_method
 * https://kodi.wiki/view/JSON-RPC_API/v13
 */
export const kodiDefaultKeys: IElementConfig[] = [
	{
		name: 'power',
		tap_action: {
			action: 'perform-action',
			perform_action: 'kodi.call_method',
			data: {
				method: 'GUI.ActivateWindow',
				window: 'shutdownmenu',
			},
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
			key: 'Input.Home',
		},
	},
	{
		name: 'back',
		tap_action: {
			key: 'Input.Back',
		},
	},
	{
		name: 'menu',
		tap_action: {
			key: 'Input.ContextMenu',
		},
	},
	{
		name: 'volume_up',
		tap_action: {
			action: 'perform-action',
			perform_action: 'kodi.call_method',
			data: {
				method: 'Application.SetVolume',
				volume: 'increment',
			},
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_down',
		tap_action: {
			action: 'perform-action',
			perform_action: 'kodi.call_method',
			data: {
				method: 'Application.SetVolume',
				volume: 'decrement',
			},
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_mute',
		tap_action: {
			action: 'perform-action',
			perform_action: 'kodi.call_method',
			data: {
				method: 'Application.SetMute',
				mute: 'toggle',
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
		tap_action: {
			key: 'Input.Up',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'down',
		tap_action: {
			key: 'Input.Down',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'left',
		tap_action: {
			key: 'Input.Left',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'right',
		tap_action: {
			key: 'Input.Right',
		},
		hold_action: { action: 'repeat' },
	},
	{
		name: 'center',
		tap_action: {
			key: 'Input.Select',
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
			key: 'Input.Select',
		},
		up: {
			tap_action: {
				key: 'Input.Up',
			},
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: {
				key: 'Input.Down',
			},
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: {
				key: 'Input.Left',
			},
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: {
				key: 'Input.Right',
			},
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
				key: 'Input.ContextMenu',
			},
		},
		down: {
			styles:
				'.icon {\n  translate: calc(-1 * var(--icon-offset)) var(--icon-offset);\n\n}',
			tap_action: {
				action: 'perform-action',
				perform_action: 'kodi.call_method',
				data: {
					method: 'Player.PlayPause',
					playerid: 1,
				},
			},
		},
		left: {
			styles:
				'.icon {\n  translate: calc(-1 * var(--icon-offset)) calc(-1 * var(--icon-offset));\n}',
			tap_action: {
				action: 'perform-action',
				perform_action: 'kodi.call_method',
				data: {
					method: 'Input.ExecuteAction',
					action: 'rewind',
				},
			},
		},
		right: {
			styles: '.icon {\n  translate: var(--icon-offset) var(--icon-offset);\n}',
			tap_action: {
				action: 'perform-action',
				perform_action: 'kodi.call_method',
				data: {
					method: 'Input.ExecuteAction',
					action: 'fastforward',
				},
			},
		},
		drag_action: {
			action: 'perform-action',
			perform_action: 'kodi.call_method',
			data: {
				method: 'Application.SetVolume',
				volume: '{{ "increment" if clockwise else "decrement" }}',
			},
		},
		tap_action: {
			key: 'Input.Select',
		},
	},
	{
		type: 'touchpad',
		name: 'touchpad',
		tap_action: {
			key: 'Input.Select',
		},
		up: {
			tap_action: {
				key: 'Input.Up',
			},
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: {
				key: 'Input.Down',
			},
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: {
				key: 'Input.Left',
			},
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: {
				key: 'Input.Right',
			},
			hold_action: { action: 'repeat' },
		},
	},
	{
		type: 'touchpad',
		name: 'dragpad',
		tap_action: {
			key: 'Input.Select',
		},
		drag_action: {
			key: 'Input.{{ ("Right" if deltaX > 0 else "Left") if (deltaX | abs) > (deltaY | abs) else ("Down" if deltaY > 0 else "Up") }}',
			repeat_delay: 100,
		},
		multi_drag_action: {
			key: 'Input.{{ ("Right" if deltaX > 0 else "Left") if (deltaX | abs) > (deltaY | abs) else ("Down" if deltaY > 0 else "Up") }}',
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
			perform_action: 'kodi.call_method',
			data: {
				method: 'Player.PlayPause',
				playerid: 1,
			},
		},
	},
	{
		name: 'play',
		tap_action: {
			action: 'perform-action',
			perform_action: 'kodi.call_method',
			data: {
				method: 'Player.PlayPause',
				playerid: 1,
				play: true,
			},
		},
	},
	{
		name: 'pause',
		tap_action: {
			action: 'perform-action',
			perform_action: 'kodi.call_method',
			data: {
				method: 'Player.PlayPause',
				playerid: 1,
				play: false,
			},
		},
	},
	{
		name: 'music_play_pause',
		tap_action: {
			action: 'perform-action',
			perform_action: 'kodi.call_method',
			data: {
				method: 'Player.PlayPause',
				playerid: 0,
			},
		},
		icon: 'mdi:music',
	},
	{
		name: 'picture_play_pause',
		tap_action: {
			action: 'perform-action',
			perform_action: 'kodi.call_method',
			data: {
				method: 'Player.PlayPause',
				playerid: 2,
			},
		},
		icon: 'mdi:image',
	},
	{
		name: 'rewind',
		tap_action: {
			action: 'perform-action',
			perform_action: 'kodi.call_method',
			data: {
				method: 'Input.ExecuteAction',
				action: 'rewind',
			},
		},
	},
	{
		name: 'fast_forward',
		tap_action: {
			action: 'perform-action',
			perform_action: 'kodi.call_method',
			data: {
				method: 'Input.ExecuteAction',
				action: 'fastforward',
			},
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
		name: 'search',
		tap_action: { action: 'search' },
		icon: 'mdi:kodi',
	},
	{
		name: 'channel_up',
		tap_action: {
			action: 'perform-action',
			perform_action: 'kodi.call_method',
			data: {
				method: 'Input.ExecuteAction',
				action: 'channelup',
			},
		},
	},
	{
		name: 'channel_down',
		tap_action: {
			action: 'perform-action',
			perform_action: 'kodi.call_method',
			data: {
				method: 'Input.ExecuteAction',
				action: 'channeldown',
			},
		},
	},
	{
		name: 'info',
		tap_action: {
			key: 'Input.Info',
		},
	},
	{
		name: 'codec',
		tap_action: {
			key: 'Input.ShowCodec',
		},
		icon: 'mdi:information-box',
	},
	{
		name: 'guide',
		tap_action: {
			action: 'perform-action',
			perform_action: 'kodi.call_method',
			data: {
				method: 'GUI.ActivateWindow',
				window: 'tvguide',
			},
		},
	},
	{
		name: 'osd',
		tap_action: {
			key: 'Input.ShowOSD',
		},
	},
	{
		name: 'process_info',
		tap_action: {
			key: 'Input.ShowPlayerProcessInfo',
		},
		icon: 'mdi:information-variant-circle',
	},
];
