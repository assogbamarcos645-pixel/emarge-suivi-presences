import { useEffect, useState } from 'react';
import { AppelView } from './components/AppelView';
import { GestionView } from './components/GestionView';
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

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-brand">
          <h1>Emarge</h1>
          <p>{etat.nomFormation}</p>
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
          Appel
        </button>
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={onglet === 'gestion'}
          onClick={() => setOnglet('gestion')}
        >
          Séances &amp; Apprenants
        </button>
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={onglet === 'assiduite'}
          onClick={() => setOnglet('assiduite')}
        >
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
        {onglet === 'assiduite' && (
          <section className="card">
            <h2>Fonctionnalité en cours de livraison</h2>
            <p className="muted">Cet onglet sera livré dans la boucle F3.</p>
          </section>
        )}
      </main>
    </div>
  );
}
