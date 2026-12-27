interface RegistryEntry {
	created_at: number;
	modified_at: number;
}

type EntityCategory = 'config' | 'diagnostic';

export interface EntityRegistryEntry extends RegistryEntry {
	id: string;
	entity_id: string;
	name?: string;
	icon?: string;
	platform: string;
	config_entry_id?: string;
	config_subentry_id?: string;
	device_id?: string;
	area_id?: string;
	labels: string[];
	disabled_by?: 'user' | 'device' | 'integration' | 'config_entry';
	hidden_by: Exclude<EntityRegistryEntry['disabled_by'], 'config_entry'>;
	entity_category?: EntityCategory;
	has_entity_name: boolean;
	original_name?: string;
	unique_id: string;
	translation_key?: string;
	// options?: EntityRegistryOptions;
	categories: Record<string, string>;
}
