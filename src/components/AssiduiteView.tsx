import { calculerSyntheseAssiduite, genererCsvEmargement } from '../domain/assiduite';
import type { EtatFormation } from '../domain/types';

interface AssiduiteViewProps {
  etat: EtatFormation;
}

function initiales(nom: string): string {
  return nom
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

export function AssiduiteView({ etat }: AssiduiteViewProps) {
  const synthese = calculerSyntheseAssiduite(etat);

  function telechargerCsv() {
    const contenu = genererCsvEmargement(etat);
    const blob = new Blob([contenu], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const lien = document.createElement('a');
    lien.href = url;
    lien.download = `emargement-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(lien);
    lien.click();
    document.body.removeChild(lien);
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <section className="kpi-grid" aria-label="Indicateurs d'assiduité">
        <div className="kpi-box">
          <div className="kpi-top">
            <span className="kpi-label">Taux global</span>
          </div>
          <div className="kpi-value">
            {synthese.tauxGlobal === null ? '—' : `${synthese.tauxGlobal} %`}
          </div>
          {synthese.tauxGlobal !== null && (
            <div className="progress-track">
              <div
                className={`progress-fill ${synthese.tauxGlobal < 80 ? 'progress-fill-danger' : ''}`}
                style={{ width: `${synthese.tauxGlobal}%` }}
              />
            </div>
          )}
          <div className="kpi-hint">Présents + retards sur l&apos;ensemble des appels</div>
        </div>

        <div className="kpi-box kpi-neutral">
          <div className="kpi-top">
            <span className="kpi-label">Séances pointées</span>
          </div>
          <div className="kpi-value">
            {synthese.seancesPointees} / {etat.seances.length}
          </div>
          <div className="kpi-hint">Séances ayant au moins un pointage saisi</div>
        </div>

        <div className={`kpi-box ${synthese.nbAlertes > 0 ? 'kpi-warn' : ''}`}>
          <div className="kpi-top">
            <span className="kpi-label">Alertes (&lt; 80 %)</span>
          </div>
          <div className="kpi-value">{synthese.nbAlertes}</div>
          <div className="kpi-hint">
            {synthese.nbAlertes > 0
              ? 'Apprenants à suivre en priorité'
              : 'Toute la cohorte est au-dessus du seuil'}
          </div>
        </div>
      </section>

      <section className="card">
        <div className="card-header">
          <div>
            <h2>Assiduité par apprenant</h2>
            <p className="card-subtitle">Seuil d&apos;alerte déclenché sous 80 % de présence.</p>
          </div>
          <button type="button" className="btn btn-primary" onClick={telechargerCsv}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeLinecap="round" />
              <polyline points="7 10 12 15 17 10" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="12" y1="15" x2="12" y2="3" strokeLinecap="round" />
            </svg>
            Exporter la feuille CSV
          </button>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Apprenant</th>
                <th>Présents</th>
                <th>Retards</th>
                <th>Absents</th>
                <th>Taux</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {synthese.parApprenant.map((ligne) => (
                <tr key={ligne.apprenantId}>
                  <td>
                    <div className="person-cell">
                      <div
                        className={`avatar ${ligne.actif ? '' : 'avatar-inactive'}`}
                        aria-hidden="true"
                      >
                        {initiales(ligne.nomComplet)}
                      </div>
                      <div>
                        <strong>{ligne.nomComplet}</strong>
                        {!ligne.actif && <div className="muted">Inactif</div>}
                      </div>
                    </div>
                  </td>
                  <td>{ligne.presents}</td>
                  <td>{ligne.retards}</td>
                  <td>{ligne.absents}</td>
                  <td>
                    {ligne.taux === null ? (
                      '—'
                    ) : (
                      <div className="rate-cell">
                        <strong>{ligne.taux} %</strong>
                        <div className="rate-bar" aria-hidden="true">
                          <div
                            className={`progress-fill ${ligne.enAlerte ? 'progress-fill-danger' : ''}`}
                            style={{ width: `${ligne.taux}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </td>
                  <td>
                    {ligne.taux === null ? (
                      <span className="muted">Non pointé</span>
                    ) : ligne.enAlerte ? (
                      <span className="badge badge-warn">Alerte &lt; 80 %</span>
                    ) : (
                      <span className="badge badge-ok">Assidu</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <div className="card-header">
          <div>
            <h2>Assiduité par séance</h2>
            <p className="card-subtitle">Synthèse chronologique des appels enregistrés.</p>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Séance</th>
                <th>Présents</th>
                <th>Retards</th>
                <th>Absents</th>
                <th>Taux</th>
              </tr>
            </thead>
            <tbody>
              {synthese.parSeance.map((seance) => (
                <tr key={seance.seanceId}>
                  <td>{seance.date}</td>
                  <td>
                    <strong>{seance.titre}</strong>
                  </td>
                  <td>{seance.presents}</td>
                  <td>{seance.retards}</td>
                  <td>{seance.absents}</td>
                  <td>
                    {seance.taux === null ? (
                      '—'
                    ) : (
                      <div className="rate-cell">
                        <strong>{seance.taux} %</strong>
                        <div className="rate-bar" aria-hidden="true">
                          <div
                            className={`progress-fill ${seance.taux < 80 ? 'progress-fill-danger' : ''}`}
                            style={{ width: `${seance.taux}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
