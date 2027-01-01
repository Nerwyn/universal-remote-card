import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/samsungtv/#remote
 */
export const samsungTVDefaultKeys: IElementConfig[] = [
	{
		name: 'power',
		tap_action: { key: 'KEY_POWER' },
	},
	{
		name: 'power_on',
		tap_action: { key: 'KEY_POWERON' },
	},
	{
		name: 'power_off',
		tap_action: { key: 'KEY_POWEROFF' },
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
		tap_action: { key: 'KEY_HOME' },
	},
	{
		name: 'back',
		tap_action: { key: 'KEY_RETURN' },
	},
	{
		name: 'menu',
		tap_action: { key: 'KEY_MENU' },
	},
	{
		name: 'top_menu',
		tap_action: { key: 'KEY_TOPMENU' },
	},
	{
		name: 'volume_up',
		tap_action: { key: 'KEY_VOLUP' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_down',
		tap_action: { key: 'KEY_VOLDOWN' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'volume_mute',
		tap_action: { key: 'KEY_MUTE' },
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
		tap_action: { key: 'KEY_UP' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'down',
		tap_action: { key: 'KEY_DOWN' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'left',
		tap_action: { key: 'KEY_LEFT' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'right',
		tap_action: { key: 'KEY_RIGHT' },
		hold_action: { action: 'repeat' },
	},
	{
		name: 'center',
		tap_action: { key: 'KEY_ENTER' },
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
			key: 'KEY_ENTER',
		},
		up: {
			tap_action: { key: 'KEY_UP' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { key: 'KEY_DOWN' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { key: 'KEY_LEFT' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { key: 'KEY_RIGHT' },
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
				key: 'KEY_MENU',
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
				key: 'KEY_REWIND',
			},
		},
		right: {
			styles: '.icon {\n  translate: var(--icon-offset) var(--icon-offset);\n}',
			tap_action: {
				key: 'KEY_FF',
			},
		},
		drag_action: {
			key: 'KEY_VOL{{"UP" if clockwise else "DOWN"}}',
		},
		tap_action: {
			key: 'KEY_ENTER',
		},
	},
	{
		type: 'touchpad',
		name: 'touchpad',
		tap_action: {
			key: 'KEY_ENTER',
		},
		up: {
			tap_action: { key: 'KEY_UP' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { key: 'KEY_DOWN' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { key: 'KEY_LEFT' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { key: 'KEY_RIGHT' },
			hold_action: { action: 'repeat' },
		},
	},
	{
		type: 'touchpad',
		name: 'dragpad',
		tap_action: {
			key: 'KEY_ENTER',
		},
		drag_action: {
			key: 'KEY_{{ ("RIGHT" if deltaX > 0 else "LEFT") if (deltaX | abs) > (deltaY | abs) else ("DOWN" if deltaY > 0 else "UP") }}',
			repeat_delay: 100,
		},
		multi_drag_action: {
			key: 'KEY_{{ ("RIGHT" if deltaX > 0 else "LEFT") if (deltaX | abs) > (deltaY | abs) else ("DOWN" if deltaY > 0 else "UP") }}',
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
		tap_action: { key: 'KEY_PLAY' },
	},
	{
		name: 'pause',
		tap_action: { key: 'KEY_PAUSE' },
	},
	{
		name: 'rewind',
		tap_action: { key: 'KEY_REWIND' },
	},
	{
		name: 'fast_forward',
		tap_action: { key: 'KEY_FF' },
	},
	{
		name: 'stop',
		tap_action: { key: 'KEY_STOP' },
	},
	{
		name: 'record',
		tap_action: { key: 'KEY_REC' },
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
		name: 'channel_up',
		tap_action: { key: 'KEY_CHUP' },
	},
	{
		name: 'channel_down',
		tap_action: { key: 'KEY_CHDOWN' },
	},
	{
		name: 'channel_previous',
		tap_action: { key: 'KEY_PRECH' },
	},
	{
		name: 'channel_favorites',
		tap_action: { key: 'KEY_FAVCH' },
		icon: 'mdi:star-circle',
	},
	{
		name: 'channel_list',
		tap_action: { key: 'KEY_CH_LIST' },
		icon: 'mdi:list-box',
	},
	{
		name: 'red',
		tap_action: { key: 'KEY_RED' },
		styles: ':host {\n  --icon-color: var(--red-color);\n}',
	},
	{
		name: 'green',
		tap_action: { key: 'KEY_GREEN' },
		styles: ':host {\n  --icon-color: var(--green-color);\n}',
	},
	{
		name: 'yellow',
		tap_action: { key: 'KEY_YELLOW' },
		styles: ':host {\n  --icon-color: var(--yellow-color);\n}',
	},
	{
		name: 'blue',
		tap_action: { key: 'KEY_CYAN' },
		styles: ':host {\n  --icon-color: var(--blue-color);\n}',
	},
	{
		name: 'n0',
		tap_action: { key: 'KEY_0' },
	},
	{
		name: 'n1',
		tap_action: { key: 'KEY_1' },
	},
	{
		name: 'n2',
		tap_action: { key: 'KEY_2' },
	},
	{
		name: 'n3',
		tap_action: { key: 'KEY_3' },
	},
	{
		name: 'n4',
		tap_action: { key: 'KEY_4' },
	},
	{
		name: 'n5',
		tap_action: { key: 'KEY_5' },
	},
	{
		name: 'n6',
		tap_action: { key: 'KEY_6' },
	},
	{
		name: 'n7',
		tap_action: { key: 'KEY_7' },
	},
	{
		name: 'n8',
		tap_action: { key: 'KEY_8' },
	},
	{
		name: 'n9',
		tap_action: { key: 'KEY_9' },
	},
	{
		name: 'numpad',
	},
	{
		name: 'dialpad',
	},
	{
		name: 'info',
		tap_action: { key: 'KEY_INFO' },
	},
	{
		name: 'guide',
		tap_action: { key: 'KEY_GUIDE' },
	},
	{
		name: 'captions',
		tap_action: { key: 'KEY_CAPTION' },
	},
	{
		name: 'tools',
		tap_action: { key: 'KEY_TOOLS' },
		icon: 'mdi:hammer-screwdriver',
	},
	{
		name: 'contents',
		tap_action: { key: 'KEY_CONTENTS' },
		icon: 'mdi:table-of-contents',
	},
	{
		name: 'disc_menu',
		tap_action: { key: 'KEY_DISC_MENU' },
		icon: 'mdi:dots-horizontal-circle',
	},
	{
		name: 'dvr_menu',
		tap_action: { key: 'KEY_DVR_MENU' },
		icon: 'mdi:dots-vertical-circle',
	},
	{
		name: 'help',
		tap_action: { key: 'KEY_HELP' },
		icon: 'mdi:help',
	},
	{
		name: 'live',
		tap_action: { key: 'KEY_LIVE' },
		icon: 'mdi:debug-step-over',
	},
	{
		name: 'quick_replay',
		tap_action: { key: 'KEY_QUICK_REPLAY' },
		icon: 'mdi:replay',
	},
	{
		name: 'still_picture',
		tap_action: { key: 'KEY_STILL_PICTURE' },
		icon: 'mdi:image',
	},
	{
		name: 'instant_replay',
		tap_action: { key: 'KEY_INSTANT_REPLAY' },
		icon: 'mdi:replay',
	},
	{
		name: 'source',
		tap_action: { key: 'KEY_SOURCE' },
	},
	{
		name: 'auto_program',
		tap_action: { key: 'KEY_AUTO_PROGRAM' },
		icon: 'mdi:refresh-auto',
	},
	{
		name: 'channel_magic',
		tap_action: { key: 'KEY_MAGIC_CHANNEL' },
		icon: 'mdi:auto-fix',
	},
	{
		name: 'component_1',
		tap_action: { key: 'KEY_COMPONENT1' },
		icon: 'component',
	},
	{
		name: 'component_2',
		tap_action: { key: 'KEY_COMPONENT2' },
		icon: 'component',
	},
	{
		name: 'av_1',
		tap_action: { key: 'KEY_AV1' },
		icon: 'avr',
	},
	{
		name: 'av_2',
		tap_action: { key: 'KEY_AV2' },
		icon: 'avr',
	},
	{
		name: 'av_3',
		tap_action: { key: 'KEY_AV3' },
		icon: 'avr',
	},
	{
		name: 'svideo_1',
		tap_action: { key: 'KEY_SVIDEO1' },
		icon: 'svideo',
	},
	{
		name: 'svideo_2',
		tap_action: { key: 'KEY_SVIDEO2' },
		icon: 'svideo',
	},
	{
		name: 'svideo_3',
		tap_action: { key: 'KEY_SVIDEO3' },
		icon: 'svideo',
	},
	{
		name: 'hdmi',
		tap_action: { key: 'KEY_HDMI' },
	},
	{
		name: 'fm',
		tap_action: { key: 'KEY_FM_RADIO' },
	},
	{
		name: 'dvi',
		tap_action: { key: 'KEY_DVI' },
	},
	{
		name: 'dvr',
		tap_action: { key: 'KEY_DVR' },
	},
	{
		name: 'tv',
		tap_action: { key: 'KEY_TV' },
	},
	{
		name: 'antenna',
		tap_action: { key: 'KEY_ANTENA' },
	},
	{
		name: 'dtv',
		tap_action: { key: 'KEY_DTV' },
		icon: 'mdi:alpha-d-box',
	},
	{
		name: 'ambient',
		tap_action: { key: 'KEY_AMBIENT' },
	},
	{
		name: '3d',
		tap_action: { key: 'KEY_PANNEL_CHDOWN' },
		icon: 'mdi:video-3d',
	},
	{
		name: 'anynet',
		tap_action: { key: 'KEY_ANYNET' },
		icon: 'mdi:hdmi-port',
	},
	{
		name: 'energy_saving',
		tap_action: { key: 'KEY_ESAVING' },
		icon: 'mdi:leaf',
	},
	{
		name: 'sleep_timer',
		tap_action: { key: 'KEY_SLEEP' },
		icon: 'mdi:power-sleep',
	},
	{
		name: 'dtv_signal',
		tap_action: { key: 'KEY_DTV_SIGNAL' },
		icon: 'mdi:alpha-d-circle',
	},
	{
		name: 'pip_toggle',
		tap_action: { key: 'KEY_PIP_ONOFF' },
		icon: 'mdi:picture-in-picture-top-right',
	},
	{
		name: 'pip_swap',
		tap_action: { key: 'KEY_PIP_SWAP' },
		icon: 'mdi:picture-in-picture-bottom-right-outline',
	},
	{
		name: 'pip_size',
		tap_action: { key: 'KEY_PIP_SIZE' },
		icon: 'mdi:picture-in-picture-top-right-outline',
	},
	{
		name: 'pip_channel_up',
		tap_action: { key: 'KEY_PIP_CHUP' },
		icon: 'mdi:arrow-up-circle-outline',
	},
	{
		name: 'pip_channel_down',
		tap_action: { key: 'KEY_PIP_CHDOWN' },
		icon: 'mdi:arrow-down-circle-outline',
	},
	{
		name: 'pip_small',
		tap_action: { key: 'KEY_AUTO_ARC_PIP_SMALL' },
		icon: 'mdi:image',
	},
	{
		name: 'pip_wide',
		tap_action: { key: 'KEY_AUTO_ARC_PIP_WIDE' },
		icon: 'mdi:panorama',
	},
	{
		name: 'pip_bottom_right',
		tap_action: { key: 'KEY_AUTO_ARC_PIP_RIGHT_BOTTOM' },
		icon: 'mdi:picture-in-picture-bottom-right',
	},
	{
		name: 'pip_scan',
		tap_action: { key: 'KEY_PIP_SCAN' },
		icon: 'mdi:picture-in-picture-bottom-right-outline',
	},
	{
		name: 'vcr',
		tap_action: { key: 'KEY_VCR_MODE' },
	},
	{
		name: 'catv',
		tap_action: { key: 'KEY_CATV_MODE' },
		icon: 'mdi:video-input-antenna',
	},
	{
		name: 'dss',
		tap_action: { key: 'KEY_DSS_MODE' },
		icon: 'mdi:alpha-d-box',
	},
	{
		name: 'tv_mode',
		tap_action: { key: 'KEY_TV_MODE' },
		icon: 'mdi:television',
	},
	{
		name: 'dvd',
		tap_action: { key: 'KEY_DVD_MODE' },
	},
	{
		name: 'stb',
		tap_action: { key: 'KEY_STB_MODE' },
	},
	{
		name: 'pc',
		tap_action: { key: 'KEY_PCMODE' },
	},
	{
		name: 'teletext_mix',
		tap_action: { key: 'KEY_TTX_MIX' },
		icon: 'mdi:text',
	},
	{
		name: 'teletext_subface',
		tap_action: { key: 'KEY_' },
		icon: 'mdi:text-box-outline',
	},
	{
		name: 'aspect_ratio',
		tap_action: { key: 'KEY_ASPECT' },
	},
	{
		name: 'picture_size',
		tap_action: { key: 'KEY_PICTURE_SIZE' },
		icon: 'mdi:image-size-select-large',
	},
	{
		name: 'aspect_ratio_4_3',
		tap_action: { key: 'KEY_4_3' },
	},
	{
		name: 'aspect_ratio_16_9',
		tap_action: { key: 'KEY_16_9' },
	},
	{
		name: 'picture_mode',
		tap_action: { key: 'KEY_PMODE' },
		icon: 'mdi:image-text',
	},
	{
		name: 'picture_mode_panorama',
		tap_action: { key: 'KEY_PANORAMA' },
		icon: 'mdi:panorama-variant',
	},
	{
		name: 'picture_mode_dynamic',
		tap_action: { key: 'KEY_DYNAMIC' },
		icon: 'mdi:image-auto-adjust',
	},
	{
		name: 'picture_mode_standard',
		tap_action: { key: 'KEY_STANDARD' },
		icon: 'mdi:image',
	},
	{
		name: 'picture_mode_movie',
		tap_action: { key: 'KEY_MOVIE1' },
		icon: 'mdi:movie',
	},
	{
		name: 'picture_mode_game',
		tap_action: { key: 'KEY_GAME' },
		icon: 'mdi:controller',
	},
	{
		name: 'picture_mode_custom',
		tap_action: { key: 'KEY_CUSTOM' },
		icon: 'mdi:image-plus',
	},
	{
		name: 'clock',
		tap_action: { key: 'KEY_CLOCK_DISPLAY' },
		icon: 'mdi:clock',
	},
	{
		name: 'clock_timer_setup',
		tap_action: { key: 'KEY_SETUP_CLOCK_TIMER' },
		icon: 'mdi:clock-alert',
	},
	{
		name: 'subtitle',
		tap_action: { key: 'KEY_SUB_TITLE' },
	},
	{
		name: 'zoom_move',
		tap_action: { key: 'KEY_ZOOM_MOVE' },
		icon: 'mdi:magnify-plus-cursor',
	},
	{
		name: 'zoom_in',
		tap_action: { key: 'KEY_ZOOM_IN' },
	},
	{
		name: 'zoom_out',
		tap_action: { key: 'KEY_ZOOM_OUT' },
	},
	{
		name: 'zoom_1',
		tap_action: { key: 'KEY_ZOOM1' },
		icon: 'mdi:magnify-plus-outline',
	},
	{
		name: 'zoom_2',
		tap_action: { key: 'KEY_ZOOM2' },
		icon: 'mdi:magnify-minus-outline',
	},
];
