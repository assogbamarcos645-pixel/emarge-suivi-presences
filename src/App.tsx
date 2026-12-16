import { useEffect, useState } from 'react';
import { AppelView } from './components/AppelView';
import { AssiduiteView } from './components/AssiduiteView';
import { GestionView } from './components/GestionView';
import { calculerSyntheseAssiduite } from './domain/assiduite';
import type { EtatFormation } from './domain/types';
import { creerDonneesDemo } from './storage/demoData';
import { chargerEtat, sauvegarderEtat } from './storage/localStorage';

type Onglet = 'appel' | 'gestion' | 'assiduite';

export function App() {
  const [etat, setEtat] = useState<EtatFormation>(() => chargerEtat());
  const [onglet, setOnglet] = useState<Onglet>('appel');

  useEffect(() => {
    sauvegarderEtat(etat);
  }, [etat]);

  const synthese = calculerSyntheseAssiduite(etat);
  const actifs = etat.apprenants.filter((a) => a.actif).length;

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-brand">
          <div className="brand-mark" aria-hidden="true">
            E
          </div>
          <div>
            <h1>Emarge</h1>
            <p>{etat.nomFormation}</p>
          </div>
        </div>
        <div className="header-stats" aria-label="Synthèse rapide">
          <div className="header-stat">
            <span className="header-stat-value">{actifs}</span>
            <span className="header-stat-label">Apprenants</span>
          </div>
          <span className="header-stat-divider" aria-hidden="true" />
          <div className="header-stat">
            <span className="header-stat-value">
              {synthese.tauxGlobal === null ? '—' : `${synthese.tauxGlobal} %`}
            </span>
            <span className="header-stat-label">Assiduité</span>
          </div>
        </div>
      </header>

      <nav className="tabs" role="tablist" aria-label="Navigation principale">
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={onglet === 'appel'}
          onClick={() => setOnglet('appel')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M9 11l3 3L22 4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" strokeLinecap="round" />
          </svg>
          Appel
        </button>
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={onglet === 'gestion'}
          onClick={() => setOnglet('gestion')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" strokeLinecap="round" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" />
          </svg>
          Séances &amp; Apprenants
        </button>
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={onglet === 'assiduite'}
          onClick={() => setOnglet('assiduite')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M18 20V10M12 20V4M6 20v-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Assiduité &amp; Export
        </button>
      </nav>

      <main>
        {onglet === 'appel' && <AppelView etat={etat} onChangerEtat={setEtat} />}
        {onglet === 'gestion' && (
          <GestionView
            etat={etat}
            onChangerEtat={setEtat}
            onReinitialiserDemo={() => setEtat(creerDonneesDemo())}
          />
        )}
        {onglet === 'assiduite' && <AssiduiteView etat={etat} />}
      </main>
    </div>
  );
}
