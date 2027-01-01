export const Platforms = [
	'Android TV',
	'Sony BRAVIA',
	'Fire TV',
	'Apple TV',
	'Roku',
	'LG webOS',
	'Samsung TV',
	'Kodi',
	'Unified Remote',
	'Philips TV',
	'Denon AVR',
	'Yamaha YNCA',
	'Jellyfin',
	'Unfolded Circle',
	'Generic Remote',
	'Generic Media Player',
] as const;
export type Platform = (typeof Platforms)[number];

export interface IPlatformFeatures {
	remote_id?: boolean;
	media_player_id?: boolean;
	device?: boolean;
	mac?: boolean;
	keyboard?: boolean;
	search?: boolean;
	adb?: boolean;
}

export const Actions = [
	'more-info',
	'toggle',
	'navigate',
	'url',
	'perform-action',
	'assist',
	'key',
	'source',
	'keyboard',
	'textbox',
	'search',
	'fire-dom-event',
	'eval',
	'repeat',
	'none',
] as const;
export type Action = (typeof Actions)[number];

export const ActionTypes = [
	'tap_action',
	'hold_action',
	'double_tap_action',
	'multi_tap_action',
	'multi_hold_action',
	'multi_double_tap_action',
	'momentary_start_action',
	'momentary_repeat_action',
	'momentary_end_action',
	'drag_action',
	'multi_drag_action',
] as const;
export type ActionType = (typeof ActionTypes)[number];

export interface IData {
	// eslint-disable-next-line
	[key: string]: any;
}

export interface ITarget {
	entity_id?: string | string[];
	device_id?: string | string[];
	area_id?: string | string[];
	label_id?: string | string[];
}

export interface IConfirmation {
	text?: string;
	title?: string;
	confirm_text?: string;
	dismiss_text?: string;
	exemptions?: RestrictionConfig[];
}

interface RestrictionConfig {
	user: string;
}

export interface IBrowserMod {
	perform_action?: string;
	data?: IData;
	target?: ITarget;
}

export interface IAction {
	action?: Action;

	platform?: Platform;
	key?: string;
	source?: string;
	config_entry_id?: string;
	remote_id?: string;
	media_player_id?: string;
	keyboard_id?: string;
	keyboard_prompt?: string;
	device?: string;

	perform_action?: string;
	data?: IData;
	target?: ITarget;

	navigation_path?: string;
	navigation_replace?: boolean;
	url_path?: string;

	confirmation?: boolean | IConfirmation;

	pipeline_id?: string;
	start_listening?: boolean;

	event_type?: string;
	browser_mod?: IBrowserMod;

	eval?: string;

	double_tap_window?: number;
	hold_time?: number;
	repeat_delay?: number;
	touch_threshold?: number;
}

export interface IActions
	extends IBasicActions, IMomentaryActions, IMultiActions, IDragActions {}

export interface IBasicActions {
	tap_action?: IAction;
	double_tap_action?: IAction;
	hold_action?: IAction;
}

export interface IMultiActions {
	multi_tap_action?: IAction;
	multi_double_tap_action?: IAction;
	multi_hold_action?: IAction;
}

export interface IMomentaryActions {
	momentary_start_action?: IAction;
	momentary_repeat_action?: IAction;
	momentary_end_action?: IAction;
}

export interface IDragActions {
	drag_action?: IAction;
	multi_drag_action?: IAction;
}
