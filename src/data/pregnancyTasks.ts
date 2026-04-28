/** Tâches « grossesse » pour le tableau de bord (ids stockés dans meta/tasks). */
export type PregnancyTaskDef = {
  id: string
  label: string
  minWeek: number
  maxWeek: number
}

export const pregnancyTaskDefs: PregnancyTaskDef[] = [
  {
    id: 'task-decl-grossesse',
    label: 'Déclaration de grossesse envoyée',
    minWeek: 4,
    maxWeek: 14,
  },
  {
    id: 'task-echo1',
    label: '1re échographie planifiée ou faite',
    minWeek: 8,
    maxWeek: 14,
  },
  {
    id: 'task-valise',
    label: 'Valise maternité prête',
    minWeek: 32,
    maxWeek: 42,
  },
  {
    id: 'task-siege',
    label: 'Siège auto vérifié / installé',
    minWeek: 34,
    maxWeek: 42,
  },
  {
    id: 'task-pediatre',
    label: 'Pédiatre ou PMI repéré',
    minWeek: 30,
    maxWeek: 40,
  },
  {
    id: 'task-liste-achats',
    label: 'Gros des achats bébé bouclé',
    minWeek: 28,
    maxWeek: 40,
  },
]

export function tasksForWeek(week: number | null): PregnancyTaskDef[] {
  if (!week) return []
  return pregnancyTaskDefs.filter((t) => week >= t.minWeek && week <= t.maxWeek)
}
