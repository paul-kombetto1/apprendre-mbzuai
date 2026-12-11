// Partie 5 : Python et algorithmes. Champ "code" = bloc de code affiché sous la question.
// Chaque leçon commence par le cours, puis quelques exercices pour vérifier.
COURSE.push({
id:"PR", title:"Python et algorithmes", short:"Python", color:"#15803D", icon:"🐍",
why:"Le test te montre du code et te demande ce qu'il affiche. Les pièges sont toujours les mêmes : on les apprend une fois pour toutes.",
lessons:[
{ id:"PR1", title:"Indices et découpage", steps:[
 {type:"learn", title:"Les indices commencent à 0", html:"En Python, le premier élément d'une liste (ou d'une chaîne) a l'indice <b>0</b>, pas 1.<pre class='code'>a = [10, 20, 30, 40, 50]\n# indice :  0   1   2   3   4</pre>• a[0] = 10 (le premier) ; a[4] = 50 (le dernier)<br>• Les indices <b>négatifs</b> comptent depuis la fin : a[-1] = 50, a[-2] = 40<br>• a[5] n'existe pas ⇒ <b>IndexError</b><div class='retiens'>Une liste de n éléments a des indices de 0 à <b>n − 1</b>.</div>"},
 {type:"learn", title:"Le découpage (slicing)", html:"<b>a[i:j]</b> prend les éléments de l'indice i <b>jusqu'à j exclu</b>. Il y a j − i éléments.<pre class='code'>a = [10, 20, 30, 40, 50]\na[1:3]   # [20, 30]\na[:2]    # [10, 20]\na[3:]    # [40, 50]\na[-2:]   # [40, 50]\na[::2]   # [10, 30, 50]\na[::-1]  # [50, 40, 30, 20, 10]</pre>Ça marche pareil pour les chaînes : \"python\"[1:4] = \"yth\".<div class='piege'><b>Piège</b> : la borne de fin est <b>exclue</b>. a[1:3] ne contient pas a[3].</div>"},
 {type:"fill", q:"Qu'affiche ce code ?", code:"s = \"python\"\nprint(s[2:5])", answers:["tho"], explain:"Indices 2, 3, 4 : t, h, o. Le 5 est exclu."},
 {type:"mcq", q:"Qu'affiche ce code ?", code:"a = [1, 2, 3, 4, 5]\nprint(a[-2:])", options:["[4, 5]","[5]","[1, 2]","[4]"], answer:0, explain:"De l'avant-dernier jusqu'à la fin."},
 {type:"num", q:"Que vaut len(a[2:7]) ?", code:"a = list(range(10))", answer:5, explain:"De 2 à 6 inclus : 7 − 2 = 5 éléments."}
]},
{ id:"PR2", title:"Opérateurs et types", steps:[
 {type:"learn", title:"Les trois divisions", html:"<pre class='code'>7 / 2    # 3.5 (toujours un float)\n7 // 2   # 3   (arrondi vers le bas)\n7 % 2    # 1   (reste)\n2 ** 3   # 8   (puissance)</pre><div class='piege'><b>Piège des négatifs</b> : // arrondit vers le bas, pas vers zéro.<br>−7 / 2 = −3,5, donc <b>−7 // 2 = −4</b> (et non −3).</div><div class='retiens'>Même 6 / 3 donne <b>2.0</b> (un float), jamais 2.</div><div class='ex'><b>Usage du %</b> : n % 2 == 0 teste si n est pair. 17 % 5 = 2 car 17 = 3 × 5 + 2.</div>"},
 {type:"fill", q:"Qu'affiche ce code ? (sépare par des espaces)", code:"print(7 // 2, 7 % 2, -7 // 2)", answers:["3 1 -4"], explain:"−7 // 2 = −4 car on arrondit vers le bas (−3,5 → −4)."},
 {type:"learn", title:"Types modifiables ou non", html:"• <b>Modifiables</b> (mutable) : <b>list</b>, <b>dict</b>, <b>set</b>. On peut changer leur contenu.<br>• <b>Non modifiables</b> (immutable) : int, float, bool, <b>str</b>, <b>tuple</b>.<pre class='code'>s = \"abc\"\ns[0] = \"z\"       # TypeError\ns = \"z\" + s[1:]  # OK : \"zbc\"</pre>Autres conversions utiles : int(\"12\") = 12 ; str(5) = \"5\" ; int(3.9) = 3 (on coupe la partie décimale)."},
 {type:"num", q:"Que vaut 17 % 5 ?", answer:2, explain:"17 = 3 × 5 + 2."},
 {type:"tf", q:"On peut changer une lettre d'une chaîne avec s[0] = 'x'.", answer:false, explain:"Les chaînes sont immuables : TypeError."},
 {type:"mcq", q:"Qu'affiche print(type(6 / 3)) ?", options:["&lt;class 'float'&gt;","&lt;class 'int'&gt;","2","Erreur"], answer:0, explain:"/ renvoie toujours un float : 2.0."}
]},
{ id:"PR3", title:"Les pièges des listes", steps:[
 {type:"learn", title:"b = a ne copie pas la liste", html:"Une variable est une <b>étiquette</b> collée sur un objet. Avec b = a, on colle une deuxième étiquette sur <b>la même liste</b>.<pre class='code'>a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)  # [1, 2, 3, 4] !</pre>Pour une vraie copie : <b>b = a.copy()</b>, ou <b>b = a[:]</b>, ou b = list(a).<pre class='code'>a = [1, 2, 3]\nb = a[:]\nb.append(4)\nprint(a)  # [1, 2, 3]</pre>"},
 {type:"mcq", q:"Qu'affiche ce code ?", code:"a = [1]\nb = a\nb += [2]\nprint(a)", options:["[1, 2]","[1]","[2]","Erreur"], answer:0, explain:"a et b sont la même liste ; += modifie sur place."},
 {type:"learn", title:"sort ou sorted, append ou extend", html:"<pre class='code'>x = [3, 1, 2]\ny = x.sort()  # trie x, renvoie None\nprint(y)      # None\nprint(x)      # [1, 2, 3]\n\nz = sorted([3, 1, 2])\nprint(z)      # [1, 2, 3]</pre><pre class='code'>a = [1, 2]\na.append([3, 4])  # 1 élément\n# a = [1, 2, [3, 4]]  len 3\n\nb = [1, 2]\nb.extend([3, 4])  # 2 éléments\n# b = [1, 2, 3, 4]    len 4</pre>"},
 {type:"learn", title:"Le piège de l'argument par défaut", html:"<pre class='code'>def f(x, L=[]):\n    L.append(x)\n    return L\n\nf(1)       # [1]\nf(2)       # [1, 2] et non [2]</pre>La liste par défaut est créée <b>une seule fois</b>, quand la fonction est définie, puis <b>partagée</b> entre tous les appels.<div class='retiens'>La bonne pratique : <b>L=None</b>, puis dans la fonction : if L is None: L = [].</div>"},
 {type:"mcq", q:"Qu'affiche ce code ?", code:"x = [3, 1, 2]\ny = x.sort()\nprint(y)", options:["None","[1, 2, 3]","[3, 1, 2]","Erreur"], answer:0, explain:"sort() ne renvoie rien (None). x, lui, est trié."},
 {type:"num", q:"Que vaut len(a) à la fin ?", code:"a = [1, 2]\na.append([3, 4])", answer:3, explain:"append ajoute la liste [3, 4] comme <b>un seul</b> élément : [1, 2, [3, 4]]."},
 {type:"mcq", q:"Qu'affiche le 2e appel ?", code:"def f(x, L=[]):\n    L.append(x)\n    return L\nf(1)\nprint(f(2))", options:["[1, 2]","[2]","[1]","Erreur"], answer:0, explain:"La liste par défaut est créée une seule fois et partagée entre les appels."}
]},
{ id:"PR4", title:"Boucles, fonctions, récursivité", steps:[
 {type:"learn", title:"range et les boucles", html:"<pre class='code'>range(5)         # 0, 1, 2, 3, 4\nrange(2, 6)      # 2, 3, 4, 5\nrange(1, 10, 3)  # 1, 4, 7\nrange(5, 0, -1)  # 5, 4, 3, 2, 1</pre><b>Boucles imbriquées</b> : si la boucle extérieure fait 4 tours et l'intérieure 3, le corps s'exécute 4 × 3 = 12 fois."},
 {type:"learn", title:"La méthode pour « Qu'affiche ce code ? »", html:"Ne devine jamais de tête. Sur ta feuille, fais un <b>tableau</b> : une colonne par variable, une ligne par tour de boucle.<pre class='code'>n = 100\nk = 0\nwhile n > 1:\n    n = n // 2\n    k += 1\nprint(k)</pre><table class='t'><tr><th>tour</th><th>n</th><th>k</th></tr><tr><td>départ</td><td>100</td><td>0</td></tr><tr><td>1</td><td>50</td><td>1</td></tr><tr><td>2</td><td>25</td><td>2</td></tr><tr><td>3</td><td>12</td><td>3</td></tr><tr><td>4</td><td>6</td><td>4</td></tr><tr><td>5</td><td>3</td><td>5</td></tr><tr><td>6</td><td>1</td><td>6</td></tr></table>n = 1, la condition n > 1 est fausse, on sort. Affiche <b>6</b>."},
 {type:"num", q:"Qu'affiche ce code ?", code:"s = 0\nfor i in range(1, 5):\n    s += i\nprint(s)", answer:10, explain:"1 + 2 + 3 + 4 = 10 (le 5 est exclu)."},
 {type:"learn", title:"La récursivité", html:"Une fonction <b>récursive</b> s'appelle elle-même sur un problème plus petit. Elle a toujours besoin d'un <b>cas d'arrêt</b>, sinon elle tourne à l'infini.<pre class='code'>def fact(n):\n    if n <= 1:   # cas d'arrêt\n        return 1\n    return n * fact(n - 1)</pre><b>Pour la calculer, déroule</b> :<br>fact(4) = 4 × fact(3) = 4 × 3 × fact(2) = 4 × 3 × 2 × fact(1) = 4 × 3 × 2 × 1 = <b>24</b>.<div class='ex'><b>Fibonacci</b> : fib(n) = fib(n−1) + fib(n−2), avec fib(0) = 0 et fib(1) = 1.<br>Suite : 0, 1, 1, 2, 3, 5, 8, 13… donc fib(6) = 8.</div>"},
 {type:"num", q:"Qu'affiche ce code ?", code:"c = 0\nfor i in range(4):\n    for j in range(3):\n        c += 1\nprint(c)", answer:12, explain:"Boucles imbriquées : 4 × 3 = 12 tours."},
 {type:"num", q:"Que renvoie f(5) ?", code:"def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)", answer:15, explain:"5 + 4 + 3 + 2 + 1 + 0 = 15."},
 {type:"order", mono:true, q:"Remets dans l'ordre les lignes de la fonction somme d'une liste.", items:["def somme(L):","    total = 0","    for x in L:","        total += x","    return total"], explain:"Initialiser, boucler, accumuler, renvoyer : le schéma de base."}
]},
{ id:"PR5", title:"Structures et complexité", steps:[
 {type:"learn", title:"Ensembles et dictionnaires", html:"<b>set</b> (ensemble) : pas de doublons, pas d'ordre.<pre class='code'>len(set([1, 2, 2, 3]))   # 3\nlen(set(\"banana\"))       # 3  (b, a, n)</pre><b>dict</b> (dictionnaire) : des paires clé → valeur.<pre class='code'>d = {\"a\": 1}\nd[\"b\"]         # KeyError\nd.get(\"b\", 0)  # 0, sans erreur\n\n# compter les lettres\nfor c in \"abca\":\n    d[c] = d.get(c, 0) + 1</pre>"},
 {type:"learn", title:"Pile et file", html:"• <b>Pile (stack)</b> : comme une pile d'assiettes. Le <b>dernier</b> entré sort le premier (<b>LIFO</b>). En Python : append et pop.<br>• <b>File (queue)</b> : comme une file d'attente. Le <b>premier</b> entré sort le premier (<b>FIFO</b>). En Python : deque, avec append et popleft.<div class='ex'><b>Exemple</b> : on ajoute 1, 2, 3.<br>Pile : pop() donne 3. File : popleft() donne 1.</div>"},
 {type:"num", q:"Qu'affiche ce code ?", code:"d = {}\nfor c in \"abca\":\n    d[c] = d.get(c, 0) + 1\nprint(d[\"a\"])", answer:2, explain:"On compte les lettres : 'a' apparaît 2 fois."},
 {type:"learn", title:"La complexité (combien d'opérations ?)", html:"La complexité dit comment le temps augmente quand la taille n des données augmente.<table class='t'><tr><th>complexité</th><th>exemple</th></tr><tr><td>O(1)</td><td>accès a[i], chercher une clé dans un dict ou un set</td></tr><tr><td>O(log n)</td><td>recherche dichotomique (liste <b>triée</b> obligatoire)</td></tr><tr><td>O(n)</td><td>une boucle sur la liste, chercher dans une liste</td></tr><tr><td>O(n log n)</td><td>un bon tri (merge sort, sorted)</td></tr><tr><td>O(n²)</td><td>deux boucles imbriquées</td></tr></table><div class='ex'><b>Dichotomie</b> : à chaque étape on coupe la liste en deux. Pour 1 024 éléments : 1024 → 512 → … → 1, soit log₂(1 024) = <b>10</b> comparaisons au plus.</div>"},
 {type:"learn", title:"NumPy en 3 règles", html:"<pre class='code'>A @ B    # produit de matrices\nA * B    # multiplication case par case</pre>• Formes : (2, 3) @ (3, 4) donne <b>(2, 4)</b>, comme en algèbre linéaire<br>• <b>Broadcasting</b> : NumPy étire les dimensions de taille 1. (3, 1) + (1, 4) donne (3, 4)<br>• A.shape donne la forme ; A.T donne la transposée"},
 {type:"match", q:"Associe chaque opération à sa complexité.", pairs:[["Recherche dichotomique","O(log n)"],["Parcourir une liste","O(n)"],["Deux boucles imbriquées","O(n²)"],["Merge sort","O(n log n)"],["Chercher une clé dans un dict","O(1)"]], explain:"Ce tableau revient souvent dans le test."},
 {type:"mcq", q:"File (queue) : on ajoute 1, 2, 3 puis on retire un élément. Lequel ?", options:["1","3","2","Aucun"], answer:0, explain:"FIFO : premier entré, premier sorti."},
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
  {type:"mcq", q:"Qu'affiche ce code ?", code:"a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)", options:["[1, 2, 3, 4]","[1, 2, 3]","[4]","Erreur"], answer:0, explain:"b = a ne copie pas : a et b sont la même liste."},
  {type:"mcq", q:"Qu'affiche print(sorted([3, 1, 2]))?", options:["[1, 2, 3]","None","[3, 1, 2]","Erreur"], answer:0, explain:"sorted renvoie une nouvelle liste triée."},
  {type:"num", q:"Qu'affiche ce code ?", code:"t = 0\nfor i in range(0, 10, 2):\n    t += i\nprint(t)", answer:20, explain:"0 + 2 + 4 + 6 + 8 = 20."},
  {type:"num", q:"Que renvoie fib(6) ?", code:"def fib(n):\n    if n < 2:\n        return n\n    return fib(n-1) + fib(n-2)", answer:8, explain:"0, 1, 1, 2, 3, 5, 8 : fib(6) = 8."},
  {type:"num", q:"Qu'affiche print(len({1, 1, 2, 3, 3}))?", answer:3, explain:"Un set n'a pas de doublons : {1, 2, 3}."},
  {type:"num", q:"Qu'affiche ce code ?", code:"n = 100\nk = 0\nwhile n > 1:\n    n = n // 2\n    k += 1\nprint(k)", answer:6, explain:"100 → 50 → 25 → 12 → 6 → 3 → 1 : 6 divisions."},
  {type:"num", q:"Recherche dichotomique dans 1 024 éléments triés : nombre maximal de comparaisons (environ) ?", answer:10, tol:1, explain:"log₂(1 024) = 10."},
  {type:"fill", q:"Forme de A @ B si A est (4, 2) et B est (2, 7) ?", answers:["(4, 7)","(4,7)","4,7","4, 7"], explain:"Le milieu (2) disparaît."}
 ]
}
});
