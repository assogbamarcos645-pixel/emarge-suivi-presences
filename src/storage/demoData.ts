import type { EtatFormation } from '../domain/types';

export function creerDonneesDemo(): EtatFormation {
  return {
    version: 1,
    nomFormation: 'Cohorte Cycle Skills — Abomey-Calavi',
    apprenants: [
      { id: 'apr-1', nomComplet: 'Amina Koudossou', email: 'amina.k@exemple.bj', actif: true },
      { id: 'apr-2', nomComplet: 'Brice Houngbédji', email: 'brice.h@exemple.bj', actif: true },
      { id: 'apr-3', nomComplet: 'Clarisse Agossou', email: 'clarisse.a@exemple.bj', actif: true },
      { id: 'apr-4', nomComplet: 'David Tossou', email: 'david.t@exemple.bj', actif: true },
      { id: 'apr-5', nomComplet: 'Estelle Dossou', email: 'estelle.d@exemple.bj', actif: true },
      { id: 'apr-6', nomComplet: 'Franck Mensah', email: 'franck.m@exemple.bj', actif: true },
    ],
    seances: [
      { id: 'sea-1', date: '2026-12-07', titre: 'Séance 1 — Contexte et cadrage produit' },
      { id: 'sea-2', date: '2026-12-10', titre: 'Séance 2 — Audit et création de skills' },
      { id: 'sea-3', date: '2026-12-14', titre: 'Séance 3 — Boucle de livraison et tests' },
    ],
    pointages: [
      // Séance 1 : 5 présents, 1 retard
      { seanceId: 'sea-1', apprenantId: 'apr-1', statut: 'present' },
      { seanceId: 'sea-1', apprenantId: 'apr-2', statut: 'present' },
      { seanceId: 'sea-1', apprenantId: 'apr-3', statut: 'retard', motif: 'Embouteillage pont' },
      { seanceId: 'sea-1', apprenantId: 'apr-4', statut: 'present' },
      { seanceId: 'sea-1', apprenantId: 'apr-5', statut: 'present' },
      { seanceId: 'sea-1', apprenantId: 'apr-6', statut: 'present' },
      // Séance 2 : 4 présents, 2 absents
      { seanceId: 'sea-2', apprenantId: 'apr-1', statut: 'present' },
      { seanceId: 'sea-2', apprenantId: 'apr-2', statut: 'absent', motif: 'Rendez-vous médical' },
      { seanceId: 'sea-2', apprenantId: 'apr-3', statut: 'present' },
      { seanceId: 'sea-2', apprenantId: 'apr-4', statut: 'absent' },
      { seanceId: 'sea-2', apprenantId: 'apr-5', statut: 'present' },
      { seanceId: 'sea-2', apprenantId: 'apr-6', statut: 'present' },
      // Séance 3 : David absent une 2e fois -> déclenche l'alerte < 80 %
      { seanceId: 'sea-3', apprenantId: 'apr-1', statut: 'present' },
      { seanceId: 'sea-3', apprenantId: 'apr-2', statut: 'present' },
      { seanceId: 'sea-3', apprenantId: 'apr-3', statut: 'present' },
      { seanceId: 'sea-3', apprenantId: 'apr-4', statut: 'absent', motif: 'Mission externe' },
      { seanceId: 'sea-3', apprenantId: 'apr-5', statut: 'retard', motif: '10 min' },
      { seanceId: 'sea-3', apprenantId: 'apr-6', statut: 'present' },
    ],
  };
}
