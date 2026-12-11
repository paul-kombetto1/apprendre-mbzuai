// Partie 5 : Python et algorithmes. Champ "code" = bloc de code affiché sous la question.
COURSE.push({
id:"PR", title:"Python et algorithmes", short:"Python", color:"#15803D", icon:"🐍",
why:"Le test te montre du code et te demande ce qu'il affiche. Les pièges sont toujours les mêmes : on les apprend une fois pour toutes.",
lessons:[
{ id:"PR1", title:"Indices et découpage", steps:[
 {type:"fill", pre:true, q:"Devine : que vaut a[0] ?", code:"a = [10, 20, 30]", answers:["10"], explain:"En Python, on compte à partir de <b>0</b>. a[0] est le premier élément."},
 {type:"learn", title:"Les indices", html:"a = [10, 20, 30, 40, 50]<br>• a[0] = 10 (premier), a[4] = 50<br>• a[-1] = 50 (dernier), a[-2] = 40<br>• a[5] ⇒ <b>IndexError</b> (n'existe pas)"},
 {type:"learn", title:"Le découpage (slicing)", html:"<b>a[i:j]</b> prend de i <b>jusqu'à j exclu</b>.<br>a = [10, 20, 30, 40, 50]<br>• a[1:3] = [20, 30]<br>• a[:2] = [10, 20] ; a[3:] = [40, 50]<br>• a[::2] = [10, 30, 50] (un sur deux)<br>• a[::-1] = [50, 40, 30, 20, 10] (à l'envers)"},
 {type:"fill", q:"Qu'affiche ce code ?", code:"s = \"python\"\nprint(s[1:4])", answers:["yth"], explain:"Indices 1, 2, 3 : y, t, h. Le 4 est exclu."},
 {type:"mcq", q:"Qu'affiche ce code ?", code:"a = [1, 2, 3, 4, 5]\nprint(a[-2:])", options:["[4, 5]","[5]","[1, 2]","[4]"], answer:0, explain:"De l'avant-dernier jusqu'à la fin."},
 {type:"mcq", q:"Qu'affiche ce code ?", code:"print([1, 2, 3][::-1])", options:["[3, 2, 1]","[1, 2, 3]","[3]","Erreur"], answer:0, explain:"[::-1] inverse la liste."},
 {type:"num", q:"Que vaut len(a[2:7]) ?", code:"a = list(range(10))", answer:5, explain:"De 2 à 6 inclus : 7 − 2 = 5 éléments."}
]},
{ id:"PR2", title:"Opérateurs et types", steps:[
 {type:"learn", title:"Les divisions", html:"• <b>7 / 2</b> = 3.5 (division normale, toujours un float)<br>• <b>7 // 2</b> = 3 (division entière, arrondie <b>vers le bas</b>)<br>• <b>−7 // 2</b> = −4 (vers le bas, pas vers zéro !)<br>• <b>7 % 2</b> = 1 (reste)<br>• <b>2 ** 3</b> = 8 (puissance)"},
 {type:"fill", q:"Qu'affiche ce code ? (sépare par des espaces)", code:"print(7 // 2, 7 % 2, -7 // 2)", answers:["3 1 -4"], explain:"−7 // 2 = −4 car on arrondit vers le bas (−3,5 → −4)."},
 {type:"num", q:"Que vaut 17 % 5 ?", answer:2, explain:"17 = 3 × 5 + 2."},
 {type:"num", q:"Que vaut 2 ** 10 ?", answer:1024, explain:"2 puissance 10."},
 {type:"learn", title:"Types modifiables ou non", html:"• <b>Modifiables</b> (mutable) : list, dict, set<br>• <b>Non modifiables</b> (immutable) : int, float, str, tuple<br><br>s = \"abc\"; s[0] = \"z\" ⇒ <b>TypeError</b>."},
 {type:"tf", q:"On peut changer une lettre d'une chaîne avec s[0] = 'x'.", answer:false, explain:"Les chaînes sont immuables : TypeError."},
 {type:"mcq", q:"Qu'affiche print(type(3 / 1)) ?", options:["<class 'float'>","<class 'int'>","3","Erreur"], answer:0, explain:"/ renvoie toujours un float : 3.0."}
]},
{ id:"PR3", title:"Les pièges des listes", steps:[
 {type:"mcq", pre:true, q:"Devine ce qu'affiche ce code.", code:"a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)", options:["[1, 2, 3, 4]","[1, 2, 3]","[4]","Erreur"], answer:0, explain:"b = a ne copie pas : a et b sont <b>la même liste</b>."},
 {type:"learn", title:"Alias et copie", html:"<b>b = a</b> donne un deuxième nom à la même liste.<br>Pour une vraie copie : <b>b = a.copy()</b> ou <b>b = a[:]</b> ou list(a)."},
 {type:"mcq", q:"Qu'affiche ce code ?", code:"a = [1, 2, 3]\nb = a[:]\nb.append(4)\nprint(len(a))", options:["3","4","0","Erreur"], answer:0, explain:"a[:] fait une copie : a ne change pas."},
 {type:"learn", title:"sort, append, extend", html:"• <b>x.sort()</b> trie sur place et renvoie <b>None</b><br>• <b>sorted(x)</b> renvoie une nouvelle liste triée<br>• <b>append([4, 5])</b> ajoute <b>1</b> élément (une liste)<br>• <b>extend([4, 5])</b> ajoute <b>2</b> éléments"},
 {type:"mcq", q:"Qu'affiche ce code ?", code:"x = [3, 1, 2]\ny = x.sort()\nprint(y)", options:["None","[1, 2, 3]","[3, 1, 2]","Erreur"], answer:0, explain:"sort() ne renvoie rien (None). x, lui, est trié."},
 {type:"num", q:"Que vaut len(a) à la fin ?", code:"a = [1, 2]\na.append([3, 4])", answer:3, explain:"append ajoute la liste [3, 4] comme <b>un seul</b> élément : [1, 2, [3, 4]]."},
 {type:"num", q:"Et cette fois ?", code:"a = [1, 2]\na.extend([3, 4])\nprint(len(a))", answer:4, explain:"extend ajoute chaque élément : [1, 2, 3, 4]."},
 {type:"mcq", q:"Qu'affiche le 2e appel ?", code:"def f(x, L=[]):\n    L.append(x)\n    return L\nf(1)\nprint(f(2))", options:["[1, 2]","[2]","[1]","Erreur"], answer:0, explain:"Piège célèbre : la liste par défaut est créée <b>une seule fois</b> et partagée entre les appels."}
]},
{ id:"PR4", title:"Boucles, fonctions, récursivité", steps:[
 {type:"learn", title:"range et boucles", html:"• range(5) = 0, 1, 2, 3, 4<br>• range(2, 6) = 2, 3, 4, 5<br>• range(1, 10, 3) = 1, 4, 7<br><br><b>Méthode</b> : sur ta feuille, un tableau avec une colonne par variable et une ligne par tour. Ne devine jamais de tête."},
 {type:"num", q:"Qu'affiche ce code ?", code:"s = 0\nfor i in range(1, 5):\n    s += i\nprint(s)", answer:10, explain:"1 + 2 + 3 + 4 = 10 (le 5 est exclu)."},
 {type:"num", q:"Qu'affiche ce code ?", code:"c = 0\nfor i in range(4):\n    for j in range(3):\n        c += 1\nprint(c)", answer:12, explain:"Boucles imbriquées : 4 × 3 = 12 tours."},
 {type:"num", q:"Qu'affiche ce code ?", code:"n = 100\nk = 0\nwhile n > 1:\n    n = n // 2\n    k += 1\nprint(k)", answer:6, explain:"100 → 50 → 25 → 12 → 6 → 3 → 1 : 6 divisions."},
 {type:"learn", title:"Récursivité", html:"Une fonction qui s'appelle elle-même. Il faut toujours un <b>cas d'arrêt</b>.<br><br>def fact(n):<br>&nbsp;&nbsp;if n &lt;= 1: return 1<br>&nbsp;&nbsp;return n * fact(n - 1)<br><br>fact(4) = 4 × 3 × 2 × 1 = 24."},
 {type:"num", q:"Que renvoie f(5) ?", code:"def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)", answer:15, explain:"5 + 4 + 3 + 2 + 1 + 0 = 15."},
 {type:"num", q:"Que renvoie fib(6) ?", code:"def fib(n):\n    if n < 2:\n        return n\n    return fib(n-1) + fib(n-2)", answer:8, explain:"0, 1, 1, 2, 3, 5, 8 : fib(6) = 8."},
 {type:"order", mono:true, q:"Remets dans l'ordre les lignes de la fonction somme d'une liste.", items:["def somme(L):","    total = 0","    for x in L:","        total += x","    return total"], explain:"Initialiser, boucler, accumuler, renvoyer : le schéma de base."}
]},
{ id:"PR5", title:"Structures et complexité", steps:[
 {type:"learn", title:"Dictionnaires et ensembles", html:"• <b>set</b> : pas de doublons. len(set([1, 2, 2, 3])) = 3<br>• <b>dict</b> : clé → valeur. d.get(k, 0) renvoie 0 si la clé manque (pas d'erreur), d[k] lève KeyError."},
 {type:"num", q:"Qu'affiche ce code ?", code:"print(len(set(\"banana\")))", answer:3, explain:"Lettres distinctes : b, a, n."},
 {type:"num", q:"Qu'affiche ce code ?", code:"d = {}\nfor c in \"abca\":\n    d[c] = d.get(c, 0) + 1\nprint(d[\"a\"])", answer:2, explain:"On compte les lettres : 'a' apparaît 2 fois."},
 {type:"learn", title:"Pile et file", html:"• <b>Pile (stack)</b> : dernier entré, premier sorti (<b>LIFO</b>). append / pop.<br>• <b>File (queue)</b> : premier entré, premier sorti (<b>FIFO</b>). deque.append / popleft."},
 {type:"num", q:"On empile 1, 2, 3 puis on fait un pop. Quel nombre sort ?", answer:3, explain:"Pile : le dernier entré sort en premier."},
 {type:"learn", title:"Complexité", html:"• Accès liste a[i] : O(1)<br>• Boucle simple : <b>O(n)</b> ; deux boucles imbriquées : <b>O(n²)</b><br>• Recherche dichotomique : <b>O(log n)</b>, liste <b>triée</b> obligatoire<br>• Bon tri (merge sort) : <b>O(n log n)</b><br>• Recherche dans un dict ou un set : O(1) en moyenne"},
 {type:"match", q:"Associe chaque opération à sa complexité.", pairs:[["Recherche dichotomique","O(log n)"],["Parcourir une liste","O(n)"],["Deux boucles imbriquées","O(n²)"],["Merge sort","O(n log n)"],["Chercher une clé dans un dict","O(1)"]], explain:"Ce tableau revient souvent dans le test."},
 {type:"num", q:"Recherche dichotomique dans 1 024 éléments triés : nombre maximal de comparaisons (environ) ?", answer:10, tol:1, explain:"log₂(1 024) = 10."},
 {type:"learn", title:"NumPy en 3 règles", html:"• <b>A @ B</b> = produit de matrices ; <b>A * B</b> = case par case<br>• (2, 3) @ (3, 4) ⇒ forme <b>(2, 4)</b><br>• Broadcasting : (3, 1) + (1, 4) ⇒ (3, 4)"},
 {type:"fill", q:"A a la forme (2, 3), B la forme (3, 4). Forme de A @ B ? (écris par exemple (5, 6))", answers:["(2, 4)","(2,4)","2,4","2, 4"], explain:"Comme en algèbre : le milieu disparaît."}
]}
],
recap:{
 points:[
  "Indices à partir de 0 ; a[-1] = dernier ; a[i:j] exclut j ; a[::-1] inverse.",
  "/ donne un float ; // arrondit vers le bas (−7//2 = −4) ; % = reste ; ** = puissance.",
  "b = a ne copie pas une liste. Copie : a.copy() ou a[:].",
  "sort() renvoie None ; sorted() renvoie une liste. append ajoute 1 élément, extend plusieurs.",
  "Argument par défaut modifiable (L=[]) : partagé entre les appels.",
  "range(a, b, pas) exclut b. Trace le code dans un tableau.",
  "set = pas de doublons ; d.get(k, 0) évite KeyError. Pile LIFO, file FIFO.",
  "O(1) dict ; O(log n) dichotomie ; O(n) boucle ; O(n log n) tri ; O(n²) boucles imbriquées. A @ B ≠ A * B."
 ],
 quiz:[
  {type:"fill", q:"Qu'affiche ce code ?", code:"a = [5, 6, 7, 8]\nprint(a[1:3])", answers:["[6, 7]","[6,7]"], explain:"Indices 1 et 2."},
  {type:"num", q:"Que vaut -9 // 4 ?", answer:-3, explain:"−2,25 arrondi vers le bas = −3."},
  {type:"mcq", q:"Qu'affiche ce code ?", code:"a = [1]\nb = a\nb += [2]\nprint(a)", options:["[1, 2]","[1]","[2]","Erreur"], answer:0, explain:"a et b sont la même liste ; += modifie sur place."},
  {type:"mcq", q:"Qu'affiche print(sorted([3, 1, 2]))?", options:["[1, 2, 3]","None","[3, 1, 2]","Erreur"], answer:0, explain:"sorted renvoie une nouvelle liste triée."},
  {type:"num", q:"Qu'affiche ce code ?", code:"t = 0\nfor i in range(0, 10, 2):\n    t += i\nprint(t)", answer:20, explain:"0 + 2 + 4 + 6 + 8 = 20."},
  {type:"num", q:"Que renvoie g(4) ?", code:"def g(n):\n    if n == 1:\n        return 1\n    return 2 * g(n - 1)", answer:8, explain:"g(1) = 1, g(2) = 2, g(3) = 4, g(4) = 8."},
  {type:"num", q:"Qu'affiche print(len({1, 1, 2, 3, 3}))?", answer:3, explain:"Un set n'a pas de doublons : {1, 2, 3}."},
  {type:"mcq", q:"Complexité de deux boucles imbriquées sur n éléments ?", options:["O(n²)","O(n)","O(log n)","O(2n)"], answer:0, explain:"n × n tours."},
  {type:"mcq", q:"File (queue) : on ajoute 1, 2, 3 puis on retire un élément. Lequel ?", options:["1","3","2","Aucun"], answer:0, explain:"FIFO : premier entré, premier sorti."},
  {type:"fill", q:"Forme de A @ B si A est (4, 2) et B est (2, 7) ?", answers:["(4, 7)","(4,7)","4,7","4, 7"], explain:"Le milieu (2) disparaît."}
 ]
}
});
