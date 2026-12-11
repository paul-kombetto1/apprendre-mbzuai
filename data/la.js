// Partie 1 : Algèbre linéaire
// Types d'étapes : learn, mcq, tf, num, fill, order, match. Champ "pre:true" = question « devine d'abord » (pas de pénalité).
// Matrices : {{M:a,b;c,d}}
COURSE.push({
id:"LA", title:"Algèbre linéaire", short:"Algèbre", color:"#2563EB", icon:"🧮",
why:"Les données sont des tableaux de nombres (matrices). Un réseau de neurones n'est qu'une suite de produits de matrices.",
lessons:[
{ id:"LA1", title:"Matrices et produit", steps:[
 {type:"mcq", pre:true, q:"Devine d'abord : une matrice de taille 2×3, c'est…", options:["2 lignes et 3 colonnes","3 lignes et 2 colonnes","2 nombres multipliés par 3","une matrice avec 6 lignes"], answer:0,
  explain:"On dit toujours <b>lignes × colonnes</b>. 2×3 = 2 lignes, 3 colonnes, donc 6 nombres."},
 {type:"learn", title:"C'est quoi une matrice ?", html:"Une matrice est un <b>tableau de nombres</b>. Sa taille s'écrit <b>lignes × colonnes</b>.<br><br>{{M:1,2,3;4,5,6}}<br>Cette matrice est 2×3. En IA, une ligne = un exemple (un client, une image), une colonne = une caractéristique (âge, prix…)."},
 {type:"learn", title:"Le produit de matrices", html:"On peut multiplier A (m×n) par B (n×p) seulement si <b>les nombres du milieu sont égaux</b> (n = n). Le résultat est <b>m×p</b>.<br><br>Chaque case = <b>ligne de A · colonne de B</b> : on multiplie case par case et on additionne.<br><br>{{M:1,2;3,4}} · {{M:5;6}} = {{M:1×5+2×6;3×5+4×6}} = {{M:17;39}}"},
 {type:"mcq", q:"A est 3×4, B est 4×2. Quelle est la taille de AB ?", options:["3×2","4×4","3×4","Impossible"], answer:0, explain:"Milieu : 4 = 4, donc c'est possible. On garde les bords : 3×2."},
 {type:"tf", q:"Si A est 2×3 et B est 2×3, on peut calculer AB.", answer:false, explain:"Il faut colonnes de A = lignes de B : 3 ≠ 2. Impossible."},
 {type:"num", q:"Calcule la case en haut à gauche de {{M:1,2;3,4}} · {{M:2,0;1,3}}", answer:4, explain:"Ligne 1 de A · colonne 1 de B = 1×2 + 2×1 = 4."},
 {type:"tf", q:"Pour deux matrices carrées, on a toujours AB = BA.", answer:false, explain:"Le produit de matrices <b>n'est pas commutatif</b>. En général AB ≠ BA. C'est un piège classique."},
 {type:"learn", title:"Transposée et identité", html:"La <b>transposée</b> Aᵀ échange lignes et colonnes : {{M:1,2;3,4}}ᵀ = {{M:1,3;2,4}}.<br>Règle à retenir : <b>(AB)ᵀ = BᵀAᵀ</b> (l'ordre s'inverse).<br><br>La matrice <b>identité</b> I a des 1 sur la diagonale et des 0 ailleurs : AI = IA = A. C'est le « 1 » des matrices."},
 {type:"mcq", q:"(AB)ᵀ est égal à…", options:["BᵀAᵀ","AᵀBᵀ","AB","(BA)⁻¹"], answer:0, explain:"La transposée d'un produit inverse l'ordre : (AB)ᵀ = BᵀAᵀ."},
 {type:"num", q:"Combien de nombres contient une matrice 4×5 ?", answer:20, explain:"4 lignes × 5 colonnes = 20 nombres."}
]},
{ id:"LA2", title:"Déterminant", steps:[
 {type:"learn", title:"Le déterminant en une phrase", html:"Le déterminant est <b>un seul nombre</b> calculé à partir d'une matrice carrée. Il dit si la matrice est « inversible » : <b>det ≠ 0 ⇒ inversible</b>, det = 0 ⇒ pas inversible.<br><br>Pour une 2×2 : det {{M:a,b;c,d}} = <b>ad − bc</b> (diagonale moins anti-diagonale)."},
 {type:"num", q:"det {{M:3,2;1,4}} = ?", answer:10, explain:"3×4 − 2×1 = 12 − 2 = 10."},
 {type:"num", q:"det {{M:2,6;1,3}} = ?", answer:0, explain:"2×3 − 6×1 = 0. La 1re ligne vaut 2 fois la 2e : les lignes sont « dépendantes », donc det = 0."},
 {type:"learn", title:"Les règles qui font gagner du temps", html:"• det(AB) = det A × det B<br>• det(Aᵀ) = det A<br>• det(kA) = <b>kⁿ</b> det A (n = taille de la matrice)<br>• Échanger deux lignes change le <b>signe</b><br>• Une ligne de zéros, ou deux lignes égales ⇒ det = 0<br>• Matrice triangulaire : det = produit de la diagonale"},
 {type:"num", q:"A est 3×3 avec det A = 5. Calcule det(2A).", answer:40, explain:"det(2A) = 2³ × 5 = 8 × 5 = 40. Le piège : répondre 10."},
 {type:"num", q:"det A = 2 et det B = −3. det(AB) = ?", answer:-6, explain:"det(AB) = det A × det B = 2 × (−3) = −6."},
 {type:"num", q:"det de la matrice triangulaire {{M:2,7,1;0,3,5;0,0,4}} = ?", answer:24, explain:"Triangulaire : on multiplie la diagonale. 2 × 3 × 4 = 24."},
 {type:"learn", title:"Déterminant 3×3 (règle de Sarrus)", html:"Pour {{M:a,b,c;d,e,f;g,h,i}} :<br>det = a(ei − fh) − b(di − fg) + c(dh − eg).<br><br>Astuce : s'il y a beaucoup de zéros sur une ligne, développe par cette ligne."},
 {type:"num", q:"det {{M:1,0,0;0,2,0;3,4,5}} = ?", answer:10, explain:"Développe par la 1re ligne : 1 × (2×5 − 0×4) = 10."},
 {type:"tf", q:"Si on échange deux lignes d'une matrice, le déterminant ne change pas.", answer:false, explain:"Il change de signe : det devient −det."}
]},
{ id:"LA3", title:"Inverse et systèmes", steps:[
 {type:"mcq", pre:true, q:"Devine : le « contraire » d'une multiplication par A, c'est une multiplication par…", options:["A⁻¹ (l'inverse)","Aᵀ (la transposée)","−A","det A"], answer:0, explain:"A⁻¹ défait ce que fait A : A⁻¹A = I."},
 {type:"learn", title:"Inverse d'une 2×2", html:"Si det ≠ 0 :<br>{{M:a,b;c,d}}⁻¹ = (1 / (ad − bc)) × {{M:d,−b;−c,a}}<br><br>Recette : <b>échange</b> a et d, <b>change le signe</b> de b et c, <b>divise</b> par le déterminant.<br>Et pour un produit : <b>(AB)⁻¹ = B⁻¹A⁻¹</b>."},
 {type:"order", q:"Remets dans l'ordre les étapes pour inverser une matrice 2×2.", items:["Calculer det = ad − bc","Vérifier que det ≠ 0","Échanger a et d","Changer le signe de b et c","Diviser chaque case par det"], explain:"On vérifie d'abord que l'inverse existe (det ≠ 0), puis la recette échanger / changer le signe / diviser."},
 {type:"mcq", q:"Inverse de {{M:2,1;1,1}} ?", options:["{{M:1,−1;−1,2}}","{{M:1,1;1,2}}","{{M:−1,1;1,−2}}","Elle n'est pas inversible"], answer:0, explain:"det = 2 − 1 = 1. On échange 2 et 1, on change le signe des 1 hors diagonale : {{M:1,−1;−1,2}}."},
 {type:"learn", title:"Système d'équations Ax = b", html:"2x + y = 5 et x + y = 3 s'écrit {{M:2,1;1,1}} {{M:x;y}} = {{M:5;3}}.<br><br>• det ≠ 0 ⇒ <b>une seule solution</b> : x = A⁻¹b<br>• det = 0 ⇒ aucune solution ou une infinité"},
 {type:"num", q:"Résous : 2x + y = 5 et x + y = 3. Combien vaut x ?", answer:2, explain:"On soustrait la 2e équation de la 1re : x = 2. Puis y = 1."},
 {type:"tf", q:"Si det A = 0, le système Ax = b a toujours exactement une solution.", answer:false, explain:"Non : det = 0 donne soit aucune solution, soit une infinité. Une seule solution ⇔ det ≠ 0."},
 {type:"mcq", q:"(AB)⁻¹ = ?", options:["B⁻¹A⁻¹","A⁻¹B⁻¹","BA","(BA)ᵀ"], answer:0, explain:"Comme pour la transposée, l'ordre s'inverse."}
]},
{ id:"LA4", title:"Rang et indépendance", steps:[
 {type:"learn", title:"Le rang", html:"Le <b>rang</b> = nombre de lignes (ou de colonnes) vraiment <b>indépendantes</b>, c'est-à-dire qu'on ne peut pas fabriquer à partir des autres.<br><br>{{M:1,2;2,4}} : la 2e ligne = 2 × la 1re. Une seule ligne utile ⇒ <b>rang 1</b>."},
 {type:"num", q:"Rang de {{M:1,2,3;2,4,6;1,1,1}} ?", answer:2, explain:"Ligne 2 = 2 × ligne 1. La ligne 3 n'est pas un multiple de la ligne 1. Donc 2 lignes indépendantes : rang 2."},
 {type:"learn", title:"Les équivalences à connaître (matrice n×n)", html:"Toutes ces phrases disent la même chose :<br>• rang = n<br>• det ≠ 0<br>• A est inversible<br>• Ax = b a une solution unique<br>• 0 n'est pas valeur propre"},
 {type:"match", q:"Associe chaque phrase à sa conséquence pour une matrice carrée.", pairs:[["det ≠ 0","A est inversible"],["det = 0","lignes dépendantes"],["rang = n","solution unique de Ax = b"],["ligne de zéros","det = 0"]], explain:"det ≠ 0, rang plein, inversible et solution unique vont toujours ensemble."},
 {type:"num", q:"Une matrice 5×5 a un rang 3. Combien vaut son déterminant ?", answer:0, explain:"Rang < 5 ⇒ lignes dépendantes ⇒ det = 0."},
 {type:"tf", q:"Le rang d'une matrice 3×5 peut valoir 4.", answer:false, explain:"Le rang ne dépasse jamais le plus petit des deux nombres : ici 3."},
 {type:"learn", title:"Théorème du rang", html:"Pour A de taille m×n : <b>rang + dimension du noyau = n</b> (nombre de colonnes).<br>Le noyau (null space) = les vecteurs x tels que Ax = 0."},
 {type:"num", q:"A est 4×6 et de rang 4. Dimension du noyau ?", answer:2, explain:"rang + noyau = nombre de colonnes : 4 + ? = 6, donc 2."}
]},
{ id:"LA5", title:"Valeurs propres", steps:[
 {type:"mcq", pre:true, q:"Devine : un vecteur propre v de A est un vecteur que A…", options:["ne fait que étirer ou rétrécir (même direction)","met toujours à zéro","fait tourner de 90°","transforme en matrice"], answer:0, explain:"Av = λv : la direction ne change pas, seule la longueur est multipliée par λ."},
 {type:"learn", title:"L'idée", html:"<b>Av = λv</b> : A agit sur v comme une simple multiplication par le nombre λ.<br>λ = <b>valeur propre</b> (eigenvalue), v = <b>vecteur propre</b> (eigenvector).<br><br>En IA : la PCA cherche les vecteurs propres de la matrice de covariance."},
 {type:"learn", title:"La méthode rapide pour une 2×2", html:"Les valeurs propres sont les solutions de :<br><b>λ² − (trace)·λ + det = 0</b><br>trace = somme de la diagonale.<br><br>Exemple {{M:2,1;1,2}} : trace 4, det 3 ⇒ λ² − 4λ + 3 = 0 ⇒ <b>λ = 1 et λ = 3</b>."},
 {type:"order", q:"Remets dans l'ordre la méthode pour une matrice 2×2.", items:["Calculer la trace (a + d)","Calculer le déterminant (ad − bc)","Écrire λ² − trace·λ + det = 0","Résoudre l'équation du second degré","Vérifier : somme = trace, produit = det"], explain:"La vérification finale évite beaucoup d'erreurs."},
 {type:"mcq", q:"Valeurs propres de {{M:4,1;0,2}} ?", options:["4 et 2","4 et 1","1 et 2","5 et 1"], answer:0, explain:"Matrice triangulaire : les valeurs propres sont sur la diagonale, 4 et 2."},
 {type:"learn", title:"Les 3 astuces", html:"• <b>Somme</b> des λ = trace<br>• <b>Produit</b> des λ = det<br>• Si A a la valeur propre λ : A² a λ², A⁻¹ a 1/λ, A + kI a λ + k, cA a cλ"},
 {type:"num", q:"Une 2×2 a pour valeurs propres 2 et 5. Son déterminant ?", answer:10, explain:"Produit des valeurs propres = det : 2 × 5 = 10."},
 {type:"num", q:"A a les valeurs propres 1 et 3. Plus grande valeur propre de A + 2I ?", answer:5, explain:"A + kI ajoute k à chaque valeur propre : 3 + 2 = 5."},
 {type:"num", q:"A a la valeur propre 4. Valeur propre correspondante de A⁻¹ ?", answer:0.25, tol:0.001, explain:"A⁻¹ a 1/λ = 1/4 = 0,25."},
 {type:"tf", q:"Une matrice symétrique réelle a toujours des valeurs propres réelles.", answer:true, explain:"Oui, et ses vecteurs propres peuvent être choisis orthogonaux. C'est la base de la PCA."},
 {type:"num", q:"Valeurs propres de {{M:3,1;1,3}} : donne la plus grande.", answer:4, explain:"trace 6, det 8 ⇒ λ² − 6λ + 8 = 0 ⇒ λ = 2 et 4."}
]},
{ id:"LA6", title:"Vecteurs, normes, matrices spéciales", steps:[
 {type:"learn", title:"Produit scalaire et orthogonalité", html:"u·v = u₁v₁ + u₂v₂ + …<br>• u·v = 0 ⇔ u et v sont <b>orthogonaux</b> (perpendiculaires)<br>• cos θ = u·v / (‖u‖ ‖v‖) : c'est la <b>similarité cosinus</b> utilisée en NLP"},
 {type:"num", q:"(1, 2, 3)·(4, 0, −1) = ?", answer:1, explain:"1×4 + 2×0 + 3×(−1) = 4 − 3 = 1."},
 {type:"num", q:"Pour quelle valeur de k les vecteurs (2, k) et (3, −6) sont-ils orthogonaux ?", answer:1, explain:"2×3 + k×(−6) = 0 ⇒ 6 = 6k ⇒ k = 1."},
 {type:"learn", title:"Les normes (longueurs)", html:"• Norme L2 (euclidienne) : ‖x‖₂ = √(x₁² + x₂² + …)<br>• Norme L1 : ‖x‖₁ = |x₁| + |x₂| + …<br>• Norme infinie : la plus grande valeur absolue<br><br>En ML : régularisation L1 (lasso) et L2 (ridge)."},
 {type:"num", q:"‖(3, −4)‖₂ = ?", answer:5, explain:"√(9 + 16) = √25 = 5."},
 {type:"num", q:"‖(3, −4)‖₁ = ?", answer:7, explain:"|3| + |−4| = 7."},
 {type:"match", q:"Associe chaque matrice à sa propriété.", pairs:[["Orthogonale (QᵀQ = I)","det = ±1"],["Symétrique (Aᵀ = A)","valeurs propres réelles"],["Définie positive","toutes les valeurs propres > 0"],["Identité I","AI = A"]], explain:"Ce sont les matrices spéciales qui reviennent le plus souvent."},
 {type:"fill", q:"Deux vecteurs dont le produit scalaire vaut 0 sont dits ___.", answers:["orthogonaux","orthogonal","perpendiculaires","orthogonales"], explain:"u·v = 0 ⇔ orthogonaux."}
]}
],
recap:{
 points:[
  "Taille = lignes × colonnes. (m×n)(n×p) = m×p. En général AB ≠ BA.",
  "det 2×2 = ad − bc. det(kA) = kⁿ det A. det(AB) = det A · det B.",
  "det ≠ 0 ⇔ inversible ⇔ rang plein ⇔ solution unique de Ax = b.",
  "Inverse 2×2 : échanger a et d, changer le signe de b et c, diviser par det.",
  "(AB)ᵀ = BᵀAᵀ et (AB)⁻¹ = B⁻¹A⁻¹ : l'ordre s'inverse.",
  "Valeurs propres 2×2 : λ² − trace·λ + det = 0. Somme = trace, produit = det.",
  "A² → λ², A⁻¹ → 1/λ, A + kI → λ + k. Triangulaire : λ sur la diagonale.",
  "u·v = 0 ⇔ orthogonaux. ‖x‖₂ = √(Σx²), ‖x‖₁ = Σ|x|."
 ],
 quiz:[
  {type:"mcq", q:"A est 2×5 et B est 5×3. Taille de AB ?", options:["2×3","5×5","3×2","Impossible"], answer:0, explain:"Le milieu (5) disparaît : 2×3."},
  {type:"num", q:"det {{M:5,3;2,2}} = ?", answer:4, explain:"5×2 − 3×2 = 10 − 6 = 4."},
  {type:"num", q:"A est 4×4, det A = 3. det(2A) = ?", answer:48, explain:"2⁴ × 3 = 16 × 3 = 48."},
  {type:"mcq", q:"Inverse de {{M:3,1;2,1}} ?", options:["{{M:1,−1;−2,3}}","{{M:1,1;2,3}}","{{M:−1,1;2,−3}}","Pas inversible"], answer:0, explain:"det = 3 − 2 = 1. Échange 3 et 1, change le signe de 1 et 2."},
  {type:"num", q:"Valeurs propres de {{M:5,2;2,2}} : donne la plus petite.", answer:1, explain:"trace 7, det 6 ⇒ λ² − 7λ + 6 = 0 ⇒ λ = 1 et 6."},
  {type:"tf", q:"Une matrice 3×3 de rang 2 est inversible.", answer:false, explain:"Rang 2 < 3 ⇒ det = 0 ⇒ pas inversible."},
  {type:"num", q:"A a les valeurs propres 2 et −1. Valeur propre de A² correspondant à −1 ?", answer:1, explain:"(−1)² = 1."},
  {type:"num", q:"‖(1, 2, 2)‖₂ = ?", answer:3, explain:"√(1 + 4 + 4) = √9 = 3."},
  {type:"mcq", q:"Laquelle est toujours vraie ?", options:["(AB)ᵀ = BᵀAᵀ","AB = BA","det(A + B) = det A + det B","(AB)⁻¹ = A⁻¹B⁻¹"], answer:0, explain:"Les trois autres sont des pièges classiques."},
  {type:"num", q:"Pour quel k les vecteurs (k, 3) et (2, −4) sont-ils orthogonaux ?", answer:6, explain:"2k − 12 = 0 ⇒ k = 6."}
 ]
}
});
