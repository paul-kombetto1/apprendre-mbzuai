// Partie 1 : Algèbre linéaire
// Chaque leçon commence par le cours (fiches "learn"), puis quelques exercices pour vérifier.
// Types d'étapes : learn, mcq, tf, num, fill, order, match.
// Matrices : {{M:a,b;c,d}}. Encadrés dans les fiches : <div class='ex'>, <div class='piege'>, <div class='retiens'>.
COURSE.push({
id:"LA", title:"Algèbre linéaire", short:"Algèbre", color:"#2563EB", icon:"🧮",
why:"Les données sont des tableaux de nombres (matrices). Un réseau de neurones n'est qu'une suite de produits de matrices.",
lessons:[
{ id:"LA1", title:"Matrices et produit", steps:[
 {type:"learn", title:"C'est quoi une matrice ?", html:"Une matrice est un <b>tableau de nombres</b> rangés en lignes et en colonnes. On donne toujours sa taille dans cet ordre : <b>lignes × colonnes</b>.<br><br>{{M:1,2,3;4,5,6}}<br>Cette matrice a 2 lignes et 3 colonnes : elle est <b>2×3</b> et contient 2 × 3 = 6 nombres.<br><br>On note a<sub>ij</sub> le nombre de la ligne i, colonne j. Ici a<sub>12</sub> = 2 et a<sub>21</sub> = 4.<div class='retiens'><b>En IA</b> : un jeu de données est une matrice. Une ligne = un exemple (un client, une image), une colonne = une caractéristique (âge, prix, pixel…).</div>"},
 {type:"learn", title:"Quand peut-on multiplier deux matrices ?", html:"On peut calculer A × B seulement si <b>le nombre de colonnes de A = le nombre de lignes de B</b>.<br><br>Astuce : écris les tailles côte à côte. (m×<b>n</b>)·(<b>n</b>×p) : les deux nombres du milieu doivent être égaux, ils « disparaissent », et il reste <b>m×p</b>.<div class='ex'><b>Exemple</b> : A est 2×3 et B est 3×4. Milieu 3 = 3, donc c'est possible, et AB est 2×4.<br>Par contre BA : (3×4)·(2×3), milieu 4 ≠ 2, impossible.</div>"},
 {type:"learn", title:"Calculer le produit, case par case", html:"Chaque case du résultat = <b>une ligne de A</b> combinée avec <b>une colonne de B</b> : on multiplie les nombres deux à deux, puis on additionne.<div class='ex'><b>Exemple guidé</b> : {{M:1,2;3,4}} · {{M:5,6;7,8}}<br>• Case (1,1) : ligne 1 · colonne 1 = 1×5 + 2×7 = 19<br>• Case (1,2) : ligne 1 · colonne 2 = 1×6 + 2×8 = 22<br>• Case (2,1) : ligne 2 · colonne 1 = 3×5 + 4×7 = 43<br>• Case (2,2) : ligne 2 · colonne 2 = 3×6 + 4×8 = 50<br>Résultat : {{M:19,22;43,50}}</div><div class='piege'><b>Piège</b> : en général <b>AB ≠ BA</b>. L'ordre compte toujours avec les matrices (on dit que le produit n'est pas commutatif).</div>"},
 {type:"mcq", q:"A est 3×4, B est 4×2. Quelle est la taille de AB ?", options:["3×2","4×4","3×4","Impossible"], answer:0, explain:"Milieu : 4 = 4, donc c'est possible. On garde les bords : 3×2."},
 {type:"learn", title:"Transposée et matrice identité", html:"<b>La transposée</b> Aᵀ : les lignes deviennent des colonnes.<br>{{M:1,2;3,4}}ᵀ = {{M:1,3;2,4}}. Une matrice 2×3 devient 3×2.<br><br><b>La matrice identité</b> I : des 1 sur la diagonale, des 0 ailleurs, par exemple {{M:1,0;0,1}}. Elle joue le rôle du nombre 1 : <b>AI = IA = A</b>.<div class='retiens'><b>(AB)ᵀ = BᵀAᵀ</b> : quand on transpose un produit, l'ordre s'inverse. Même chose pour l'inverse : (AB)⁻¹ = B⁻¹A⁻¹.</div>"},
 {type:"num", q:"Calcule la case en haut à gauche de {{M:1,2;3,4}} · {{M:2,0;1,3}}", answer:4, explain:"Ligne 1 de A · colonne 1 de B = 1×2 + 2×1 = 4."},
 {type:"tf", q:"Pour deux matrices carrées, on a toujours AB = BA.", answer:false, explain:"Le produit de matrices <b>n'est pas commutatif</b>. En général AB ≠ BA."},
 {type:"mcq", q:"(AB)ᵀ est égal à…", options:["BᵀAᵀ","AᵀBᵀ","AB","(BA)⁻¹"], answer:0, explain:"La transposée d'un produit inverse l'ordre : (AB)ᵀ = BᵀAᵀ."}
]},
{ id:"LA2", title:"Déterminant", steps:[
 {type:"learn", title:"À quoi sert le déterminant ?", html:"Le déterminant est <b>un seul nombre</b> calculé à partir d'une matrice <b>carrée</b> (autant de lignes que de colonnes). On le note det A ou |A|.<br><br>Il répond à une question clé : <b>la matrice est-elle inversible ?</b><br>• det ≠ 0 ⇒ inversible<br>• det = 0 ⇒ pas inversible<br><br>Image géométrique : le déterminant mesure de combien la matrice agrandit les surfaces. det = 0 veut dire qu'elle « écrase » tout sur une droite, et on ne peut plus revenir en arrière."},
 {type:"learn", title:"Calculer un déterminant 2×2", html:"det {{M:a,b;c,d}} = <b>ad − bc</b><br>(diagonale principale moins l'autre diagonale)<div class='ex'><b>Exemple</b> : det {{M:3,2;1,4}} = 3×4 − 2×1 = 12 − 2 = 10.</div><div class='ex'><b>Exemple</b> : det {{M:2,6;1,3}} = 2×3 − 6×1 = 0.<br>Normal : la 1re ligne (2, 6) vaut 2 fois la 2e (1, 3). Quand une ligne est un multiple d'une autre, le déterminant vaut toujours 0.</div>"},
 {type:"num", q:"det {{M:5,3;2,2}} = ?", answer:4, explain:"5×2 − 3×2 = 10 − 6 = 4."},
 {type:"learn", title:"Les règles qui font gagner du temps", html:"• det(AB) = det A × det B<br>• det(Aᵀ) = det A<br>• det(A⁻¹) = 1 / det A<br>• det(kA) = <b>kⁿ</b> × det A, où n est la taille de la matrice<br>• Échanger deux lignes change le <b>signe</b> du déterminant<br>• Une ligne de zéros, ou deux lignes proportionnelles ⇒ det = 0<br>• Matrice triangulaire (que des zéros sous la diagonale) : det = <b>produit de la diagonale</b><div class='piege'><b>Piège</b> : A est 3×3 et det A = 5. det(2A) n'est pas 10 ! Le 2 multiplie chacune des 3 lignes, donc det(2A) = 2³ × 5 = 40.</div>"},
 {type:"learn", title:"Déterminant 3×3", html:"Pour {{M:a,b,c;d,e,f;g,h,i}} on développe par la 1re ligne :<br>det = <b>a</b>(ei − fh) − <b>b</b>(di − fg) + <b>c</b>(dh − eg)<br>Attention au signe <b>moins</b> devant b.<div class='ex'><b>Exemple</b> : {{M:2,0,1;1,3,0;0,1,4}}<br>= 2(3×4 − 0×1) − 0(…) + 1(1×1 − 3×0)<br>= 2×12 − 0 + 1×1 = 25</div>Astuce : choisis la ligne (ou colonne) qui a le plus de zéros, il y aura moins de calculs."},
 {type:"num", q:"A est 3×3 avec det A = 5. Calcule det(2A).", answer:40, explain:"det(2A) = 2³ × 5 = 8 × 5 = 40."},
 {type:"num", q:"det de la matrice triangulaire {{M:2,7,1;0,3,5;0,0,4}} = ?", answer:24, explain:"Triangulaire : on multiplie la diagonale. 2 × 3 × 4 = 24."},
 {type:"num", q:"det {{M:1,0,0;0,2,0;3,4,5}} = ?", answer:10, explain:"Développe par la 1re ligne : 1 × (2×5 − 0×4) = 10."}
]},
{ id:"LA3", title:"Inverse et systèmes", steps:[
 {type:"learn", title:"L'idée de l'inverse", html:"Pour les nombres, l'inverse de 4 est 1/4 car 4 × 1/4 = 1.<br>Pour les matrices, c'est pareil : A⁻¹ est la matrice telle que <b>A × A⁻¹ = A⁻¹ × A = I</b>.<br><br>A⁻¹ « défait » ce que fait A. Elle n'existe que si <b>det A ≠ 0</b> (comme on ne peut pas diviser par 0)."},
 {type:"learn", title:"Inverser une 2×2 en 3 gestes", html:"{{M:a,b;c,d}}⁻¹ = (1 / (ad − bc)) × {{M:d,−b;−c,a}}<br><br>1. <b>Échanger</b> a et d<br>2. <b>Changer le signe</b> de b et c<br>3. <b>Diviser</b> tout par le déterminant<div class='ex'><b>Exemple</b> : A = {{M:4,7;2,6}}<br>det = 24 − 14 = 10<br>A⁻¹ = (1/10) {{M:6,−7;−2,4}} = {{M:0.6,−0.7;−0.2,0.4}}<br>Vérification : 4×0,6 + 7×(−0,2) = 2,4 − 1,4 = 1 ✓</div>"},
 {type:"mcq", q:"Inverse de {{M:2,1;1,1}} ?", options:["{{M:1,−1;−1,2}}","{{M:1,1;1,2}}","{{M:−1,1;1,−2}}","Elle n'est pas inversible"], answer:0, explain:"det = 2 − 1 = 1. On échange 2 et 1, on change le signe des 1 hors diagonale : {{M:1,−1;−1,2}}."},
 {type:"learn", title:"Un système d'équations = Ax = b", html:"Le système 2x + y = 5 et x + y = 3 s'écrit avec des matrices :<br>{{M:2,1;1,1}} {{M:x;y}} = {{M:5;3}}<br><br>Trois cas possibles :<br>• det A ≠ 0 ⇒ <b>une seule solution</b>, x = A⁻¹b<br>• det A = 0 ⇒ <b>aucune</b> solution, ou une <b>infinité</b><div class='ex'><b>Résoudre vite à la main</b> : on soustrait les équations.<br>(2x + y) − (x + y) = 5 − 3 ⇒ x = 2. Puis 2 + y = 3 ⇒ y = 1.</div>Dans le test, il est souvent plus rapide de <b>tester les réponses proposées</b> dans les équations que de tout calculer."},
 {type:"num", q:"Résous : 3x + y = 7 et x + y = 3. Combien vaut x ?", answer:2, explain:"On soustrait : 2x = 4, donc x = 2. Puis y = 1."},
 {type:"tf", q:"Si det A = 0, le système Ax = b a toujours exactement une solution.", answer:false, explain:"Non : det = 0 donne soit aucune solution, soit une infinité. Une seule solution ⇔ det ≠ 0."},
 {type:"mcq", q:"(AB)⁻¹ = ?", options:["B⁻¹A⁻¹","A⁻¹B⁻¹","BA","(BA)ᵀ"], answer:0, explain:"Comme pour la transposée, l'ordre s'inverse."}
]},
{ id:"LA4", title:"Rang et indépendance", steps:[
 {type:"learn", title:"Vecteurs indépendants", html:"Des vecteurs sont <b>dépendants</b> si l'un peut se fabriquer avec les autres (en les multipliant par des nombres et en les additionnant). Sinon ils sont <b>indépendants</b>.<div class='ex'><b>Exemples</b><br>• (1, 2) et (2, 4) : dépendants, car (2, 4) = 2 × (1, 2)<br>• (1, 0) et (0, 1) : indépendants, aucun n'est un multiple de l'autre<br>• (1, 0), (0, 1) et (1, 1) : dépendants, car (1, 1) = (1, 0) + (0, 1)</div>Idée : un vecteur dépendant n'apporte <b>aucune information nouvelle</b>."},
 {type:"learn", title:"Le rang d'une matrice", html:"Le <b>rang</b> = le nombre de lignes vraiment indépendantes (c'est aussi le nombre de colonnes indépendantes, c'est toujours le même).<br><br><b>Méthode rapide</b> : cherche les lignes qui sont des multiples ou des sommes d'autres lignes, et retire-les. Ce qui reste = le rang.<div class='ex'><b>Exemple</b> : {{M:1,2,3;2,4,6;1,1,1}}<br>Ligne 2 = 2 × ligne 1 : on la retire.<br>Lignes 1 et 3 ne sont pas proportionnelles : il en reste 2. <b>Rang = 2</b>.</div><div class='retiens'>Le rang ne dépasse jamais le plus petit des deux nombres : une matrice 3×5 a un rang ≤ 3.</div>"},
 {type:"num", q:"Rang de {{M:1,2;3,6}} ?", answer:1, explain:"Ligne 2 = 3 × ligne 1. Une seule ligne utile : rang 1."},
 {type:"learn", title:"La grande équivalence", html:"Pour une matrice <b>carrée</b> n×n, toutes ces phrases disent la même chose :<br>• le rang vaut n (rang plein)<br>• det ≠ 0<br>• A est inversible<br>• Ax = b a une solution unique<br>• 0 n'est pas valeur propre de A<br><br>Et à l'inverse : rang < n ⇔ det = 0 ⇔ pas inversible.<div class='retiens'>C'est le tableau le plus rentable de l'algèbre linéaire : une seule info (par exemple le rang) te donne toutes les autres.</div>"},
 {type:"learn", title:"Le théorème du rang", html:"Le <b>noyau</b> de A = l'ensemble des vecteurs x tels que <b>Ax = 0</b>.<br><br>Pour A de taille m×n :<br><b>rang + dimension du noyau = n</b> (le nombre de colonnes)<div class='ex'><b>Exemple</b> : A est 3×5 de rang 3. Dimension du noyau = 5 − 3 = 2.</div>"},
 {type:"num", q:"Une matrice 5×5 a un rang 3. Combien vaut son déterminant ?", answer:0, explain:"Rang < 5 ⇒ lignes dépendantes ⇒ det = 0."},
 {type:"tf", q:"Le rang d'une matrice 3×5 peut valoir 4.", answer:false, explain:"Le rang ne dépasse jamais le plus petit des deux nombres : ici 3."},
 {type:"num", q:"A est 4×6 et de rang 4. Dimension du noyau ?", answer:2, explain:"rang + noyau = nombre de colonnes : 4 + ? = 6, donc 2."}
]},
{ id:"LA5", title:"Valeurs propres", steps:[
 {type:"learn", title:"L'idée : les directions que A ne fait pas tourner", html:"En général, une matrice change la direction d'un vecteur. Mais pour certains vecteurs spéciaux, elle ne fait que les <b>étirer ou les rétrécir</b> :<br><b>Av = λv</b><br>• v (non nul) est un <b>vecteur propre</b> (eigenvector)<br>• le nombre λ est la <b>valeur propre</b> (eigenvalue)<div class='ex'><b>Exemple</b> : A = {{M:2,1;1,2}} et v = (1, 1).<br>Av = (2 + 1, 1 + 2) = (3, 3) = 3 × (1, 1).<br>Donc v est vecteur propre, avec λ = 3.</div><div class='retiens'><b>En IA</b> : la PCA (réduction de dimension) cherche les vecteurs propres de la matrice de covariance.</div>"},
 {type:"learn", title:"Trouver les valeurs propres d'une 2×2", html:"Les valeurs propres sont les solutions de :<br><b>λ² − (trace)·λ + det = 0</b><br>où la <b>trace</b> = somme de la diagonale (a + d).<div class='ex'><b>Exemple guidé</b> : A = {{M:2,1;1,2}}<br>1. trace = 2 + 2 = 4<br>2. det = 4 − 1 = 3<br>3. λ² − 4λ + 3 = 0<br>4. Deux nombres de somme 4 et de produit 3 : <b>λ = 1 et λ = 3</b></div>Astuce pour résoudre : cherche deux nombres dont la <b>somme = trace</b> et le <b>produit = det</b>. C'est souvent immédiat."},
 {type:"num", q:"Valeurs propres de {{M:3,1;1,3}} : donne la plus grande.", answer:4, explain:"trace 6, det 8 : deux nombres de somme 6 et produit 8, ce sont 2 et 4."},
 {type:"learn", title:"Les astuces qui évitent les calculs", html:"• <b>Somme</b> des valeurs propres = trace<br>• <b>Produit</b> des valeurs propres = det<br>• Matrice <b>triangulaire</b> : les valeurs propres sont sur la diagonale<br>• Si A a la valeur propre λ, alors :<br>&nbsp;&nbsp;A² a λ² ; A⁻¹ a 1/λ ; A + kI a λ + k ; cA a cλ<br>• Si 0 est valeur propre, det = 0 (A n'est pas inversible)<br>• Matrice <b>symétrique</b> réelle : valeurs propres toujours réelles<div class='ex'><b>Exemple</b> : {{M:4,1;0,2}} est triangulaire, ses valeurs propres sont 4 et 2. Aucun calcul.</div>"},
 {type:"num", q:"Une 2×2 a pour valeurs propres 2 et 5. Son déterminant ?", answer:10, explain:"Produit des valeurs propres = det : 2 × 5 = 10."},
 {type:"num", q:"A a les valeurs propres 1 et 3. Plus grande valeur propre de A + 2I ?", answer:5, explain:"A + kI ajoute k à chaque valeur propre : 3 + 2 = 5."},
 {type:"num", q:"A a la valeur propre 4. Valeur propre correspondante de A⁻¹ ?", answer:0.25, tol:0.001, explain:"A⁻¹ a 1/λ = 1/4 = 0,25."}
]},
{ id:"LA6", title:"Vecteurs, normes, matrices spéciales", steps:[
 {type:"learn", title:"Le produit scalaire", html:"Pour deux vecteurs de même taille, on multiplie terme à terme puis on additionne :<br><b>u·v = u₁v₁ + u₂v₂ + …</b> Le résultat est un <b>nombre</b>.<div class='ex'><b>Exemple</b> : (1, 2, 3)·(4, 0, −1) = 4 + 0 − 3 = 1.</div>Ce qu'il dit : u·v > 0 ⇒ les vecteurs vont à peu près dans le même sens ; u·v < 0 ⇒ sens opposés ; <b>u·v = 0 ⇒ ils sont orthogonaux</b> (perpendiculaires)."},
 {type:"learn", title:"Angle et similarité cosinus", html:"cos θ = u·v / (‖u‖ × ‖v‖)<br>• cos θ = 1 : même direction<br>• cos θ = 0 : perpendiculaires<br>• cos θ = −1 : directions opposées<div class='retiens'><b>En IA</b> : c'est la <b>similarité cosinus</b>. En NLP, deux mots ou deux phrases de sens proche ont des vecteurs (embeddings) avec un cosinus proche de 1.</div><div class='ex'><b>Trouver k pour que deux vecteurs soient orthogonaux</b> : (2, k)·(3, −6) = 6 − 6k = 0 ⇒ k = 1.</div>"},
 {type:"num", q:"Pour quel k les vecteurs (k, 3) et (2, −4) sont-ils orthogonaux ?", answer:6, explain:"2k − 12 = 0 ⇒ k = 6."},
 {type:"learn", title:"Les normes : la longueur d'un vecteur", html:"• <b>Norme L2</b> (la longueur habituelle) : ‖x‖₂ = √(x₁² + x₂² + …)<br>• <b>Norme L1</b> : ‖x‖₁ = |x₁| + |x₂| + … (somme des valeurs absolues)<br>• <b>Norme infinie</b> : la plus grande valeur absolue<div class='ex'><b>Exemple</b> avec x = (3, −4) :<br>L2 = √(9 + 16) = 5 ; L1 = 3 + 4 = 7 ; infinie = 4.</div><div class='retiens'><b>En ML</b> : la régularisation L1 (lasso) et L2 (ridge) ajoute la norme des poids à l'erreur pour garder un modèle simple.</div>"},
 {type:"learn", title:"Les matrices spéciales", html:"• <b>Symétrique</b> : Aᵀ = A (symétrique par rapport à la diagonale). Valeurs propres réelles. La matrice de covariance est symétrique.<br>• <b>Orthogonale</b> : QᵀQ = I, donc Q⁻¹ = Qᵀ. Elle fait tourner sans déformer. det = ±1.<br>• <b>Diagonale</b> : des zéros partout sauf sur la diagonale. Valeurs propres = la diagonale.<br>• <b>Définie positive</b> : toutes les valeurs propres > 0."},
 {type:"num", q:"‖(1, 2, 2)‖₂ = ?", answer:3, explain:"√(1 + 4 + 4) = √9 = 3."},
 {type:"num", q:"‖(3, −4)‖₁ = ?", answer:7, explain:"|3| + |−4| = 7."},
 {type:"match", q:"Associe chaque matrice à sa propriété.", pairs:[["Orthogonale (QᵀQ = I)","det = ±1"],["Symétrique (Aᵀ = A)","valeurs propres réelles"],["Définie positive","toutes les valeurs propres > 0"],["Identité I","AI = A"]], explain:"Ce sont les matrices spéciales qui reviennent le plus souvent."}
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
  {type:"num", q:"det {{M:3,2;1,4}} = ?", answer:10, explain:"3×4 − 2×1 = 12 − 2 = 10."},
  {type:"num", q:"A est 4×4, det A = 3. det(2A) = ?", answer:48, explain:"2⁴ × 3 = 16 × 3 = 48."},
  {type:"mcq", q:"Inverse de {{M:3,1;2,1}} ?", options:["{{M:1,−1;−2,3}}","{{M:1,1;2,3}}","{{M:−1,1;2,−3}}","Pas inversible"], answer:0, explain:"det = 3 − 2 = 1. Échange 3 et 1, change le signe de 1 et 2."},
  {type:"num", q:"Valeurs propres de {{M:5,2;2,2}} : donne la plus petite.", answer:1, explain:"trace 7, det 6 ⇒ λ² − 7λ + 6 = 0 ⇒ λ = 1 et 6."},
  {type:"tf", q:"Une matrice 3×3 de rang 2 est inversible.", answer:false, explain:"Rang 2 < 3 ⇒ det = 0 ⇒ pas inversible."},
  {type:"num", q:"A a les valeurs propres 2 et −1. Valeur propre de A² correspondant à −1 ?", answer:1, explain:"(−1)² = 1."},
  {type:"num", q:"(1, 2, 3)·(4, 0, −1) = ?", answer:1, explain:"1×4 + 2×0 + 3×(−1) = 4 − 3 = 1."},
  {type:"mcq", q:"Laquelle est toujours vraie ?", options:["(AB)ᵀ = BᵀAᵀ","AB = BA","det(A + B) = det A + det B","(AB)⁻¹ = A⁻¹B⁻¹"], answer:0, explain:"Les trois autres sont des pièges classiques."},
  {type:"num", q:"Rang de {{M:1,2,3;2,4,6;1,1,1}} ?", answer:2, explain:"Ligne 2 = 2 × ligne 1. Il reste 2 lignes indépendantes."}
 ]
}
});
