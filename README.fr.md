# Intelligence relative à la tâche

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Quand deux contrôleurs surpassent-ils la solution de repli si les conditions changent ?

Deux modèles de vision ont le même taux d’erreur sur une ligne de référence. Examinez les mêmes articles avec les deux modèles pour mesurer la fréquence des erreurs d’un seul modèle. Sur une nouvelle ligne, tirer à pile ou face peut-il coûter moins cher qu’un contrôle manuel ?

[Ouvrir le laboratoire](https://kimphuctran.github.io/task-relative-intelligence/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/task-relative-intelligence/raw/refs/heads/master/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*Robust expert selection under dependence uncertainty*  
Kim Phuc Tran · **En cours d’évaluation**

[![Coût attendu maximal selon l’évolution de la ligne cible](preview.webp)](https://kimphuctran.github.io/task-relative-intelligence/?lang=fr)

### Origine de la recherche

La surveillance des procédés et l’erreur de mesure, étudiées depuis **2014**, en constituent les fondements statistiques. Ici, la question est de savoir si les deux inspecteurs se trompent sur les mêmes pièces.

Une version antérieure s’intitulait *Task-Relative Intelligence: Dependence Uncertainty, Robust Coverage and Verification Limits*. Le [code de recherche](https://github.com/kimphuctran/robust-expert-selection) propose une comparaison plus vaste des méthodes de sélection d’experts.

## Première expérience

Partez de l’exemple apparié. Gardez les taux d’erreur et de désaccord fixes et limitez l’audit à 50 articles. De quel côté de la ligne de contrôle manuel arrive la stratégie choisie ?

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Désaccord minimal | Décalage d’équilibre | Coût maximal apparié | Interprétation |
|---|---:|---:|---:|---|
| Intérêt de l’appariement | 26.13% | 0.462 | 45.93 | Seules les données appariées démontrent un gain |
| Faible décalage | 26.13% | 0.462 | 33.39 | Un seul modèle surpasse déjà le contrôle manuel |
| Erreurs communes | 0.13% | 0.264 | 55.87 | Le contrôle manuel peut égaler ou surpasser la paire |

À 0.36 nats, le coût maximal pour 100 vaut 45.93 avec appariement et 55.90 avec les seuls taux d’erreur. Le contrôle manuel coûte 50. L’audit borne la fréquence des erreurs simultanées.

## Question de recherche et hypothèses

L’intelligence relative à la tâche évalue une stratégie selon la décision à prendre. Cet exemple isole l’effet des données appariées sur les erreurs communes et sur les changements qu’une stratégie fixe peut supporter.

```text
d = max(0, d̂ − √(ln 20 / (2n)))   ·   ρ* = −ln[d + 2√((p − d/2)(1 − p − d/2))]
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Erreur par modèle | 15–40 % | 18 % |
| Désaccord observé | 0–30 % | 30 % |
| Articles appariés | 50–3000 | 1000 |
| Budget de décalage | 0–0.6 nats | 0.36 nats |

Chaque modèle a un taux d’erreur de référence connu p. Une erreur coûte un point et le contrôle manuel un demi-point par article. L’audit apparié mesure la fraction d̂ des articles pour lesquels un seul modèle se trompe. La borne unilatérale de Hoeffding à 95 % d suppose n articles de référence indépendants et une taille d’échantillon fixée à l’avance.

La distribution conjointe des erreurs peut s’écarter d’une référence possible dans le budget de Kullback–Leibler fixé. L’appariement le plus défavorable minimise le désaccord permis. À ρ*, le tirage équiprobable peut pour la première fois coûter autant que le contrôle. Des audits séparés permettent d = 0. Ces calculs synthétiques portent sur une tâche.

Les chiffres proviennent de scénarios simulés qui illustrent une question de recherche. Ils ne constituent ni des estimations empiriques ni une preuve d’efficacité sur le terrain.

## Exécution et vérification

Enregistrez `index.html` et ouvrez-le dans un navigateur. Les calculs et les exports s’effectuent en local. Après téléchargement, aucune installation, connexion Internet, création de compte ou transmission de données n’est nécessaire.

Avec Node.js 18 ou une version ultérieure, vérifiez le modèle et testez les trois scénarios prédéfinis ainsi que les 81 combinaisons de paramètres.

```bash
node model.test.js
node scenarios.test.js
```

La page autonome reprend le calcul de `model.js`. Après toute modification du modèle, lancez `node sync.js` pour actualiser la copie intégrée. Le tableau et la capture d’écran du README correspondent aux paramètres initiaux.

[Parcourir les logiciels de recherche](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

## Expériences associées dans ce dépôt

- [Passeports produits fédérés](https://kimphuctran.github.io/task-relative-intelligence/experiments/federated-product-passports/?lang=fr) · Quatre usines peuvent-elles prédire le facteur carbone d’une cinquième ? [Code et hypothèses](https://github.com/kimphuctran/task-relative-intelligence/tree/master/experiments/federated-product-passports)  
  Manuscrit associé · [*Transferring textile process impact factors between suppliers for use in digital product passports*](https://github.com/kimphuctran/task-relative-intelligence/tree/master/experiments/federated-product-passports#related-manuscript)  
  Kim Duc Tran, Xianyi Zeng, Xuemei Ding et Kim Phuc Tran

[Découvrir les 17 laboratoires interactifs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=fr)
