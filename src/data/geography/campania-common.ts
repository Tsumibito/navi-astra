import type { Port } from './italian-port-format';

type Source = Port['references'][number];
export const campaniaPorts: Source = ['Regione Campania · Infrastrutture portuali', 'https://servizi-digitali.regione.campania.it/InfrastrutturePortuali'];
export const campanella: Source = ['Area Marina Protetta Punta Campanella', 'https://www.puntacampanella.org/'];
export const cilentoPark: Source = ['Parco Nazionale del Cilento · Aree marine protette', 'https://www.cilentoediano.it/'];
export const ferries: Source = ['Travelmar · Amalfi Coast ferries', 'https://www.travelmar.it/en/'];
export const railway: Source = ['Trenitalia', 'https://www.trenitalia.com/en.html'];
export const eav: Source = ['EAV · Train services','https://www.eavsrl.it/'];
