export const dailyTips: string[] = [
  'Bois un peu d’eau régulièrement tout au long de la journée.',
  'Une courte marche douce peut soulager les tensions du dos.',
  'Note tes questions avant le prochain RDV pour ne rien oublier.',
  'Prépare une liste des numéros utiles (maternité, sage-femme).',
  'Accorde-toi des pauses : la fatigue est normale.',
  'Vérifie que ton sac à langer contient l’essentiel pour les premiers jours.',
  'Étire doucement les mollets avant de te coucher.',
  'Prévois des encas sains à portée de main.',
  'Demande de l’aide pour les courses lourdes.',
  'Respire : chaque petite étape compte.',
  'Limite les écrans le soir pour mieux dormir.',
  'Range une tenue confortable pour la maternité dès que tu peux.',
]

/** Conseil stable par jour (sans stocker de données perso). */
export function tipForToday(now = new Date()): string {
  const start = new Date(now.getFullYear(), 0, 0)
  const diff = now.getTime() - start.getTime()
  const day = Math.floor(diff / 86_400_000)
  return dailyTips[day % dailyTips.length]!
}
