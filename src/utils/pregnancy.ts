const MS_PER_DAY = 86_400_000
const TERM_DAYS = 280

/**
 * Semaine de grossesse approximative (1–42) à partir de la date prévue d’accouchement.
 * Hypothèse : terme à 40 semaines (280 jours) à partir du premier jour des dernières règles équivalent.
 */
export function getPregnancyWeekFromDueDate(
  dueDateIso: string,
  now = new Date(),
): number | null {
  const due = new Date(dueDateIso)
  if (Number.isNaN(due.getTime())) return null

  const daysUntilDue = Math.round((due.getTime() - now.getTime()) / MS_PER_DAY)
  const daysElapsed = TERM_DAYS - daysUntilDue

  if (daysElapsed < 0) return null

  const week = Math.floor(daysElapsed / 7) + 1
  return Math.min(Math.max(week, 1), 42)
}

export function formatDueDateLabel(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function greetingForHour(now = new Date()): string {
  const h = now.getHours()
  if (h < 12) return 'Bonjour'
  if (h < 18) return 'Bon après-midi'
  return 'Bonsoir'
}
