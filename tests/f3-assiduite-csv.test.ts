import { describe, expect, it } from 'vitest';
import { calculerSyntheseAssiduite, genererCsvEmargement } from '../src/domain/assiduite';
import type { EtatFormation } from '../src/domain/types';
import { creerDonneesDemo } from '../src/storage/demoData';

describe('F3 — Tableau de bord d assiduité et export CSV', () => {
  it('calcule correctement le taux global, par apprenant et les alertes < 80 % sur les données de démo', () => {
    const etat = creerDonneesDemo();
    const synthese = calculerSyntheseAssiduite(etat);

    // 18 pointages : 15 présents/retards, 3 absents -> 83 %
    expect(synthese.tauxGlobal).toBe(83);
    expect(synthese.seancesPointees).toBe(3);

    const david = synthese.parApprenant.find((r) => r.apprenantId === 'apr-4');
    expect(david?.taux).toBe(33);
    expect(david?.enAlerte).toBe(true);

    const amina = synthese.parApprenant.find((r) => r.apprenantId === 'apr-1');
    expect(amina?.taux).toBe(100);
    expect(amina?.enAlerte).toBe(false);

    expect(synthese.nbAlertes).toBe(2); // Brice (67%) et David (33%)
  });

  it('gère proprement une formation sans aucun pointage (aucun NaN)', () => {
    const vide: EtatFormation = {
      version: 1,
      nomFormation: 'Test vide',
      apprenants: [{ id: 'apr-1', nomComplet: 'Test User', email: '', actif: true }],
      seances: [{ id: 'sea-1', date: '2026-12-15', titre: 'Séance 1' }],
      pointages: [],
    };
    const synthese = calculerSyntheseAssiduite(vide);
    expect(synthese.tauxGlobal).toBeNull();
    expect(synthese.seancesPointees).toBe(0);
    expect(synthese.nbAlertes).toBe(0);
    expect(synthese.parApprenant[0]?.taux).toBeNull();
    expect(synthese.parApprenant[0]?.enAlerte).toBe(false);
  });

  it('génère un CSV UTF-8 BOM avec séparateur point-virgule et protège contre la CSV injection', () => {
    const etat: EtatFormation = {
      version: 1,
      nomFormation: 'Formation Sécurité',
      apprenants: [
        { id: 'apr-1', nomComplet: '=HYPERLINK("http://evil")', email: 'a@b.bj', actif: true },
      ],
      seances: [{ id: 'sea-1', date: '2026-12-16', titre: 'Atelier; "Sécurité"' }],
      pointages: [
        { seanceId: 'sea-1', apprenantId: 'apr-1', statut: 'absent', motif: '+CMD|calc' },
      ],
    };

    const csv = genererCsvEmargement(etat);
    expect(csv.startsWith('\uFEFFDate;Seance;Apprenant;Email;Statut;Motif\r\n')).toBe(true);

    const lignes = csv.replace('\uFEFF', '').split('\r\n');
    expect(lignes).toHaveLength(2);
    // Vérifie la neutralisation du "=" et du "+" ainsi que l'échappement des guillemets
    expect(lignes[1]).toContain('"\'=HYPERLINK(""http://evil"")"');
    expect(lignes[1]).toContain("'+CMD|calc");
    expect(lignes[1]).toContain('"Atelier; ""Sécurité"""');
  });
});
