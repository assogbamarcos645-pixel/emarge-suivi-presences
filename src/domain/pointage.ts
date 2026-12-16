import type { EtatFormation, Pointage, StatutPresence } from './types';

const MAX_LONGUEUR_MOTIF = 160;

export interface CompteurSeance {
  presents: number;
  retards: number;
  absents: number;
  nonPointes: number;
}

export function definirPointage(
  etat: EtatFormation,
  seanceId: string,
  apprenantId: string,
  statut: StatutPresence,
  motif?: string
): EtatFormation {
  const seanceExiste = etat.seances.some((s) => s.id === seanceId);
  const apprenantExiste = etat.apprenants.some((a) => a.id === apprenantId);
  if (!seanceExiste || !apprenantExiste) {
    return etat;
  }

  const motifNettoye = motif?.trim().slice(0, MAX_LONGUEUR_MOTIF);
  const nouveau: Pointage = motifNettoye
    ? { seanceId, apprenantId, statut, motif: motifNettoye }
    : { seanceId, apprenantId, statut };

  const autres = etat.pointages.filter(
    (p) => !(p.seanceId === seanceId && p.apprenantId === apprenantId)
  );

  return {
    ...etat,
    pointages: [...autres, nouveau],
  };
}

export function toutMarquerPresent(etat: EtatFormation, seanceId: string): EtatFormation {
  if (!etat.seances.some((s) => s.id === seanceId)) {
    return etat;
  }

  const actifsIds = new Set(etat.apprenants.filter((a) => a.actif).map((a) => a.id));
  const conserves = etat.pointages.filter(
    (p) => !(p.seanceId === seanceId && actifsIds.has(p.apprenantId))
  );
  const ajouts: Pointage[] = Array.from(actifsIds).map((apprenantId) => ({
    seanceId,
    apprenantId,
    statut: 'present',
  }));

  return {
    ...etat,
    pointages: [...conserves, ...ajouts],
  };
}

export function trouverPointage(
  etat: EtatFormation,
  seanceId: string,
  apprenantId: string
): Pointage | undefined {
  return etat.pointages.find(
    (p) => p.seanceId === seanceId && p.apprenantId === apprenantId
  );
}

export function compterStatutsSeance(etat: EtatFormation, seanceId: string): CompteurSeance {
  const actifs = etat.apprenants.filter((a) => a.actif);
  let presents = 0;
  let retards = 0;
  let absents = 0;
  let nonPointes = 0;

  for (const apr of actifs) {
    const p = trouverPointage(etat, seanceId, apr.id);
    if (!p) {
      nonPointes += 1;
    } else if (p.statut === 'present') {
      presents += 1;
    } else if (p.statut === 'retard') {
      retards += 1;
    } else {
      absents += 1;
    }
  }

  return { presents, retards, absents, nonPointes };
}
