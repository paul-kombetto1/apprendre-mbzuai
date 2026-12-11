// Partie 2 : Probabilités et statistiques
// Chaque leçon commence par le cours, puis quelques exercices pour vérifier.
COURSE.push({
id:"PS", title:"Probabilités et statistiques", short:"Probas", color:"#7C3AED", icon:"🎲",
why:"Un modèle d'IA ne dit pas « c'est un chat », il dit « chat à 92 % ». Et on évalue tout modèle avec des statistiques.",
lessons:[
{ id:"PS1", title:"Les règles de base", steps:[
 {type:"learn", title:"Probabilité = favorables / possibles", html:"Quand tous les résultats ont la même chance (dé équilibré, pièce, tirage au hasard) :<br><b>P(A) = nombre de cas favorables / nombre de cas possibles</b><div class='ex'><b>Exemple</b> : on lance un dé. P(obtenir un nombre pair) = 3/6 = 1/2 (les cas 2, 4, 6).</div><div class='ex'><b>Deux dés</b> : il y a 6 × 6 = <b>36</b> cas possibles. La somme 7 s'obtient de 6 façons (1+6, 2+5, 3+4, 4+3, 5+2, 6+1), donc P(somme = 7) = 6/36 = 1/6. C'est la somme la plus probable.</div><div class='piege'>Une probabilité est toujours entre <b>0 et 1</b>. Si tu trouves 1,2 ou −0,1, il y a une erreur.</div>"},
 {type:"learn", title:"Le contraire et le « ou »", html:"<b>Le contraire</b> : P(non A) = 1 − P(A).<br>S'il y a 30 % de chances de pluie, il y a 70 % de chances qu'il ne pleuve pas.<br><br><b>Le « ou »</b> : P(A ou B) = P(A) + P(B) − P(A et B).<br>On retire P(A et B) parce que les cas où A et B arrivent ensemble ont été comptés deux fois.<div class='ex'><b>Exemple</b> : dans une classe, 50 % font du foot, 40 % du basket, 20 % les deux.<br>P(foot ou basket) = 0,5 + 0,4 − 0,2 = 0,7.</div>"},
 {type:"num", q:"P(A) = 0,6, P(B) = 0,3, P(A et B) = 0,1. P(A ou B) = ?", answer:0.8, tol:0.001, explain:"0,6 + 0,3 − 0,1 = 0,8."},
 {type:"learn", title:"L'astuce « au moins un »", html:"Pour calculer « au moins un succès », il y a souvent beaucoup de cas (1 succès, 2 succès, 3…). Il est bien plus simple de passer par le contraire :<br><b>P(au moins un) = 1 − P(aucun)</b><div class='ex'><b>Exemple guidé</b> : on lance 3 pièces. P(au moins un pile) ?<br>1. Le contraire de « au moins un pile » est « aucun pile » (3 faces).<br>2. P(3 faces) = 1/2 × 1/2 × 1/2 = 1/8<br>3. Donc P(au moins un pile) = 1 − 1/8 = 7/8 = 0,875</div><div class='retiens'>Dès que tu lis « au moins un », pense tout de suite : <b>1 − P(aucun)</b>.</div>"},
 {type:"num", q:"Un tireur touche la cible 1 fois sur 2. Il tire 4 fois (tirs indépendants). P(au moins une touche) ? (décimal)", answer:0.9375, tol:0.001, explain:"1 − (1/2)⁴ = 1 − 1/16 = 15/16 = 0,9375."},
 {type:"tf", q:"Un événement de probabilité 0,3 a pour contraire un événement de probabilité 0,3.", answer:false, explain:"Contraire : 1 − 0,3 = 0,7."}
]},
{ id:"PS2", title:"Conditionnelle et indépendance", steps:[
 {type:"learn", title:"Probabilité « sachant que »", html:"P(A | B) se lit « probabilité de A <b>sachant</b> B ». On sait déjà que B est arrivé, et on se demande si A est vrai.<br><b>P(A | B) = P(A et B) / P(B)</b><br><br>Idée : on <b>réduit l'univers</b> aux seuls cas où B est vrai, puis on regarde la part où A l'est aussi.<div class='ex'><b>Exemple</b> : on lance un dé. Sachant que le résultat est pair, quelle est la probabilité d'avoir un 6 ?<br>L'univers devient {2, 4, 6}. Un seul de ces cas est 6. Réponse : 1/3.</div><div class='piege'><b>Piège</b> : P(A | B) ≠ P(B | A). « Être malade sachant que le test est positif » n'est pas « avoir un test positif sachant qu'on est malade ». C'est tout le sujet de la formule de Bayes.</div>"},
 {type:"learn", title:"L'indépendance", html:"A et B sont <b>indépendants</b> si savoir que l'un est arrivé ne change pas la chance de l'autre. Dans ce cas :<br><b>P(A et B) = P(A) × P(B)</b><div class='ex'><b>Exemple</b> : deux lancers de pièce. P(pile puis pile) = 1/2 × 1/2 = 1/4.</div><div class='piege'><b>Indépendant ≠ incompatible</b>.<br>• Incompatibles : A et B ne peuvent pas arriver ensemble, P(A et B) = 0 (ex. : obtenir 1 et 6 sur le même dé).<br>• Indépendants : ils peuvent arriver ensemble, et l'un n'influence pas l'autre.</div>"},
 {type:"num", q:"A et B indépendants, P(A) = 0,3 et P(B) = 0,5. P(A et B) = ?", answer:0.15, tol:0.001, explain:"0,3 × 0,5 = 0,15."},
 {type:"learn", title:"Tirages avec ou sans remise", html:"Une urne contient 3 boules rouges et 2 bleues. On tire 2 boules.<br><br><b>Avec remise</b> (on remet la boule) : les tirages sont indépendants.<br>P(2 rouges) = 3/5 × 3/5 = 9/25 = 0,36<br><br><b>Sans remise</b> (on garde la boule) : le 2e tirage dépend du 1er. Il reste une rouge de moins et une boule de moins.<br>P(2 rouges) = 3/5 × <b>2/4</b> = 6/20 = 0,3<div class='retiens'>Sans remise : à chaque tirage, <b>le haut et le bas de la fraction baissent de 1</b>.</div>"},
 {type:"num", q:"Urne : 4 blanches, 1 noire. 2 tirages SANS remise. P(2 blanches) ? (décimal)", answer:0.6, tol:0.001, explain:"4/5 × 3/4 = 12/20 = 0,6."},
 {type:"num", q:"Même urne (4 blanches, 1 noire), AVEC remise. P(2 blanches) ? (décimal)", answer:0.64, tol:0.001, explain:"4/5 × 4/5 = 16/25 = 0,64."},
 {type:"tf", q:"P(A | B) est toujours égal à P(B | A).", answer:false, explain:"Non ! « malade sachant test positif » ≠ « test positif sachant malade »."}
]},
{ id:"PS3", title:"Bayes", steps:[
 {type:"learn", title:"Le problème que Bayes résout", html:"On connaît souvent P(B | A) mais on veut P(A | B).<div class='ex'><b>Situation</b> : une maladie touche 1 % des gens. Un test détecte 99 % des malades, mais il est aussi positif chez 5 % des personnes saines. Tu es testé positif. Quelle est la probabilité que tu sois vraiment malade ?</div>Beaucoup répondent 99 %. La vraie réponse est environ <b>17 %</b>. Pourquoi ? Parce qu'il y a énormément de gens sains, donc même 5 % d'entre eux, ça fait beaucoup de faux positifs."},
 {type:"learn", title:"La méthode des 10 000 personnes", html:"Au lieu d'une formule, imagine <b>10 000 personnes</b> et compte :<br>1. Malades : 1 % de 10 000 = 100. Parmi eux, 99 % sont positifs : <b>99 vrais positifs</b>.<br>2. Sains : 9 900. Parmi eux, 5 % sont positifs : <b>495 faux positifs</b>.<br>3. Total des positifs : 99 + 495 = 594.<br>4. P(malade | positif) = 99 / 594 ≈ <b>0,17</b><div class='retiens'>Sous la pression du chrono, cette méthode est la plus sûre : <b>vrais positifs / tous les positifs</b>.</div>"},
 {type:"learn", title:"La formule de Bayes", html:"<b>P(A | B) = P(B | A) × P(A) / P(B)</b><br>avec P(B) = P(B | A)·P(A) + P(B | non A)·P(non A)<br><br>Avec l'exemple : P(malade | +) = 0,99 × 0,01 / (0,99 × 0,01 + 0,05 × 0,99) ≈ 0,17. C'est exactement le calcul des 10 000 personnes.<div class='retiens'><b>En ML</b> : le classifieur <b>Naive Bayes</b> (filtres anti-spam) repose sur cette formule.</div>"},
 {type:"num", q:"2 % de fraudes. Un détecteur repère 90 % des fraudes et alerte à tort sur 10 % des transactions normales. P(fraude | alerte) ? (décimal, 2 chiffres)", answer:0.155, tol:0.006, explain:"Sur 10 000 : 200 fraudes → 180 alertes ; 9 800 normales → 980 alertes. 180 / 1 160 ≈ 0,155."},
 {type:"num", q:"Usine : machine A fait 60 % des pièces (3 % défectueuses), B fait 40 % (5 % défectueuses). Une pièce est défectueuse : P(elle vient de A) ? (décimal)", answer:0.4737, tol:0.005, explain:"Sur 1 000 pièces : A 600 → 18 défauts ; B 400 → 20 défauts. 18 / 38 ≈ 0,474."}
]},
{ id:"PS4", title:"Dénombrement", steps:[
 {type:"learn", title:"La question à se poser : l'ordre compte-t-il ?", html:"Pour compter des possibilités, demande-toi d'abord si l'ordre compte.<br><br>• <b>Oui</b> (un classement, un code, des rôles différents) ⇒ on multiplie les choix étape par étape.<br>• <b>Non</b> (une équipe, une main de cartes, un groupe) ⇒ on utilise les combinaisons C(n, k).<div class='ex'><b>Avec ordre</b> : un président et un vice-président parmi 5 personnes : 5 choix pour le président, puis 4 pour le vice-président = 5 × 4 = 20.<br><b>Sans ordre</b> : 2 délégués parmi 5 personnes : chaque paire a été comptée 2 fois, donc 20 / 2 = 10.</div>"},
 {type:"learn", title:"Les trois formules", html:"• <b>Ranger n objets</b> : n! = n × (n−1) × … × 1. Exemple : 4 livres sur une étagère = 4! = 24.<br>• <b>Choisir k parmi n</b> (sans ordre) : <b>C(n, k) = n! / (k! (n−k)!)</b><br>• <b>Répétitions permises</b> : un code de 3 chiffres = 10 × 10 × 10 = 1 000.<div class='ex'><b>Calcul rapide de C(n, k)</b> : en haut, k nombres en descendant depuis n ; en bas, k!.<br>C(6, 2) = (6 × 5) / (2 × 1) = 15<br>C(5, 3) = (5 × 4 × 3) / (3 × 2 × 1) = 10</div><div class='retiens'>C(n, k) = C(n, n−k). Choisir 3 personnes parmi 5, c'est pareil que choisir les 2 qui restent : C(5, 3) = C(5, 2) = 10.</div>"},
 {type:"num", q:"C(7, 2) = ?", answer:21, explain:"7 × 6 / 2 = 21."},
 {type:"num", q:"Combien d'équipes de 3 peut-on former avec 5 personnes ?", answer:10, explain:"L'ordre ne compte pas : C(5, 3) = 10."},
 {type:"mcq", q:"Choisir un président ET un vice-président parmi 6 personnes. Nombre de façons ?", options:["30","15","36","6"], answer:0, explain:"Ici l'ordre compte (rôles différents) : 6 × 5 = 30."}
]},
{ id:"PS5", title:"Espérance, variance et lois", steps:[
 {type:"learn", title:"L'espérance : la moyenne à long terme", html:"Une variable aléatoire X prend des valeurs avec certaines probabilités. Son <b>espérance</b> est la moyenne qu'on obtiendrait en répétant l'expérience un très grand nombre de fois :<br><b>E[X] = Σ x × P(X = x)</b><div class='ex'><b>Exemple</b> : un dé équilibré. E[X] = (1 + 2 + 3 + 4 + 5 + 6) / 6 = 3,5.<br><b>Exemple</b> : un jeu où tu gagnes 10 avec P = 0,2 et 0 sinon. E = 10 × 0,2 = 2.</div>Règle : <b>E[aX + b] = a·E[X] + b</b> et E[X + Y] = E[X] + E[Y] (toujours)."},
 {type:"learn", title:"La variance : la dispersion", html:"La <b>variance</b> mesure à quel point X s'écarte de sa moyenne :<br>Var(X) = E[X²] − (E[X])². L'<b>écart-type</b> σ = √Var(X).<br><br>Les règles à connaître :<br>• <b>Var(aX + b) = a² Var(X)</b> : le b disparaît (décaler ne change pas la dispersion), le a passe au carré<br>• Si X et Y sont indépendants : Var(X + Y) = Var X + Var Y<br>• et aussi <b>Var(X − Y) = Var X + Var Y</b><div class='piege'><b>Piège</b> : Var(X − Y) n'est pas Var X − Var Y. Les variances s'additionnent toujours, car soustraire ajoute aussi de l'incertitude.</div>"},
 {type:"num", q:"Var(X) = 4. Var(3X + 7) = ?", answer:36, explain:"3² × 4 = 36. Le +7 ne change pas la dispersion."},
 {type:"learn", title:"Les lois à reconnaître", html:"• <b>Bernoulli(p)</b> : un seul essai, succès ou échec. Moyenne p, variance p(1−p).<br>• <b>Binomiale(n, p)</b> : nombre de succès sur n essais indépendants. Moyenne <b>np</b>, variance <b>np(1−p)</b>.<br>&nbsp;&nbsp;P(X = k) = C(n, k) × pᵏ × (1−p)ⁿ⁻ᵏ<br>• <b>Poisson(λ)</b> : nombre d'événements rares sur une durée (appels, pannes). Moyenne = variance = <b>λ</b>.<br>• <b>Uniforme[a, b]</b> : toutes les valeurs ont la même chance. Moyenne (a+b)/2, variance (b−a)²/12.<br>• <b>Exponentielle(λ)</b> : temps d'attente avant un événement. Moyenne 1/λ.<div class='ex'><b>Exemple</b> : X ~ Binomiale(3 ; 0,5). P(X = 2) = C(3, 2) × 0,5² × 0,5 = 3 × 0,125 = 0,375.</div>"},
 {type:"match", q:"Associe chaque situation à sa loi.", pairs:[["Nombre de piles sur 10 lancers","Binomiale"],["Un seul lancer : pile ou face","Bernoulli"],["Nombre d'appels reçus en 1 heure","Poisson"],["Temps d'attente du prochain bus","Exponentielle"]], explain:"Reconnaître la loi, c'est la moitié du travail."},
 {type:"num", q:"X ~ Binomiale(10 ; 0,5). Var(X) = ?", answer:2.5, tol:0.001, explain:"np(1−p) = 10 × 0,5 × 0,5 = 2,5."},
 {type:"num", q:"X et Y indépendants, Var X = 2, Var Y = 3. Var(X − Y) = ?", answer:5, explain:"Var(X − Y) = Var X + Var Y = 5."}
]},
{ id:"PS6", title:"Loi normale et statistiques", steps:[
 {type:"learn", title:"La loi normale (la courbe en cloche)", html:"Beaucoup de mesures (tailles, notes, erreurs) suivent une courbe en cloche, centrée sur la moyenne μ, avec un écart-type σ.<br><br>La règle <b>68 – 95 – 99,7</b> :<br>• environ 68 % des valeurs sont entre μ − σ et μ + σ<br>• 95 % entre μ − 2σ et μ + 2σ<br>• 99,7 % entre μ − 3σ et μ + 3σ<div class='ex'><b>Exemple</b> : QI, μ = 100, σ = 15. Entre 85 et 115 : 68 %. Entre 70 et 130 : 95 %.</div>Le <b>z-score</b> z = (x − μ) / σ dit « à combien d'écarts-types de la moyenne » se trouve x. Avec μ = 50, σ = 10, x = 65 donne z = 1,5."},
 {type:"num", q:"μ = 10, σ = 2. Quel pourcentage des valeurs entre 8 et 12 ?", answer:68, tol:0.5, explain:"8 et 12 sont à ±1σ : environ 68 %."},
 {type:"learn", title:"Le théorème central limite (CLT)", html:"Si on fait la <b>moyenne</b> de n observations, cette moyenne suit à peu près une loi normale, <b>quelle que soit la loi de départ</b> :<br>• centrée sur μ<br>• avec un écart-type <b>σ / √n</b>, appelé <b>erreur standard</b><div class='ex'><b>Exemple</b> : σ = 20 et n = 100. Erreur standard = 20 / √100 = 2.</div><div class='retiens'>Pour diviser l'erreur par 2, il faut <b>4 fois plus</b> de données (√4 = 2).</div>"},
 {type:"learn", title:"Moyenne, médiane, corrélation", html:"• <b>Médiane</b> = la valeur du milieu quand on range les données. Elle <b>résiste aux valeurs extrêmes</b> (outliers), la moyenne non.<br>&nbsp;&nbsp;Données 1, 3, 7, 9, 100 : médiane 7, moyenne 24 (tirée par le 100).<br>• <b>Corrélation</b> : entre −1 et 1. Proche de ±1 = relation linéaire forte ; le signe donne le sens. −0,9 est une relation forte, en sens inverse.<br>• <b>Corrélation ≠ causalité</b>.<br>• Indépendants ⇒ covariance nulle. Mais covariance nulle n'implique pas l'indépendance (exemple : Y = X² avec X symétrique autour de 0)."},
 {type:"num", q:"σ = 12, n = 36. Erreur standard de la moyenne ?", answer:2, explain:"12 / √36 = 12 / 6 = 2."},
 {type:"mcq", q:"Salaires : 9 personnes à 300 et 1 à 50 000. Meilleur résumé du salaire « typique » ?", options:["La médiane","La moyenne","Le maximum","La variance"], answer:0, explain:"La médiane (300) n'est pas tirée par la valeur extrême."},
 {type:"tf", q:"Si deux variables ont une covariance nulle, elles sont forcément indépendantes.", answer:false, explain:"Faux : exemple classique Y = X² avec X symétrique autour de 0."}
]}
],
recap:{
 points:[
  "0 ≤ P ≤ 1. Contraire : 1 − P. « Au moins un » = 1 − P(aucun).",
  "P(A ou B) = P(A) + P(B) − P(A et B). Indépendants : P(A et B) = P(A)·P(B).",
  "P(A | B) = P(A et B) / P(B). Bayes : raisonner sur 10 000 personnes.",
  "Sans remise : le haut et le bas de la fraction baissent à chaque tirage.",
  "n! pour ranger, C(n, k) pour choisir (l'ordre ne compte pas).",
  "E[aX + b] = aE[X] + b ; Var(aX + b) = a²Var X ; Var(X ± Y) = Var X + Var Y (indépendants).",
  "Binomiale : np et np(1−p). Poisson : λ et λ. Uniforme : (a+b)/2 et (b−a)²/12.",
  "Normale : 68–95–99,7. z = (x − μ)/σ. Erreur standard = σ/√n. Médiane résiste aux outliers."
 ],
 quiz:[
  {type:"num", q:"4 lancers de pièce. P(au moins un face) ? (décimal)", answer:0.9375, tol:0.001, explain:"1 − 1/16 = 0,9375."},
  {type:"num", q:"Urne : 3 rouges, 2 bleues. 2 tirages sans remise. P(2 rouges) ? (décimal)", answer:0.3, tol:0.001, explain:"3/5 × 2/4 = 6/20 = 0,3."},
  {type:"num", q:"5 % de malades. Test : 80 % de détection, 10 % de faux positifs. P(malade | positif) ? (décimal, 2 chiffres)", answer:0.296, tol:0.006, explain:"Sur 10 000 : 500 malades → 400 positifs ; 9 500 sains → 950 positifs. 400 / 1 350 ≈ 0,296."},
  {type:"num", q:"C(6, 2) = ?", answer:15, explain:"6 × 5 / 2 = 15."},
  {type:"num", q:"Var X = 5. Var(−2X + 1) = ?", answer:20, explain:"(−2)² × 5 = 20."},
  {type:"num", q:"X ~ Binomiale(50 ; 0,1). E[X] = ?", answer:5, explain:"50 × 0,1 = 5."},
  {type:"num", q:"X ~ Poisson(4). Var(X) = ?", answer:4, explain:"Poisson : moyenne = variance = λ."},
  {type:"num", q:"QI : μ = 100, σ = 15. Quel pourcentage entre 70 et 130 ?", answer:95, tol:0.5, explain:"±2σ : environ 95 %."},
  {type:"num", q:"σ = 20, n = 100. Erreur standard ?", answer:2, explain:"20 / 10 = 2."},
  {type:"num", q:"Deux dés : probabilité que la somme fasse 7 ? (décimal, 3 chiffres)", answer:0.1667, tol:0.002, explain:"6 / 36 = 1/6 ≈ 0,167."}
 ]
}
});
