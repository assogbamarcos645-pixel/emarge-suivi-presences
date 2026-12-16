import { describe, expect, it } from 'vitest';
import {
  compterStatutsSeance,
  definirPointage,
  toutMarquerPresent,
} from '../src/domain/pointage';
import { creerDonneesDemo } from '../src/storage/demoData';

describe('F2 — Pointage des présences par séance', () => {
  it('crée puis remplace un pointage sans créer de doublon', () => {
    const etat = creerDonneesDemo();
    const apres = definirPointage(etat, 'sea-1', 'apr-1', 'absent', '  Maladie  ');
    const correspondants = apres.pointages.filter(
      (p) => p.seanceId === 'sea-1' && p.apprenantId === 'apr-1'
    );
    expect(correspondants).toHaveLength(1);
    expect(correspondants[0]?.statut).toBe('absent');
    expect(correspondants[0]?.motif).toBe('Maladie');
  });

  it('tronque un motif dépassant 160 caractères et omet un motif vide', () => {
    const etat = creerDonneesDemo();
    const longMotif = 'a'.repeat(200);
    const avecLong = definirPointage(etat, 'sea-1', 'apr-2', 'retard', longMotif);
    const pLong = avecLong.pointages.find(
      (p) => p.seanceId === 'sea-1' && p.apprenantId === 'apr-2'
    );
    expect(pLong?.motif).toHaveLength(160);

    const avecVide = definirPointage(avecLong, 'sea-1', 'apr-2', 'present', '   ');
    const pVide = avecVide.pointages.find(
      (p) => p.seanceId === 'sea-1' && p.apprenantId === 'apr-2'
    );
    expect(pVide?.motif).toBeUndefined();
  });

  it('ignore proprement une séance ou un apprenant inexistant', () => {
    const etat = creerDonneesDemo();
    expect(definirPointage(etat, 'sea-inconnue', 'apr-1', 'present')).toBe(etat);
    expect(definirPointage(etat, 'sea-1', 'apr-inconnu', 'present')).toBe(etat);
  });

  it('toutMarquerPresent pointe uniquement les apprenants actifs de la séance cible', () => {
    const base = creerDonneesDemo();
    const etat = {
      ...base,
      apprenants: base.apprenants.map((a) => (a.id === 'apr-4' ? { ...a, actif: false } : a)),
      pointages: base.pointages.filter((p) => p.seanceId !== 'sea-2'),
    };

    const apres = toutMarquerPresent(etat, 'sea-2');
    const pointagesSea2 = apres.pointages.filter((p) => p.seanceId === 'sea-2');
    expect(pointagesSea2).toHaveLength(5);
    expect(pointagesSea2.every((p) => p.statut === 'present')).toBe(true);
    expect(pointagesSea2.some((p) => p.apprenantId === 'apr-4')).toBe(false);
  });

  it('calcule les compteurs de statuts d une séance avec non pointés', () => {
    const base = creerDonneesDemo();
    const etat = {
      ...base,
      pointages: base.pointages.filter(
        (p) => !(p.seanceId === 'sea-2' && p.apprenantId === 'apr-6')
      ),
    };
    const stats = compterStatutsSeance(etat, 'sea-2');
    expect(stats).toEqual({
      presents: 3,
      retards: 0,
      absents: 2,
      nonPointes: 1,
    });
  });
});
