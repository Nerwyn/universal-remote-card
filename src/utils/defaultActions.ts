import {
	ActionTypes,
	Platform,
	Platforms,
} from '../models/interfaces/IActions';
import {
	Directions,
	IElementConfig,
} from '../models/interfaces/IElementConfig';
import { androidTVDefaultKeys } from '../models/maps/android_tv/defaultKeys';
import { androidTVDefaultSources } from '../models/maps/android_tv/defaultSources';
import { appleTVDefaultKeys } from '../models/maps/apple_tv/defaultKeys';
import { appleTVDefaultSources } from '../models/maps/apple_tv/defaultSources';
import { braviaTVDefaultKeys } from '../models/maps/bravia/defaultKeys';
import { braviaTVDefaultSources } from '../models/maps/bravia/defaultSources';
import { denonAVRDefaultKeys } from '../models/maps/denon_avr/defaultKeys';
import { fireTVDefaultKeys } from '../models/maps/fire_tv/defaultKeys';
import { fireTVDefaultSources } from '../models/maps/fire_tv/defaultSources';
import { genericMediaPlayerDefaultKeys } from '../models/maps/generic_media_player/defaultKeys';
import { genericRemoteDefaultKeys } from '../models/maps/generic_remote/defaultKeys';
import { keyIcons } from '../models/maps/icons/keyIcons';
import { sourceIcons } from '../models/maps/icons/sourceIcons';
import { jellyfinTVDefaultKeys } from '../models/maps/jellyfin/defaultKeys';
import { kodiDefaultKeys } from '../models/maps/kodi/defaultKeys';
import { kodiDefaultSources } from '../models/maps/kodi/defaultSources';
import { philipsTVDefaultKeys } from '../models/maps/philips_tv/defaultKeys';
import { rokuDefaultKeys } from '../models/maps/roku/defaultKeys';
import { rokuDefaultSources } from '../models/maps/roku/defaultSources';
import { samsungTVDefaultKeys } from '../models/maps/samsung_tv/defaultKeys';
import { samsungTVDefaultSources } from '../models/maps/samsung_tv/defaultSources';
import { unfoldedCircleDefaultKeys } from '../models/maps/unfolded_circle/defaultKeys';
import { unifiedRemoteDefaultKeys } from '../models/maps/unified_remote/defaultKeys';
import { webosDefaultKeys } from '../models/maps/webos/defaultKeys';
import { webosDefaultSources } from '../models/maps/webos/defaultSources';
import { yamahaYNCADefaultKeys } from '../models/maps/yamaha_ynca/defaultKeys';
import { yamahaYNCADefaultSources } from '../models/maps/yamaha_ynca/defaultSources';

