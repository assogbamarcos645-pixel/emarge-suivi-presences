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
        <p className="muted">
          Ajoutez d&apos;abord une séance dans l&apos;onglet « Séances &amp; Apprenants ».
        </p>
      </section>
    );
  }

  const compteurs = compterStatutsSeance(etat, seanceActive.id);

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
            Tout marquer présent
          </button>
        </div>

        <p className="muted" style={{ marginTop: '0.8rem', marginBottom: 0 }}>
          Présents : <strong>{compteurs.presents}</strong> · Retards :{' '}
          <strong>{compteurs.retards}</strong> · Absents : <strong>{compteurs.absents}</strong> ·
          Non pointés : <strong>{compteurs.nonPointes}</strong>
        </p>
      </section>

      <section className="card">
        <h2>Appel — {seanceActive.titre}</h2>
        {apprenantsActifs.length === 0 ? (
          <p className="muted">Aucun apprenant actif dans la cohorte.</p>
        ) : (
          <div className="list-stack">
            {apprenantsActifs.map((apr) => {
              const pointage = trouverPointage(etat, seanceActive.id, apr.id);
              return (
                <div key={apr.id} className="row-item">
                  <div>
                    <strong>{apr.nomComplet}</strong>
                    {apr.email && <div className="muted">{apr.email}</div>}
                  </div>
                  <div className="status-group">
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
