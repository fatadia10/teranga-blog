// Les textes du blog, en français.
// L'API fournit les articles (id, userId) avec du faux latin :
// on remplace leur titre et leur texte par ceux de ce fichier.
// Il y a 2 articles pour chacun des 10 auteurs de l'API.

export const THEMES = ["Cuisine", "Musique", "Quartiers", "Artisanat", "Langue"];

// Une illustration par thème, dans l'esprit des peintures sous-verre.
export const ILLUSTRATIONS = {
  Cuisine: {
    src: "/illustrations/cuisine.svg",
    alt: "Un grand bol de ceebu jën vu du dessus, avec deux cuillères",
  },
  Musique: {
    src: "/illustrations/musique.svg",
    alt: "Deux tambours sabar et une baguette",
  },
  Quartiers: {
    src: "/illustrations/quartiers.svg",
    alt: "Un car rapide jaune et bleu dans une rue",
  },
  Artisanat: {
    src: "/illustrations/artisanat.svg",
    alt: "Deux paniers tressés aux motifs colorés",
  },
  Langue: {
    src: "/illustrations/langue.svg",
    alt: "Deux personnes se saluent en wolof : Nanga def ? Maa ngi fi !",
  },
};

export const contenus = [
  {
    id: 1,
    userId: 1,
    theme: "Cuisine",
    title: "Le ceebu jën, un plat qui se partage",
    body: `Du riz, du poisson, des légumes : dit comme cela, le ceebu jën paraît simple. Tout se joue pourtant dans l'ordre des gestes. Le poisson est farci d'herbes et de piment, il cuit avec les légumes, puis le riz absorbe le bouillon et prend sa couleur.

Le plat arrive ensuite au milieu, dans un grand bol. Chacun mange devant soi, et la personne qui reçoit pousse souvent les meilleurs morceaux vers ses invités. Au fond de la marmite, il reste le xooñ, le riz croustillant que tout le monde se dispute gentiment.`,
  },
  {
    id: 2,
    userId: 1,
    theme: "Quartiers",
    title: "Dakar vue depuis un car rapide",
    body: `On reconnaît le car rapide avant même de le voir : le moteur, puis la voix de l'apprenti accroché à l'arrière qui annonce la direction. Vient ensuite la peinture, bleue et jaune, couverte de fleurs, d'yeux, de rubans et de messages.

À l'intérieur, les pièces passent de main en main jusqu'à l'apprenti, et la monnaie revient par le même chemin. Pour descendre, on frappe sur la tôle. C'est ce véhicule, bruyant et généreux, qui a inspiré les couleurs de ce blog.`,
  },
  {
    id: 11,
    userId: 2,
    theme: "Musique",
    title: "Le sabar, un tambour qui répond",
    body: `Le sabar se joue avec une main nue et une baguette. Ce mélange donne deux voix au même instrument : l'une ronde, l'autre sèche et claquante. Le mot désigne à la fois le tambour, la danse et la fête où l'on se retrouve.

Pendant un sabar, personne n'est vraiment spectateur. Une danseuse entre dans le cercle, lance quelques pas, et le batteur lui répond. Elle accélère, il la suit. Puis elle regagne sa place en riant, et une autre s'élance.`,
  },
  {
    id: 12,
    userId: 2,
    theme: "Langue",
    title: "Teranga, un mot plus grand que l'accueil",
    body: `On traduit souvent teranga par « hospitalité ». C'est juste, mais un peu court. Le mot parle aussi d'honneur et de respect : bien recevoir quelqu'un, c'est lui montrer la valeur qu'on lui donne.

La teranga se voit dans de petites choses. Une chaise que l'on libère, un verre d'eau proposé avant toute question, une assiette de plus au cas où quelqu'un passerait. Ce blog porte ce nom pour cette raison : ici, on aimerait que chaque visite ressemble à une invitation.`,
  },
  {
    id: 21,
    userId: 3,
    theme: "Artisanat",
    title: "Le sous-verre, l'art de peindre à l'envers",
    body: `Pour un tableau classique, on commence par le fond et on termine par les détails. Le sous-verre, appelé aussi suwer, demande exactement l'inverse. L'artiste peint au dos d'une vitre : les contours et les détails d'abord, les grandes couleurs ensuite.

L'erreur se corrige mal, il faut donc penser l'image en entier avant le premier trait. Une fois la vitre retournée, les couleurs brillent sous le verre. Portraits, scènes de rue, cars rapides : beaucoup d'histoires du quotidien tiennent dans ces petits cadres.`,
  },
  {
    id: 22,
    userId: 3,
    theme: "Cuisine",
    title: "L'attaya, trois verres pour ralentir",
    body: `L'attaya n'est pas une boisson que l'on avale en vitesse. Le thé vert chauffe doucement sur un petit fourneau, puis passe d'un verre à l'autre, de très haut, jusqu'à former une mousse épaisse.

On sert traditionnellement trois tournées. La première est forte et amère. La deuxième s'adoucit. La troisième est la plus sucrée, souvent parfumée à la menthe. Entre les trois, on discute, on se tait, on refait le monde. Le thé est presque un prétexte : ce qu'on partage vraiment, c'est le temps.`,
  },
  {
    id: 31,
    userId: 4,
    theme: "Quartiers",
    title: "La Médina, un quartier qui vit dehors",
    body: `À la Médina, la rue est une pièce de plus. On y coud, on y répare, on y cuisine, on y joue au ballon entre deux passages de voitures. Les bancs devant les maisons servent de salon, et les nouvelles circulent plus vite que les taxis.

En levant les yeux, on découvre aussi des façades entières couvertes de fresques. Le meilleur moyen de visiter le quartier reste donc la marche, sans trop de programme : une porte ouverte ou un air de musique suffisent à changer d'itinéraire.`,
  },
  {
    id: 32,
    userId: 4,
    theme: "Musique",
    title: "Le mbalax, impossible de rester assis",
    body: `Prenez les rythmes du sabar, ajoutez des guitares, des claviers, des cuivres et une voix puissante : vous obtenez le mbalax. Cette musique populaire a fait connaître les tambours sénégalais bien au-delà du pays, notamment grâce à Youssou N'Dour.

La première écoute peut surprendre. Les rythmes se croisent, et l'on cherche où poser le pied. Le secret est de suivre les percussions plutôt que la mélodie. Au mariage suivant, on se retrouve au milieu de la piste sans savoir comment.`,
  },
  {
    id: 41,
    userId: 5,
    theme: "Langue",
    title: "« Nanga def ? », tout commence par saluer",
    body: `« Nanga def ? » Comment vas-tu ? « Maa ngi fi rekk. » Je suis là, tout simplement. En wolof, la conversation commence rarement par une demande. On prend d'abord des nouvelles de la personne, puis de sa famille, de sa maison, de sa santé.

Pour quelqu'un de pressé, cela peut sembler long. C'est pourtant le cœur de l'échange : avant de parler de ce que l'on veut, on reconnaît la personne en face. Si vous n'apprenez que deux phrases avant un voyage, choisissez celles-là.`,
  },
  {
    id: 42,
    userId: 5,
    theme: "Artisanat",
    title: "Les paniers tressés, de l'herbe et de la couleur",
    body: `Une poignée d'herbes sèches, une bande de plastique coloré, et le geste recommence : on enroule, on serre, on pique. Rang après rang, le fond devient un panier. Rien n'est dessiné à l'avance, le motif se compte dans la tête.

On trouve ces paniers empilés au bord des routes, en piles de toutes les tailles. Ils servent à ranger le linge, à conserver le pain ou à porter les courses. Un objet utile, solide, et deux exemplaires ne sont jamais tout à fait identiques.`,
  },
  {
    id: 51,
    userId: 6,
    theme: "Cuisine",
    title: "Le bissap, un rouge de fête",
    body: `Le bissap commence par une poignée de fleurs séchées, d'un rouge presque noir. On les laisse infuser, on filtre, on sucre, et l'on obtient une boisson acidulée qui se sert très froide.

Chaque maison défend sa version. Certaines ajoutent de la menthe, d'autres de la fleur d'oranger, de la vanille ou un peu de gingembre. Les discussions sur la quantité de sucre peuvent durer longtemps. Un seul conseil fait l'unanimité : éviter de le renverser sur un boubou blanc.`,
  },
  {
    id: 52,
    userId: 6,
    theme: "Quartiers",
    title: "Gorée, le silence après la chaloupe",
    body: `La chaloupe quitte le port de Dakar, et le bruit de la ville s'éloigne. À Gorée, il n'y a pas de voitures. On entend les pas sur le sable, les enfants qui plongent près du quai, les bougainvilliers qui bougent le long des murs ocre.

Cette beauté n'efface pas l'histoire. L'île est un lieu de mémoire de la traite des Africains réduits en esclavage, et beaucoup de visiteurs viennent s'y recueillir. On repart rarement comme on est arrivé.`,
  },
  {
    id: 61,
    userId: 7,
    theme: "Musique",
    title: "La kora, une harpe et une mémoire",
    body: `Une grande calebasse, une peau tendue, un long manche et deux rangées de cordes : la kora ressemble à une harpe autant qu'à un luth. On la joue face à soi, avec les pouces et les index, et une seule personne semble en faire jouer trois.

Dans la tradition mandingue, elle accompagne la parole des griots, qui gardent et transmettent l'histoire des familles. Le savoir passe souvent d'une génération à l'autre. Écouter une kora, c'est donc entendre une musique, mais aussi une mémoire.`,
  },
  {
    id: 62,
    userId: 7,
    theme: "Langue",
    title: "Quand le wolof s'invite dans nos messages",
    body: `« Mangi ci yoon wi, j'arrive dans dix minutes. » Dans beaucoup de conversations, le wolof et le français se partagent la même phrase. On commence dans une langue, on termine dans l'autre, et personne ne perd le fil.

À l'écrit, les téléphones ont ajouté leurs propres habitudes : abréviations, orthographe à l'oreille, notes vocales quand le clavier devient trop lent. Il existe bien une orthographe officielle du wolof. Mais dans une discussion de groupe, l'important reste d'être compris, et de faire rire.`,
  },
  {
    id: 71,
    userId: 8,
    theme: "Artisanat",
    title: "Chez le tailleur, avant la Tabaski",
    body: `Quelques semaines avant la Tabaski, les ateliers de couture ne dorment plus beaucoup. Les tissus s'empilent, les mètres rubans volent, et chacun montre sur son téléphone le modèle qu'il a en tête.

Le tailleur écoute, corrige, propose une manche plus large ou une broderie plus discrète. Puis vient la grande question : « Ce sera prêt quand ? » La réponse est toujours optimiste. Le jour de la fête, quand les tenues sortent enfin dans la rue, on oublie l'attente et on admire le travail.`,
  },
  {
    id: 72,
    userId: 8,
    theme: "Cuisine",
    title: "Le thiakry, la douceur du mil",
    body: `Le thiakry réunit deux choses très simples : des grains de mil cuits à la vapeur et du lait caillé sucré. On mélange, on laisse reposer au frais, et le dessert est prêt.

La suite dépend des goûts. Raisins secs, noix de coco, muscade, vanille ou morceaux de fruits trouvent facilement leur place. On le sert volontiers lors des cérémonies, dans de petits bols qui se vident très vite. C'est aussi un bon rappel : le mil, céréale discrète, sait être gourmand.`,
  },
  {
    id: 81,
    userId: 9,
    theme: "Quartiers",
    title: "Ouakam, entre village et grande ville",
    body: `À Ouakam, un ancien village lébou se retrouve au milieu de la capitale. Il suffit de quitter la grande route pour que les rues se resserrent et que tout le monde semble se connaître.

Au-dessus du quartier se dressent les collines des Mamelles, avec le phare d'un côté et le Monument de la Renaissance africaine de l'autre. En contrebas, l'océan, la plage et la mosquée de la Divinité, posée tout près des vagues. En fin de journée, la lumière fait le reste.`,
  },
  {
    id: 82,
    userId: 9,
    theme: "Musique",
    title: "Le xalam, petit luth et grandes histoires",
    body: `Le xalam est un luth au corps allongé, taillé dans le bois et recouvert de peau. Il n'a que quelques cordes, mais elles suffisent à installer une ambiance : un motif revient, se transforme, puis revient encore.

L'instrument accompagne souvent un récit ou un chant de louange. La musique laisse alors la première place aux mots, souligne un nom, comble un silence. On le compare parfois au banjo, dont les ancêtres viennent d'Afrique de l'Ouest. En l'écoutant, la parenté paraît évidente.`,
  },
  {
    id: 91,
    userId: 10,
    theme: "Langue",
    title: "« Nit, nit ay garabam », une leçon en quatre mots",
    body: `« Nit, nit ay garabam. » L'être humain est le remède de l'être humain. Ce proverbe wolof tient en quatre mots, et il sert presque partout : pour remercier, pour consoler, pour rappeler à quelqu'un qu'il peut demander de l'aide.

Le mot garab désigne à la fois l'arbre et le médicament, ce qui rend l'image encore plus belle. On ne guérit pas seul, on ne grandit pas seul non plus. Les proverbes ont ce talent : ils disent en une phrase ce que l'on mettrait une soirée à expliquer.`,
  },
  {
    id: 92,
    userId: 10,
    theme: "Artisanat",
    title: "L'indigo, un bleu qui demande de la patience",
    body: `Quand le tissu sort du bain d'indigo, il n'est pas encore bleu. Il tire sur le vert, puis change de couleur au contact de l'air, sous les yeux de la teinturière. Pour obtenir un bleu profond, il faut recommencer plusieurs fois.

Les motifs naissent avant la teinture. On noue, on plie ou on coud l'étoffe, et les parties serrées restent claires. Le dessin n'apparaît qu'au moment où l'on défait les fils. Même avec de l'expérience, il reste toujours une petite surprise.`,
  },
];

// Remplace le faux latin par nos textes et retire les articles sans texte.
export function habillerArticles(articlesApi) {
  return articlesApi
    .map((article) => contenus.find((contenu) => contenu.id === article.id))
    .filter(Boolean);
}

// Temps de lecture estimé, sur la base de 200 mots par minute.
export function tempsDeLecture(texte) {
  const nombreDeMots = texte.trim().split(/\s+/).length;
  return Math.max(1, Math.round(nombreDeMots / 200));
}
