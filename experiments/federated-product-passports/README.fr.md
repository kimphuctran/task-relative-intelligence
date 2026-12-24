# Passeports produits fédérés

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

Kim Duc Tran · Xianyi Zeng · Xuemei Ding · [Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran)

## Quatre usines peuvent-elles prédire le facteur carbone d’une cinquième ?

Quatre usines textiles apprennent ensemble un facteur carbone de teinture. Une nouvelle usine utilise un procédé différent. Avant d’utiliser le passeport, comparez l’intervalle de prédiction des partenaires à celui recalibré sur des lots locaux.

[Ouvrir le laboratoire](https://kimphuctran.github.io/task-relative-intelligence/experiments/federated-product-passports/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/task-relative-intelligence/raw/refs/heads/master/experiments/federated-product-passports/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*Transferring textile process impact factors between suppliers for use in digital product passports*  
Kim Duc Tran, Xianyi Zeng, Xuemei Ding et Kim Phuc Tran · **En cours d’évaluation**

[![Facteurs carbone de 40 nouveaux lots de teinture](preview.webp)](https://kimphuctran.github.io/task-relative-intelligence/experiments/federated-product-passports/?lang=fr)

### Origine de la recherche

En **2020**, Kim Phuc Tran a pris la direction d’un projet d’apprentissage fédéré en santé et rejoint la chaire Tex-CARE sur la mode circulaire. Comment un fournisseur textile peut-il vérifier l’incertitude d’une estimation environnementale apprise dans d’autres usines ?

Le manuscrit antérieur s’intitulait *FedLCA-DPP: Federated environmental-factor estimation with calibrated uncertainty and tamper-evident evidence for textile digital product passports*.

## Première expérience

Épinglez le nouveau procédé et essayez 120 lots d’étalonnage locaux. L’estimation partagée change-t-elle ? Comparez le nombre de lots hors limites et la largeur de l’intervalle.

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Estimation partagée | Intervalle de prédiction | Couverture de test | Interprétation |
|---|---:|---:|---:|---|
| Nouveau procédé | 2.05 | 1.65–2.54 | 52.5% | L’intervalle groupé manque la cible de la nouvelle usine |
| Recalibrage local | 2.05 | 1.50–2.79 | 92.5% | L’étalonnage local atteint la cible sur cet échantillon |
| Procédé similaire | 2.05 | 1.65–2.54 | 95% | L’intervalle groupé atteint la cible sur cet échantillon |

L’intervalle groupé mesure 0.89 kg CO₂e par kg et manque 19 lots sur 40. Vérifiez les données locales et l’unité du procédé avant d’utiliser la valeur du passeport.

## Question de recherche et hypothèses

Les usines et les lots de cet exemple sont fictifs. Les résultats se rapportent uniquement à cet exemple.

Un modèle partagé peut donner une estimation plausible tout en sous-estimant la variabilité chez un nouveau fournisseur. Cet exercice simulé distingue l’apprentissage fédéré des contrôles locaux d’incertitude pour un passeport numérique de produit.

```text
w = Σ nᵢwᵢ / Σ nᵢ    ·    Interval = 2 × exp(w ± q)
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Écarts entre usines | 0–30 % | 12 % |
| Décalage de la nouvelle usine | -40–60 % | 28 % |
| Couverture cible | 80–95 % | 90 % |
| Lots d’étalonnage locaux | 0–160 | 0 |

Chaque usine estime le logarithme moyen du rapport wᵢ à un facteur fictif de 2. Un tour d’agrégation pondère les moyennes par 30, 40, 50 et 60 lots d’apprentissage. Les facteurs sous-jacents s’écartent de 2 de −d, −d/3, d/3 et d, où d règle les écarts entre usines. Le décalage de la nouvelle usine est aussi relatif à 2. Tous les lots ont un bruit logarithmique simulé d’écart-type 0,08.

Classez les erreurs logarithmiques absolues sur 40 lots distincts par partenaire ou sur les lots locaux d’étalonnage disponibles. Le rayon q est l’erreur de rang croissant ceil((N + 1) × fraction cible) parmi N erreurs. La couverture des 40 lots tests est descriptive. Le transfert peut rompre l’échangeabilité. L’intervalle porte sur un facteur de procédé et ne certifie ni l’empreinte ni les données sources.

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

[Découvrir les 17 laboratoires interactifs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=fr)
