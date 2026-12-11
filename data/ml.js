// Partie 4 : Machine learning
COURSE.push({
id:"ML", title:"Machine learning", short:"ML", color:"#C2410C", icon:"🤖",
why:"C'est le cœur du master. Le test pose surtout des questions de concepts et de petits calculs.",
lessons:[
{ id:"ML1", title:"Les grandes familles", steps:[
 {type:"mcq", pre:true, q:"Devine : on veut regrouper des clients en groupes, sans savoir à l'avance quels groupes existent. C'est…", options:["de l'apprentissage non supervisé","de l'apprentissage supervisé","de l'apprentissage par renforcement","de la régression"], answer:0, explain:"Pas d'étiquettes (labels) ⇒ non supervisé. Ici, du clustering."},
 {type:"learn", title:"3 façons d'apprendre", html:"• <b>Supervisé</b> : on a les bonnes réponses (labels). Ex. : photos étiquetées chat / chien.<br>• <b>Non supervisé</b> : pas de labels, on cherche une structure. Ex. : clustering, PCA.<br>• <b>Par renforcement</b> : un agent agit et reçoit des récompenses. Ex. : un robot, un jeu."},
 {type:"learn", title:"Régression ou classification ?", html:"• <b>Régression</b> : prédire un <b>nombre</b> (prix, température).<br>• <b>Classification</b> : prédire une <b>classe</b> (spam / pas spam).<br><br>Piège célèbre : la <b>régression logistique</b> est un modèle de <b>classification</b>. Elle sort une probabilité (sigmoïde), puis on coupe à 0,5."},
 {type:"match", q:"Associe chaque tâche à son type.", pairs:[["Prédire le prix d'une maison","Régression"],["Détecter un spam","Classification"],["Grouper des clients","Clustering"],["Apprendre à jouer aux échecs","Renforcement"]], explain:"Nombre ⇒ régression ; classe ⇒ classification ; pas de label ⇒ clustering ; récompense ⇒ renforcement."},
 {type:"tf", q:"La régression logistique sert à prédire une valeur continue.", answer:false, explain:"Elle sert à la classification (sortie = probabilité d'une classe)."},
 {type:"match", q:"Associe le modèle à ce qu'il produit et à sa perte.", pairs:[["Régression linéaire","un nombre, perte MSE"],["Régression logistique","une probabilité, entropie croisée"],["k-means","des groupes (clusters)"],["PCA","des directions de variance maximale"]], explain:"MSE pour la régression, entropie croisée (cross-entropy) pour la classification."}
]},
{ id:"ML2", title:"Surapprentissage et validation", steps:[
 {type:"learn", title:"Overfitting et underfitting", html:"• <b>Surapprentissage (overfitting)</b> : excellent sur les données d'entraînement, mauvais sur de nouvelles données. Le modèle a « appris par cœur ».<br>• <b>Sous-apprentissage (underfitting)</b> : mauvais partout. Le modèle est trop simple."},
 {type:"mcq", q:"Train : 99 %. Test : 62 %. Diagnostic ?", options:["Surapprentissage","Sous-apprentissage","Modèle parfait","Données trop nombreuses"], answer:0, explain:"Grand écart entre train et test ⇒ overfitting."},
 {type:"mcq", q:"Train : 55 %. Test : 54 %. Diagnostic ?", options:["Sous-apprentissage","Surapprentissage","Fuite de données","Modèle parfait"], answer:0, explain:"Mauvais partout ⇒ modèle trop simple (underfitting)."},
 {type:"learn", title:"Les remèdes", html:"Contre le <b>surapprentissage</b> : plus de données, <b>régularisation</b> (L1, L2), modèle plus simple, <b>dropout</b>, arrêt précoce (early stopping), augmentation de données.<br>Contre le <b>sous-apprentissage</b> : modèle plus complexe, plus de variables, entraîner plus longtemps."},
 {type:"mcq", q:"Laquelle NE réduit PAS le surapprentissage ?", options:["Ajouter beaucoup de couches au réseau","Ajouter du dropout","Ajouter une régularisation L2","Collecter plus de données"], answer:0, explain:"Un modèle plus grand surapprend encore plus."},
 {type:"learn", title:"Biais et variance", html:"• Modèle trop simple ⇒ <b>biais élevé</b> (underfitting)<br>• Modèle trop complexe ⇒ <b>variance élevée</b> (overfitting)<br>Le bon modèle équilibre les deux."},
 {type:"learn", title:"Train, validation, test", html:"• <b>Train</b> : pour apprendre les poids<br>• <b>Validation</b> : pour choisir les hyperparamètres (k, profondeur, η…)<br>• <b>Test</b> : une seule fois, à la fin. <b>Jamais</b> pour régler quoi que ce soit.<br><br><b>Validation croisée k-fold</b> : on coupe les données en k morceaux ; chacun sert une fois de validation ⇒ k entraînements."},
 {type:"num", q:"Validation croisée 5-fold avec 3 valeurs d'hyperparamètre à tester. Combien d'entraînements en tout ?", answer:15, explain:"5 entraînements par valeur × 3 valeurs = 15."},
 {type:"tf", q:"On peut choisir le meilleur hyperparamètre en regardant le score sur le jeu de test.", answer:false, explain:"Non : ça « triche ». On utilise la validation ; le test reste pour la mesure finale."},
 {type:"mcq", q:"Régularisation qui met certains poids exactement à zéro ?", options:["L1 (lasso)","L2 (ridge)","Dropout","Batch normalization"], answer:0, explain:"L1 rend le modèle « creux » (sparse). L2 rend les poids petits sans les annuler."}
]},
{ id:"ML3", title:"Métriques d'évaluation", steps:[
 {type:"learn", title:"La matrice de confusion", html:"• <b>TP</b> : vrais positifs (malade, détecté)<br>• <b>FP</b> : faux positifs (sain, mais alerte)<br>• <b>FN</b> : faux négatifs (malade, raté)<br>• <b>TN</b> : vrais négatifs"},
 {type:"learn", title:"Les 4 formules", html:"• <b>Accuracy</b> = (TP + TN) / total<br>• <b>Précision</b> = TP / (TP + FP) : quand je dis « positif », ai-je raison ?<br>• <b>Rappel (recall)</b> = TP / (TP + FN) : combien de vrais positifs ai-je trouvés ?<br>• <b>F1</b> = 2PR / (P + R)"},
 {type:"num", q:"TP = 40, FP = 10, FN = 20, TN = 30. Accuracy ? (décimal)", answer:0.7, tol:0.001, explain:"(40 + 30) / 100 = 0,70."},
 {type:"num", q:"Même tableau. Précision ? (décimal)", answer:0.8, tol:0.001, explain:"40 / (40 + 10) = 0,80."},
 {type:"num", q:"Même tableau. Rappel ? (décimal, 2 chiffres)", answer:0.667, tol:0.005, explain:"40 / (40 + 20) ≈ 0,67."},
 {type:"num", q:"Précision 0,5 et rappel 1. F1 ? (décimal, 2 chiffres)", answer:0.667, tol:0.005, explain:"2 × 0,5 × 1 / 1,5 ≈ 0,67."},
 {type:"mcq", q:"Détection de cancer : quelle métrique est la plus importante ?", options:["Le rappel (ne rater aucun malade)","La précision","L'accuracy","Le temps de calcul"], answer:0, explain:"Un faux négatif (malade raté) coûte très cher : on veut un rappel élevé."},
 {type:"tf", q:"Sur 99 % de négatifs, un modèle qui dit toujours « négatif » a 99 % d'accuracy : c'est un bon modèle.", answer:false, explain:"Il ne détecte rien (rappel = 0). Avec des classes déséquilibrées, l'accuracy trompe."}
]},
{ id:"ML4", title:"Les algorithmes classiques", steps:[
 {type:"match", q:"Associe chaque algorithme à son idée.", pairs:[["k-NN","vote des k voisins les plus proches"],["Arbre de décision","questions oui/non successives"],["Random forest","beaucoup d'arbres qui votent (bagging)"],["SVM","la plus grande marge entre les classes"],["k-means","k centres recalculés à chaque tour"]], explain:"Une phrase par algorithme suffit pour la plupart des questions."},
 {type:"learn", title:"k-NN et arbres", html:"• <b>k-NN</b> : k petit ⇒ suit le bruit (overfitting) ; k grand ⇒ trop lisse (underfitting).<br>• <b>Arbre</b> : on coupe pour rendre les groupes les plus « purs ». Mesures : <b>Gini</b> = 1 − Σpᵢ², <b>entropie</b> = −Σpᵢ log₂ pᵢ. Profondeur grande ⇒ overfitting."},
 {type:"num", q:"Un nœud contient 50 % de classe A et 50 % de B. Indice de Gini ?", answer:0.5, tol:0.001, explain:"1 − (0,5² + 0,5²) = 1 − 0,5 = 0,5 (impureté maximale pour 2 classes)."},
 {type:"num", q:"Même nœud (50/50). Entropie en bits ?", answer:1, tol:0.001, explain:"−2 × 0,5 × log₂(0,5) = 1 bit."},
 {type:"learn", title:"Ensembles et SVM", html:"• <b>Bagging</b> (random forest) : modèles en parallèle sur des échantillons différents ⇒ réduit la <b>variance</b>.<br>• <b>Boosting</b> (XGBoost, AdaBoost) : modèles en série, chacun corrige les erreurs du précédent ⇒ réduit le <b>biais</b>.<br>• <b>SVM</b> : maximise la marge ; le <b>kernel</b> permet des frontières non linéaires."},
 {type:"learn", title:"k-means et PCA", html:"<b>k-means</b> : 1) placer k centres ; 2) chaque point va au centre le plus proche ; 3) chaque centre devient la moyenne de ses points ; 4) recommencer.<br><b>PCA</b> : trouve les directions de <b>variance maximale</b> = vecteurs propres de la matrice de covariance. Sert à réduire la dimension."},
 {type:"order", q:"Remets dans l'ordre l'algorithme k-means.", items:["Choisir k centres au hasard","Affecter chaque point au centre le plus proche","Recalculer chaque centre (moyenne de ses points)","Répéter jusqu'à ce que les centres ne bougent plus"], explain:"Deux étapes qui alternent : affecter, puis recalculer."},
 {type:"num", q:"k-means 1D : points 1, 2, 9, 10, centres de départ 0 et 8. Nouveau premier centre après un tour ?", answer:1.5, tol:0.001, explain:"1 et 2 vont au centre 0 ; 9 et 10 au centre 8. Moyenne de 1 et 2 = 1,5."},
 {type:"mcq", q:"Le boosting réduit surtout…", options:["le biais","la variance","le nombre de données","le temps de calcul"], answer:0, explain:"Boosting ⇒ biais ; bagging ⇒ variance."}
]},
{ id:"ML5", title:"Réseaux de neurones", steps:[
 {type:"learn", title:"Un neurone", html:"Sortie = activation(<b>w·x + b</b>).<br>Activations : <b>ReLU</b>(x) = max(0, x) ; <b>sigmoïde</b> (probabilité, 2 classes) ; <b>softmax</b> (probabilités sur plusieurs classes, somme = 1) ; tanh."},
 {type:"num", q:"ReLU(−3) + ReLU(2) = ?", answer:2, explain:"max(0, −3) + max(0, 2) = 0 + 2 = 2."},
 {type:"learn", title:"Compter les paramètres", html:"Couche dense de n entrées vers m sorties : <b>n × m poids + m biais</b>.<br>Exemple : 784 → 128 : 784 × 128 + 128 = 100 480."},
 {type:"num", q:"Couche dense 100 → 10. Nombre de paramètres ?", answer:1010, explain:"100 × 10 + 10 = 1 010."},
 {type:"num", q:"Réseau 4 → 3 → 2 (deux couches denses). Paramètres en tout ?", answer:23, explain:"(4×3 + 3) + (3×2 + 2) = 15 + 8 = 23."},
 {type:"learn", title:"Convolution", html:"Taille de sortie = <b>(n + 2p − k) / s + 1</b> (on arrondit la division vers le bas)<br>n = taille d'entrée, k = taille du filtre, p = padding, s = pas (stride)."},
 {type:"num", q:"Image 32×32, filtre 5×5, sans padding, pas 1. Taille de sortie ?", answer:28, explain:"(32 − 5)/1 + 1 = 28."},
 {type:"num", q:"Image 28×28, filtre 3×3, padding 1, pas 2. Taille de sortie ?", answer:14, explain:"(28 + 2 − 3)/2 = 13,5, arrondi vers le bas : 13. Puis + 1 = 14."},
 {type:"learn", title:"Entraînement", html:"• <b>Rétropropagation</b> (backpropagation) = règle de la chaîne pour calculer le gradient de chaque poids.<br>• <b>Époque</b> = un passage sur toutes les données.<br>• Nombre de mises à jour = époques × (N / taille du batch)."},
 {type:"num", q:"N = 1 000 exemples, batch de 100, 5 époques. Nombre de mises à jour des poids ?", answer:50, explain:"5 × (1 000 / 100) = 50."},
 {type:"tf", q:"La rétropropagation repose sur la règle de la chaîne des dérivées.", answer:true, explain:"Oui : on dérive couche par couche, de la sortie vers l'entrée."}
]}
],
recap:{
 points:[
  "Supervisé (labels), non supervisé (clustering, PCA), renforcement (récompenses).",
  "Régression = nombre ; classification = classe. Logistique = classification.",
  "Overfitting : train ≫ test. Remèdes : données, régularisation, dropout, modèle plus simple.",
  "Hyperparamètres sur la validation, jamais sur le test. k-fold = k entraînements.",
  "Précision = TP/(TP+FP) ; rappel = TP/(TP+FN) ; F1 = 2PR/(P+R). Classes déséquilibrées : l'accuracy trompe.",
  "L1 met des poids à zéro ; L2 les rend petits. Bagging ⇒ variance ; boosting ⇒ biais.",
  "Gini = 1 − Σp² ; entropie = −Σp log₂ p. PCA = vecteurs propres de la covariance.",
  "Dense n→m : nm + m paramètres. Convolution : (n + 2p − k)/s + 1. Mises à jour = époques × N/batch."
 ],
 quiz:[
  {type:"mcq", q:"Prédire si un client va partir (oui/non) : quel modèle convient ?", options:["Régression logistique","Régression linéaire","k-means","PCA"], answer:0, explain:"Oui/non ⇒ classification ⇒ logistique."},
  {type:"mcq", q:"Train 98 %, validation 70 %. Que faire ?", options:["Ajouter de la régularisation","Rendre le modèle plus grand","Supprimer la validation","Entraîner plus longtemps"], answer:0, explain:"C'est de l'overfitting."},
  {type:"num", q:"TP = 30, FN = 10, FP = 20. Rappel ? (décimal)", answer:0.75, tol:0.001, explain:"30 / 40 = 0,75."},
  {type:"num", q:"Même cas. Précision ? (décimal)", answer:0.6, tol:0.001, explain:"30 / 50 = 0,6."},
  {type:"num", q:"Nœud : 80 % classe A, 20 % classe B. Gini ? (décimal)", answer:0.32, tol:0.001, explain:"1 − (0,64 + 0,04) = 0,32."},
  {type:"num", q:"Couche dense 50 → 20. Paramètres ?", answer:1020, explain:"50 × 20 + 20 = 1 020."},
  {type:"num", q:"Entrée 64, filtre 3, padding 1, pas 1. Sortie ?", answer:64, explain:"(64 + 2 − 3)/1 + 1 = 64 (padding « same »)."},
  {type:"num", q:"N = 6 000, batch 200, 3 époques. Mises à jour ?", answer:90, explain:"3 × 30 = 90."},
  {type:"mcq", q:"Que calcule la PCA ?", options:["Les directions de variance maximale","Les centres des clusters","La frontière de marge maximale","Les poids d'un réseau"], answer:0, explain:"Vecteurs propres de la covariance."},
  {type:"tf", q:"Un k très petit dans k-NN a tendance à surapprendre.", answer:true, explain:"k = 1 suit chaque point, y compris le bruit."}
 ]
}
});
