# Plan de test d'Équilibre (v1)

Une ligne = un cas. Le niveau se décide avant d'écrire le test : le plus bas qui peut attraper le bug.
La priorité est haute quand un bug ferait perdre ou afficher un mauvais montant.

Statut : ✅ automatisé · ❓ règle métier à décider · ⬜ à écrire

| Fonctionnalité | Cas à tester | Niveau | Priorité | Statut |
|---|---|---|---|---|
| Saisie d'un montant | « 19,99 », « 19.99 », « 5 », « 0,01 » convertis en centimes | Unitaire | Haute | ✅ |
| Saisie d'un montant | « », « abc », « 0 », « -5 » refusés | Unitaire | Haute | ✅ |
| Saisie d'un montant | « 1,005 » : 1,00 € ou 1,01 € ? | Unitaire | Haute | ❓ |
| Saisie d'un montant | « 0,001 » : accepté à 0 centime aujourd'hui | Unitaire | Haute | ❓ |
| Saisie d'un montant | « 1 234,50 » : refusé aujourd'hui | Unitaire | Moyenne | ❓ |
| Format des montants | 1 234,50 €, 0,00 €, montant négatif | Unitaire | Moyenne | ✅ |
| Format des montants | Conversion en USD et CAD au taux fourni | Unitaire | Haute | ✅ |
| Liste des dépenses | Ajouter, remplacer, supprimer, basculer, id inconnu, immutabilité | Unitaire | Haute | ✅ |
| Sauvegarde | Stockage vide, JSON invalide, relecture | Unitaire | Haute | ✅ |
| Sauvegarde | JSON valide mais pas un tableau : renvoyé sans validation | Unitaire | Moyenne | ❓ |
| Soldes | Partage, cumul, dépense soldée ignorée, somme nulle | Unitaire | Haute | ✅ |
| Soldes | 29,99 € à 3 : à qui va le centime restant ? | Unitaire | Haute | ❓ |
| Soldes | Payeur absent des membres ; groupe sans membre | Unitaire | Moyenne | ❓ |
| Ajout d'une dépense | Saisie invalide : bouton « Ajouter » désactivé | Composant | Haute | ⬜ |
| Ajout d'une dépense | Modification : champs préremplis, `settled` conservé | Composant | Haute | ⬜ |
| Groupes et membres | Nom vide ou déjà pris (sans tenir compte de la casse) refusé | Composant | Moyenne | ⬜ |
| Conversion de devise | Taux indisponible : message et montants en EUR | Intégration | Haute | ⬜ |
| Page d'un groupe | Recherche et total « Reste à régler » | Intégration | Haute | ⬜ |
| Parcours complet | Créer un groupe, un membre, 2 dépenses, lire le total restant | E2E | Moyenne | ⬜ |