export function getDefaultActions(platform: Platform) {
	let defaultKeys: IElementConfig[];
	let defaultSources: IElementConfig[] = [];
	switch (platform) {
		case 'Generic Remote': {
			const names = new Set();
			defaultKeys = [...genericRemoteDefaultKeys];
			defaultSources = [];
			for (const p of Platforms.filter((p) => p != 'Generic Remote')) {
				const [keys, sources] = getDefaultActions(p);
				for (const key of keys) {
					if ((key.type || 'button') == 'button' && !names.has(key.name)) {
						names.add(key.name);
						const action: IElementConfig = {
							name: key.name,
							icon: key.icon,
							tap_action: { action: 'key', key: key.name },
						};
						if (key.hold_action) {
							action.hold_action = key.hold_action;
						}
						defaultKeys.push(action);
					}
				}
				for (const source of sources) {
					if (!names.has(source.name)) {
						names.add(source.name);
						const action: IElementConfig = {
							name: source.name,
							icon: source.icon,
							tap_action: { action: 'key', key: source.name },
						};
						defaultSources.push(action);
					}
				}
			}
			break;
		}
		case 'Generic Media Player':
			defaultKeys = genericMediaPlayerDefaultKeys;
			break;
		case 'Yamaha YNCA':
			defaultKeys = yamahaYNCADefaultKeys;
			defaultSources = yamahaYNCADefaultSources;
			break;
		case 'Unfolded Circle':
			defaultKeys = unfoldedCircleDefaultKeys;
			break;
		case 'Unified Remote':
			defaultKeys = unifiedRemoteDefaultKeys;
			break;
		case 'Denon AVR':
			defaultKeys = denonAVRDefaultKeys;
			break;
		case 'LG webOS':
			defaultKeys = webosDefaultKeys;
			defaultSources = webosDefaultSources;
			break;
		case 'Samsung TV':
			defaultKeys = samsungTVDefaultKeys;
			defaultSources = samsungTVDefaultSources;
			break;
		case 'Philips TV':
			defaultKeys = philipsTVDefaultKeys;
			break;
		case 'Jellyfin':
			defaultKeys = jellyfinTVDefaultKeys;
			break;
		case 'Kodi':
			defaultKeys = kodiDefaultKeys;
			defaultSources = kodiDefaultSources;
			break;
		case 'Roku':
			defaultKeys = rokuDefaultKeys;
			defaultSources = rokuDefaultSources;
			break;
		case 'Apple TV':
			defaultKeys = appleTVDefaultKeys;
			defaultSources = appleTVDefaultSources;
			break;
		case 'Fire TV':
			defaultKeys = fireTVDefaultKeys;
			defaultSources = fireTVDefaultSources;
			break;
		case 'Sony BRAVIA':
			defaultKeys = braviaTVDefaultKeys;
			defaultSources = braviaTVDefaultSources;
			break;
		case 'Android TV':
		default:
			defaultKeys = androidTVDefaultKeys;
			defaultSources = androidTVDefaultSources;
			break;
	}
	for (let config of defaultKeys) {
		for (const actionType of ActionTypes) {
			if (config[actionType]) {
				config[actionType].action ||= 'key';
			}
			for (const direction of Directions) {
				if (config[direction]?.[actionType as 'tap_action']) {
					config[direction][actionType as 'tap_action']!.action ||= 'key';
				}
			}
		}

		config = getDefaultKeyIcon(config);
	}
	for (let config of defaultSources) {
		if (config.tap_action) {
			config.tap_action.action ||= 'source';
		}

		config = getDefaultSourceIcon(config);
	}

	return [defaultKeys, defaultSources];
}

function getDefaultKeyIcon(config: IElementConfig) {
	if (!config.icon?.includes(':')) {
		config.icon =
			keyIcons[config.name] ||
			keyIcons[config.icon as string] ||
			keyIcons[config.name.replace(/_\d+$/, '')] ||
			keyIcons[config.icon?.replace(/_\d+$/, '') as string];
	}

	if (config.type == 'circlepad') {
		config.up ||= {};
		config.down ||= {};
		config.left ||= {};
		config.right ||= {};
		switch (config.name) {
			case 'clickwheel':
				config.up.label ||= 'MENU';
				config.down.icon ||= 'mdi:play-pause';
				config.left.icon ||= 'mdi:skip-backward';
				config.right.icon ||= 'mdi:skip-forward';
				break;
			case 'circlepad':
			default:
				config.up.icon ||= 'mdi:chevron-up';
				config.down.icon ||= 'mdi:chevron-down';
				config.left.icon ||= 'mdi:chevron-left';
				config.right.icon ||= 'mdi:chevron-right';
				break;
		}
	}

	return config;
}

function getDefaultSourceIcon(config: IElementConfig) {
	const icon = sourceIcons[config.name];
	if (icon?.includes(':')) {
		config.icon ||= icon;
	} else {
		config.icon ||= config.name;
	}

	return config;
}

export function autofillActionTargets(config: IElementConfig) {
	for (const actionType of ActionTypes) {
		if (config[actionType]) {
			const action = config[actionType];
			if (action.action == 'perform-action') {
				const [domain, _service] = (action.perform_action ?? '').split('.');
				const target = action.target ?? {};
				switch (domain) {
					case 'remote':
						target.entity_id ??= '{{ render(config.card.remote_id) }}';
						break;
					case 'media_player':
					case 'androidtv':
					case 'kodi':
					case 'denonavr':
					case 'webostv':
						target.entity_id ??= '{{ render(config.card.media_player_id) }}';
						break;
					case 'unified_remote':
						action.data ??= {};
						action.data.target ??= '{{ render(config.card.device) }}';
						break;
					case 'apple_tv':
						action.data ??= {};
						action.data.config_entry_id ??=
							'{{ render(config.card.config_entry_id) }}';
						break;
					case 'wake_on_lan':
						action.data ??= {};
						action.data.mac ??= '{{ render(config.card.mac) }}';
						break;
					default:
						break;
				}
				action.target = target;
			}
			config[actionType] = action;
		}
	}
	return config;
}
