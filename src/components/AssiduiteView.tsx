import { calculerSyntheseAssiduite, genererCsvEmargement } from '../domain/assiduite';
import type { EtatFormation } from '../domain/types';

interface AssiduiteViewProps {
  etat: EtatFormation;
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
          <div className="kpi-label">Taux global</div>
          <div className="kpi-value">
            {synthese.tauxGlobal === null ? '—' : `${synthese.tauxGlobal} %`}
          </div>
        </div>
        <div className="kpi-box">
          <div className="kpi-label">Séances pointées</div>
          <div className="kpi-value">
            {synthese.seancesPointees} / {etat.seances.length}
          </div>
        </div>
        <div className="kpi-box">
          <div className="kpi-label">Alertes (&lt; 80 %)</div>
          <div className="kpi-value">{synthese.nbAlertes}</div>
        </div>
      </section>

      <section className="card">
        <div className="app-header" style={{ marginBottom: '0.75rem' }}>
          <h2 style={{ margin: 0 }}>Assiduité par apprenant</h2>
          <button type="button" className="btn btn-primary" onClick={telechargerCsv}>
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
                    <strong>{ligne.nomComplet}</strong>
                    {!ligne.actif && <span className="muted"> (inactif)</span>}
                  </td>
                  <td>{ligne.presents}</td>
                  <td>{ligne.retards}</td>
                  <td>{ligne.absents}</td>
                  <td>{ligne.taux === null ? '—' : `${ligne.taux} %`}</td>
                  <td>
                    {ligne.taux === null ? (
                      <span className="muted">Non pointé</span>
                    ) : ligne.enAlerte ? (
                      <span className="badge badge-warn">Alerte &lt; 80 %</span>
                    ) : (
                      <span className="badge badge-ok">OK</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <h2>Assiduité par séance</h2>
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
                  <td>{seance.titre}</td>
                  <td>{seance.presents}</td>
                  <td>{seance.retards}</td>
                  <td>{seance.absents}</td>
                  <td>{seance.taux === null ? '—' : `${seance.taux} %`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
