// Partie 2 : Probabilités et statistiques
COURSE.push({
id:"PS", title:"Probabilités et statistiques", short:"Probas", color:"#7C3AED", icon:"🎲",
why:"Un modèle d'IA ne dit pas « c'est un chat », il dit « chat à 92 % ». Et on évalue tout modèle avec des statistiques.",
lessons:[
{ id:"PS1", title:"Les règles de base", steps:[
 {type:"mcq", pre:true, q:"Devine : on lance 2 dés. Quelle somme est la plus probable ?", options:["7","12","2","Toutes pareilles"], answer:0, explain:"7 se fait de 6 façons (1+6, 2+5, 3+4, 4+3, 5+2, 6+1) sur 36. C'est la plus fréquente."},
 {type:"learn", title:"Probabilité = cas favorables / cas possibles", html:"Quand tous les cas ont la même chance : P = <b>favorables / possibles</b>.<br>Deux dés : 6 × 6 = 36 cas possibles.<br><br>Toujours : <b>0 ≤ P ≤ 1</b>. Une réponse à 1,2 est forcément fausse."},
 {type:"learn", title:"Les 3 règles", html:"• <b>Contraire</b> : P(non A) = 1 − P(A)<br>• <b>Ou</b> : P(A ou B) = P(A) + P(B) − P(A et B)<br>• <b>Au moins un</b> = 1 − P(aucun) ← l'astuce la plus utile"},
 {type:"num", q:"On lance 3 pièces. Probabilité d'avoir au moins un pile ? (en décimal)", answer:0.875, tol:0.001, explain:"P(aucun pile) = (1/2)³ = 1/8. Donc 1 − 1/8 = 7/8 = 0,875."},
 {type:"num", q:"P(A) = 0,5, P(B) = 0,4, P(A et B) = 0,2. P(A ou B) = ?", answer:0.7, tol:0.001, explain:"0,5 + 0,4 − 0,2 = 0,7. On enlève l'intersection comptée deux fois."},
 {type:"num", q:"Deux dés : probabilité que la somme fasse 7 ? (en décimal, 3 chiffres)", answer:0.1667, tol:0.002, explain:"6 / 36 = 1/6 ≈ 0,167."},
 {type:"tf", q:"Un événement de probabilité 0,3 a pour contraire un événement de probabilité 0,3.", answer:false, explain:"Contraire : 1 − 0,3 = 0,7."},
 {type:"num", q:"Un tireur touche la cible 1 fois sur 2. Il tire 4 fois (indépendant). P(au moins une touche) ? (décimal)", answer:0.9375, tol:0.001, explain:"1 − (1/2)⁴ = 1 − 1/16 = 15/16 = 0,9375."}
]},
{ id:"PS2", title:"Conditionnelle et indépendance", steps:[
 {type:"learn", title:"Probabilité « sachant que »", html:"P(A | B) = probabilité de A <b>quand on sait</b> que B est arrivé :<br><b>P(A | B) = P(A et B) / P(B)</b><br><br>On réduit l'univers à B, puis on regarde la part où A est vrai."},
 {type:"num", q:"Un dé. Sachant que le résultat est pair, probabilité que ce soit un 6 ? (décimal)", answer:0.3333, tol:0.002, explain:"Pairs : {2, 4, 6}. Un seul est 6 : 1/3 ≈ 0,333."},
 {type:"learn", title:"Indépendance", html:"A et B sont <b>indépendants</b> si l'un ne change pas la chance de l'autre :<br><b>P(A et B) = P(A) × P(B)</b><br><br>Attention : <b>indépendant ≠ incompatible</b>. Incompatibles = ne peuvent pas arriver ensemble (P(A et B) = 0)."},
 {type:"num", q:"A et B indépendants, P(A) = 0,3 et P(B) = 0,5. P(A et B) = ?", answer:0.15, tol:0.001, explain:"0,3 × 0,5 = 0,15."},
 {type:"learn", title:"Avec ou sans remise", html:"Urne : 3 rouges, 2 bleues. On tire 2 boules.<br>• <b>Avec</b> remise : P(2 rouges) = 3/5 × 3/5<br>• <b>Sans</b> remise : P(2 rouges) = 3/5 × <b>2/4</b> (il reste une rouge de moins et une boule de moins)"},
 {type:"num", q:"Urne : 3 rouges, 2 bleues. 2 tirages SANS remise. P(2 rouges) ? (décimal)", answer:0.3, tol:0.001, explain:"3/5 × 2/4 = 6/20 = 0,3."},
 {type:"num", q:"Même urne, AVEC remise. P(2 rouges) ? (décimal)", answer:0.36, tol:0.001, explain:"3/5 × 3/5 = 9/25 = 0,36."},
 {type:"tf", q:"P(A | B) est toujours égal à P(B | A).", answer:false, explain:"Non ! « malade sachant test positif » ≠ « test positif sachant malade ». C'est tout l'intérêt de Bayes."}
]},
{ id:"PS3", title:"Bayes", steps:[
 {type:"mcq", pre:true, q:"Devine : une maladie touche 1 % des gens. Un test est fiable à 99 % pour les malades mais donne 5 % de faux positifs. Tu es positif. Chance d'être malade ?", options:["Environ 17 %","Environ 99 %","Environ 95 %","Environ 50 %"], answer:0, explain:"Surprenant mais vrai : ≈ 17 %. Il y a beaucoup plus de gens sains, donc beaucoup de faux positifs."},
 {type:"learn", title:"La méthode des 10 000 personnes", html:"Au lieu de la formule, imagine <b>10 000 personnes</b> :<br>• 1 % malades = 100 → 99 % positifs = <b>99</b><br>• 9 900 sains → 5 % positifs = <b>495</b><br>P(malade | positif) = 99 / (99 + 495) ≈ <b>0,17</b>"},
 {type:"learn", title:"La formule", html:"<b>P(A | B) = P(B | A) × P(A) / P(B)</b><br>avec P(B) = P(B | A)P(A) + P(B | non A)P(non A)<br><br>En ML : le classifieur Naive Bayes repose sur cette formule."},
 {type:"order", q:"Remets dans l'ordre la méthode des 10 000 personnes.", items:["Répartir 10 000 personnes en malades et sains","Calculer les vrais positifs parmi les malades","Calculer les faux positifs parmi les sains","Diviser vrais positifs par tous les positifs"], explain:"C'est la méthode la plus sûre sous la pression du chrono."},
 {type:"num", q:"2 % de fraudes. Un détecteur repère 90 % des fraudes et alerte à tort sur 10 % des transactions normales. P(fraude | alerte) ? (décimal, 2 chiffres)", answer:0.155, tol:0.006, explain:"Sur 10 000 : 200 fraudes → 180 alertes ; 9 800 normales → 980 alertes. 180 / 1 160 ≈ 0,155."},
 {type:"num", q:"Usine : machine A fait 60 % des pièces (3 % défectueuses), B fait 40 % (5 % défectueuses). Une pièce est défectueuse : P(elle vient de A) ? (décimal)", answer:0.4737, tol:0.005, explain:"Sur 1 000 pièces : A 600 → 18 défauts ; B 400 → 20 défauts. 18 / 38 ≈ 0,474."}
]},
{ id:"PS4", title:"Dénombrement", steps:[
 {type:"learn", title:"Ranger ou choisir ?", html:"• <b>Ranger</b> n objets (l'ordre compte) : <b>n!</b> = n × (n−1) × … × 1<br>• <b>Choisir</b> k objets parmi n (l'ordre ne compte pas) : <b>C(n, k) = n! / (k! (n−k)!)</b><br><br>Exemple : 3! = 6 ; C(5, 2) = 10."},
 {type:"num", q:"De combien de façons peut-on ranger 4 livres sur une étagère ?", answer:24, explain:"4! = 4 × 3 × 2 × 1 = 24."},
 {type:"num", q:"C(6, 2) = ?", answer:15, explain:"6 × 5 / 2 = 15."},
 {type:"num", q:"Combien d'équipes de 3 peut-on former avec 5 personnes ?", answer:10, explain:"L'ordre ne compte pas : C(5, 3) = 10."},
 {type:"mcq", q:"Choisir un président ET un vice-président parmi 5 personnes. Nombre de façons ?", options:["20","10","25","5"], answer:0, explain:"Ici l'ordre compte (rôles différents) : 5 × 4 = 20."},
 {type:"num", q:"Un code de 3 chiffres (0 à 9, répétition permise). Combien de codes ?", answer:1000, explain:"10 × 10 × 10 = 1 000."}
]},
{ id:"PS5", title:"Espérance, variance et lois", steps:[
 {type:"learn", title:"Espérance et variance", html:"• <b>Espérance</b> E[X] = moyenne à long terme = Σ x·P(x)<br>• <b>Variance</b> Var(X) = E[X²] − (E[X])², écart-type σ = √Var<br><br>Règles : E[aX + b] = aE[X] + b ; <b>Var(aX + b) = a² Var(X)</b> (le b disparaît)."},
 {type:"num", q:"Un dé équilibré : E[X] = ?", answer:3.5, tol:0.001, explain:"(1 + 2 + 3 + 4 + 5 + 6) / 6 = 21 / 6 = 3,5."},
 {type:"num", q:"Var(X) = 4. Var(3X + 7) = ?", answer:36, explain:"3² × 4 = 36. Le +7 ne change pas la dispersion."},
 {type:"num", q:"X et Y indépendants, Var X = 2, Var Y = 3. Var(X − Y) = ?", answer:5, explain:"Piège ! Var(X − Y) = Var X + Var Y = 5. Les variances s'ajoutent toujours."},
 {type:"learn", title:"Les lois à connaître", html:"• <b>Bernoulli(p)</b> : 1 essai. Moyenne p, variance p(1−p)<br>• <b>Binomiale(n, p)</b> : nb de succès sur n essais. Moyenne <b>np</b>, variance <b>np(1−p)</b>. P(X = k) = C(n,k) pᵏ (1−p)ⁿ⁻ᵏ<br>• <b>Poisson(λ)</b> : événements rares. Moyenne = variance = λ<br>• <b>Uniforme[a, b]</b> : moyenne (a+b)/2, variance (b−a)²/12<br>• <b>Exponentielle(λ)</b> : temps d'attente. Moyenne 1/λ"},
 {type:"match", q:"Associe chaque situation à sa loi.", pairs:[["Nombre de piles sur 10 lancers","Binomiale"],["Un seul lancer : pile ou face","Bernoulli"],["Nombre d'appels reçus en 1 heure","Poisson"],["Temps d'attente du prochain bus","Exponentielle"]], explain:"Reconnaître la loi, c'est la moitié du travail."},
 {type:"num", q:"X ~ Binomiale(20 ; 0,3). E[X] = ?", answer:6, explain:"np = 20 × 0,3 = 6."},
 {type:"num", q:"X ~ Binomiale(10 ; 0,5). Var(X) = ?", answer:2.5, tol:0.001, explain:"np(1−p) = 10 × 0,5 × 0,5 = 2,5."},
 {type:"num", q:"X ~ Uniforme[0, 12]. Var(X) = ?", answer:12, explain:"(12 − 0)² / 12 = 144 / 12 = 12."},
 {type:"num", q:"X ~ Binomiale(3 ; 0,5). P(X = 2) ? (décimal)", answer:0.375, tol:0.001, explain:"C(3,2) × 0,5² × 0,5 = 3 × 0,125 = 0,375."}
]},
{ id:"PS6", title:"Loi normale et statistiques", steps:[
 {type:"learn", title:"La loi normale (la cloche)", html:"Règle <b>68 – 95 – 99,7</b> : environ 68 % des valeurs sont à ±1σ de la moyenne, 95 % à ±2σ, 99,7 % à ±3σ.<br>Centrer-réduire : <b>z = (x − μ) / σ</b> = « à combien d'écarts-types de la moyenne »."},
 {type:"num", q:"QI : μ = 100, σ = 15. Quel pourcentage entre 70 et 130 ?", answer:95, tol:0.5, explain:"70 et 130 sont à ±2σ : 95 %."},
 {type:"num", q:"μ = 50, σ = 10. z-score de x = 65 ?", answer:1.5, tol:0.001, explain:"(65 − 50) / 10 = 1,5."},
 {type:"learn", title:"Théorème central limite (CLT)", html:"La <b>moyenne</b> de n observations suit à peu près une loi normale, de moyenne μ et d'écart-type <b>σ / √n</b> (l'erreur standard).<br>Plus n est grand, plus la moyenne est précise."},
 {type:"num", q:"σ = 20, n = 100. Erreur standard de la moyenne ?", answer:2, explain:"20 / √100 = 20 / 10 = 2."},
 {type:"learn", title:"Moyenne, médiane, corrélation", html:"• <b>Médiane</b> = valeur du milieu. Elle résiste aux valeurs extrêmes (outliers), la moyenne non.<br>• <b>Corrélation</b> entre −1 et 1. Corrélation ≠ causalité.<br>• Indépendants ⇒ covariance 0, mais covariance 0 n'implique pas l'indépendance."},
 {type:"num", q:"Médiane de 3, 9, 1, 7, 100 ?", answer:7, explain:"Triées : 1, 3, 7, 9, 100. Celle du milieu : 7. (La moyenne serait 24, tirée par le 100.)"},
 {type:"tf", q:"Une corrélation de −0,9 indique une relation faible.", answer:false, explain:"−0,9 est une relation <b>forte</b>, mais en sens inverse (quand l'un monte, l'autre baisse)."},
 {type:"tf", q:"Si deux variables ont une covariance nulle, elles sont forcément indépendantes.", answer:false, explain:"Faux : exemple classique Y = X² avec X symétrique autour de 0."}
]}
],
recap:{
 points:[
  "0 ≤ P ≤ 1. Contraire : 1 − P. « Au moins un » = 1 − P(aucun).",
  "P(A ou B) = P(A) + P(B) − P(A et B). Indépendants : P(A et B) = P(A)·P(B).",
  "P(A | B) = P(A et B) / P(B). Bayes : raisonner sur 10 000 personnes.",
  "Sans remise : le dénominateur baisse à chaque tirage.",
  "n! pour ranger, C(n, k) pour choisir (l'ordre ne compte pas).",
  "E[aX + b] = aE[X] + b ; Var(aX + b) = a²Var X ; Var(X ± Y) = Var X + Var Y (indépendants).",
  "Binomiale : np et np(1−p). Poisson : λ et λ. Uniforme : (a+b)/2 et (b−a)²/12.",
  "Normale : 68–95–99,7. z = (x − μ)/σ. Erreur standard = σ/√n. Médiane résiste aux outliers."
 ],
 quiz:[
  {type:"num", q:"4 lancers de pièce. P(au moins un face) ? (décimal)", answer:0.9375, tol:0.001, explain:"1 − 1/16 = 0,9375."},
  {type:"num", q:"Urne : 4 blanches, 1 noire. 2 tirages sans remise. P(2 blanches) ? (décimal)", answer:0.6, tol:0.001, explain:"4/5 × 3/4 = 12/20 = 0,6."},
  {type:"num", q:"5 % de malades. Test : 80 % de détection, 10 % de faux positifs. P(malade | positif) ? (décimal, 2 chiffres)", answer:0.296, tol:0.006, explain:"Sur 10 000 : 500 malades → 400 positifs ; 9 500 sains → 950 positifs. 400 / 1 350 ≈ 0,296."},
  {type:"num", q:"C(7, 2) = ?", answer:21, explain:"7 × 6 / 2 = 21."},
  {type:"num", q:"Var X = 5. Var(−2X + 1) = ?", answer:20, explain:"(−2)² × 5 = 20."},
  {type:"num", q:"X ~ Binomiale(50 ; 0,1). E[X] = ?", answer:5, explain:"50 × 0,1 = 5."},
  {type:"num", q:"X ~ Poisson(4). Var(X) = ?", answer:4, explain:"Poisson : moyenne = variance = λ."},
  {type:"num", q:"μ = 10, σ = 2. Quel pourcentage entre 8 et 12 ?", answer:68, tol:0.5, explain:"±1σ : environ 68 %."},
  {type:"num", q:"σ = 12, n = 36. Erreur standard ?", answer:2, explain:"12 / 6 = 2."},
  {type:"mcq", q:"Salaires : 9 personnes à 300 et 1 à 50 000. Meilleur résumé ?", options:["La médiane","La moyenne","Le maximum","La variance"], answer:0, explain:"La médiane (300) n'est pas tirée par la valeur extrême."}
 ]
}
});
