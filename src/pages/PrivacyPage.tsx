import { Link } from 'react-router-dom'

export function PrivacyPage() {
  return (
    <div className="app-shell" style={{ paddingBottom: '2rem' }}>
      <h1 className="page-title">Confidentialité</h1>
      <p className="page-sub">Dernière mise à jour : avril 2026.</p>

      <section className="card">
        <h2 style={{ fontSize: '1rem', marginTop: 0 }}>Données collectées</h2>
        <p>
          BeMyBaby utilise Firebase Authentication et Cloud Firestore. Les données que tu saisis
          (profil, listes, rendez-vous, préférences d’interface) sont stockées sous ton compte et
          ne sont pas partagées avec d’autres utilisateurs dans cette version.
        </p>
      </section>

      <section className="card">
        <h2 style={{ fontSize: '1rem', marginTop: 0 }}>Finalité</h2>
        <p>
          Ces informations servent uniquement à afficher ton suivi personnel dans l’application. Ce
          n’est pas un dispositif médical : en cas de question de santé, contacte un professionnel.
        </p>
      </section>

      <section className="card">
        <h2 style={{ fontSize: '1rem', marginTop: 0 }}>Analytics</h2>
        <p>
          Si une clé Google Analytics est configurée côté projet, des événements agrégés peuvent être
          envoyés sans données personnelles dans les libellés d’événements. Tu peux refuser les
          traceurs via les réglages de ton navigateur.
        </p>
      </section>

      <section className="card">
        <h2 style={{ fontSize: '1rem', marginTop: 0 }}>Tes droits</h2>
        <p>
          Tu peux supprimer ton compte Firebase depuis la console du projet ou en contactant
          l’éditeur de l’application. La suppression du compte efface l’accès aux données associées
          selon la configuration Firebase.
        </p>
      </section>

      <p>
        <Link to="/connexion">Retour à la connexion</Link>
      </p>
    </div>
  )
}
