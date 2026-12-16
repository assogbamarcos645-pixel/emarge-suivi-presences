import type { EtatFormation, StatutPresence } from './types';

export interface StatApprenant {
  apprenantId: string;
  nomComplet: string;
  actif: boolean;
  presents: number;
  retards: number;
  absents: number;
  taux: number | null;
  enAlerte: boolean;
}

export interface StatSeance {
  seanceId: string;
  date: string;
  titre: string;
  presents: number;
  retards: number;
  absents: number;
  taux: number | null;
}

export interface SyntheseAssiduite {
  tauxGlobal: number | null;
  seancesPointees: number;
  nbAlertes: number;
  parApprenant: StatApprenant[];
  parSeance: StatSeance[];
}

const SEUIL_ALERTE = 80;
const PREFIXES_INJECTION_CSV = /^[=+\-@\t\r]/;

function calculerPourcentage(presents: number, retards: number, absents: number): number | null {
  const total = presents + retards + absents;
  if (total === 0) return null;
  return Math.round(((presents + retards) / total) * 100);
}

export function calculerSyntheseAssiduite(etat: EtatFormation): SyntheseAssiduite {
  let globalPresents = 0;
  let globalRetards = 0;
  let globalAbsents = 0;

  for (const p of etat.pointages) {
    if (p.statut === 'present') globalPresents += 1;
    else if (p.statut === 'retard') globalRetards += 1;
    else globalAbsents += 1;
  }

  const parApprenant: StatApprenant[] = etat.apprenants.map((apr) => {
    let presents = 0;
    let retards = 0;
    let absents = 0;

    for (const p of etat.pointages) {
      if (p.apprenantId !== apr.id) continue;
      if (p.statut === 'present') presents += 1;
      else if (p.statut === 'retard') retards += 1;
      else absents += 1;
    }

    const taux = calculerPourcentage(presents, retards, absents);
    return {
      apprenantId: apr.id,
      nomComplet: apr.nomComplet,
      actif: apr.actif,
      presents,
      retards,
      absents,
      taux,
      enAlerte: taux !== null && taux < SEUIL_ALERTE,
    };
  });

  const parSeance: StatSeance[] = etat.seances.map((seance) => {
    let presents = 0;
    let retards = 0;
    let absents = 0;

    for (const p of etat.pointages) {
      if (p.seanceId !== seance.id) continue;
      if (p.statut === 'present') presents += 1;
      else if (p.statut === 'retard') retards += 1;
      else absents += 1;
    }

    return {
      seanceId: seance.id,
      date: seance.date,
      titre: seance.titre,
      presents,
      retards,
      absents,
      taux: calculerPourcentage(presents, retards, absents),
    };
  });

  const seancesPointees = parSeance.filter((s) => s.taux !== null).length;
  const nbAlertes = parApprenant.filter((a) => a.enAlerte).length;

  return {
    tauxGlobal: calculerPourcentage(globalPresents, globalRetards, globalAbsents),
    seancesPointees,
    nbAlertes,
    parApprenant,
    parSeance,
  };
}

function echapperCelluleCsv(valeur: string): string {
  const neutralise = PREFIXES_INJECTION_CSV.test(valeur) ? `'${valeur}` : valeur;
  if (/[;"\r\n]/.test(neutralise)) {
    return `"${neutralise.replace(/"/g, '""')}"`;
  }
  return neutralise;
}

function libelleStatut(statut: StatutPresence): string {
  if (statut === 'present') return 'Présent';
  if (statut === 'retard') return 'Retard';
  return 'Absent';
}

export function genererCsvEmargement(etat: EtatFormation): string {
  const seancesMap = new Map(etat.seances.map((s) => [s.id, s]));
  const apprenantsMap = new Map(etat.apprenants.map((a) => [a.id, a]));

  const lignesTriees = etat.pointages
    .map((p) => {
      const seance = seancesMap.get(p.seanceId);
      const apprenant = apprenantsMap.get(p.apprenantId);
      if (!seance || !apprenant) return null;
      return {
        date: seance.date,
        seanceTitre: seance.titre,
        apprenantNom: apprenant.nomComplet,
        email: apprenant.email,
        statut: libelleStatut(p.statut),
        motif: p.motif ?? '',
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .sort((a, b) =>
      a.date.localeCompare(b.date) || a.apprenantNom.localeCompare(b.apprenantNom, 'fr')
    );

  const entete = 'Date;Seance;Apprenant;Email;Statut;Motif';
  const corps = lignesTriees.map((l) =>
    [l.date, l.seanceTitre, l.apprenantNom, l.email, l.statut, l.motif]
      .map(echapperCelluleCsv)
      .join(';')
  );

  return `\uFEFF${[entete, ...corps].join('\r\n')}`;
}
