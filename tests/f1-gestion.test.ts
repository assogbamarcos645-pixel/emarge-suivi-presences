import { describe, expect, it } from 'vitest';
import {
  ajouterApprenant,
  ajouterSeance,
  basculerActifApprenant,
  supprimerSeance,
} from '../src/domain/gestion';
import { creerDonneesDemo } from '../src/storage/demoData';

describe('F1 — Gestion des séances et des apprenants', () => {
  it('ajoute une séance valide', () => {
    const etat = creerDonneesDemo();
    const res = ajouterSeance(etat, { date: '2026-12-18', titre: 'Séance 4 — Déploiement' });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.etat.seances).toHaveLength(etat.seances.length + 1);
      expect(res.etat.seances.at(-1)?.titre).toBe('Séance 4 — Déploiement');
    }
  });

  it('rejette une séance avec date invalide, titre trop court ou doublon', () => {
    const etat = creerDonneesDemo();
    expect(ajouterSeance(etat, { date: '18-12-2026', titre: 'Module valide' }).ok).toBe(false);
    expect(ajouterSeance(etat, { date: '2026-12-18', titre: 'A' }).ok).toBe(false);
    const doublon = ajouterSeance(etat, {
      date: '2026-12-07',
      titre: 'séance 1 — contexte et cadrage produit',
    });
    expect(doublon.ok).toBe(false);
  });

  it('supprime une séance et nettoie ses pointages associés', () => {
    const etat = creerDonneesDemo();
    const res = supprimerSeance(etat, 'sea-1');
    expect(res.seances.some((s) => s.id === 'sea-1')).toBe(false);
    expect(res.pointages.some((p) => p.seanceId === 'sea-1')).toBe(false);
    expect(res.pointages.length).toBeGreaterThan(0);
  });

  it('ajoute un apprenant valide et rejette nom trop court, email invalide ou doublon actif', () => {
    const etat = creerDonneesDemo();
    const ok = ajouterApprenant(etat, { nomComplet: 'Gilles Zinsou', email: 'gilles@exemple.bj' });
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.etat.apprenants).toHaveLength(etat.apprenants.length + 1);
    }

    expect(ajouterApprenant(etat, { nomComplet: 'X', email: '' }).ok).toBe(false);
    expect(ajouterApprenant(etat, { nomComplet: 'Hélène B.', email: 'pas-un-email' }).ok).toBe(false);
    expect(ajouterApprenant(etat, { nomComplet: 'amina koudossou', email: '' }).ok).toBe(false);
  });

  it('désactive un apprenant sans détruire ses pointages historiques', () => {
    const etat = creerDonneesDemo();
    const nbPointagesAvant = etat.pointages.filter((p) => p.apprenantId === 'apr-1').length;
    const apres = basculerActifApprenant(etat, 'apr-1');
    const apr = apres.apprenants.find((a) => a.id === 'apr-1');
    expect(apr?.actif).toBe(false);
    expect(apres.pointages.filter((p) => p.apprenantId === 'apr-1')).toHaveLength(nbPointagesAvant);
  });
});
