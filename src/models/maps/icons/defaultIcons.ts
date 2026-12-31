export const defaultIcons: Record<string, string> = {
	power: 'mdi:power',
	power_on: 'mdi:power-on',
	power_off: 'mdi:power-off',
	volume_up: 'mdi:volume-high',
	volume_down: 'mdi:volume-medium',
	volume_mute: 'mdi:volume-low',
	volume_buttons: 'mdi:volume-plus',
	play_pause: 'mdi:play-pause',
	play: 'mdi:play',
	pause: 'mdi:pause',
	rewind: 'mdi:rewind',
	fast_foward: 'mdi:fast-forward',
	previous: 'mdi:skip-previous',
	next: 'mdi:skip-next',
	stop: 'mdi:stop',
	repeat:
		'{%- set icons = { "off": "-off", "all": "", "one": "-once" } %}\nmdi:repeat{{- icons[value] }}',
	shuffle: 'mdi:shuffle-{{ "variant" if value else "disabled" }}',
	// TODO move all non-unique icons here
};
