import type { EtatFormation } from '../domain/types';
import { creerDonneesDemo } from './demoData';
import { estEtatFormationValide } from './validation';

const CLE_STOCKAGE = 'emarge:etat-formation:v1';

export function chargerEtat(): EtatFormation {
  try {
    const brut = window.localStorage.getItem(CLE_STOCKAGE);
    if (!brut) return creerDonneesDemo();
    const parsed: unknown = JSON.parse(brut);
    if (estEtatFormationValide(parsed)) {
      return parsed;
    }
    return creerDonneesDemo();
  } catch {
    return creerDonneesDemo();
  }
}

export function sauvegarderEtat(etat: EtatFormation): void {
  try {
    window.localStorage.setItem(CLE_STOCKAGE, JSON.stringify(etat));
  } catch {
    // Stockage plein ou bloqué en navigation privée : on ne plante pas l'interface.
  }
}
