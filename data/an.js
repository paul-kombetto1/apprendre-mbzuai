// Partie 3 : Analyse, optimisation et trigonométrie
// Chaque leçon commence par le cours, puis quelques exercices pour vérifier.
COURSE.push({
id:"AN", title:"Analyse et optimisation", short:"Analyse", color:"#0E7490", icon:"📈",
why:"Entraîner un modèle, c'est chercher le minimum d'une erreur. On y arrive avec des dérivées : c'est la descente de gradient.",
lessons:[
{ id:"AN1", title:"Dérivées", steps:[
 {type:"learn", title:"La dérivée, c'est la pente", html:"La dérivée f'(x) dit <b>à quelle vitesse</b> f monte ou descend au point x. C'est la pente de la tangente à la courbe.<br>• f'(x) > 0 : la fonction <b>monte</b><br>• f'(x) < 0 : elle <b>descend</b><br>• f'(x) = 0 : elle est <b>plate</b> (souvent un minimum ou un maximum)<div class='ex'><b>Exemple</b> : f(x) = x². f'(x) = 2x. En x = 3 la pente vaut 6 (ça monte vite) ; en x = 0 elle vaut 0 (le fond de la cuvette).</div><div class='retiens'><b>En IA</b> : la dérivée de l'erreur dit dans quel sens modifier un poids pour que l'erreur baisse.</div>"},
 {type:"learn", title:"Les 5 dérivées à connaître par cœur", html:"<table class='t'><tr><th>f(x)</th><th>f'(x)</th></tr><tr><td>xⁿ</td><td>n·xⁿ⁻¹</td></tr><tr><td>eˣ</td><td>eˣ</td></tr><tr><td>ln x</td><td>1/x</td></tr><tr><td>sin x</td><td>cos x</td></tr><tr><td>cos x</td><td>−sin x</td></tr></table><div class='ex'><b>Exemples</b> : (x⁴)' = 4x³ ; (5x²)' = 10x ; (√x)' = 1/(2√x) ; une constante a une dérivée nulle.</div>"},
 {type:"match", q:"Associe chaque fonction à sa dérivée.", pairs:[["xⁿ","n·xⁿ⁻¹"],["eˣ","eˣ"],["ln x","1/x"],["sin x","cos x"],["cos x","−sin x"]], explain:"Ces 5 dérivées suffisent pour presque tout le test."},
 {type:"learn", title:"Les règles de calcul", html:"• <b>Somme</b> : (u + v)' = u' + v'<br>• <b>Produit</b> : (uv)' = u'v + uv'<br>• <b>Quotient</b> : (u/v)' = (u'v − uv') / v²<br>• <b>Chaîne</b> (une fonction dans une fonction) : (f(g(x)))' = f'(g(x)) × <b>g'(x)</b><div class='ex'><b>Exemple produit</b> : f(x) = x·eˣ. u = x, v = eˣ. f'(x) = 1·eˣ + x·eˣ.</div><div class='ex'><b>Exemple chaîne</b> : f(x) = e³ˣ. L'intérieur est g(x) = 3x, de dérivée 3. Donc f'(x) = e³ˣ × 3 = 3e³ˣ.<br>De même (ln u)' = u'/u : (ln(x² + 1))' = 2x / (x² + 1).</div><div class='piege'><b>Piège</b> : avec la règle de la chaîne, on oublie souvent de multiplier par la dérivée de l'intérieur.</div>"},
 {type:"mcq", q:"Dérivée de sin(2x) ?", options:["2cos(2x)","cos(2x)","−2cos(2x)","2sin(2x)"], answer:0, explain:"Chaîne : cos(2x) × 2."},
 {type:"num", q:"f(x) = x³ − 2x. Calcule f'(2).", answer:10, explain:"f'(x) = 3x² − 2, donc f'(2) = 12 − 2 = 10."},
 {type:"num", q:"f(x) = x·eˣ. Calcule f'(0).", answer:1, explain:"Produit : f' = eˣ + x·eˣ. En 0 : 1 + 0 = 1."}
]},
{ id:"AN2", title:"Minimum, maximum et convexité", steps:[
 {type:"learn", title:"Trouver un minimum ou un maximum", html:"Au point le plus bas (ou le plus haut) d'une courbe lisse, la pente est nulle. La méthode :<br>1. Calculer f'(x)<br>2. Résoudre <b>f'(x) = 0</b><br>3. Regarder la dérivée seconde f''(x) :<br>&nbsp;&nbsp;• <b>f'' > 0</b> ⇒ <b>minimum</b> (forme de cuvette ∪)<br>&nbsp;&nbsp;• <b>f'' < 0</b> ⇒ <b>maximum</b> (forme de bosse ∩)<div class='ex'><b>Exemple guidé</b> : f(x) = x² − 6x + 5<br>1. f'(x) = 2x − 6<br>2. 2x − 6 = 0 ⇒ x = 3<br>3. f''(x) = 2 > 0 ⇒ c'est un minimum<br>4. Valeur minimale : f(3) = 9 − 18 + 5 = <b>−4</b></div>"},
 {type:"learn", title:"Le raccourci des paraboles", html:"Pour f(x) = ax² + bx + c, le sommet est en <b>x = −b / (2a)</b>.<br>• a > 0 : c'est un minimum<br>• a < 0 : c'est un maximum<div class='ex'><b>Exemple</b> : f(x) = −2x² + 8x. Sommet en x = −8 / (−4) = 2. a < 0, donc maximum. Valeur : f(2) = −8 + 16 = 8.</div><div class='piege'>Lis bien la question : on te demande <b>où</b> est le minimum (la valeur de x) ou <b>combien</b> il vaut (f(x)) ? Ce n'est pas la même réponse.</div>"},
 {type:"num", q:"Valeur minimale de x² + 4x + 1 ?", answer:-3, explain:"x = −4/2 = −2, puis f(−2) = 4 − 8 + 1 = −3."},
 {type:"learn", title:"La convexité", html:"Une fonction est <b>convexe</b> si f''(x) ≥ 0 partout : elle a une forme de cuvette, sans creux secondaires.<br>Exemples : x², eˣ, |x|. Contre-exemples : x³, sin x.<div class='retiens'><b>Le résultat clé</b> : pour une fonction convexe, <b>tout minimum local est le minimum global</b>. La descente de gradient ne peut pas se coincer dans un « faux » creux.<br>C'est pour ça que la régression linéaire et la régression logistique s'entraînent facilement, alors que les réseaux de neurones (non convexes) sont plus délicats.</div><div class='piege'>f'(a) = 0 ne veut pas forcément dire minimum : ça peut être un maximum, ou un point plat comme x³ en 0.</div>"},
 {type:"tf", q:"Si f'(a) = 0, alors a est forcément un minimum.", answer:false, explain:"Ça peut être un maximum ou un point d'inflexion (x³ en 0)."},
 {type:"num", q:"En quel x se trouve le maximum de f(x) = −x² + 10x ?", answer:5, explain:"−b/(2a) = −10/(−2) = 5."}
]},
{ id:"AN3", title:"Gradient et descente de gradient", steps:[
 {type:"learn", title:"Dérivées partielles et gradient", html:"Quand une fonction dépend de plusieurs variables, on dérive par rapport à <b>une seule</b> variable en traitant les autres comme des constantes : c'est une <b>dérivée partielle</b>.<div class='ex'><b>Exemple</b> : f(x, y) = x² + 3xy<br>• ∂f/∂x = 2x + 3y (y est vu comme une constante)<br>• ∂f/∂y = 3x (x est vu comme une constante)</div>Le <b>gradient</b> ∇f rassemble toutes les dérivées partielles dans un vecteur : ∇f = (2x + 3y, 3x). En (1, 2) : ∇f = (8, 3).<div class='retiens'>Le gradient pointe vers la <b>plus forte montée</b>. Pour descendre, on va dans le sens <b>opposé</b>.</div>"},
 {type:"mcq", q:"f(x, y) = x²y + y. Gradient en (1, 2) ?", options:["(4, 2)","(2, 1)","(4, 1)","(2, 2)"], answer:0, explain:"∂f/∂x = 2xy = 4 ; ∂f/∂y = x² + 1 = 2. Gradient (4, 2)."},
 {type:"learn", title:"La descente de gradient", html:"Pour trouver le minimum d'une erreur, on part d'un point et on fait de petits pas <b>contre</b> le gradient :<br><b>x ← x − η × f'(x)</b><br>η (êta) est le <b>pas</b>, appelé <b>learning rate</b>.<div class='ex'><b>Exemple guidé</b> : f(x) = x², départ x = 2, η = 0,25<br>1. f'(x) = 2x, donc f'(2) = 4<br>2. Nouveau x = 2 − 0,25 × 4 = 1<br>3. Pas suivant : f'(1) = 2, x = 1 − 0,5 = 0,5, et ainsi de suite vers 0.</div><div class='piege'><b>Le choix de η</b><br>• trop grand : on saute par-dessus le minimum, l'erreur grimpe, ça <b>diverge</b><br>• trop petit : ça marche, mais <b>très lentement</b></div>"},
 {type:"num", q:"f(x) = x² − 4x, x = 0, η = 0,1. x après un pas ?", answer:0.4, tol:0.001, explain:"f'(x) = 2x − 4, f'(0) = −4. x = 0 − 0,1 × (−4) = 0,4."},
 {type:"learn", title:"La sigmoïde", html:"σ(x) = 1 / (1 + e⁻ˣ) transforme n'importe quel nombre en une valeur entre 0 et 1, qu'on lit comme une <b>probabilité</b>.<br>• σ(0) = 0,5<br>• grand x positif ⇒ proche de 1 ; grand x négatif ⇒ proche de 0<br>• sa dérivée a une forme simple : <b>σ'(x) = σ(x) × (1 − σ(x))</b><div class='ex'><b>Exemple</b> : σ'(0) = 0,5 × 0,5 = 0,25 (c'est sa pente maximale).</div>Elle est utilisée en sortie de la régression logistique."},
 {type:"mcq", q:"La perte augmente à chaque itération et explose. Cause la plus probable ?", options:["Le pas η est trop grand","Le pas η est trop petit","Il y a trop de données","La fonction est convexe"], answer:0, explain:"Pas trop grand ⇒ on dépasse le minimum de plus en plus : divergence."},
 {type:"num", q:"f(x) = x², x = 3, η = 0,1. x après un pas ?", answer:2.4, tol:0.001, explain:"f'(3) = 6. x = 3 − 0,1 × 6 = 2,4."}
]},
{ id:"AN4", title:"Hessienne, intégrales et séries", steps:[
 {type:"learn", title:"Min, max ou point selle à 2 variables", html:"Pour f(x, y), on trouve d'abord les points où le gradient est nul. Pour savoir ce que c'est, on calcule la <b>matrice hessienne</b> (les dérivées secondes) :<br>H = {{M:f_xx,f_xy;f_xy,f_yy}}<br>• det H > 0 et f_xx > 0 ⇒ <b>minimum</b><br>• det H > 0 et f_xx < 0 ⇒ <b>maximum</b><br>• det H < 0 ⇒ <b>point selle</b> (monte dans une direction, descend dans l'autre, comme une selle de cheval)<div class='ex'><b>Exemple</b> : f(x, y) = x² − y². f_xx = 2, f_yy = −2, f_xy = 0. det H = −4 < 0 : point selle en (0, 0).</div>"},
 {type:"mcq", q:"f(x, y) = x² + xy + y². En (0, 0), c'est…", options:["un minimum","un maximum","un point selle","rien"], answer:0, explain:"H = {{M:2,1;1,2}}, det = 3 > 0 et f_xx = 2 > 0 : minimum."},
 {type:"learn", title:"Les intégrales : l'aire sous la courbe", html:"Intégrer, c'est l'opération inverse de dériver. On cherche une <b>primitive</b> F (une fonction dont la dérivée est f), puis :<br><b>∫ₐᵇ f(x) dx = F(b) − F(a)</b><br>Formule principale : ∫xⁿ dx = xⁿ⁺¹ / (n + 1)<div class='ex'><b>Exemple</b> : ∫₀² 3x² dx. Primitive de 3x² : x³. Donc 2³ − 0³ = 8.</div><div class='retiens'><b>En probabilités</b> : l'aire totale sous une densité vaut 1, et P(a ≤ X ≤ b) est l'aire entre a et b.</div>"},
 {type:"learn", title:"Limites et séries", html:"• <b>Fraction en l'infini</b> : on garde les plus grandes puissances. (x² + 1) / (2x² − 3) → x² / 2x² = 1/2.<br>• sin(x) / x → 1 quand x → 0<br>• eˣ grandit plus vite que n'importe quel polynôme ; ln x plus lentement.<br>• <b>Série géométrique</b> : 1 + r + r² + r³ + … = <b>1 / (1 − r)</b> si |r| < 1<div class='ex'><b>Exemple</b> : 1 + 1/2 + 1/4 + 1/8 + … = 1 / (1 − 1/2) = 2.</div>"},
 {type:"num", q:"∫₀¹ 4x³ dx = ?", answer:1, explain:"Primitive x⁴ : 1 − 0 = 1."},
 {type:"num", q:"1 + 1/3 + 1/9 + … = ?", answer:1.5, tol:0.001, explain:"1/(1 − 1/3) = 3/2 = 1,5."}
]},
{ id:"AN5", title:"Trigonométrie", steps:[
 {type:"learn", title:"Le cercle en 5 valeurs", html:"<table class='t'><tr><th>angle</th><td>0</td><td>π/6</td><td>π/4</td><td>π/3</td><td>π/2</td></tr><tr><th>en degrés</th><td>0°</td><td>30°</td><td>45°</td><td>60°</td><td>90°</td></tr><tr><th>sin</th><td>0</td><td>1/2</td><td>√2/2</td><td>√3/2</td><td>1</td></tr><tr><th>cos</th><td>1</td><td>√3/2</td><td>√2/2</td><td>1/2</td><td>0</td></tr></table><div class='retiens'><b>Astuce de mémoire</b> : sin monte 0, 1/2, √2/2, √3/2, 1 ; cos fait la même chose à l'envers.</div>Après π/2 : cos π = −1, sin π = 0 (demi-tour sur le cercle)."},
 {type:"match", q:"Associe chaque expression à sa valeur.", pairs:[["sin(π/6)","1/2"],["cos(0)","1"],["sin(π/3)","√3/2"],["cos(π/2)","0"]], explain:"Le tableau des 5 valeurs suffit."},
 {type:"learn", title:"Les formules utiles", html:"• <b>sin²x + cos²x = 1</b> (la plus utile)<br>• tan x = sin x / cos x<br>• sin et cos ont une période de 2π<br>• sin(−x) = −sin x ; cos(−x) = cos x<br>• <b>π radians = 180°</b>. Pour convertir : degrés = radians × 180 / π<div class='ex'><b>Exemple</b> : sin x = 0,6 avec x entre 0 et π/2. cos² x = 1 − 0,36 = 0,64, donc cos x = 0,8 (positif dans ce quart du cercle).</div>"},
 {type:"num", q:"Combien de degrés valent π/3 radians ?", answer:60, explain:"180 / 3 = 60°."},
 {type:"num", q:"cos x = 0,6, x entre 0 et π/2. sin x = ?", answer:0.8, tol:0.001, explain:"√(1 − 0,36) = 0,8."},
 {type:"num", q:"cos(π) = ?", answer:-1, explain:"Demi-tour sur le cercle : cos π = −1."}
]}
],
recap:{
 points:[
  "(xⁿ)' = nxⁿ⁻¹ ; (eˣ)' = eˣ ; (ln x)' = 1/x ; (sin)' = cos ; (cos)' = −sin.",
  "Chaîne : (f(g(x)))' = f'(g(x))·g'(x). Ne pas oublier g'.",
  "Minimum : f' = 0 et f'' > 0. Parabole : x = −b/(2a).",
  "Convexe ⇒ minimum local = minimum global.",
  "Descente de gradient : x ← x − η·f'(x). η trop grand ⇒ divergence.",
  "Sigmoïde : σ(0) = 0,5 ; σ' = σ(1 − σ).",
  "Hessienne : det > 0 et f_xx > 0 ⇒ min ; det < 0 ⇒ point selle.",
  "Série géométrique : 1/(1 − r). sin² + cos² = 1. π = 180°."
 ],
 quiz:[
  {type:"num", q:"f(x) = 2x³ + x. f'(1) = ?", answer:7, explain:"6x² + 1 = 7."},
  {type:"mcq", q:"Dérivée de e³ˣ ?", options:["3e³ˣ","e³ˣ","3xe³ˣ⁻¹","e³"], answer:0, explain:"Chaîne : intérieur 3x, dérivée 3. Donc 3e³ˣ."},
  {type:"num", q:"Valeur minimale de x² − 6x + 5 ?", answer:-4, explain:"x = 3, f(3) = 9 − 18 + 5 = −4."},
  {type:"num", q:"f(x) = x², x = 2, η = 0,25. x après un pas ?", answer:1, tol:0.001, explain:"2 − 0,25 × 4 = 1."},
  {type:"mcq", q:"f(x, y) = 3x² + 2y². En (0, 0), c'est…", options:["minimum","maximum","point selle","rien"], answer:0, explain:"f_xx = 6 > 0, f_yy = 4, det = 24 > 0 : minimum."},
  {type:"num", q:"∫₀² 3x² dx = ?", answer:8, explain:"Primitive x³ : 8 − 0 = 8."},
  {type:"num", q:"1 + 1/2 + 1/4 + … = ?", answer:2, explain:"1/(1 − 1/2) = 2."},
  {type:"num", q:"σ'(0) = ?", answer:0.25, tol:0.001, explain:"σ(0)(1 − σ(0)) = 0,5 × 0,5 = 0,25."},
  {type:"tf", q:"Avec un pas η trop petit, la descente de gradient diverge.", answer:false, explain:"Trop petit = lent. C'est trop grand qui diverge."},
  {type:"num", q:"Limite de (x² + 1) / (2x² − 3) quand x → ∞ ?", answer:0.5, tol:0.001, explain:"x² / 2x² = 1/2."}
 ]
}
});
