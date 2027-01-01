import { IElementConfig } from '../../interfaces/IElementConfig';

/**
 * https://www.home-assistant.io/integrations/denonavr/#action-denonavrget_command
 */
export const denonAVRDefaultKeys: IElementConfig[] = [
	{
		name: 'power',
		tap_action: { key: 'PWON' },
		hold_action: { key: 'PWSTANDBY' },
	},
	{
		name: 'power_on',
		tap_action: { key: 'PWON' },
	},
	{
		name: 'power_off',
		tap_action: { key: 'PWSTANDBY' },
	},
	{
		name: 'back',
		tap_action: { key: 'MNRTN' },
	},
	{
		name: 'menu',
		tap_action: { key: 'MNMEN ON' },
		hold_action: { key: 'MNMEN OFF' },
	},
	{
		name: 'menu_on',
		tap_action: { key: 'MNMEN ON' },
	},
	{
		name: 'menu_off',
		tap_action: { key: 'MNMEN OFF' },
	},
	{
		name: 'option',
		tap_action: { key: 'MNOPT' },
	},
	{
		name: 'volume_up',
		tap_action: { key: 'MVUP' },
	},
	{
		name: 'volume_down',
		tap_action: { key: 'MVDOWN' },
	},
	{
		name: 'volume_mute',
		tap_action: { key: 'MUON' },
		hold_action: { key: 'MUOFF' },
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
		tap_action: { key: 'MNCUP' },
	},
	{
		name: 'down',
		tap_action: { key: 'MNCDN' },
	},
	{
		name: 'left',
		tap_action: { key: 'MNCLT' },
	},
	{
		name: 'right',
		tap_action: { key: 'MNCRT' },
	},
	{
		name: 'center',
		tap_action: { key: 'MNENT' },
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
			key: 'MNENT',
		},
		up: {
			tap_action: { key: 'MNCUP' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { key: 'MNCDN' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { key: 'MNCLT' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { key: 'MNCRT' },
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
			tap_action: { key: 'MNMEN ON' },
			hold_action: { key: 'MNMEN OFF' },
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
				key: 'media_player.media_next_track',
			},
		},
		drag_action: {
			key: 'MV{{"UP" if clockwise else "DOWN"}}',
		},
		tap_action: {
			key: 'MNENT',
		},
	},
	{
		type: 'touchpad',
		name: 'touchpad',
		tap_action: {
			key: 'MNENT',
		},
		up: {
			tap_action: { key: 'MNCUP' },
			hold_action: { action: 'repeat' },
		},
		down: {
			tap_action: { key: 'MNCDN' },
			hold_action: { action: 'repeat' },
		},
		left: {
			tap_action: { key: 'MNCLT' },
			hold_action: { action: 'repeat' },
		},
		right: {
			tap_action: { key: 'MNCRT' },
			hold_action: { action: 'repeat' },
		},
	},
	{
		type: 'touchpad',
		name: 'dragpad',
		tap_action: {
			key: 'MNENT',
		},
		drag_action: {
			key: 'MNC{{ ("RT" if deltaX > 0 else "LT") if (deltaX | abs) > (deltaY | abs) else ("DN" if deltaY > 0 else "UP") }}',
			repeat_delay: 100,
		},
		multi_drag_action: {
			key: 'MNC{{ ("RT" if deltaX > 0 else "LT") if (deltaX | abs) > (deltaY | abs) else ("DN" if deltaY > 0 else "UP") }}',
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
		tap_action: {
			action: 'perform-action',
			perform_action: 'media_player.media_next_track',
		},
	},
	{
		name: 'info',
		tap_action: { key: 'MNINF' },
	},
	{
		name: 'cd',
		tap_action: { key: 'SICD' },
	},
	{
		name: 'tuner',
		tap_action: { key: 'SITUNER' },
	},
	{
		name: 'blu_ray',
		tap_action: { key: 'SIBD' },
	},
	{
		name: 'tv',
		tap_action: { key: 'SITV' },
	},
	{
		name: 'sat_cbl',
		tap_action: { key: 'SISAT/CBL' },
	},
	{
		name: 'media_player',
		tap_action: { key: 'SIMPLAY' },
	},
	{
		name: 'game',
		tap_action: { key: 'SIGAME' },
	},
	{
		name: 'hd_radio',
		tap_action: { key: 'SIHDRADIO' },
	},
	{
		name: 'net',
		tap_action: { key: 'SINET' },
	},
	{
		name: 'pandora',
		tap_action: { key: 'SIPANDORA' },
		icon: 'mdi:pandora',
	},
	{
		name: 'spotify',
		tap_action: { key: 'SISPOTIFY' },
		icon: 'mdi:spotify',
	},
	{
		name: 'last_fm',
		tap_action: { key: 'SILASTFM' },
		icon: 'mdi:radio-fm',
	},
	{
		name: 'flickr',
		tap_action: { key: 'SIFLICKR' },
		icon: 'mdi:circle-small',
	},
	{
		name: 'iradio',
		tap_action: { key: 'SIIRADIO' },
		icon: 'mdi:information',
	},
	{
		name: 'server',
		tap_action: { key: 'SISERVER' },
		icon: 'mdi:server',
	},
	{
		name: 'favorites',
		tap_action: { key: 'SIFAVORITES' },
		icon: 'mdi:star-box-multiple',
	},
	{
		name: 'aux_1',
		tap_action: { key: 'SIAUX1' },
		icon: 'aux',
	},
	{
		name: 'aux_2',
		tap_action: { key: 'SIAUX2' },
		icon: 'aux',
	},
	{
		name: 'aux_3',
		tap_action: { key: 'SIAUX3' },
		icon: 'aux',
	},
	{
		name: 'aux_4',
		tap_action: { key: 'SIAUX4' },
		icon: 'aux',
	},
	{
		name: 'aux_5',
		tap_action: { key: 'SIAUX5' },
		icon: 'aux',
	},
	{
		name: 'aux_6',
		tap_action: { key: 'SIAUX6' },
		icon: 'aux',
	},
	{
		name: 'aux_7',
		tap_action: { key: 'SIAUX7' },
		icon: 'aux',
	},
	{
		name: 'bluetooth',
		tap_action: { key: 'SIBT' },
	},
	{
		name: 'ipod',
		tap_action: { key: 'SIUSB/IPOD' },
	},
	{
		name: 'usb',
		tap_action: { key: 'SIUSB' },
	},
	{
		name: 'surround_mode_movie',
		tap_action: { key: 'MSMOVIE' },
		icon: 'mdi:movie',
	},
	{
		name: 'surround_mode_music',
		tap_action: { key: 'MSMUSIC' },
		icon: 'mdi:music',
	},
	{
		name: 'surround_mode_game',
		tap_action: { key: 'MSGAME' },
		icon: 'mdi:controller',
	},
	{
		name: 'surround_mode_direct',
		tap_action: { key: 'MSDIRECT' },
		icon: 'mdi:surround-sound-5-1',
	},
	{
		name: 'surround_mode_pure_direct',
		tap_action: { key: 'MSPURE DIRECT' },
		icon: 'mdi:surround-sound-5-1-2',
	},
	{
		name: 'surround_mode_stereo',
		tap_action: { key: 'MSSTEREO' },
		icon: 'mdi:surround-sound-2-0',
	},
	{
		name: 'surround_mode_auto',
		tap_action: { key: 'MSAUTO' },
		icon: 'mdi:refresh-auto',
	},
	{
		name: 'surround_mode_dolby',
		tap_action: { key: 'MSDOLBY DIGITAL' },
		icon: 'mdi:dolby',
	},
	{
		name: 'surround_mode_dts',
		tap_action: { key: 'MSDTS SURROUND' },
		icon: 'mdi:surround-sound',
	},
	{
		name: 'surround_mode_auro_3d',
		tap_action: { key: 'MSAURO3D' },
		icon: 'mdi:video-3d',
	},
	{
		name: 'surround_mode_auro_2d',
		tap_action: { key: 'MSAURO2DSURR' },
		icon: 'mdi:video-2d',
	},
	{
		name: 'surround_mode_multi_channel_stereo',
		tap_action: { key: 'MSMCH STEREO' },
		icon: 'mdi:surround-sound-2-1',
	},
	{
		name: 'surround_mode_wide_screen',
		tap_action: { key: 'MSWIDE SCREEN' },
		icon: 'mdi:theater',
	},
	{
		name: 'surround_mode_super_stadium',
		tap_action: { key: 'MSSUPER STADIUM' },
		icon: 'mdi:stadium',
	},
	{
		name: 'surround_mode_rock_arena',
		tap_action: { key: 'MSROCK ARENA' },
		icon: 'mdi:guitar-electric',
	},
	{
		name: 'surround_mode_jazz_club',
		tap_action: { key: 'MSJAZZ CLUB' },
		icon: 'mdi:saxophone',
	},
	{
		name: 'surround_mode_classic_concert',
		tap_action: { key: 'MSCLASSIC CONCERT' },
		icon: 'mdi:violin',
	},
	{
		name: 'surround_mode_mono_movie',
		tap_action: { key: 'MSMONO MOVIE' },
		icon: 'mdi:speaker',
	},
	{
		name: 'surround_mode_matrix',
		tap_action: { key: 'MSMATRIX' },
		icon: 'mdi:matrix',
	},
	{
		name: 'surround_mode_video_game',
		tap_action: { key: 'MSVIDEO GAME' },
		icon: 'mdi:controller',
	},
	{
		name: 'surround_mode_virtual',
		tap_action: { key: 'MSVIRTUAL' },
		icon: 'mdi:virtual-reality',
	},
	{
		name: 'aspect_ratio_4_3',
		tap_action: { key: 'VSASPNRM' },
	},
	{
		name: 'aspect_ratio_16_9',
		tap_action: { key: 'VSASPFUL' },
	},
];
