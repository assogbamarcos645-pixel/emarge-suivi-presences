import type { EtatFormation, StatutPresence } from '../domain/types';

const STATUTS_VALIDES = new Set<StatutPresence>(['present', 'retard', 'absent']);
const DATE_ISO_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function estObjet(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

/**
 * Valide qu'un objet désérialisé depuis localStorage respecte le contrat EtatFormation v1.
 * Écrit dans la zone humaine : toute donnée corrompue est rejetée proprement.
 */
export function estEtatFormationValide(data: unknown): data is EtatFormation {
  if (!estObjet(data)) return false;
  if (data.version !== 1) return false;
  if (typeof data.nomFormation !== 'string' || data.nomFormation.trim().length === 0) {
    return false;
  }
  if (!Array.isArray(data.apprenants) || !Array.isArray(data.seances) || !Array.isArray(data.pointages)) {
    return false;
  }

  for (const a of data.apprenants) {
    if (!estObjet(a)) return false;
    if (typeof a.id !== 'string' || typeof a.nomComplet !== 'string' || typeof a.email !== 'string' || typeof a.actif !== 'boolean') {
      return false;
    }
  }

  for (const s of data.seances) {
    if (!estObjet(s)) return false;
    if (typeof s.id !== 'string' || typeof s.titre !== 'string' || typeof s.date !== 'string' || !DATE_ISO_REGEX.test(s.date)) {
      return false;
    }
  }

  for (const p of data.pointages) {
    if (!estObjet(p)) return false;
    if (typeof p.seanceId !== 'string' || typeof p.apprenantId !== 'string') return false;
    if (typeof p.statut !== 'string' || !STATUTS_VALIDES.has(p.statut as StatutPresence)) return false;
    if (p.motif !== undefined && typeof p.motif !== 'string') return false;
  }

  return true;
}
