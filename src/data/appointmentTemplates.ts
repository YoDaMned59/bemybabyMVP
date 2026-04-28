export type AppointmentTemplate = {
  id: string
  label: string
  defaultWeekHint?: string
}

export const appointmentTemplates: AppointmentTemplate[] = [
  { id: 'echo-t1', label: 'Échographie du 1er trimestre', defaultWeekHint: '~12 s.' },
  { id: 'echo-t2', label: 'Échographie du 2e trimestre (morpho)', defaultWeekHint: '~20–22 s.' },
  { id: 'echo-t3', label: 'Échographie du 3e trimestre', defaultWeekHint: '~32–34 s.' },
  { id: 'sf-routine', label: 'Consultation sage-femme / gynéco', defaultWeekHint: 'Suivi' },
  { id: 'glycemie', label: 'Dépistage diabète gestationnel', defaultWeekHint: '~24–28 s.' },
  { id: 'toxo', label: 'Prélèvements / suivi biologique', defaultWeekHint: 'Selon protocole' },
  { id: 'prep-nais', label: 'Préparation à la naissance', defaultWeekHint: '3e trimestre' },
  { id: 'pediatre', label: 'RDV pédiatre (choix / premier contact)', defaultWeekHint: 'Avant terme' },
  { id: 'cpam', label: 'Point administratif CPAM / mutuelle', defaultWeekHint: 'Libre' },
]
