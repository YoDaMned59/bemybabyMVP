/** Infos courtes par semaine (extraits pédagogiques — pas un avis médical). */
export const pregnancyWeekBlurbs: Record<number, string> = {
  1: 'Début du calcul : pense à prendre rendez-vous si ce n’est pas fait.',
  4: 'Les premières nausées peuvent apparaître — hydrate-toi et parle-en à ton médecin si besoin.',
  8: 'Première échographie possible : un moment fort pour visualiser la grossesse.',
  12: 'Fin du premier trimestre souvent plus stable — profite pour ajuster ton rythme.',
  16: 'Tu peux commencer à sentir des petits mouvements bientôt.',
  20: 'Échographie morphologique : l’occasion de voir bébé en détail.',
  24: 'Deuxième trimestre : bon moment pour préparer listes et valise.',
  28: 'Entame du 3e trimestre : surveille les signaux et tes RDV.',
  32: 'Bébé grossit vite — pense au siège auto et à l’organisation des dernières semaines.',
  36: 'Valise maternité prête ? Mieux vaut anticiper un peu.',
  40: 'Terme approché : repose-toi et garde ton lignée d’appel sous la main.',
}

export function blurbForWeek(week: number | null): string {
  if (!week) {
    return 'Renseigne ta date prévue dans ton profil pour des rappels adaptés à ta semaine.'
  }
  const keys = Object.keys(pregnancyWeekBlurbs)
    .map(Number)
    .sort((a, b) => b - a)
  for (const k of keys) {
    if (week >= k) return pregnancyWeekBlurbs[k]!
  }
  return pregnancyWeekBlurbs[1]!
}
