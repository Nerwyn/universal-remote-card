import { CardHelpers } from '../interfaces/CardHelpers';
import { HomeAssistant } from '../interfaces/HomeAssistant';
import { IConfig } from '../interfaces/IConfig';

export {};

declare global {
	interface Window {
		customCards: CustomCard[];
		loadCardHelpers: () => Promise<CardHelpers>;
	}

	interface CustomCard {
		type: string;
		name: string;
		description: string;
		preview?: boolean;
		documentationURL?: string;
		getEntitySuggestion?: (
			hass: HomeAssistant,
			entityId: string,
		) => { config: IConfig } | null;
	}
	interface Event {
		// eslint-disable-next-line
		detail?: any;
	}
}
