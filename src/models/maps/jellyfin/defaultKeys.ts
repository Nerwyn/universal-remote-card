import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/jellyfin/
 */
export const jellyfinTVDefaultKeys: IElementConfig[] = [
	{
		name: 'home',
		tap_action: { key: 'GoHome' },
	},
	{
		name: 'back',
		tap_action: { key: 'Back' },
	},
	{
		name: 'menu',
		tap_action: { key: 'ToggleContextMenu' },
	},
	{
		name: 'settings',
		tap_action: { key: 'GoToSettings' },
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
		tap_action: { key: 'ToggleMute' },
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
		tap_action: { key: 'MoveUp' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'down',
		tap_action: { key: 'MoveDown' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'left',
		tap_action: { key: 'MoveLeft' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'right',
		tap_action: { key: 'MoveRight' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'center',
		tap_action: { key: 'Select' },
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
			key: 'Select',
		},
		up: {
			tap_action: { key: 'MoveUp' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { key: 'MoveDown' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { key: 'MoveLeft' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { key: 'MoveRight' },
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
				key: 'ToggleContextMenu',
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
				key: 'PlayNext',
			},
		},
		drag_action: {
			key: 'Volume{{"Up" if clockwise else "Down"}}',
		},
		tap_action: {
			key: 'Select',
		},
	},
	{
		type: 'touchpad',
		name: 'touchpad',
		tap_action: {
			key: 'Select',
		},
		up: {
			tap_action: { key: 'MoveUp' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { key: 'MoveDown' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { key: 'MoveLeft' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { key: 'MoveRight' },
			hold_action: { action: 'repeat' },
		},
	},
	{
		type: 'touchpad',
		name: 'dragpad',
		tap_action: {
			key: 'Select',
		},
		drag_action: {
			key: '{{ ("MoveRight" if deltaX > 0 else "MoveLeft") if (deltaX | abs) > (deltaY | abs) else ("MoveDown" if deltaY > 0 else "MoveUp") }}',
			repeat_delay: 100,
		},
		multi_drag_action: {
			key: '{{ ("MoveRight" if deltaX > 0 else "MoveLeft") if (deltaX | abs) > (deltaY | abs) else ("MoveDown" if deltaY > 0 else "MoveUp") }}',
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
		name: 'previous',
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.media_previous_track',
		},
	},
	{
		name: 'next',
		tap_action: { key: 'PlayNext' },
	},
	{
		name: 'page_up',
		tap_action: { key: 'PageUp' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'page_down',
		tap_action: { key: 'PageDown' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'search',
		tap_action: { key: 'GoToSearch' },
	},
	{
		name: 'previous_letter',
		tap_action: { key: 'PreviousLetter' },
		icon: 'mdi:page-previous',
	},
	{
		name: 'next_letter',
		tap_action: { key: 'NextLetter' },
		icon: 'mdi:page-next',
	},
	{
		name: 'channel_up',
		tap_action: { key: 'ChannelUp' },
	},
	{
		name: 'channel_down',
		tap_action: { key: 'ChannelDown' },
	},
	{
		name: 'guide',
		tap_action: { key: 'Guide' },
	},
	{
		name: 'osd',
		tap_action: { key: 'ToggleOsd' },
	},
	{
		name: 'osd_menu',
		tap_action: { key: 'ToggleOsdMenu' },
		icon: 'osd',
	},
	{
		name: 'screenshot',
		tap_action: { key: 'TakeScreenshot' },
		icon: 'mdi:monitor-screenshot',
	},
	{
		name: 'fullscreen',
		tap_action: { key: 'ToggleFullscreen' },
		icon: 'mdi:fullscreen',
	},
	{
		name: 'display_content',
		tap_action: { key: 'DisplayContent' },
		icon: 'mdi:content-duplicate',
	},
	{
		name: 'display_message',
		tap_action: { key: 'DisplayMessage' },
		icon: 'mdi:message',
	},
	{
		name: 'stats',
		tap_action: { key: 'ToggleStats' },
		icon: 'mdi:list-status',
	},
	{
		name: 'source',
		tap_action: { key: 'PlayMediaSource' },
	},
	{
		name: 'trailers',
		tap_action: { key: 'PlayTrailers' },
		icon: 'mdi:truck-trailer',
	},
	{
		name: 'state',
		tap_action: { key: 'PlayState' },
		icon: 'mdi:play-box-multiple',
	},
];
