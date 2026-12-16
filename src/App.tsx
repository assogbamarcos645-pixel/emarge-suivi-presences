import { useEffect, useState } from 'react';
import type { EtatFormation } from './domain/types';
import { chargerEtat, sauvegarderEtat } from './storage/localStorage';

type Onglet = 'appel' | 'gestion' | 'assiduite';

export function App() {
  const [etat] = useState<EtatFormation>(() => chargerEtat());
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
        <section className="card">
          <h2>Squelette prêt</h2>
          <p className="muted">
            {etat.apprenants.length} apprenants et {etat.seances.length} séances chargés en démonstration.
          </p>
        </section>
      </main>
    </div>
  );
}
