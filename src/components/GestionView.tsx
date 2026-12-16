import { useState, type FormEvent } from 'react';
import {
  ajouterApprenant,
  ajouterSeance,
  basculerActifApprenant,
  supprimerSeance,
} from '../domain/gestion';
import type { EtatFormation } from '../domain/types';

interface GestionViewProps {
  etat: EtatFormation;
  onChangerEtat: (nouvelEtat: EtatFormation) => void;
  onReinitialiserDemo: () => void;
}

export function GestionView({ etat, onChangerEtat, onReinitialiserDemo }: GestionViewProps) {
  const [dateSeance, setDateSeance] = useState(() => new Date().toISOString().slice(0, 10));
  const [titreSeance, setTitreSeance] = useState('');
  const [erreurSeance, setErreurSeance] = useState<string | null>(null);

  const [nomApprenant, setNomApprenant] = useState('');
  const [emailApprenant, setEmailApprenant] = useState('');
  const [erreurApprenant, setErreurApprenant] = useState<string | null>(null);

  function soumettreSeance(e: FormEvent) {
    e.preventDefault();
    const res = ajouterSeance(etat, { date: dateSeance, titre: titreSeance });
    if (!res.ok) {
      setErreurSeance(res.erreur);
      return;
    }
    setErreurSeance(null);
    setTitreSeance('');
    onChangerEtat(res.etat);
  }

  function soumettreApprenant(e: FormEvent) {
    e.preventDefault();
    const res = ajouterApprenant(etat, { nomComplet: nomApprenant, email: emailApprenant });
    if (!res.ok) {
      setErreurApprenant(res.erreur);
      return;
    }
    setErreurApprenant(null);
    setNomApprenant('');
    setEmailApprenant('');
    onChangerEtat(res.etat);
  }

  const apprenantsActifs = etat.apprenants.filter((a) => a.actif).length;

  return (
    <div>
      <section className="card">
        <h2>Ajouter une séance ({etat.seances.length})</h2>
        <form className="form-grid" onSubmit={soumettreSeance}>
          <div className="field">
            <label htmlFor="seance-date">Date</label>
            <input
              id="seance-date"
              type="date"
              value={dateSeance}
              onChange={(e) => setDateSeance(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="seance-titre">Titre du module</label>
            <input
              id="seance-titre"
              type="text"
              placeholder="Ex. Séance 4 — Déploiement"
              value={titreSeance}
              onChange={(e) => setTitreSeance(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Ajouter la séance
          </button>
        </form>
        {erreurSeance && (
          <p className="alert-error" role="alert">
            {erreurSeance}
          </p>
        )}

        <div className="list-stack" style={{ marginTop: '1rem' }}>
          {etat.seances.length === 0 ? (
            <p className="muted">Aucune séance enregistrée.</p>
          ) : (
            etat.seances.map((seance) => (
              <div key={seance.id} className="row-item">
                <div>
                  <strong>{seance.titre}</strong>
                  <div className="muted">{seance.date}</div>
                </div>
                <button
                  type="button"
                  className="btn btn-danger-ghost"
                  aria-label={`Supprimer la séance ${seance.titre}`}
                  onClick={() => onChangerEtat(supprimerSeance(etat, seance.id))}
                >
                  Supprimer
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="card">
        <h2>
          Apprenants ({apprenantsActifs} actifs / {etat.apprenants.length} total)
        </h2>
        <form className="form-grid" onSubmit={soumettreApprenant}>
          <div className="field">
            <label htmlFor="apprenant-nom">Nom complet</label>
            <input
              id="apprenant-nom"
              type="text"
              placeholder="Ex. Gilles Zinsou"
              value={nomApprenant}
              onChange={(e) => setNomApprenant(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="apprenant-email">Email (optionnel)</label>
            <input
              id="apprenant-email"
              type="email"
              placeholder="gilles@exemple.bj"
              value={emailApprenant}
              onChange={(e) => setEmailApprenant(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Ajouter l&apos;apprenant
          </button>
        </form>
        {erreurApprenant && (
          <p className="alert-error" role="alert">
            {erreurApprenant}
          </p>
        )}

        <div className="list-stack" style={{ marginTop: '1rem' }}>
          {etat.apprenants.length === 0 ? (
            <p className="muted">Aucun apprenant dans la cohorte.</p>
          ) : (
            etat.apprenants.map((apr) => (
              <div key={apr.id} className="row-item">
                <div>
                  <strong>{apr.nomComplet}</strong>{' '}
                  {!apr.actif && <span className="badge badge-warn">Inactif</span>}
                  {apr.email && <div className="muted">{apr.email}</div>}
                </div>
                <button
                  type="button"
                  className="btn"
                  onClick={() => onChangerEtat(basculerActifApprenant(etat, apr.id))}
                >
                  {apr.actif ? 'Désactiver' : 'Réactiver'}
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="card">
        <h2>Données de démonstration</h2>
        <p className="muted">
          Remet la cohorte et les séances dans leur état initial de démonstration.
        </p>
        <button type="button" className="btn" onClick={onReinitialiserDemo}>
          Réinitialiser les données de démo
        </button>
      </section>
    </div>
  );
}
