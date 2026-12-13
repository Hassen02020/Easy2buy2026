# Écart connu : migrations 0007 et 0008 absentes

Le dossier `supabase/migrations/` saute de `0006` à `0009`. La migration `0009` révoque l'exécution de
`decrement_inventory(uuid, int)` et `increment_coupon_usage(uuid)`, deux fonctions qui ne sont définies dans
aucune migration du dépôt et qui ne sont appelées par aucun code.

Conséquences :
- sur une base neuve, `0009` échouerait (non testé : aucune base de test disponible) ;
- la base réelle contient probablement des objets absents de Git.

Décision : ne pas modifier les migrations existantes. Avant le lot 3, comparer le schéma réel (lecture seule)
avec les migrations, puis ajouter une migration corrective numérotée à la suite.
