import { useState } from 'react';
import {
  compterStatutsSeance,
  definirPointage,
  toutMarquerPresent,
  trouverPointage,
} from '../domain/pointage';
import type { EtatFormation, StatutPresence } from '../domain/types';

interface AppelViewProps {
  etat: EtatFormation;
  onChangerEtat: (nouvelEtat: EtatFormation) => void;
}

const STATUTS: { valeur: StatutPresence; libelle: string }[] = [
  { valeur: 'present', libelle: 'Présent' },
  { valeur: 'retard', libelle: 'Retard' },
  { valeur: 'absent', libelle: 'Absent' },
];

function initiales(nom: string): string {
  return nom
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

export function AppelView({ etat, onChangerEtat }: AppelViewProps) {
  const [seanceSelectionnee, setSeanceSelectionnee] = useState<string>(
    () => etat.seances.at(-1)?.id ?? ''
  );

  const seanceActive =
    etat.seances.find((s) => s.id === seanceSelectionnee) ?? etat.seances.at(-1);
  const apprenantsActifs = etat.apprenants.filter((a) => a.actif);

  if (!seanceActive) {
    return (
      <section className="card">
        <h2>Aucune séance disponible</h2>
        <p className="card-subtitle">
          Ajoutez d&apos;abord une séance dans l&apos;onglet « Séances &amp; Apprenants ».
        </p>
      </section>
    );
  }

  const compteurs = compterStatutsSeance(etat, seanceActive.id);
  const totalActifs = apprenantsActifs.length;
  const nbPointes = totalActifs - compteurs.nonPointes;
  const pctAppel = totalActifs > 0 ? Math.round((nbPointes / totalActifs) * 100) : 0;

  return (
    <div>
      <section className="card">
        <div className="form-grid">
          <div className="field">
            <label htmlFor="select-seance">Séance à pointer</label>
            <select
              id="select-seance"
              value={seanceActive.id}
              onChange={(e) => setSeanceSelectionnee(e.target.value)}
            >
              {etat.seances.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.date} — {s.titre}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onChangerEtat(toutMarquerPresent(etat, seanceActive.id))}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Tout marquer présent
          </button>
        </div>

        <div className="summary-grid" aria-label="Compteurs de la séance">
          <div className="summary-tile tile-present">
            <span>Présents</span>
            <strong>{compteurs.presents}</strong>
          </div>
          <div className="summary-tile tile-retard">
            <span>Retards</span>
            <strong>{compteurs.retards}</strong>
          </div>
          <div className="summary-tile tile-absent">
            <span>Absents</span>
            <strong>{compteurs.absents}</strong>
          </div>
          <div className="summary-tile tile-muted">
            <span>Non pointés</span>
            <strong>{compteurs.nonPointes}</strong>
          </div>
        </div>

        <div className="progress-track" aria-label={`Avancement de l'appel : ${pctAppel} %`}>
          <div className="progress-fill" style={{ width: `${pctAppel}%` }} />
        </div>
      </section>

      <section className="card">
        <div className="card-header">
          <div>
            <h2>{seanceActive.titre}</h2>
            <p className="card-subtitle">
              Séance du {seanceActive.date} · {nbPointes}/{totalActifs} apprenants pointés
            </p>
          </div>
        </div>

        {apprenantsActifs.length === 0 ? (
          <p className="muted">Aucun apprenant actif dans la cohorte.</p>
        ) : (
          <div className="list-stack">
            {apprenantsActifs.map((apr) => {
              const pointage = trouverPointage(etat, seanceActive.id, apr.id);
              return (
                <div key={apr.id} className="row-item">
                  <div className="person-cell">
                    <div className="avatar" aria-hidden="true">
                      {initiales(apr.nomComplet)}
                    </div>
                    <div>
                      <strong>{apr.nomComplet}</strong>
                      {apr.email && <div className="muted">{apr.email}</div>}
                    </div>
                  </div>
                  <div className="status-group">
                    <div className="status-pills" role="group" aria-label={`Statut de ${apr.nomComplet}`}>
                      {STATUTS.map((item) => {
                        const actif = pointage?.statut === item.valeur;
                        return (
                          <button
                            key={item.valeur}
                            type="button"
                            className={`status-btn ${actif ? `active-${item.valeur}` : ''}`}
                            aria-pressed={actif}
                            onClick={() =>
                              onChangerEtat(
                                definirPointage(
                                  etat,
                                  seanceActive.id,
                                  apr.id,
                                  item.valeur,
                                  pointage?.motif
                                )
                              )
                            }
                          >
                            {item.libelle}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      type="text"
                      className="motif-input"
                      placeholder="Motif (optionnel)"
                      aria-label={`Motif pour ${apr.nomComplet}`}
                      value={pointage?.motif ?? ''}
                      onChange={(e) =>
                        onChangerEtat(
                          definirPointage(
                            etat,
                            seanceActive.id,
                            apr.id,
                            pointage?.statut ?? 'absent',
                            e.target.value
                          )
                        )
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
