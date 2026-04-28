import type { ChecklistItemRef } from '../types'

export const adminChecklistItems: ChecklistItemRef[] = [
  { id: 'decl', label: 'Déclaration de grossesse (avant le 3e mois)', category: 'Sécurité sociale' },
  { id: 'exam', label: 'Examens médicaux obligatoires suivis', category: 'Santé' },
  { id: 'cpam', label: 'Envoi dossier CPAM / mutuelle', category: 'Sécurité sociale' },
  { id: 'conge', label: 'Demande de congé maternité (employeur)', category: 'Travail' },
  { id: 'naissance', label: 'Préparer déclaration de naissance (mairie)', category: 'Après naissance' },
  { id: 'alloc', label: 'Demande allocations familiales (CAF)', category: 'Après naissance' },
  { id: 'livret', label: 'Livret de famille / acte de naissance', category: 'Après naissance' },
  { id: 'pediatre', label: 'Choisir / inscrire pédiatre', category: 'Après naissance' },
  { id: 'creche', label: 'Liste crèche / assistante maternelle (si besoin)', category: 'Organisation' },
  { id: 'chambre', label: 'Aménager chambre / coin bébé (sécurité)', category: 'Logement' },
  { id: 'assurance', label: 'Mettre à jour assurance habitation / responsabilité', category: 'Assurances' },
  { id: 'voiture', label: 'Révisions voiture / siège auto vérifié', category: 'Transport' },
]
