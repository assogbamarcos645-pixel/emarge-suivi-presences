export type StatutPresence = 'present' | 'retard' | 'absent';

export interface Apprenant {
  id: string;
  nomComplet: string;
  email: string;
  actif: boolean;
}

export interface Seance {
  id: string;
  date: string; // YYYY-MM-DD
  titre: string;
}

export interface Pointage {
  seanceId: string;
  apprenantId: string;
  statut: StatutPresence;
  motif?: string;
}

export interface EtatFormation {
  version: 1;
  nomFormation: string;
  apprenants: Apprenant[];
  seances: Seance[];
  pointages: Pointage[];
}
