import { hasTemplate, renderTemplate } from 'ha-nunjucks';
import { css, html, LitElement, TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import packageInfo from '../package.json';

import { load } from 'js-yaml';

import {
	CLICKWHEEL_THRESHOLD,
	DOUBLE_TAP_WINDOW,
	DRAG_THRESHOLD,
	HAPTICS,
	HOLD_TIME,
	RANGE_MAX,
	RANGE_MIN,
	REPEAT_DELAY,
	SAMPLING_DELAY,
	STEP,
	STEP_COUNT,
	SWIPE_THRESHOLD,
	UPDATE_AFTER_ACTION_DELAY,
} from './models/constants';

import { EntityRegistryEntry } from './models/interfaces/Registries';
import { PlatformConfig } from './models/platforms';

import { HomeAssistant } from './models/interfaces/HomeAssistant';
import {
	Action,
	Actions,
	ActionType,
	Platform,
	Platforms,
} from './models/interfaces/IActions';
import { IConfig, IIconConfig } from './models/interfaces/IConfig';
import {
	DirectionAction,
	DirectionActions,
	IElementConfig,
	RemoteElementTypes,
} from './models/interfaces/IElementConfig';
import { sourceIcons } from './models/maps/icons/sourceIcons';
import { deepGet, deepSet } from './utils/deepKeys';
import {
	autofillActionTargets,
	getDefaultActions,
} from './utils/defaultActions';
import { capitalizeWords } from './utils/styles';

export class UniversalRemoteCardEditor extends LitElement {
	@property() hass!: HomeAssistant;
	@property() config!: IConfig;

	@state() baseTabIndex: number = 0;
	@state() entryIndex: number = -1;
	@state() actionsTabIndex: number = 0;
	@state() directionTabIndex: number = 2;

	@state() guiMode: boolean = true;
	@state() errors?: string[];
	@state() searchQuery: string = '';

	yamlCache: Record<string, object> = {};
	people: Record<string, string>[] = [];

	BASE_TABS = ['general', 'layout', 'elements', 'icons'];
	DIRECTION_TABS = ['up', 'down', 'center', 'left', 'right'];
	ACTION_TABS = ['default', 'momentary'];

	PLATFORM?: Platform;
	DEFAULT_KEYS: IElementConfig[] = [];
	DEFAULT_SOURCES: IElementConfig[] = [];

	KeyboardPlatforms = Platforms.filter(
		(platform) => PlatformConfig[platform].keyboard,
	);
	SearchPlatforms = Platforms.filter(
		(platform) => PlatformConfig[platform].search,
	);

	customActionsFromFile?: IElementConfig[];

	static get properties() {
		return { hass: {}, config: {} };
	}

	setConfig(config: IConfig) {
		this.config = config;
	}

	configChanged(config: IConfig) {
		const event = new Event('config-changed', {
			bubbles: true,
			composed: true,
		});
		event.detail = {
			config: config,
		};
		this.dispatchEvent(event);
		this.requestUpdate();
	}

	entriesChanged(entries: IElementConfig[] | IIconConfig[]) {
		let key;
		switch (this.baseTabIndex) {
			case 3:
				key = 'custom_icons';
				break;
			case 2:
			default:
				key = 'custom_actions';
				break;
		}

		this.configChanged({
			...this.config,
			[key]: entries,
		} as IConfig);
	}

	entryChanged(entry: IElementConfig) {
		let entries: IElementConfig[] | IIconConfig[];
		let oldEntry: IElementConfig | IIconConfig;
		let updatedEntry: IElementConfig | IIconConfig;
		switch (this.baseTabIndex) {
			case 3:
				entries = structuredClone(this.config.custom_icons ?? []);
				updatedEntry = entry;
				break;
			case 2:
			default:
				entries = structuredClone(this.config.custom_actions ?? []);
				oldEntry = entries[this.entryIndex] as IElementConfig;
				switch (
					this.renderTemplate(
						oldEntry?.type || 'button',
						this.getEntryContext(oldEntry),
					)
				) {
					case 'touchpad':
					case 'circlepad':
						if (this.directionTabIndex != 2) {
							updatedEntry = {
								...oldEntry,
								[this.DIRECTION_TABS[this.directionTabIndex]]: entry,
							};
							break;
						}
					// falls through
					case 'slider':
					case 'button':
					default:
						updatedEntry = entry;
				}
				break;
		}

		entries[this.entryIndex] = updatedEntry;
		this.entriesChanged(entries);
	}

	toggleGuiMode(_e: Event) {
		this.yamlCache = {};
		this.configChanged(this.config);
		this.guiMode = !this.guiMode;
	}

	get activeEntry(): IElementConfig | IIconConfig | undefined {
		if (this.entryIndex < 0) {
			return undefined;
		}
		let entry: IElementConfig | IIconConfig;
		switch (this.baseTabIndex) {
			case 3:
				return (this.config.custom_icons ?? [])[this.entryIndex];
			case 2:
			default:
				entry = (this.config.custom_actions ?? [])[this.entryIndex];
				switch (
					this.renderTemplate(
						entry?.type || 'button',
						this.getEntryContext(entry),
					)
				) {
					case 'touchpad':
					case 'circlepad':
						if (this.directionTabIndex != 2) {
							return (
								(entry[
									this.DIRECTION_TABS[this.directionTabIndex] as DirectionAction
								] as IElementConfig) ?? {}
							);
						}
					// falls through
					case 'slider':
					case 'button':
					default:
						return entry;
				}
		}
	}

	handleBaseTabSelected(e: Event) {
		this.yamlCache = {};
		this.entryIndex = -1;
		this.guiMode = true;
		const i = this.BASE_TABS.indexOf(e.detail.name);
		if (this.baseTabIndex == i) {
			return;
		}
		this.baseTabIndex = i;
	}

	handleActionsTabSelected(e: Event) {
		this.yamlCache = {};
		const i = this.ACTION_TABS.indexOf(e.detail.name);
		if (this.actionsTabIndex == i) {
			return;
		}
		this.actionsTabIndex = i;
	}

	handleDirectionTabSelected(e: Event) {
		this.yamlCache = {};
		const i = this.DIRECTION_TABS.indexOf(e.detail.name);
		if (this.directionTabIndex == i) {
			return;
		}
		this.directionTabIndex = i;
		this.setActionsTab(this.entryIndex);
	}

	async handleSelectorChange(e: Event) {
		const key = (e.target as HTMLElement).id;
		let value = e.detail.value;
		if (key == 'config_entry_id' && value && this.baseTabIndex == 0) {
			let entities = await this.hass.connection.sendMessagePromise<
				EntityRegistryEntry[]
			>({
				type: 'config/entity_registry/list',
			});
			entities = entities.filter((entity) => entity.config_entry_id == value);

			const remoteId =
				this.config.remote_id ??
				entities.find((entity) => entity.entity_id.startsWith('remote.'))
					?.entity_id;
			const mediaPlayerId =
				this.config.media_player_id ??
				entities.find((entity) => entity.entity_id.startsWith('media_player.'))
					?.entity_id;

			this.configChanged({
				...this.config,
				[key]: value,
				remote_id: remoteId,
				media_player_id: mediaPlayerId,
			});
			return;
		} else if (key.endsWith('.confirmation.exemptions')) {
			value = ((value as string[]) ?? []).map((v) => {
				return {
					user: v,
				};
			});
		}

		switch (this.baseTabIndex) {
			case 3:
			case 2: {
				if (key == 'this') {
					this.entryChanged(value);
					break;
				}
				let entry = structuredClone(this.activeEntry) as IElementConfig;
				if (key == 'name') {
					entry.name = value;
					entry = this.autofillDefaultFields(entry);
				}
				this.entryChanged(deepSet(entry, key, value) as IElementConfig);
				break;
			}
			default:
				if (key == 'this') {
					this.configChanged(value);
				} else {
					this.configChanged({
						...this.config,
						[key]: value,
					});
				}
				break;
		}
	}

	handleLayoutActionListItemDragStart(e: DragEvent) {
		e.stopPropagation();
		if (e.isTrusted && e.dataTransfer) {
			e.dataTransfer.setData(
				'text/plain',
				'- ' + (e.currentTarget as HTMLElement).innerText,
			);
		}
	}

	handleREADME(_e: Event) {
		window.open(packageInfo.homepage, '_blank')?.focus();
	}

	handleAutofill(_e: Event) {
		if (this.baseTabIndex != 2) {
			return;
		}
		let entry = this.autofillDefaultFields(
			this.config.custom_actions?.[this.entryIndex] as IElementConfig,
		);
		if (this.directionTabIndex != 2) {
			entry = {
				...(this.config.custom_actions?.[this.entryIndex] as IElementConfig),
				[this.DIRECTION_TABS[this.directionTabIndex]]: entry,
			};
		}
		this.entryChanged(entry);
	}

	addEntry(e: Event) {
		const elementType = e.detail?.item?.value;
		let entries: IElementConfig[] | IIconConfig[];
		switch (this.baseTabIndex) {
			case 3:
				entries = structuredClone(this.config.custom_icons) ?? [];
				entries.push({
					name: '',
					path: '',
				});
				break;
			case 2:
			default: {
				entries = structuredClone(this.config.custom_actions) ?? [];
				entries.push({
					type: elementType,
					name: '',
				});
				break;
			}
		}
		this.entriesChanged(entries);
		const entriesList = this.shadowRoot?.querySelector('.features');
		if (entriesList) {
			setTimeout(() => (entriesList.scrollTop = entriesList.scrollHeight), 100);
		}
	}

	removeEntry(e: Event) {
		const i = (e.currentTarget as unknown as Event & Record<'index', number>)
			.index;
		let entries: IElementConfig[] | IIconConfig[];
		switch (this.baseTabIndex) {
			case 3:
				entries = this.config.custom_icons ?? [];
				break;
			case 2:
			default:
				entries = this.config.custom_actions ?? [];
				break;
		}
		entries = structuredClone(entries);
		entries.splice(i, 1);
		this.entriesChanged(entries);
	}

	moveEntry(e: Event) {
		e.stopPropagation();
		let entries: IElementConfig[] | IIconConfig[];
		switch (this.baseTabIndex) {
			case 3:
				entries = this.config.custom_icons ?? [];
				break;
			case 2:
			default:
				entries = this.config.custom_actions ?? [];
				break;
		}
		entries = structuredClone(entries);
		const { oldIndex, newIndex } = e.detail;
		(entries as IElementConfig[]).splice(
			newIndex,
			0,
			(entries as IElementConfig[]).splice(oldIndex, 1)[0],
		);
		this.entriesChanged(entries);
	}

	copyEntry(e: Event) {
		let entries: IElementConfig[] | IIconConfig[];
		switch (this.baseTabIndex) {
			case 3:
				entries = this.config.custom_icons ?? [];
				break;
			case 2:
			default:
				entries = this.config.custom_actions ?? [];
				break;
		}
		entries = structuredClone(entries);
		const i = (e.currentTarget as unknown as Event & Record<'index', number>)
			.index;
		const entry = structuredClone(entries[i]);
		entry.name = `${entry['name' as keyof object]}_copy`;
		(entries as IElementConfig[]).splice(
			i,
			1,
			(entries as IElementConfig[])[i],
			entry as IElementConfig,
		);
		this.entriesChanged(entries);
	}

	editEntry(e: Event) {
		this.yamlCache = {};
		const i = (e.currentTarget as unknown as Event & Record<'index', number>)
			.index;
		switch (this.baseTabIndex) {
			case 3:
				break;
			case 2:
			default:
				this.setActionsTab(i);
				this.directionTabIndex = 2;
				break;
		}
		this.entryIndex = i;
	}

	exitEditEntry(_e: Event) {
		this.yamlCache = {};
		this.entryIndex = -1;
	}

	setActionsTab(i: number) {
		this.yamlCache = {};
		let entry = this.config.custom_actions?.[i] ?? {
			name: '',
		};
		let context;
		const entryType = entry.type;
		switch (entryType) {
			case 'slider':
				this.actionsTabIndex = 0;
				break;
			case 'touchpad':
			case 'circlepad':
				if (this.directionTabIndex != 2) {
					entry =
						(entry[
							this.DIRECTION_TABS[this.directionTabIndex] as DirectionAction
						] as IElementConfig) ?? {};
				}
				context = this.getEntryContext(entry);
				if (
					this.renderTemplate(entry?.drag_action?.action ?? 'none', context) !=
						'none' ||
					this.renderTemplate(
						entry?.multi_drag_action?.action ?? 'none',
						context,
					) != 'none'
				) {
					if (this.directionTabIndex == 2) {
						this.actionsTabIndex = 2;
					} else {
						this.actionsTabIndex = 0;
					}
					break;
				}

				if (
					this.renderTemplate(
						entry?.multi_tap_action?.action ?? 'none',
						context,
					) != 'none' ||
					this.renderTemplate(
						entry?.multi_double_tap_action?.action ?? 'none',
						context,
					) != 'none' ||
					this.renderTemplate(
						entry?.multi_hold_action?.action ?? 'none',
						context,
					) != 'none'
				) {
					this.actionsTabIndex = 1;
				} else {
					this.actionsTabIndex = 0;
				}
				if (entryType == 'touchpad') {
					break;
				}
			// falls through
			case 'button':
				context = this.getEntryContext(entry);
				if (
					this.renderTemplate(
						entry?.momentary_start_action?.action ?? 'none',
						context,
					) != 'none' ||
					this.renderTemplate(
						entry?.momentary_repeat_action?.action ?? 'none',
						context,
					) != 'none' ||
					this.renderTemplate(
						entry?.momentary_end_action?.action ?? 'none',
						context,
					) != 'none'
				) {
					this.actionsTabIndex = 1;
				} else {
					this.actionsTabIndex = 0;
				}
				break;
		}
	}

	buildIconElement(entry: IElementConfig | IIconConfig, context: object) {
		let icon = this.renderTemplate(
			(entry as IElementConfig).icon ?? (entry as IIconConfig).path ?? '',
			context,
		) as string;
		if (!icon.includes(':')) {
			const iconConfig =
				(this.config.custom_icons ?? []).find(
					(customIcon: IIconConfig) => customIcon.name == icon,
				) ??
				sourceIcons.find((sourceIcon: IIconConfig) => sourceIcon.name == icon);
			icon = iconConfig?.path ?? icon;
		}

		if (!icon.length) {
			switch (
				this.renderTemplate(
					(entry as IElementConfig)?.type || 'button',
					context,
				)
			) {
				case 'touchpad':
					icon = 'mdi:gesture-tap-button';
					break;
				case 'circlepad':
					icon = 'mdi:gamepad-circle';
					break;
				case 'slider':
					if (
						this.renderTemplate(
							(entry as IElementConfig)?.vertical ?? false,
							context,
						)
					) {
						icon = 'mdi:tune-vertical-variant';
					} else {
						icon = 'mdi:tune-variant';
					}
					break;
				case 'button':
				default:
					icon = 'mdi:circle';
					break;
			}
		}

		const iconElement = icon.includes(':')
			? html`<ha-icon class="header-icon" .icon="${icon}"></ha-icon>`
			: html`<ha-svg-icon class="header-icon" .path=${icon}></ha-svg-icon>`;
		return iconElement;
	}

	buildEntryList() {
		let entries;
		let header: string;
		switch (this.baseTabIndex) {
			case 3:
				entries = this.config.custom_icons ?? [];
				header = 'Custom Icons';
				break;
			case 2:
			default:
				entries = this.config.custom_actions ?? [];
				header = 'Custom Elements';
				break;
		}
		return html`
			<div>
				<div class="title-header">${header}</div>
				<ha-sortable handle-selector=".handle" @item-moved=${this.moveEntry}>
					<div class="features">
						${entries.map((entry, i) => {
							const context = this.getEntryContext(entry as IElementConfig);
							const iconElement = this.buildIconElement(entry, context);
							const label = this.renderTemplate(
								(entry as IElementConfig).label as string,
								context,
							);
							const entryType = this.renderTemplate(
								(entry as IElementConfig).type as string,
								context,
							);
							const name = this.renderTemplate(entry.name as string, context);
							return html`
								<div class="feature-list-item">
									<div class="handle">
										<ha-icon .icon="${'mdi:drag-horizontal-variant'}"></ha-icon>
									</div>
									<div class="feature-list-item-content">
										${iconElement}
										<div class="feature-list-item-label">
											<span class="primary"
												>${entryType} ⸱ ${name}
												${label ? ` ⸱ ${label}` : ''}</span
											>
											${
												context.config.entity
													? html`<span class="secondary"
															>${context.config.entity}${
																context.config.attribute
																	? ` ⸱ ${context.config.attribute}`
																	: ''
															}</span
														>`
													: ''
											}
										</div>
									</div>
									<ha-icon-button
										class="copy-icon"
										.index=${i}
										@click=${this.copyEntry}
									>
										<ha-icon .icon="${'mdi:content-copy'}"></ha-icon>
									</ha-icon-button>
									<ha-icon-button
										class="edit-icon"
										.index=${i}
										@click=${this.editEntry}
									>
										<ha-icon .icon="${'mdi:pencil'}"></ha-icon>
									</ha-icon-button>
									<ha-icon-button
										class="remove-icon"
										.index=${i}
										@click=${this.removeEntry}
									>
										<ha-icon .icon="${'mdi:delete'}"></ha-icon>
									</ha-icon-button>
								</div>
							`;
						})}
					</div>
				</ha-sortable>
				${this.buildAddEntryButton()}
			</div>
		`;
	}

	buildAddEntryButton() {
		switch (this.baseTabIndex) {
			case 3:
				return html`
					<ha-button
						@click=${this.addEntry}
						size="s"
						appearance="filled"
						class="add-list-item"
					>
						<ha-icon .icon=${'mdi:plus'} slot="start"></ha-icon>Add svg
						icon</ha-button
					>
				`;
			case 2:
			default:
				return html`
					<ha-dropdown @wa-select=${this.addEntry} placement="bottom-end">
						<ha-button
							size="s"
							appearance="filled"
							slot="trigger"
							class="add-list-item"
						>
							<ha-icon .icon=${'mdi:plus'} slot="start"></ha-icon>Add remote
							element</ha-button
						>
						${RemoteElementTypes.map(
							(entryType) => html`
								<ha-dropdown-item value=${entryType}>
									${entryType}
								</ha-dropdown-item>
							`,
						)}
					</ha-dropdown>
				`;
		}
	}

	buildEntryHeader() {
		let entryType: string;
		switch (this.baseTabIndex) {
			case 3:
				entryType = 'SVG Icon';
				break;
			case 2:
			default:
				entryType = this.renderTemplate(
					this.config.custom_actions?.[this.entryIndex]?.type ?? 'button',
					this.getEntryContext(
						(this.activeEntry as IElementConfig) ?? {
							name: '',
						},
					),
				) as string;
				break;
		}

		return html`
			<div class="header">
				<div class="back-title">
					<ha-icon-button-prev
						.label=${this.hass.localize('ui.common.back')}
						@click=${this.exitEditEntry}
					></ha-icon-button-prev>
					<span class="primary" slot="title">${entryType}</span>
				</div>
				<div class="header-icons">
					<ha-icon-button class="header-icon" @click=${this.handleREADME}
						><ha-icon .icon="${'mdi:help-circle'}"></ha-icon
					></ha-icon-button>
					<ha-icon-button class="header-icon" @click=${this.handleAutofill}
						><ha-icon .icon="${'mdi:refresh-auto'}"></ha-icon
					></ha-icon-button>
					<ha-icon-button
						class="header-icon gui-mode-button"
						@click=${this.toggleGuiMode}
						.label=${this.hass.localize(
							this.guiMode
								? 'ui.panel.lovelace.editor.edit_card.show_code_editor'
								: 'ui.panel.lovelace.editor.edit_card.show_visual_editor',
						)}
					>
						<ha-icon
							.icon="${
								this.guiMode ? 'mdi:code-braces' : 'mdi:list-box-outline'
							}"
						></ha-icon>
					</ha-icon-button>
				</div>
			</div>
		`;
	}

	buildSelector(
		label: string,
		key: string,
		selector: object,
		placeholder?: string | number | boolean | object,
	) {
		// https://github.com/home-assistant/frontend/tree/dev/src/components/ha-selector
		// https://github.com/home-assistant/frontend/blob/dev/src/data/selector.ts
		const hass: HomeAssistant = {
			...this.hass,
			localize: (key, values) => {
				const value = {
					'ui.panel.lovelace.editor.action-editor.actions.repeat': 'Repeat',
					'ui.panel.lovelace.editor.action-editor.actions.fire-dom-event':
						'Fire DOM event',
					'ui.panel.lovelace.editor.action-editor.actions.eval': 'Evaluate JS',
					'ui.panel.lovelace.editor.action-editor.actions.key': 'Key',
					'ui.panel.lovelace.editor.action-editor.actions.source': 'Source',
					'ui.panel.lovelace.editor.action-editor.actions.keyboard': 'Keyboard',
					'ui.panel.lovelace.editor.action-editor.actions.textbox': 'Textbox',
					'ui.panel.lovelace.editor.action-editor.actions.search': 'Search',
				}[key];
				return value ?? this.hass.localize(key, values);
			},
		};

		let value;
		switch (this.baseTabIndex) {
			case 3:
			case 2:
				value = deepGet(this.activeEntry as object, key);
				break;
			default:
				value = this.config[key as keyof IConfig];
				break;
		}
		if (key.endsWith('.confirmation.exemptions')) {
			value = ((value as Record<string, { user: string }>[]) ?? []).map(
				(v) => v.user,
			);
		} else if (key == 'this') {
			value = this.baseTabIndex > 1 ? this.activeEntry : this.config;
		}
		if (Object.keys(selector)[0] == 'object') {
			this.yamlCache[key] ??= value as object;
			value = this.yamlCache[key];
		}

		return html`<ha-selector
			.hass=${hass}
			.name="${label}"
			.selector=${selector}
			.value=${value ?? placeholder}
			.label="${label}"
			.placeholder=${placeholder}
			.required=${false}
			id="${key}"
			@value-changed=${this.handleSelectorChange}
		></ha-selector>`;
	}

	buildMainFeatureOptions(additionalOptions: TemplateResult<1> = html``) {
		return html`
			${this.buildSelector('Name', 'name', {
				select: {
					custom_value: true,
					mode: 'dropdown',
					options: [
						...this.DEFAULT_KEYS.filter(
							(action) =>
								(action.type ?? 'button') ==
								((this.activeEntry as IElementConfig).type ?? 'button'),
						).map((action) => action.name),
						...(((this.activeEntry as IElementConfig).type ?? 'button') ==
						'button'
							? this.DEFAULT_SOURCES.map((action) => action.name)
							: []),
					],
				},
			})}
			${this.buildSelector('Entity', 'entity_id', {
				entity: {},
			})}
			${
				(this.activeEntry as IElementConfig)?.entity_id
					? ''
					: this.buildSelector('Value template', 'value_template', {
							template: { preview: false },
						})
			}
			${
				this.hass.states[(this.activeEntry as IElementConfig)?.entity_id ?? '']
					? this.buildSelector(
							'Attribute',
							'value_attribute',
							{
								attribute: {
									entity_id: (this.activeEntry as IElementConfig)?.entity_id,
								},
							},
							'state',
						)
					: ''
			}
			<div class="actions-form">
				${additionalOptions}
				${this.buildSelector(
					'Haptics',
					'haptics',
					{
						boolean: {},
					},
					HAPTICS,
				)}
			</div>
		</div> `;
	}

	buildAppearancePanel(appearanceOptions: TemplateResult<1> = html``) {
		return html`
			<ha-expansion-panel .header=${'Appearance'}>
				<div class="panel-header" slot="header" role="heading" aria-level="3">
					<ha-icon .icon=${'mdi:palette'}></ha-icon>
					Appearance
				</div>
				<div class="content">
					${appearanceOptions}${this.buildSelector('CSS Styles', 'styles', {
						template: { preview: false },
					})}
				</div>
			</ha-expansion-panel>
		`;
	}

	buildCommonAppearanceOptions() {
		const context = this.getEntryContext(
			(this.activeEntry as IElementConfig) ?? {
				name: '',
			},
		);
		let icon = this.renderTemplate(
			(this.activeEntry as IElementConfig)?.icon ?? '',
			context,
		) as string;
		let customIcon;
		if (icon && !icon.includes(':')) {
			const iconConfig =
				(this.config.custom_icons ?? []).find(
					(customIcon: IIconConfig) => customIcon.name == icon,
				) ??
				sourceIcons.find((sourceIcon: IIconConfig) => sourceIcon.name == icon);
			icon = iconConfig?.path ?? icon;
			customIcon = html`<ha-svg-icon
				.path=${icon}
				class="custom-icon-picked"
			></ha-svg-icon>`;
		}
		return html`${this.buildSelector('Label', 'label', {
				text: { multiline: true },
			})}
			<div class="actions-form">
				${this.buildSelector('Icon', 'icon', {
					icon: {},
				})}${customIcon ?? ''}${this.buildSelector(
					'Units',
					'unit_of_measurement',
					{
						text: {},
					},
				)}
			</div>`;
	}

	buildInteractionsPanel(actionSelectors: TemplateResult<1>) {
		return html`
			<ha-expansion-panel .header=${'Interactions'}>
				<div class="panel-header" slot="header" role="heading" aria-level="3">
					<ha-icon .icon=${'mdi:gesture-tap'}></ha-icon>
					Interactions
				</div>
				<div class="content">${actionSelectors}</div>
			</ha-expansion-panel>
		`;
	}

	buildActionOptions(label: string, actionType: ActionType, selector: object) {
		const context = this.getEntryContext(
			(this.activeEntry as IElementConfig) ?? ({} as IElementConfig),
		);
		const action = this.renderTemplate(
			(this.activeEntry as IElementConfig)?.[actionType]?.action ?? 'none',
			context,
		) as Action;
		const platform = this.renderTemplate(
			(this.activeEntry as IElementConfig)?.[actionType]?.platform ??
				this.PLATFORM ??
				'Android TV',
			context,
		) as Platform;

		// TODO - touchpad swipe sensitivity location

		return html`<div class="action-options">
			${this.buildSelector(label, actionType, selector)}
			<div class="actions-form">
				${this.buildActionTimingFields(actionType)}
			</div>
			${
				action == 'key' || action == 'source'
					? this.buildActionKeySourceFields(actionType, action, platform)
					: ''
			}
			${
				action == 'keyboard' || action == 'textbox' || action == 'search'
					? this.buildActionKeyboardFields(actionType, action, platform)
					: ''
			}
			${
				action == 'more-info'
					? this.buildSelector(
							'Entity',
							`${actionType}.target.entity_id`,
							{
								entity: {},
							},
							(this.activeEntry as IElementConfig)?.entity_id ??
								this.config.remote_id ??
								this.config.media_player_id ??
								this.config.keyboard_id,
						)
					: ''
			}
			${
				action == 'toggle'
					? this.buildSelector('Target', `${actionType}.target`, {
							target: {},
						})
					: ''
			}
			${
				action == 'fire-dom-event'
					? this.buildSelector('', actionType, { object: {} })
					: ''
			}
			${
				action == 'eval'
					? html`
							${this.buildAlertBox(
								"It's easy to crash your browser or server if you use this to send too many commands in a loop. Make sure you know what you're doing!",
								'warning',
							)}
							${this.buildSelector('', `${actionType}.eval`, {
								template: { preview: false },
							})}
						`
					: ''
			}
			${action != 'none' ? this.buildConfirmationOptions(actionType) : ''}
		</div>`;
	}

	buildActionTimingFields(actionType: ActionType) {
		const context = this.getEntryContext(
			(this.activeEntry as IElementConfig) ?? ({} as IElementConfig),
		);
		const entryType = this.renderTemplate(
			(this.activeEntry as IElementConfig)?.type as string,
			context,
		);

		const fields: TemplateResult[] = [];
		switch (actionType) {
			case 'double_tap_action':
			case 'multi_double_tap_action':
				fields.push(
					this.buildSelector(
						'Double tap window',
						`${actionType}.double_tap_window`,
						{
							number: {
								min: 0,
								step: 1,
								mode: 'box',
								unit_of_measurement: 'ms',
							},
						},
						DOUBLE_TAP_WINDOW,
					),
				);
				break;
			case 'hold_action':
			case 'multi_hold_action':
			case 'momentary_repeat_action':
				fields.push(
					this.buildSelector(
						'Hold time',
						`${actionType}.hold_time`,
						{
							number: {
								min: 0,
								step: 1,
								mode: 'box',
								unit_of_measurement: 'ms',
							},
						},
						HOLD_TIME,
					),
				);
				if (
					this.renderTemplate(
						(this.activeEntry as IElementConfig)?.[actionType]
							?.action as string,
						context,
					) == 'repeat' ||
					actionType == 'momentary_repeat_action'
				) {
					fields.push(
						this.buildSelector(
							'Repeat delay',
							`${actionType}.repeat_delay`,
							{
								number: {
									min: 0,
									step: 1,
									mode: 'box',
									unit_of_measurement: 'ms',
								},
							},
							REPEAT_DELAY,
						),
					);
				}
				break;
			case 'drag_action':
			case 'multi_drag_action':
				if (entryType == 'touchpad') {
					fields.push(
						this.buildSelector(
							'Drag threshold',
							`${actionType}.touch_threshold`,
							{
								number: {
									min: 0,
									step: 0.1,
									mode: 'box',
									unit_of_measurement: 'px',
								},
							},
							DRAG_THRESHOLD,
						),
					);
					fields.push(
						this.buildSelector(
							'Sampling delay',
							`${actionType}.repeat_delay`,
							{
								number: {
									min: 0,
									step: 1,
									mode: 'box',
									unit_of_measurement: 'ms',
								},
							},
							SAMPLING_DELAY,
						),
					);
				} else if (entryType == 'circlepad') {
					fields.push(
						this.buildSelector(
							'Drag threshold',
							`${actionType}.touch_threshold`,
							{
								number: {
									min: 1,
									max: 179,
									step: 1,
									mode: 'box',
									unit_of_measurement: '°',
								},
							},
							CLICKWHEEL_THRESHOLD,
						),
					);
				}
				break;
			default:
				break;
		}
		return html`<div class="actions-form">${fields}</div>`;
	}

	buildActionKeySourceFields(
		actionType: ActionType,
		action: 'key' | 'source',
		platform: Platform,
	) {
		const fields: TemplateResult[] = [
			this.buildSelector(
				'Platform',
				`${actionType}.platform`,
				{
					select: {
						mode: 'dropdown',
						options: Platforms,
						reorder: false,
					},
				},
				this.PLATFORM ?? 'Android TV',
			),
		];

		if (action == 'key') {
			switch (platform) {
				case 'Kodi':
				case 'LG webOS':
				case 'Denon AVR':
					fields.push(
						this.buildSelector(
							'Media Player ID',
							`${actionType}.media_player_id`,
							{
								entity: {
									filter: {
										domain: 'media_player',
									},
								},
							},
							this.config.media_player_id,
						),
					);
					break;
				default:
					fields.push(
						this.buildSelector(
							'Remote ID',
							`${actionType}.remote_id`,
							{
								entity: {
									filter: {
										domain: 'remote',
									},
								},
							},
							this.config.remote_id,
						),
					);
					break;
			}
		} else if (action == 'source') {
			if (platform == 'Android TV') {
				fields.push(
					this.buildSelector(
						'Remote ID',
						`${actionType}.remote_id`,
						{
							entity: {
								filter: {
									domain: 'remote',
								},
							},
						},
						this.config.remote_id,
					),
				);
			} else {
				this.buildSelector(
					'Media Player ID',
					`${actionType}.media_player_id`,
					{
						entity: {
							filter: {
								domain: 'media_player',
							},
						},
					},
					this.config.media_player_id,
				);
			}
		}
		return html`<div class="actions-form">${fields}</div>
			${this.buildSelector(
				action.charAt(0).toUpperCase() + action.slice(1),
				`${actionType}.${action}`,
				{
					text: {},
				},
			)}`;
	}

	buildActionKeyboardFields(
		actionType: ActionType,
		action: 'keyboard' | 'textbox' | 'search',
		platform: Platform,
	) {
		const keyboardPlatform =
			PlatformConfig[platform].keyboard || PlatformConfig[platform].search
				? platform
				: 'Android TV';

		const fields: TemplateResult[] = [
			this.buildSelector(
				'Platform',
				`${actionType}.platform`,
				{
					select: {
						mode: 'dropdown',
						options:
							action == 'search'
								? this.SearchPlatforms
								: this.KeyboardPlatforms,
						reorder: false,
					},
				},
				this.KeyboardPlatforms.includes(this.config.platform ?? 'Android TV')
					? this.PLATFORM
					: 'Android TV',
			),
		];

		switch (keyboardPlatform) {
			case 'Android TV':
				if (action == 'search') {
					fields.push(
						this.buildSelector(
							'ADB ID',
							`${actionType}.keyboard_id`,
							{
								entity: {
									filter: {
										domain: ['remote', 'media_player'],
									},
								},
							},
							this.config.keyboard_id,
						),
					);
				} else {
					fields.push(
						this.buildSelector(
							'Remote ID',
							`${actionType}.remote_id`,
							{
								entity: {
									filter: {
										domain: 'remote',
									},
								},
							},
							this.config.remote_id,
						),
					);
				}
				break;
			case 'Sony BRAVIA':
			case 'Fire TV':
				fields.push(
					this.buildSelector(
						'Keyboard ID',
						`${actionType}.keyboard_id`,
						{
							entity: {
								filter: {
									domain: ['remote', 'media_player'],
								},
							},
						},
						this.config.keyboard_id,
					),
				);
				break;
			case 'Roku': {
				const domain = action == 'search' ? 'media_player' : 'remote';
				fields.push(
					this.buildSelector(
						`${capitalizeWords(domain)} ID`,
						`${actionType}.${domain}_id`,
						{
							entity: {
								filter: {
									domain,
								},
							},
						},
						this.config[`${domain}_id`],
					),
				);
				break;
			}
			case 'Samsung TV':
			case 'LG webOS':
				if (action == 'search') {
					break;
				}
			// falls through
			case 'Kodi':
				fields.push(
					this.buildSelector(
						'Media Player ID',
						`${actionType}.media_player_id`,
						{
							entity: {
								filter: {
									domain: 'media_player',
								},
							},
						},
						this.config.media_player_id,
					),
				);
				break;
			case 'Unified Remote':
				if (action == 'search') {
					break;
				}
				fields.push(
					this.buildSelector(
						'Remote/Device Name',
						'device',
						{
							text: {},
						},
						this.config.device,
					),
				);
				break;
			case 'Apple TV':
				fields.push(
					html`${this.buildSelector(
						'Remote ID',
						'remote_id',
						{
							entity: {
								filter: {
									domain: 'remote',
								},
							},
						},
						this.config.remote_id,
					)}${this.buildSelector(
						'Config Entry ID',
						'config_entry_id',
						{
							config_entry: {},
						},
						this.config.config_entry_id,
					)}`,
				);
				break;
			default:
				break;
		}

		return html`<div class="actions-form">${fields}</div>
			${this.buildSelector('Prompt', `${actionType}.keyboard_prompt`, {
				text: {},
			})}`;
	}

	buildConfirmationOptions(actionType: ActionType) {
		return html`${this.buildSelector(
			'Confirmation',
			`${actionType}.confirmation`,
			{
				boolean: {},
			},
			false,
		)}
		${
			(this.activeEntry as IElementConfig)?.[actionType]?.confirmation
				? html`<div class="form">
							${this.buildSelector(
								'Title',
								`${actionType}.confirmation.title`,
								{
									text: {},
								},
							)}
							${this.buildSelector('Text', `${actionType}.confirmation.text`, {
								text: {},
							})}
							${this.buildSelector(
								'Confirm Text',
								`${actionType}.confirmation.confirm_text`,
								{
									text: {},
								},
							)}
							${this.buildSelector(
								'Dismiss Text',
								`${actionType}.confirmation.dismiss_text`,
								{
									text: {},
								},
							)}
						</div>
						${this.buildSelector(
							'Exemptions',
							`${actionType}.confirmation.exemptions`,
							{
								select: {
									multiple: true,
									mode: 'list',
									options: this.people,
									reorder: false,
								},
							},
						)}`
				: ''
		}`;
	}

	buildTabBar(index: number, handler: (e: Event) => void, tabs: string[]) {
		return html`
			<ha-tab-group @wa-tab-show=${handler}>
				${tabs.map(
					(tab, i) =>
						html`<ha-tab-group-tab slot="nav" panel=${tab} .active=${i == index}
							>${tab}</ha-tab-group-tab
						>`,
				)}
			</ha-tab-group>
		`;
	}

	buildButtonGuiEditor(
		showMainOptions: boolean = true,
		showClickwheel: boolean = false,
		showKeyboardKey: boolean = true,
	) {
		this.ACTION_TABS = ['default', 'momentary'];
		if (showClickwheel) {
			this.ACTION_TABS.push('clickwheel');
		}
		const actionsTabBar = this.buildTabBar(
			this.actionsTabIndex,
			this.handleActionsTabSelected,
			this.ACTION_TABS,
		);
		let actionSelectors: TemplateResult<1>;
		const actionsNoRepeat = Actions.concat();
		actionsNoRepeat.splice(Actions.indexOf('repeat'), 1);
		const defaultUiActions = {
			ui_action: {
				actions: actionsNoRepeat,
			},
		};
		switch (this.actionsTabIndex) {
			case 2:
				if (showClickwheel) {
					actionSelectors = html`
						${this.buildAlertBox(
							"Use the 'clockwise' boolean variable in a template to change the clickwheel action.",
						)}
						${this.buildActionOptions(
							'Clickwheel behavior',
							'drag_action',
							defaultUiActions,
						)}
					`;
					break;
				}
			// falls through
			case 1:
				actionSelectors = html`
					${this.buildAlertBox(
						'Enabling momentary actions disables default actions.',
						'warning',
					)}
					${this.buildActionOptions(
						'Start behavior',
						'momentary_start_action',
						defaultUiActions,
					)}
					${this.buildAlertBox(
						"Use the 'hold_secs' numeric variable in a template to use the seconds the feature was held down in an action",
					)}
					${this.buildActionOptions(
						'Repeat behavior',
						'momentary_repeat_action',
						defaultUiActions,
					)}
					${this.buildActionOptions(
						'End behavior',
						'momentary_end_action',
						defaultUiActions,
					)}
				`;
				break;
			case 0:
			default:
				actionSelectors = html`
					${this.buildActionOptions(
						'Tap behavior',
						'tap_action',
						defaultUiActions,
					)}
					${this.buildActionOptions(
						'Double tap behavior',
						'double_tap_action',
						defaultUiActions,
					)}
					${this.buildActionOptions('Hold behavior', 'hold_action', {
						ui_action: {
							actions: Actions,
						},
					})}
				`;
				break;
		}

		return html`
			${showMainOptions ? this.buildMainFeatureOptions() : ''}
			${this.buildAppearancePanel(this.buildCommonAppearanceOptions())}
			${this.buildInteractionsPanel(html`
				${actionsTabBar}${actionSelectors}
				${
					showKeyboardKey
						? this.buildSelector('Keyboard Key', 'keypress', {
								text: {},
							})
						: ''
				}
			`)}
		`;
	}

	buildSliderGuiEditor() {
		const actionsNoRepeat = Actions.concat();
		actionsNoRepeat.splice(Actions.indexOf('repeat'), 1);

		const context = this.getEntryContext(
			(this.activeEntry as IElementConfig) ?? ({} as IElementConfig),
		);
		const rangeMin = Number(
			this.renderTemplate(
				(this.activeEntry as IElementConfig)?.range?.[0] as number,
				context,
			),
		);
		const rangeMax = Number(
			this.renderTemplate(
				(this.activeEntry as IElementConfig)?.range?.[1] as number,
				context,
			),
		);
		const step = Number(
			this.renderTemplate(
				(this.activeEntry as IElementConfig)?.step as number,
				context,
			),
		);
		const unit = this.renderTemplate(
			(this.activeEntry as IElementConfig)?.unit_of_measurement as string,
			context,
		);

		return html`
			${this.buildMainFeatureOptions(html`
				${this.buildSelector(
					'Min',
					'range.0',
					{
						number: {
							max: rangeMax ?? undefined,
							step: step,
							mode: 'box',
							unit_of_measurement: unit,
						},
					},
					RANGE_MIN,
				)}
				${this.buildSelector(
					'Max',
					'range.1',
					{
						number: {
							min: rangeMin ?? undefined,
							step: step,
							mode: 'box',
							unit_of_measurement: unit,
						},
					},
					RANGE_MAX,
				)}
				${this.buildSelector(
					'Step',
					'step',
					{
						number: {
							min: 0,
							step:
								step ??
								Math.min(
									1,
									((rangeMax ?? RANGE_MAX) - (rangeMin ?? RANGE_MIN)) /
										STEP_COUNT,
								),
							mode: 'box',
							unit_of_measurement: unit,
						},
					},
					STEP,
				)}
				${this.buildSelector(
					'Update after action delay',
					'value_from_hass_delay',
					{
						number: {
							min: 0,
							step: 0,
							mode: 'box',
							unit_of_measurement: 'ms',
						},
					},
					UPDATE_AFTER_ACTION_DELAY,
				)}
			`)}
			${this.buildAppearancePanel(
				html`${this.buildCommonAppearanceOptions()}${this.buildSelector(
					'Vertical',
					'vertical',
					{
						boolean: {},
					},
					false,
				)}`,
			)}
			${this.buildInteractionsPanel(html`
				${this.buildActionOptions('Behavior', 'tap_action', {
					ui_action: {
						actions: actionsNoRepeat,
					},
				})}
			`)}
		`;
	}

	buildTouchpadGuiEditor() {
		this.ACTION_TABS = ['default', 'multi-touch'];
		if (this.directionTabIndex == 2) {
			this.ACTION_TABS.push('drag');
		}
		const actionsTabBar = this.buildTabBar(
			this.actionsTabIndex,
			this.handleActionsTabSelected,
			this.ACTION_TABS,
		);
		let actionSelectors: TemplateResult<1>;
		const actionsNoRepeat = Actions.concat();
		actionsNoRepeat.splice(Actions.indexOf('repeat'), 1);
		const defaultUiActions = {
			ui_action: {
				actions: actionsNoRepeat,
			},
		};
		switch (this.actionsTabIndex) {
			case 2:
				actionSelectors = html`
					${actionsTabBar}
					${this.buildAlertBox(
						'Enabling drag actions disables directional swipe actions.',
						'warning',
					)}
					${this.buildActionOptions(
						'Drag behavior',
						'drag_action',
						defaultUiActions,
					)}
					${this.buildActionOptions(
						'Multi-touch drag behavior',
						'multi_drag_action',
						defaultUiActions,
					)}
				`;
				break;
			case 1:
				actionSelectors = html`
					${actionsTabBar}
					${
						this.directionTabIndex == 2
							? this.buildSelector(
									'Swipe threshold',
									'touch_threshold',
									{
										number: {
											min: 0,
											step: 1,
											mode: 'box',
											unit_of_measurement: 'px',
										},
									},
									SWIPE_THRESHOLD,
								)
							: ''
					}
					${this.buildActionOptions(
						`Multi-touch ${
							this.directionTabIndex == 2 ? 'tap' : 'swipe'
						} behavior`,
						'multi_tap_action',
						defaultUiActions,
					)}
					${
						this.directionTabIndex == 2
							? this.buildActionOptions(
									'Multi-touch double tap behavior',
									'multi_double_tap_action',
									defaultUiActions,
								)
							: ''
					}
					${this.buildActionOptions(
						'Multi-touch hold behavior',
						'multi_hold_action',
						{
							ui_action: {
								actions: Actions,
							},
						},
					)}
				`;
				break;
			case 0:
			default:
				actionSelectors = html`
					${actionsTabBar}
					${
						this.directionTabIndex == 2
							? this.buildSelector(
									'Swipe threshold',
									'touch_threshold',
									{
										number: {
											min: 0,
											step: 1,
											mode: 'box',
											unit_of_measurement: 'px',
										},
									},
									SWIPE_THRESHOLD,
								)
							: ''
					}
					${this.buildActionOptions(
						`${this.directionTabIndex == 2 ? 'Tap' : 'Swipe'} behavior`,
						'tap_action',
						defaultUiActions,
					)}
					${
						this.directionTabIndex == 2
							? this.buildActionOptions(
									'Double tap behavior',
									'double_tap_action',
									defaultUiActions,
								)
							: ''
					}
					${this.buildActionOptions('Hold behavior', 'hold_action', {
						ui_action: {
							actions: Actions,
						},
					})}
				`;
				break;
		}

		const directionTabBar = this.buildTabBar(
			this.directionTabIndex,
			this.handleDirectionTabSelected,
			this.DIRECTION_TABS,
		);

		return html`
			${directionTabBar}
			${this.directionTabIndex == 2 ? this.buildMainFeatureOptions() : ''}
			${this.buildAppearancePanel(this.buildCommonAppearanceOptions())}
			${this.buildInteractionsPanel(actionSelectors)}
		`;
	}

	buildCirclepadGuiEditor() {
		const directionTabBar = this.buildTabBar(
			this.directionTabIndex,
			this.handleDirectionTabSelected,
			this.DIRECTION_TABS,
		);

		return html`${directionTabBar}
		${this.buildButtonGuiEditor(
			this.directionTabIndex == 2,
			this.directionTabIndex == 2,
			false,
		)} `;
	}

	buildIconGuiEditor() {
		return html`<div class="gui-editor">
			${this.buildAlertBox(
				html`Icons must be resized to 24x24px to display correctly. Use a tool
					like
					<a target="_blank" href="https://yqnn.github.io/svg-path-editor/"
						>this SVG path editor</a
					>
					to edit your icons. If correctly sized the icon will perfectly fit in
					the preview outline below.`,
				'info',
			)}
			${this.buildSelector('Name', 'name', {
				text: {},
			})}
			${this.buildSelector('SVG Path', 'path', {
				text: { multiline: true },
			})}
			<ha-svg-icon
				.path=${(this.activeEntry as IIconConfig).path}
				class="custom-icon-preview"
			></ha-svg-icon>
		</div>`;
	}

	buildEntryGuiEditor() {
		let entryGuiEditor: TemplateResult<1>;
		switch (this.baseTabIndex) {
			case 3:
				entryGuiEditor = this.buildIconGuiEditor();
				break;
			case 2:
			default:
				switch (this.config.custom_actions?.[this.entryIndex]?.type) {
					case 'slider':
						entryGuiEditor = this.buildSliderGuiEditor();
						break;
					case 'touchpad':
						entryGuiEditor = this.buildTouchpadGuiEditor();
						break;
					case 'circlepad':
						entryGuiEditor = this.buildCirclepadGuiEditor();
						break;
					case 'button':
					default:
						entryGuiEditor = this.buildButtonGuiEditor();
						break;
				}
				break;
		}

		return html`<div class="gui-editor">${entryGuiEditor}</div>`;
	}

	buildEntryEditor() {
		let editor: TemplateResult<1>;
		if (this.guiMode) {
			editor = this.buildEntryGuiEditor();
		} else {
			editor = this.buildSelector('', 'this', { object: {} });
		}

		return html`${this.buildEntryHeader()}
			<div class="wrapper">${editor}</div> `;
	}

	handleSearchQuery(e: Event) {
		this.searchQuery = e.detail?.value ?? '';
	}

	buildLayoutEditor() {
		const customActionNames = Array.from(
			new Set([
				...(this.config.custom_actions?.map((entry) => entry.name) ?? []),
				...(this.customActionsFromFile?.map((entry) => entry.name) ?? []),
			]),
		).filter((name) => !this.searchQuery || name.includes(this.searchQuery));
		const customActions = customActionNames.map(
			(name) =>
				this.config.custom_actions?.find((entry) => entry.name == name) ??
				this.customActionsFromFile?.find((entry) => entry.name == name) ??
				({ name: '' } as IElementConfig),
		);

		const defaultKeysList = this.DEFAULT_KEYS.map((entry) => {
			if (
				customActionNames.includes(entry.name) ||
				!entry.name.includes(this.searchQuery)
			) {
				return '';
			}

			const context = this.getEntryContext(entry as IElementConfig);
			const iconElement = this.buildIconElement(entry, context);
			return html`<li
				class="action-list-item"
				draggable="true"
				@dragstart=${this.handleLayoutActionListItemDragStart}
			>
				${iconElement} ${entry.name}
			</li>`;
		});

		const defaultSourcesList = this.DEFAULT_SOURCES.length
			? this.DEFAULT_SOURCES.sort((a, b) => (a.name < b.name ? -1 : 1)).map(
					(entry) => {
						if (
							customActionNames.includes(entry.name) ||
							!entry.name.includes(this.searchQuery)
						) {
							return '';
						}

						const context = this.getEntryContext(entry as IElementConfig);
						const iconElement = this.buildIconElement(entry, context);
						return html`<li
							class="action-list-item"
							draggable="true"
							@dragstart=${this.handleLayoutActionListItemDragStart}
						>
							${iconElement} ${entry.name}
						</li>`;
					},
				)
			: '';

		return html`<div class="gui-editor">
			${this.buildSelector('', 'rows', { object: {} })}
			<ha-selector
				.hass=${this.hass}
				.selector=${{ text: {} }}
				.value=${this.searchQuery}
				.placeholder="${'Search remote elements'}"
				.required=${false}
				@value-changed=${this.handleSearchQuery}
			></ha-selector>
			<div class="actions-list-container">
				${
					customActions?.length
						? html`<div
									class="action-list-container custom-action-list-container"
								>
									<div class="title-header">Custom Elements</div>
									<ul class="action-list two-column-action-list">
										${customActions.map((entry) => {
											const context = this.getEntryContext(
												entry as IElementConfig,
											);
											const iconElement = this.buildIconElement(entry, context);
											return html`<li
												class="action-list-item"
												draggable="true"
												@dragstart=${this.handleLayoutActionListItemDragStart}
											>
												${iconElement} ${entry.name}
											</li>`;
										})}
									</ul>
								</div>
								<div><hr /></div>`
						: ''
				}
				<div class="default-action-lists-container">
					${
						this.DEFAULT_KEYS.length
							? html`<div class="wrapper">
									<div class="title-header">Default Keys</div>
									<div class="action-list-container">
										<ul
											class="action-list ${
												defaultSourcesList.length
													? ''
													: 'two-column-action-list'
											}"
										>
											${defaultKeysList}
										</ul>
									</div>
								</div>`
							: ''
					}
					${
						defaultSourcesList.length
							? html`<div class="wrapper">
									<div class="title-header">Default Sources</div>
									<div class="action-list-container">
										<ul class="action-list">
											${defaultSourcesList}
										</ul>
									</div>
								</div>`
							: ''
					}
				</div>
			</div>
		</div>`;
	}

	buildGeneralEditor(platform: Platform) {
		return html`
			<div class="gui-editor">
				<div class="wrapper">
					<div class="title-header">Media Platform and Entity IDs</div>
					<div class="form">
						${this.buildSelector(
							'Platform',
							'platform',
							{
								select: {
									mode: 'dropdown',
									options: Platforms,
									reorder: false,
								},
							},
							'Android TV',
						)}
						${this.buildSelector('Config Entry', 'config_entry_id', {
							config_entry: {},
						})}
						${
							PlatformConfig[platform].remote_id
								? this.buildSelector('Remote ID', 'remote_id', {
										entity: {
											filter: {
												domain: 'remote',
											},
										},
									})
								: ''
						}
						${
							PlatformConfig[platform].media_player_id
								? this.buildSelector('Media Player ID', 'media_player_id', {
										entity: {
											filter: {
												domain: 'media_player',
											},
										},
									})
								: ''
						}
						${
							PlatformConfig[platform].adb
								? this.buildSelector('Keyboard ID', 'keyboard_id', {
										entity: {
											filter: {
												domain: ['remote', 'media_player'],
											},
										},
									})
								: ''
						}
						${
							PlatformConfig[platform].device
								? this.buildSelector('Remote/Device Name', 'device', {
										text: {},
									})
								: ''
						}
						${
							PlatformConfig[platform].mac
								? this.buildSelector('MAC Address', 'mac', {
										text: {},
									})
								: ''
						}
					</div>
				</div>
				<div class="wrapper">
					<div class="title-header">Action Timings</div>
					<div class="form">
						${this.buildSelector(
							'Hold time',
							'hold_time',
							{
								number: {
									min: 0,
									step: 0,
									mode: 'box',
									unit_of_measurement: 'ms',
								},
							},
							HOLD_TIME,
						)}
						${this.buildSelector(
							'Repeat delay',
							'repeat_delay',
							{
								number: {
									min: 0,
									step: 0,
									mode: 'box',
									unit_of_measurement: 'ms',
								},
							},
							REPEAT_DELAY,
						)}
						${this.buildSelector(
							'Double tap window',
							'double_tap_window',
							{
								number: {
									min: 0,
									step: 0,
									mode: 'box',
									unit_of_measurement: 'ms',
								},
							},
							DOUBLE_TAP_WINDOW,
						)}
						${this.buildSelector('Drag sensitivity', 'touch_threshold', {
							number: {
								min: 0,
								step: 0.1,
								mode: 'box',
								unit_of_measurement: 'px',
							},
						})}
					</div>
				</div>
				<div class="wrapper">
					<div class="title-header">Miscellaneous</div>
					${this.buildSelector('CSS Styles', 'styles', {
						template: { preview: false },
					})}
					${this.buildSelector(
						'Haptics',
						'haptics',
						{
							boolean: {},
						},
						HAPTICS,
					)}
					<div class="selector-margin">
						${this.buildSelector('Title', 'title', {
							text: {},
						})}
					</div>
					<div class="selector-margin">
						${this.buildSelector(
							'Custom Elements File',
							'custom_actions_file',
							{ text: {} },
						)}
					</div>
				</div>
			</div>
		`;
	}

	buildErrorPanel() {
		return html`
			${
				this.errors && this.errors.length > 0
					? html`<div class="error">
							${this.hass.localize('ui.errors.config.error_detected')}:
							<br />
							<ul>
								${this.errors!.map((error) => html`<li>${error}</li>`)}
							</ul>
						</div>`
					: ''
			}
		`;
	}

	buildAlertBox(
		title:
			| string
			| TemplateResult = "Set the action below, and then use the code editor to set a data field to the feature's new value using a template like '{{ value | float }}'.",
		type: 'info' | 'warning' | 'error' | 'success' = 'info',
	) {
		return html`<ha-alert
			.title="${title as string}"
			.alertType="${type}"
		></ha-alert>`;
	}

	buildPeopleList() {
		if (!this.people.length) {
			const peopleEntities = Object.keys(this.hass.states).filter((entity) =>
				entity.startsWith('person.'),
			);
			for (const person of peopleEntities) {
				this.people.push({
					value: this.hass.states[person].attributes.user_id,
					label:
						this.hass.states[person].attributes.friendly_name ??
						this.hass.states[person].attributes.id ??
						person,
				});
			}
		}
	}

	fetchCustomActionsFromFile(filename?: string) {
		if (!this.customActionsFromFile && filename) {
			filename = `${filename.startsWith('/') ? '' : '/'}${filename}`;
			try {
				const extension = filename.split('.').pop()?.toLowerCase();
				this.hass
					.fetchWithAuth(filename)
					.then((r1) => (extension == 'json' ? r1.json() : r1.text()))
					.then((r2) => {
						const json = extension == 'json' ? r2 : load(r2);
						if (Array.isArray(json)) {
							this.customActionsFromFile = json;
							this.requestUpdate();
						} else {
							throw TypeError(json);
						}
					});
			} catch (e) {
				console.error(
					`File ${filename} is not a valid JSON or YAML array\n${e}`,
				);
				this.customActionsFromFile = [];
			}
		}
	}

	render() {
		if (!this.hass || !this.config) {
			return html``;
		}

		const context = {
			config: {
				...this.config,
				entity: this.renderTemplate(
					this.config.remote_id ??
						this.config.media_player_id ??
						this.config.keyboard_id ??
						'',
					{},
				),
				attribute: 'state',
			},
		};

		this.buildPeopleList();
		this.fetchCustomActionsFromFile(
			this.renderTemplate(this.config.custom_actions_file ?? '', {}) as string,
		);

		const platform = this.renderTemplate(
			this.config.platform ?? 'Android TV',
			context,
		) as Platform;
		if (this.PLATFORM != platform) {
			this.PLATFORM = platform;
			[this.DEFAULT_KEYS, this.DEFAULT_SOURCES] = getDefaultActions(platform);
		}

		const baseTabBar = this.buildTabBar(
			this.baseTabIndex,
			this.handleBaseTabSelected,
			this.BASE_TABS,
		);

		let editor: TemplateResult<1>;
		switch (this.baseTabIndex) {
			case 3:
			case 2:
				if (this.entryIndex > -1 && this.activeEntry) {
					editor = html`${this.buildEntryEditor()}`;
				} else {
					editor = html`<div class="gui-editor">
						${this.buildEntryList()}
					</div> `;
				}
				break;
			case 1:
				editor = this.buildLayoutEditor();
				break;
			case 0:
			default:
				editor = this.buildGeneralEditor(platform);
				break;
		}

		return html`${baseTabBar}${editor}${this.buildErrorPanel()}`;
	}

	renderTemplate(str: string | number | boolean, context: object) {
		if (!hasTemplate(str)) {
			return str;
		}

		context = {
			render: (str2: string) => this.renderTemplate(str2, context),
			...context,
		};

		try {
			return renderTemplate(this.hass, str as string, context, false);
		} catch (e) {
			console.error(e);
			return '';
		}
	}

	getEntryContext(entry?: IElementConfig) {
		const context = {
			value: 0,
			hold_secs: 0,
			unit: '',
			config: {
				...entry,
				entity: '',
				attribute: '',
				card: this.config,
			},
		};
		context.config.attribute = this.renderTemplate(
			entry?.value_attribute ?? 'state',
			context,
		) as string;
		context.config.entity = this.renderTemplate(
			entry?.entity_id ??
				(Array.isArray(entry?.tap_action?.target?.entity_id)
					? entry?.tap_action?.target?.entity_id?.[0]
					: (entry?.tap_action?.target?.entity_id as string)) ??
				this.config.remote_id ??
				this.config.media_player_id ??
				this.config.keyboard_id,
			context,
		) as string;
		const unit = this.renderTemplate(
			entry?.unit_of_measurement as string,
			context,
		) as string;
		context.unit = unit;
		const value = this.getFeatureValue(
			context.config.entity,
			context.config.attribute,
		);
		context.value = value;
		return context;
	}

	getFeatureValue(entityId: string, valueAttribute: string) {
		if (!this.hass.states[entityId]) {
			return '';
		} else if (valueAttribute == 'state' || !valueAttribute) {
			return this.hass.states[entityId].state;
		} else {
			let value;
			const indexMatch = valueAttribute.match(/\[\d+\]$/);
			if (indexMatch) {
				const index = parseInt(indexMatch[0].replace(/\[|\]/g, ''));
				valueAttribute = valueAttribute.replace(indexMatch[0], '');
				value = this.hass.states[entityId].attributes[valueAttribute];
				if (value && Array.isArray(value) && value.length) {
					return value[index];
				} else {
					return undefined;
				}
			} else {
				value = this.hass.states[entityId].attributes[valueAttribute];
			}
			if (value != undefined || valueAttribute == 'elapsed') {
				switch (valueAttribute) {
					case 'brightness':
						return Math.round((100 * parseInt((value as string) ?? 0)) / 255);
					case 'elapsed':
						if (entityId.startsWith('timer.')) {
							const durationHMS =
								this.hass.states[entityId].attributes.duration.split(':');
							const durationSeconds =
								parseInt(durationHMS[0]) * 3600 +
								parseInt(durationHMS[1]) * 60 +
								parseInt(durationHMS[2]);
							if (this.hass.states[entityId].state == 'idle') {
								return 0;
							} else if (this.hass.states[entityId].state == 'active') {
								const endSeconds = Date.parse(
									this.hass.states[entityId].attributes.finishes_at,
								);
								const remainingSeconds = (endSeconds - Date.now()) / 1000;
								const value = Math.floor(durationSeconds - remainingSeconds);
								return Math.min(value, durationSeconds);
							} else {
								const remainingHMS =
									this.hass.states[entityId].attributes.remaining.split(':');
								const remainingSeconds =
									parseInt(remainingHMS[0]) * 3600 +
									parseInt(remainingHMS[1]) * 60 +
									parseInt(remainingHMS[2]);
								return Math.floor(durationSeconds - remainingSeconds);
							}
						}
					// falls through
					default:
						return value;
				}
			}
			return value;
		}
	}

	autofillDefaultFields(
		entry: IElementConfig,
		parentName?: string,
		childName?: string,
	) {
		this.yamlCache = {};
		const context = this.getEntryContext(entry);
		const entryName = this.renderTemplate(entry.name, context) as string;
		const allActions = [
			...(this.customActionsFromFile ?? []),
			...this.DEFAULT_KEYS,
			...this.DEFAULT_SOURCES,
		];
		const defaultActions = allActions.find(
			(elementConfig) => elementConfig.name == (parentName ?? entryName),
		);
		if (!defaultActions) {
			return entry;
		}

		// Entity ID
		if (entry.type == 'slider') {
			entry.entity_id ??= this.config.media_player_id;
		} else {
			entry.entity_id ??=
				this.config.remote_id ??
				this.config.media_player_id ??
				this.config.keyboard_id;
		}

		// Copy custom action onto default action
		if (parentName && childName) {
			const parentActions =
				structuredClone(
					allActions.find(
						(defaultActions) => defaultActions.name == parentName,
					),
				) ?? ({} as IElementConfig);
			const defaultActions = parentActions[childName as DirectionAction];
			entry = {
				...defaultActions,
				...entry,
			};
		} else {
			const actions =
				structuredClone(
					[
						...(this.customActionsFromFile ?? []),
						...this.DEFAULT_KEYS,
						...this.DEFAULT_SOURCES,
					].find(
						(defaultActions) =>
							defaultActions.name == this.renderTemplate(entry.name, context),
					),
				) ?? ({} as IElementConfig);
			entry = {
				...actions,
				...entry,
				icon: entry.icon || actions.icon,
				value_attribute: entry.value_attribute ?? actions.value_attribute,
			};
		}

		// Autofill targets
		entry = autofillActionTargets(entry);

		// Copy direction actions
		for (const direction of DirectionActions) {
			if (entry[direction]) {
				entry[direction] = this.autofillDefaultFields(
					entry[direction] as IElementConfig,
					entryName,
					direction,
				);
			}
		}
		return entry;
	}

	static get styles() {
		return css`
			:host {
				display: flex;
				flex-direction: column;
				-webkit-tap-highlight-color: transparent;
				-webkit-tap-highlight-color: rgba(0, 0, 0, 0);

				--ha-input-padding-bottom: 0px;
			}
			.content {
				padding: 12px;
				display: inline-flex;
				flex-direction: column;
				gap: 24px;
				box-sizing: border-box;
				width: 100%;
			}
			.action-options {
				display: inline-flex;
				flex-direction: column;
				gap: 8px;
				box-sizing: border-box;
				width: 100%;
			}
			ha-tab-group {
				text-transform: capitalize;
			}
			ha-tab-group-tab {
				flex: 1;
			}
			ha-tab-group-tab::part(base) {
				width: 100%;
				justify-content: center;
			}

			ha-expansion-panel {
				display: block;
				border-radius: 6px;
				border: solid 1px var(--outline-color);
				--ha-card-border-radius: 6px;
				--expansion-panel-content-padding: 0;
			}
			.add-list-item {
				margin-top: 8px;
			}
			ha-button {
				width: fit-content;
				--mdc-icon-size: 24px;
			}
			ha-button::part(label) {
				text-transform: capitalize;
			}
			ha-dropdown-item {
				text-transform: capitalize;
			}

			.features {
				max-height: 480px;
				overflow: auto;
				overflow-y: scroll;
			}
			.feature-list-item {
				display: flex;
				align-items: center;
				pointer-events: none;
			}
			.handle {
				display: flex;
				align-items: center;
				cursor: move;
				cursor: grab;
				padding-right: 8px;
				padding-inline-end: 8px;
				padding-inline-start: initial;
				direction: var(--direction);
				pointer-events: all;
			}
			.feature-list-item-content {
				height: 60px;
				font-size: 16px;
				display: flex;
				align-items: center;
				justify-content: flex-start;
				flex-grow: 1;
				gap: 8px;
				overflow: hidden;
			}
			.primary:first-letter {
				text-transform: capitalize;
			}
			.feature-list-item-label {
				display: flex;
				flex-direction: column;
			}
			.secondary {
				font-size: 12px;
				color: var(--secondary-text-color);
			}

			.copy-icon,
			.edit-icon,
			.remove-icon {
				color: var(--secondary-text-color);
				pointer-events: all;
				--mdc-icon-button-size: 36px;
			}

			.header {
				display: inline-flex;
				justify-content: space-between;
				align-items: center;
			}
			.header-icon {
				color: var(--mdc-dialog-content-ink-color, rgba(0, 0, 0, 0.6));
			}
			.back-title {
				display: flex;
				align-items: center;
				font-size: 18px;
			}

			.wrapper {
				width: 100%;
			}
			.gui-editor {
				display: inline-flex;
				flex-direction: column;
				gap: 12px;
				padding: 8px 0px;
				width: 100%;
			}
			.yaml-editor {
				display: inline-flex;
				flex-direction: column;
				padding: 8px 0px;
				width: 100%;
			}
			ha-code-editor {
				--code-mirror-max-height: calc(100vh - 245px);
			}
			.actions-list-container {
				background: var(
					--code-editor-background-color,
					var(--mdc-text-field-fill-color, whitesmoke)
				);
				padding: 4px;
				border-radius: 4px;
			}
			.default-action-lists-container {
				display: flex;
				flex-direction: row;
			}
			.action-list-container {
				max-height: 285px;
				overflow: scroll;
				scrollbar-width: thin;
				overflow-x: hidden;
			}
			.custom-action-list-container {
				max-height: 200px;
			}
			.action-list {
				columns: 1;
				-webkit-columns: 1;
				-moz-columns: 1;
				margin-top: 4px;
				padding-left: 4px;
			}
			.two-column-action-list {
				columns: 2;
				-webkit-columns: 2;
				-moz-columns: 2;
			}
			.action-list-item::marker {
				content: '';
			}
			.action-list-item {
				display: flex;
				flex-direction: row;
				align-items: center;
				gap: 4px;
				padding: 2px 0;
			}
			.action-list-item-label {
				width: 100%;
				background: none;
				border: none;
				outline: none;
				font-family: monospace;
				font-size: 14px;
			}
			.error,
			.info {
				word-break: break-word;
				margin-top: 8px;
			}
			.error {
				color: var(--error-color);
			}
			.error ul {
				margin: 4px 0;
			}
			.warning li,
			.error li {
				white-space: pre-wrap;
			}

			.title-header {
				font-size: 20px;
				font-weight: 500;
			}
			.panel-header {
				display: inline-flex;
				align-items: center;
				gap: 4px;
			}
			.style-header {
				font-size: var(--mdc-typography-body1-font-size, 1rem);
				font-weight: 500;
				padding: 8px;
			}

			.form {
				display: grid;
				grid-template-columns: repeat(
					var(--form-grid-column-count, auto-fit),
					minmax(var(--form-grid-min-width, 200px), 1fr)
				);
				gap: 24px 8px;
				align-items: end;
				padding: 8px 0;
			}
			.actions-form {
				display: grid;
				grid-template-columns: repeat(
					var(--form-grid-column-count, auto-fit),
					minmax(var(--form-grid-min-width, 200px), 1fr)
				);
				gap: 12px;
				align-items: end;
			}
			.selector-margin {
				margin: 8px 0;
			}
			.custom-icon-picked {
				position: absolute;
				padding: 16px;
				pointer-events: none;
			}
			.custom-icon-preview {
				align-self: center;
				outline: 1px dashed var(--primary-color);
				--mdc-icon-size: 50%;
			}
			mwc-tab-bar {
				--mdc-tab-horizontal-padding: 16px;
			}
		`;
	}
}
