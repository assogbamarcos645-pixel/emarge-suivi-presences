import type { Apprenant, EtatFormation, Seance } from './types';

export type ResultatMutation =
  | { ok: true; etat: EtatFormation }
  | { ok: false; erreur: string };

const DATE_ISO_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL_SIMPLE_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normaliserCle(texte: string): string {
  return texte.trim().toLocaleLowerCase('fr-FR');
}

function genererId(prefixe: string, existants: string[]): string {
  let n = existants.length + 1;
  while (existants.includes(`${prefixe}-${n}`)) {
    n += 1;
  }
  return `${prefixe}-${n}`;
}

export function ajouterSeance(
  etat: EtatFormation,
  input: { date: string; titre: string }
): ResultatMutation {
  const date = input.date.trim();
  const titre = input.titre.trim();

  if (!DATE_ISO_REGEX.test(date)) {
    return { ok: false, erreur: 'La date doit être au format AAAA-MM-JJ.' };
  }
  if (titre.length < 2 || titre.length > 100) {
    return { ok: false, erreur: 'Le titre de la séance doit contenir entre 2 et 100 caractères.' };
  }
  const existe = etat.seances.some(
    (s) => s.date === date && normaliserCle(s.titre) === normaliserCle(titre)
  );
  if (existe) {
    return { ok: false, erreur: 'Une séance identique existe déjà à cette date.' };
  }

  const nouvelleSeance: Seance = {
    id: genererId('sea', etat.seances.map((s) => s.id)),
    date,
    titre,
  };

  return {
    ok: true,
    etat: {
      ...etat,
      seances: [...etat.seances, nouvelleSeance],
    },
  };
}

export function supprimerSeance(etat: EtatFormation, seanceId: string): EtatFormation {
  return {
    ...etat,
    seances: etat.seances.filter((s) => s.id !== seanceId),
    pointages: etat.pointages.filter((p) => p.seanceId !== seanceId),
  };
}

export function ajouterApprenant(
  etat: EtatFormation,
  input: { nomComplet: string; email: string }
): ResultatMutation {
  const nomComplet = input.nomComplet.trim();
  const email = input.email.trim();

  if (nomComplet.length < 2 || nomComplet.length > 80) {
    return { ok: false, erreur: 'Le nom complet doit contenir entre 2 et 80 caractères.' };
  }
  if (email.length > 0 && !EMAIL_SIMPLE_REGEX.test(email)) {
    return { ok: false, erreur: "L'adresse email saisie n'est pas valide." };
  }
  const doublonActif = etat.apprenants.some(
    (a) => a.actif && normaliserCle(a.nomComplet) === normaliserCle(nomComplet)
  );
  if (doublonActif) {
    return { ok: false, erreur: 'Un apprenant actif porte déjà ce nom.' };
  }

  const nouvelApprenant: Apprenant = {
    id: genererId('apr', etat.apprenants.map((a) => a.id)),
    nomComplet,
    email,
    actif: true,
  };

  return {
    ok: true,
    etat: {
      ...etat,
      apprenants: [...etat.apprenants, nouvelApprenant],
    },
  };
}

export function basculerActifApprenant(etat: EtatFormation, apprenantId: string): EtatFormation {
  return {
    ...etat,
    apprenants: etat.apprenants.map((a) =>
      a.id === apprenantId ? { ...a, actif: !a.actif } : a
    ),
  };
}
