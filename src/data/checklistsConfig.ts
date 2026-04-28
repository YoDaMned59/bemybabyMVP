import type { ChecklistItemRef } from '../types'
import { adminChecklistItems } from './adminTasks'
import { babyChecklistItems } from './babyChecklist'
import { hospitalBagItems } from './hospitalBag'
import { namesBoyItems } from './namesBoy'
import { namesGirlItems } from './namesGirl'
import { namesUnisexItems } from './namesUnisex'

export type ChecklistDefinition = {
  id: string
  title: string
  description: string
  items: ChecklistItemRef[]
}

export const CHECKLIST_IDS = [
  'bebe-achats',
  'valise-maternite',
  'demarches-admin',
  'prenoms-fille',
  'prenoms-garcon',
  'prenoms-mixte',
] as const

export type ChecklistId = (typeof CHECKLIST_IDS)[number]

export const checklistsConfig: Record<ChecklistId, ChecklistDefinition> = {
  'bebe-achats': {
    id: 'bebe-achats',
    title: 'Achats bébé',
    description: 'L’essentiel avant l’arrivée de bébé.',
    items: babyChecklistItems,
  },
  'valise-maternite': {
    id: 'valise-maternite',
    title: 'Valise maternité',
    description: 'Pour toi et pour bébé le jour J.',
    items: hospitalBagItems,
  },
  'demarches-admin': {
    id: 'demarches-admin',
    title: 'Démarches',
    description: 'Administratif, travail, après naissance.',
    items: adminChecklistItems,
  },
  'prenoms-fille': {
    id: 'prenoms-fille',
    title: 'Prénoms fille',
    description: 'Idées à cocher — ajoute les tiennes.',
    items: namesGirlItems,
  },
  'prenoms-garcon': {
    id: 'prenoms-garcon',
    title: 'Prénoms garçon',
    description: 'Idées à cocher — ajoute les tiennes.',
    items: namesBoyItems,
  },
  'prenoms-mixte': {
    id: 'prenoms-mixte',
    title: 'Prénoms mixtes',
    description: 'Idées courtes ou unisexes.',
    items: namesUnisexItems,
  },
}

export function getChecklistDefinition(listId: string): ChecklistDefinition | undefined {
  return checklistsConfig[listId as ChecklistId]
}

export function allChecklistIds(): string[] {
  return [...CHECKLIST_IDS]
}
