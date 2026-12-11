// Partie 3 : Analyse, optimisation et trigonométrie
COURSE.push({
id:"AN", title:"Analyse et optimisation", short:"Analyse", color:"#0E7490", icon:"📈",
why:"Entraîner un modèle, c'est chercher le minimum d'une erreur. On y arrive avec des dérivées : c'est la descente de gradient.",
lessons:[
{ id:"AN1", title:"Dérivées", steps:[
 {type:"learn", title:"La dérivée = la pente", html:"f'(x) dit <b>à quelle vitesse</b> f monte ou descend en x.<br>f' > 0 : ça monte. f' < 0 : ça descend. f' = 0 : c'est plat (souvent un min ou un max)."},
 {type:"match", q:"Associe chaque fonction à sa dérivée.", pairs:[["xⁿ","n·xⁿ⁻¹"],["eˣ","eˣ"],["ln x","1/x"],["sin x","cos x"],["cos x","−sin x"]], explain:"Ces 5 dérivées suffisent pour presque tout le test."},
 {type:"fill", q:"La dérivée de x⁴ est ___ (écris par exemple 4x^3).", answers:["4x^3","4x³","4*x^3","4x**3"], explain:"n·xⁿ⁻¹ = 4x³."},
 {type:"learn", title:"Les règles de calcul", html:"• Somme : (u + v)' = u' + v'<br>• Produit : (uv)' = u'v + uv'<br>• Quotient : (u/v)' = (u'v − uv') / v²<br>• <b>Chaîne</b> : (f(g(x)))' = f'(g(x)) × <b>g'(x)</b> ← ne pas oublier la dérivée de l'intérieur"},
 {type:"mcq", q:"Dérivée de e³ˣ ?", options:["3e³ˣ","e³ˣ","3xe³ˣ⁻¹","e³"], answer:0, explain:"Chaîne : intérieur 3x, dérivée 3. Donc 3e³ˣ."},
 {type:"mcq", q:"Dérivée de ln(x² + 1) ?", options:["2x / (x² + 1)","1 / (x² + 1)","2x · ln(x² + 1)","1/(2x)"], answer:0, explain:"(ln u)' = u'/u avec u = x² + 1, u' = 2x."},
 {type:"num", q:"f(x) = x³ − 2x. Calcule f'(2).", answer:10, explain:"f'(x) = 3x² − 2, donc f'(2) = 12 − 2 = 10."},
 {type:"num", q:"f(x) = x·eˣ. Calcule f'(0).", answer:1, explain:"Produit : f' = eˣ + x·eˣ. En 0 : 1 + 0 = 1."}
]},
{ id:"AN2", title:"Minimum, maximum et convexité", steps:[
 {type:"mcq", pre:true, q:"Devine : au point le plus bas d'une courbe lisse, la pente vaut…", options:["0","1","−1","l'infini"], answer:0, explain:"En bas d'une vallée, c'est plat : f'(x) = 0."},
 {type:"learn", title:"Trouver un minimum", html:"1. Résoudre <b>f'(x) = 0</b><br>2. Regarder f'' : <b>f'' > 0 ⇒ minimum</b> (cuvette ∪), f'' < 0 ⇒ maximum (∩)<br><br>Raccourci parabole ax² + bx + c : sommet en <b>x = −b / (2a)</b>."},
 {type:"num", q:"En quel x se trouve le minimum de x² − 6x + 5 ?", answer:3, explain:"−b/(2a) = 6/2 = 3."},
 {type:"num", q:"Valeur minimale de x² − 6x + 5 ?", answer:-4, explain:"f(3) = 9 − 18 + 5 = −4."},
 {type:"num", q:"f(x) = −2x² + 8x. Valeur maximale ?", answer:8, explain:"Sommet en x = −8/(−4) = 2. f(2) = −8 + 16 = 8."},
 {type:"learn", title:"Convexité", html:"Une fonction est <b>convexe</b> si f'' ≥ 0 partout (forme de cuvette).<br>Grande nouvelle : pour une fonction convexe, <b>tout minimum local est le minimum global</b>. C'est pour ça que la régression linéaire et logistique s'entraînent facilement."},
 {type:"tf", q:"x² est convexe.", answer:true, explain:"(x²)'' = 2 > 0."},
 {type:"tf", q:"Si f'(a) = 0, alors a est forcément un minimum.", answer:false, explain:"Ça peut être un maximum ou un point d'inflexion (x³ en 0)."}
]},
{ id:"AN3", title:"Gradient et descente de gradient", steps:[
 {type:"learn", title:"Le gradient", html:"Pour une fonction de plusieurs variables, le <b>gradient</b> ∇f est le vecteur des dérivées partielles.<br>f(x, y) = x² + 3xy ⇒ ∂f/∂x = 2x + 3y et ∂f/∂y = 3x.<br><br>Le gradient pointe vers <b>la plus forte montée</b>."},
 {type:"mcq", q:"f(x, y) = x² + 3xy. Gradient en (1, 2) ?", options:["(8, 3)","(2, 3)","(8, 6)","(5, 3)"], answer:0, explain:"(2×1 + 3×2, 3×1) = (8, 3)."},
 {type:"learn", title:"La descente de gradient", html:"Pour descendre vers le minimum, on fait des petits pas <b>contre</b> le gradient :<br><b>x ← x − η · f'(x)</b><br>η = le pas (learning rate).<br>• η trop grand : on saute par-dessus, ça <b>diverge</b><br>• η trop petit : ça marche mais <b>très lentement</b>"},
 {type:"num", q:"f(x) = x², x = 2, η = 0,25. Valeur de x après un pas ?", answer:1, tol:0.001, explain:"f'(2) = 4. x = 2 − 0,25 × 4 = 1."},
 {type:"num", q:"f(x) = x² − 4x, x = 0, η = 0,1. x après un pas ?", answer:0.4, tol:0.001, explain:"f'(0) = −4. x = 0 − 0,1 × (−4) = 0,4."},
 {type:"order", q:"Remets dans l'ordre une itération de descente de gradient.", items:["Partir d'une valeur x","Calculer le gradient f'(x)","Multiplier par le pas η","Soustraire : x ← x − η·f'(x)","Recommencer jusqu'à ce que ça ne bouge plus"], explain:"C'est exactement ce que fait l'entraînement d'un réseau de neurones."},
 {type:"mcq", q:"La perte augmente à chaque itération et explose. Cause la plus probable ?", options:["Le pas η est trop grand","Le pas η est trop petit","Il y a trop de données","La fonction est convexe"], answer:0, explain:"Pas trop grand ⇒ on dépasse le minimum de plus en plus : divergence."},
 {type:"learn", title:"La sigmoïde", html:"σ(x) = 1 / (1 + e⁻ˣ) transforme n'importe quel nombre en probabilité entre 0 et 1.<br>σ(0) = 0,5 et <b>σ'(x) = σ(x)(1 − σ(x))</b>."},
 {type:"num", q:"σ'(0) = ?", answer:0.25, tol:0.001, explain:"σ(0)(1 − σ(0)) = 0,5 × 0,5 = 0,25."}
]},
{ id:"AN4", title:"Hessienne, intégrales et séries", steps:[
 {type:"learn", title:"Min ou max à 2 variables : la Hessienne", html:"H = {{M:f_xx,f_xy;f_xy,f_yy}} (dérivées secondes).<br>• det H > 0 et f_xx > 0 ⇒ <b>minimum</b><br>• det H > 0 et f_xx < 0 ⇒ <b>maximum</b><br>• det H < 0 ⇒ <b>point selle</b>"},
 {type:"mcq", q:"f(x, y) = x² − y². En (0, 0), c'est…", options:["un point selle","un minimum","un maximum","on ne peut pas savoir"], answer:0, explain:"f_xx = 2, f_yy = −2, f_xy = 0. det H = −4 < 0 : point selle."},
 {type:"mcq", q:"f(x, y) = x² + xy + y². En (0, 0), c'est…", options:["un minimum","un maximum","un point selle","rien"], answer:0, explain:"H = {{M:2,1;1,2}}, det = 3 > 0 et f_xx = 2 > 0 : minimum."},
 {type:"learn", title:"Intégrales (l'aire sous la courbe)", html:"∫xⁿ dx = xⁿ⁺¹ / (n + 1)<br>∫ₐᵇ f(x) dx = F(b) − F(a)<br>En probabilités : l'aire sous une densité vaut 1."},
 {type:"num", q:"∫₀² 3x² dx = ?", answer:8, explain:"Primitive x³. 2³ − 0 = 8."},
 {type:"learn", title:"Limites et séries", html:"• sin(x)/x → 1 quand x → 0<br>• eˣ grandit plus vite que tout polynôme ; ln x plus lentement<br>• Série géométrique : 1 + r + r² + … = <b>1 / (1 − r)</b> si |r| < 1"},
 {type:"num", q:"1 + 1/2 + 1/4 + 1/8 + … = ?", answer:2, explain:"1 / (1 − 1/2) = 2."},
 {type:"num", q:"Limite de (x² + 1) / (2x² − 3) quand x → ∞ ?", answer:0.5, tol:0.001, explain:"On garde les plus grandes puissances : x² / 2x² = 1/2."}
]},
{ id:"AN5", title:"Trigonométrie", steps:[
 {type:"learn", title:"Le cercle en 5 valeurs", html:"<table class='t'><tr><th>angle</th><td>0</td><td>π/6</td><td>π/4</td><td>π/3</td><td>π/2</td></tr><tr><th>sin</th><td>0</td><td>1/2</td><td>√2/2</td><td>√3/2</td><td>1</td></tr><tr><th>cos</th><td>1</td><td>√3/2</td><td>√2/2</td><td>1/2</td><td>0</td></tr></table>Astuce : sin monte (0, 1/2, √2/2, √3/2, 1), cos descend dans l'ordre inverse."},
 {type:"match", q:"Associe chaque expression à sa valeur.", pairs:[["sin(π/6)","1/2"],["cos(0)","1"],["sin(π/3)","√3/2"],["cos(π/2)","0"]], explain:"Le tableau des 5 valeurs suffit."},
 {type:"learn", title:"Les formules utiles", html:"• sin²x + cos²x = 1<br>• tan x = sin x / cos x<br>• Période de sin et cos : 2π<br>• sin(−x) = −sin x ; cos(−x) = cos x<br>• π radians = 180°"},
 {type:"num", q:"sin x = 0,6 et x dans le 1er quart. cos x = ?", answer:0.8, tol:0.001, explain:"cos² = 1 − 0,36 = 0,64, donc cos = 0,8."},
 {type:"num", q:"Combien de degrés valent π/3 radians ?", answer:60, explain:"180 / 3 = 60°."},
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
  {type:"mcq", q:"Dérivée de sin(2x) ?", options:["2cos(2x)","cos(2x)","−2cos(2x)","2sin(2x)"], answer:0, explain:"Chaîne : cos(2x) × 2."},
  {type:"num", q:"Minimum de x² + 4x + 1 : valeur minimale ?", answer:-3, explain:"x = −2, f(−2) = 4 − 8 + 1 = −3."},
  {type:"num", q:"f(x) = x², x = 3, η = 0,1. x après un pas ?", answer:2.4, tol:0.001, explain:"3 − 0,1 × 6 = 2,4."},
  {type:"mcq", q:"f(x, y) = 3x² + 2y². En (0, 0), c'est…", options:["minimum","maximum","point selle","rien"], answer:0, explain:"f_xx = 6 > 0, f_yy = 4, det = 24 > 0 : minimum."},
  {type:"num", q:"∫₀¹ 4x³ dx = ?", answer:1, explain:"Primitive x⁴ : 1 − 0 = 1."},
  {type:"num", q:"1 + 1/3 + 1/9 + … = ?", answer:1.5, tol:0.001, explain:"1/(1 − 1/3) = 3/2."},
  {type:"num", q:"cos x = 0,6, x dans le 1er quart. sin x = ?", answer:0.8, tol:0.001, explain:"√(1 − 0,36) = 0,8."},
  {type:"tf", q:"Avec un pas η trop petit, la descente de gradient diverge.", answer:false, explain:"Trop petit = lent. C'est trop grand qui diverge."},
  {type:"num", q:"σ(0) = ?", answer:0.5, tol:0.001, explain:"1/(1 + 1) = 0,5."}
 ]
}
});
