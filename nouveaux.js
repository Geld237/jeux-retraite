"use strict";
// Les jeux ajoutés ensuite. Même format que contenu.js : français|anglais, trois niveaux.

// Mots interdits : mot=interdits séparés par des virgules
const INTERDITS = N3(
`Noé=arche, déluge, animaux, bateau|Noah=ark, flood, animals, boat
David=Goliath, roi, fronde, berger|David=Goliath, king, sling, shepherd
Baptême=eau, plonger, Jourdain, bébé|Baptism=water, dip, Jordan, baby
Chorale=chanter, voix, église, groupe|Choir=sing, voices, church, group
Téléphone=appeler, écran, portable, numéro|Phone=call, screen, mobile, number
Mariage=robe, bague, couple, époux|Wedding=dress, ring, couple, bride
Pluie=eau, nuage, parapluie, ciel|Rain=water, cloud, umbrella, sky
Noël=cadeau, Jésus, sapin, décembre|Christmas=gift, Jesus, tree, December
Berger=mouton, troupeau, bâton, garder|Shepherd=sheep, flock, staff, watch
Beignet=huile, farine, haricots, sucre|Puff-puff=oil, flour, beans, sugar
Pasteur=église, sermon, prêcher, culte|Pastor=church, sermon, preach, service
Football=ballon, but, équipe, Eto’o|Football=ball, goal, team, Eto’o
Lion=animal, roi, crinière, rugir|Lion=animal, king, mane, roar
Marché=acheter, vendre, tomates, prix|Market=buy, sell, tomatoes, price
Ange=ailes, ciel, Gabriel, auréole|Angel=wings, heaven, Gabriel, halo
Dormir=lit, nuit, fatigué, rêve|Sleep=bed, night, tired, dream`,
`Moïse=mer Rouge, Égypte, commandements, bâton|Moses=Red Sea, Egypt, commandments, staff
Jonas=poisson, baleine, Ninive, ventre|Jonah=fish, whale, Nineveh, belly
Pardon=désolé, excuse, erreur, faute|Forgiveness=sorry, excuse, mistake, fault
Ndolé=feuilles, amer, crevettes, plat|Ndolé=leaves, bitter, shrimp, dish
Offrande=argent, panier, donner, dîme|Offering=money, basket, give, tithe
Tontine=argent, réunion, cotiser, épargne|Savings club=money, meeting, contribute, save
Moto-taxi=casque, transport, route, conduire|Motorbike taxi=helmet, transport, road, drive
Jeûne=manger, faim, prière, repas|Fasting=eat, hungry, prayer, meal
Miracle=impossible, Jésus, guérir, vin|Miracle=impossible, Jesus, heal, wine
Témoignage=raconter, vie, micro, Dieu|Testimony=tell, life, microphone, God
Prison=Paul, barreaux, voleur, cellule|Prison=Paul, bars, thief, cell
Sagesse=Salomon, intelligent, vieux, conseil|Wisdom=Solomon, smart, old, advice
Tempête=vent, mer, barque, vagues|Storm=wind, sea, boat, waves
Dot=mariage, famille, argent, femme|Bride price=wedding, family, money, wife
Balafon=musique, bois, taper, instrument|Balafon=music, wood, hit, instrument
Voisin=maison, à côté, prochain, quartier|Neighbor=house, next, door, street`,
`Grâce=don, gratuit, mériter, sauver|Grace=gift, free, deserve, save
Prophète=annoncer, avenir, Ésaïe, parler|Prophet=announce, future, Isaiah, speak
Alliance=promesse, Abraham, arc-en-ciel, bague|Covenant=promise, Abraham, rainbow, ring
Patience=attendre, longtemps, calme, Job|Patience=wait, long, calm, Job
Repentance=péché, regret, changer, pardon|Repentance=sin, regret, change, forgive
Tentation=diable, serpent, résister, péché|Temptation=devil, serpent, resist, sin
Parabole=histoire, Jésus, semeur, leçon|Parable=story, Jesus, sower, lesson
Royaume=roi, Dieu, ciel, pays|Kingdom=king, God, heaven, country
Humilité=orgueil, modeste, bas, simple|Humility=pride, modest, low, simple
Exil=Babylone, partir, pays, loin|Exile=Babylon, leave, country, far
Résurrection=mort, vivant, Pâques, tombeau|Resurrection=dead, alive, Easter, tomb
Encens=odeur, fumée, brûler, mages|Incense=smell, smoke, burn, wise men
Chefferie=chef, village, palais, Ouest|Chiefdom=chief, village, palace, West
Conscience=bien, mal, voix, intérieur|Conscience=right, wrong, voice, inside
Hospitalité=accueillir, maison, invité, recevoir|Hospitality=welcome, house, guest, receive
Sabbat=repos, septième, jour, samedi|Sabbath=rest, seventh, day, Saturday`);

// Bible en émojis : émojis=réponse
const EMOJIS = N3(
`🚢🐘🦒🌧️=L’arche de Noé|🚢🐘🦒🌧️=Noah’s ark
👦🪨👹=David et Goliath|👦🪨👹=David and Goliath
🌊↔️🚶🚶🚶=La traversée de la mer Rouge|🌊↔️🚶🚶🚶=Crossing the Red Sea
🐋🙏3️⃣=Jonas dans le poisson|🐋🙏3️⃣=Jonah in the fish
🦁🦁🙏😇=Daniel dans la fosse aux lions|🦁🦁🙏😇=Daniel in the lions’ den
🐍🍎👩=Ève et le serpent|🐍🍎👩=Eve and the serpent
👶🌟🐑=La naissance de Jésus|👶🌟🐑=The birth of Jesus
💧➡️🍷💒=Les noces de Cana|💧➡️🍷💒=The wedding at Cana
🚶🌊⛵=Jésus marche sur l’eau|🚶🌊⛵=Jesus walks on water
5️⃣🍞2️⃣🐟=La multiplication des pains|5️⃣🍞2️⃣🐟=Feeding the five thousand
💪💇=Samson et Dalila|💪💇=Samson and Delilah
👑👑👑🐪🎁=Les mages|👑👑👑🐪🎁=The wise men`,
`🔥🌳🗣️=Le buisson ardent|🔥🌳🗣️=The burning bush
🧱📯7️⃣=Les murs de Jéricho|🧱📯7️⃣=The walls of Jericho
👦🌈🧥=Joseph et sa tunique|👦🌈🧥=Joseph and his coat
🏗️☁️🗣️❓=La tour de Babel|🏗️☁️🗣️❓=The tower of Babel
🐖😢🏠🤗=Le fils prodigue|🐖😢🏠🤗=The prodigal son
🌳👀🤏=Zachée dans l’arbre|🌳👀🤏=Zacchaeus in the tree
🐑9️⃣9️⃣➕1️⃣=La brebis perdue|🐑9️⃣9️⃣➕1️⃣=The lost sheep
🐓3️⃣😭=Le reniement de Pierre|🐓3️⃣😭=Peter’s denial
🔥💨🗣️🌍=La Pentecôte|🔥💨🗣️🌍=Pentecost
💰3️⃣0️⃣💋=La trahison de Judas|💰3️⃣0️⃣💋=The betrayal by Judas
🤕🛣️❤️🐴=Le bon Samaritain|🤕🛣️❤️🐴=The good Samaritan
🐂✨💃=Le veau d’or|🐂✨💃=The golden calf`,
`🪜😴👼=L’échelle de Jacob|🪜😴👼=Jacob’s ladder
👩🧂👀=La femme de Lot|👩🧂👀=Lot’s wife
🔥👨👨👨➕1️⃣=La fournaise ardente|🔥👨👨👨➕1️⃣=The fiery furnace
🫏🗣️👼=L’ânesse de Balaam|🫏🗣️👼=Balaam’s donkey
👶⚔️👩👩👑=Le jugement de Salomon|👶⚔️👩👩👑=The judgment of Solomon
😴🪟⬇️=Eutychus tombe de la fenêtre|😴🪟⬇️=Eutychus falls from the window
🔥🐎🌪️⬆️=Élie enlevé au ciel|🔥🐎🌪️⬆️=Elijah taken up to heaven
🦴🦴💨🧍=La vallée des ossements|🦴🦴💨🧍=The valley of dry bones
🛁7️⃣✨=La guérison de Naaman|🛁7️⃣✨=The healing of Naaman
✋✍️🧱👑=L’écriture sur le mur|✋✍️🧱👑=The writing on the wall
🏠🪨🏠🏖️=La maison sur le roc et sur le sable|🏠🪨🏠🏖️=The house on the rock and on the sand
🧺🧱🌙🏃=Paul s’échappe dans un panier|🧺🧱🌙🏃=Paul escapes in a basket`);

// Le plus proche : question=réponse
const NOMBRES = N3(
`Combien y a-t-il de psaumes dans le livre des Psaumes ?=150|How many psalms are in the book of Psalms?=150
Combien de livres compte le Nouveau Testament ?=27|How many books are in the New Testament?=27
Combien de chapitres compte la Genèse ?=50|How many chapters are in Genesis?=50
Combien de régions compte le Cameroun ?=10|How many regions does Cameroon have?=10
Combien d’os a un adulte ?=206|How many bones does an adult have?=206
Combien de kilomètres fait un marathon ?=42,195|How many kilometers is a marathon?=42.195
Combien de jours et de nuits la pluie du déluge tombe-t-elle ?=40 (Genèse 7:12)|For how many days and nights did the flood rain fall?=40 (Genesis 7:12)
Combien de minutes y a-t-il dans une journée ?=1 440|How many minutes are in a day?=1,440`,
`Quel âge a Abraham à la naissance d’Isaac ?=100 ans (Genèse 21:5)|How old was Abraham when Isaac was born?=100 (Genesis 21:5)
Combien de poissons dans le filet de Jean 21 ?=153 (Jean 21:11)|How many fish were in the net in John 21?=153 (John 21:11)
Combien de brebis Job possède-t-il au début ?=7 000 (Job 1:3)|How many sheep did Job own at the start?=7,000 (Job 1:3)
Combien de versets compte le psaume 119 ?=176|How many verses are in Psalm 119?=176
Quel âge a Noé quand vient le déluge ?=600 ans (Genèse 7:6)|How old was Noah when the flood came?=600 (Genesis 7:6)
Combien de personnes sont sauvées dans l’arche ?=8 (1 Pierre 3:20)|How many people were saved in the ark?=8 (1 Peter 3:20)
En quelle année le Cameroun francophone devient-il indépendant ?=1960|In what year did French-speaking Cameroon become independent?=1960
Combien de touches a un piano classique ?=88|How many keys does a standard piano have?=88`,
`Combien de prophètes de Baal Élie affronte-t-il ?=450 (1 Rois 18:22)|How many prophets of Baal did Elijah face?=450 (1 Kings 18:22)
Combien de personnes sont à bord du navire de Paul ?=276 (Actes 27:37)|How many people were on Paul’s ship?=276 (Acts 27:37)
Combien de princesses Salomon a-t-il pour femmes ?=700 (1 Rois 11:3)|How many princesses did Solomon have as wives?=700 (1 Kings 11:3)
Combien d’années Adam vit-il ?=930 (Genèse 5:5)|How many years did Adam live?=930 (Genesis 5:5)
Combien de jours les eaux dominent-elles la terre ?=150 (Genèse 7:24)|For how many days did the waters flood the earth before going down?=150 (Genesis 7:24)
À quel âge Joseph meurt-il ?=110 ans (Genèse 50:26)|How old was Joseph when he died?=110 (Genesis 50:26)
Combien de paniers restent après le repas des quatre mille ?=7 (Matthieu 15:37)|How many baskets were left after feeding the four thousand?=7 (Matthew 15:37)
Combien de pierres David prend-il dans le torrent ?=5 (1 Samuel 17:40)|How many stones did David take from the stream?=5 (1 Samuel 17:40)`);

// Vrai ou faux : affirmation=réponse et explication
const VF = N3(
`Moïse a construit l’arche.=Faux. C’est Noé.|Moses built the ark.=False. It was Noah.
Jésus est né à Bethléem.=Vrai. Matthieu 2:1.|Jesus was born in Bethlehem.=True. Matthew 2:1.
David était berger avant d’être roi.=Vrai. 1 Samuel 16:11.|David was a shepherd before he was king.=True. 1 Samuel 16:11.
Il y avait quinze apôtres autour de Jésus.=Faux. Ils étaient douze.|Jesus had fifteen apostles.=False. There were twelve.
Pierre a marché sur l’eau.=Vrai, un moment. Matthieu 14:29.|Peter walked on water.=True, for a moment. Matthew 14:29.
Goliath était un ami de David.=Faux. Il l’a affronté.|Goliath was David’s friend.=False. He fought him.
L’Apocalypse est le premier livre de la Bible.=Faux. C’est le dernier.|Revelation is the first book of the Bible.=False. It is the last.
Jésus a pleuré.=Vrai. Jean 11:35.|Jesus wept.=True. John 11:35.
Le Cameroun a une étoile sur son drapeau.=Vrai. Une étoile jaune.|Cameroon has a star on its flag.=True. A yellow star.
Yaoundé est au bord de la mer.=Faux. Douala est près de la côte.|Yaoundé is by the sea.=False. Douala is near the coast.
Jonas voulait aller à Ninive dès le début.=Faux. Il a d’abord fui.|Jonah wanted to go to Nineveh from the start.=False. He ran away first.
Joseph a été vendu par ses frères.=Vrai. Genèse 37.|Joseph was sold by his brothers.=True. Genesis 37.`,
`La Bible dit que les mages étaient trois.=Faux. Le nombre n’est pas donné, seulement trois cadeaux.|The Bible says there were three wise men.=False. It gives no number, only three gifts.
La Bible dit que le fruit défendu était une pomme.=Faux. Elle parle seulement d’un fruit.|The Bible says the forbidden fruit was an apple.=False. It only says fruit.
« Aide-toi, le ciel t’aidera » est un verset biblique.=Faux. Ce proverbe n’est pas dans la Bible.|“God helps those who help themselves” is a Bible verse.=False. This proverb is not in the Bible.
Paul fabriquait des tentes.=Vrai. Actes 18:3.|Paul made tents.=True. Acts 18:3.
Zachée était très grand.=Faux. Il était petit. Luc 19:3.|Zacchaeus was very tall.=False. He was short. Luke 19:3.
Ruth était moabite.=Vrai. Ruth 1:4.|Ruth was a Moabite.=True. Ruth 1:4.
Moïse est entré dans la terre promise avec le peuple.=Faux. Il l’a vue de loin. Deutéronome 34.|Moses entered the promised land with the people.=False. He saw it from afar. Deuteronomy 34.
Luc était médecin.=Vrai. Colossiens 4:14.|Luke was a doctor.=True. Colossians 4:14.
Le Cameroun a joué un quart de finale de Coupe du monde.=Vrai. En 1990.|Cameroon has played a World Cup quarter-final.=True. In 1990.
Lazare est resté deux jours au tombeau.=Faux. Quatre jours. Jean 11:17.|Lazarus was in the tomb for two days.=False. Four days. John 11:17.
Salomon a demandé la richesse à Dieu.=Faux. Il a demandé la sagesse. 1 Rois 3.|Solomon asked God for wealth.=False. He asked for wisdom. 1 Kings 3.
Samson a tué un lion à mains nues.=Vrai. Juges 14:6.|Samson killed a lion with his bare hands.=True. Judges 14:6.`,
`La Bible donne le nom de la femme de Noé.=Faux. Elle n’est jamais nommée.|The Bible names Noah’s wife.=False. She is never named.
Le livre d’Esther, en hébreu, ne nomme jamais Dieu.=Vrai. Dieu y agit sans être nommé.|The Hebrew book of Esther never mentions God by name.=True. God acts there unnamed.
Le plus court psaume est le 117.=Vrai. Deux versets.|The shortest psalm is Psalm 117.=True. Two verses.
Saul s’est fait appeler Paul le jour de sa conversion.=Faux. Le nom Paul n’apparaît qu’en Actes 13:9.|Saul was called Paul from the day of his conversion.=False. The name Paul first appears in Acts 13:9.
Pierre était marié.=Vrai. Sa belle-mère est guérie en Marc 1:30.|Peter was married.=True. His mother-in-law is healed in Mark 1:30.
Dans le livre de Néhémie, Néhémie rebâtit le temple.=Faux. Il rebâtit la muraille. Néhémie 6:15.|In the book of Nehemiah, Nehemiah rebuilds the temple.=False. He rebuilds the wall. Nehemiah 6:15.
Philémon est un livre de l’Ancien Testament.=Faux. C’est une lettre de Paul.|Philemon is an Old Testament book.=False. It is a letter by Paul.
David a construit le temple de Jérusalem.=Faux. C’est Salomon. 1 Rois 6.|David built the temple in Jerusalem.=False. It was Solomon. 1 Kings 6.
Une ânesse parle dans la Bible.=Vrai. Nombres 22:28.|A donkey speaks in the Bible.=True. Numbers 22:28.
Matthias a remplacé Judas.=Vrai. Actes 1:26.|Matthias replaced Judas.=True. Acts 1:26.
Buea a été capitale du Cameroun allemand.=Vrai. Avant Yaoundé.|Buea was once the capital of German Cameroon.=True. Before Yaoundé.
Malchus a perdu un œil.=Faux. Une oreille. Jean 18:10.|Malchus lost an eye.=False. An ear. John 18:10.`);

// Dans l'ordre : quatre étapes dans le bon ordre, séparées par >
const ORDRES = N3(
`Création>Déluge>Tour de Babel>Appel d’Abraham|Creation>Flood>Tower of Babel>Call of Abraham
Naissance de Jésus>Baptême>Crucifixion>Résurrection|Birth of Jesus>Baptism>Crucifixion>Resurrection
Adam>Noé>Moïse>David|Adam>Noah>Moses>David
Abraham>Isaac>Jacob>Joseph|Abraham>Isaac>Jacob>Joseph
Genèse>Exode>Lévitique>Nombres|Genesis>Exodus>Leviticus>Numbers
Matthieu>Marc>Luc>Jean|Matthew>Mark>Luke>John
Buisson ardent>Dix plaies>Mer Rouge>Dix commandements|Burning bush>Ten plagues>Red Sea>Ten Commandments
Rameaux>Dernier repas>Crucifixion>Pentecôte|Palm Sunday>Last Supper>Crucifixion>Pentecost`,
`Joseph vendu>Joseph en prison>Joseph gouverneur>Retrouvailles avec ses frères|Joseph sold>Joseph in prison>Joseph governor>Reunion with his brothers
Moïse>Josué>Samuel>Saül|Moses>Joshua>Samuel>Saul
Saül>David>Salomon>Roboam|Saul>David>Solomon>Rehoboam
Jonas fuit>Tempête>Grand poisson>Ninive se repent|Jonah flees>Storm>Big fish>Nineveh repents
Lumière>Plantes>Soleil et lune>Être humain|Light>Plants>Sun and moon>Human beings
David oint par Samuel>Goliath>Amitié avec Jonathan>David roi|David anointed by Samuel>Goliath>Friendship with Jonathan>David king
Jean>Actes>Romains>1 Corinthiens|John>Acts>Romans>1 Corinthians
Arrestation>Reniement de Pierre>Procès devant Pilate>Golgotha|Arrest>Peter’s denial>Trial before Pilate>Golgotha`,
`Débora>Gédéon>Jephthé>Samson|Deborah>Gideon>Jephthah>Samson
Ascension>Matthias choisi>Pentecôte>Mort d’Étienne|Ascension>Matthias chosen>Pentecost>Death of Stephen
Conversion de Saul>Corneille>Prison de Philippes>Naufrage à Malte|Conversion of Saul>Cornelius>Prison in Philippi>Shipwreck on Malta
Galates>Éphésiens>Philippiens>Colossiens|Galatians>Ephesians>Philippians>Colossians
Osée>Joël>Amos>Abdias|Hosea>Joel>Amos>Obadiah
Sang>Grenouilles>Grêle>Ténèbres|Blood>Frogs>Hail>Darkness
Élie et la veuve>Mont Carmel>Voix douce à Horeb>Tourbillon|Elijah and the widow>Mount Carmel>Quiet voice at Horeb>Whirlwind
Chute de Jérusalem>Daniel aux lions>Temple rebâti>Muraille de Néhémie|Fall of Jerusalem>Daniel and the lions>Temple rebuilt>Nehemiah’s wall`);

const CULTURE = N3(
`Quelle est la capitale du Cameroun ?|What is the capital of Cameroon?|Yaoundé/Douala/Garoua/Bamenda|Yaoundé/Douala/Garoua/Bamenda|Région du Centre|Centre Region
Quel est le grand port du pays ?|What is the country’s main port city?|Douala/Yaoundé/Bafoussam/Maroua|Douala/Yaoundé/Bafoussam/Maroua|Sur le Wouri|On the Wouri
Quelles sont les couleurs du drapeau ?|What are the colors of the flag?|Vert, rouge, jaune/Bleu, blanc, rouge/Vert, blanc, orange/Noir, rouge, vert|Green, red, yellow/Blue, white, red/Green, white, orange/Black, red, green|Avec une étoile jaune|With a yellow star
Quelles sont les deux langues officielles ?|What are the two official languages?|Français et anglais/Français et pidgin/Anglais et allemand/Français et fulfulde|French and English/French and Pidgin/English and German/French and Fulfulde|Un pays bilingue|A bilingual country
Quel est le surnom de l’équipe nationale de football ?|What is the national football team’s nickname?|Les Lions Indomptables/Les Éléphants/Les Super Eagles/Les Étalons|The Indomitable Lions/The Elephants/The Super Eagles/The Stallions|Cinq fois champions d’Afrique|Five-time African champions
Quand est la fête nationale ?|When is the national day?|Le 20 mai/Le 1er janvier/Le 11 février/Le 14 juillet|May 20/January 1/February 11/July 14|État unitaire, 1972|Unitary state, 1972
Quel surnom donne-t-on au pays ?|What is the country’s nickname?|L’Afrique en miniature/La perle de l’océan/Le pays des mille collines/Le toit de l’Afrique|Africa in miniature/Pearl of the ocean/Land of a thousand hills/Roof of Africa|Pour sa diversité|For its diversity
Avec quoi prépare-t-on le ndolé ?|What is ndolé made with?|Des feuilles amères/Du maïs/Des ignames/Du riz|Bitter leaves/Corn/Yams/Rice|Avec arachides, viande ou crevettes|With peanuts, meat or shrimp
Quelle monnaie utilise-t-on ?|Which currency is used?|Le franc CFA/Le naira/L’euro/Le cedi|The CFA franc/The naira/The euro/The cedi|Zone CEMAC|CEMAC zone
Dans quelle ville de plage se trouvent les chutes de la Lobé ?|Near which beach town are the Lobé Falls?|Kribi/Limbé/Edéa/Buea|Kribi/Limbe/Edéa/Buea|Elles tombent vers l’océan|They fall toward the ocean`,
`Quel musicien a composé « Soul Makossa » ?|Which musician wrote “Soul Makossa”?|Manu Dibango/Petit-Pays/Richard Bona/Eboa Lotin|Manu Dibango/Petit-Pays/Richard Bona/Eboa Lotin|1972|1972
Quel tour le Cameroun atteint-il au Mondial 1990 ?|Which round did Cameroon reach at the 1990 World Cup?|Les quarts de finale/Les huitièmes/Les demi-finales/La finale|Quarter-finals/Round of 16/Semi-finals/Final|Contre l’Angleterre|Against England
Quel buteur dansait au poteau de corner en 1990 ?|Which scorer danced at the corner flag in 1990?|Roger Milla/Samuel Eto’o/Thomas Nkono/Patrick Mboma|Roger Milla/Samuel Eto’o/Thomas Nkono/Patrick Mboma|À 38 ans|Aged 38
En quelle année le Cameroun gagne-t-il l’or olympique au football ?|In what year did Cameroon win Olympic football gold?|2000/1990/1996/2008|2000/1990/1996/2008|À Sydney|In Sydney
D’où vient le nom du Cameroun ?|Where does the name Cameroon come from?|De crevettes/D’une montagne/D’un roi/D’un arbre|Shrimp/A mountain/A king/A tree|Rio dos Camarões, en portugais|Rio dos Camarões, in Portuguese
Qui est le premier président du Cameroun ?|Who was Cameroon’s first president?|Ahmadou Ahidjo/Paul Biya/Ruben Um Nyobè/John Ngu Foncha|Ahmadou Ahidjo/Paul Biya/Ruben Um Nyobè/John Ngu Foncha|De 1960 à 1982|1960 to 1982
Quelle athlète gagne deux fois l’or olympique au triple saut ?|Which athlete twice won Olympic triple jump gold?|Françoise Mbango/Tirunesh Dibaba/Marie-José Pérec/Maria Mutola|Françoise Mbango/Tirunesh Dibaba/Marie-José Pérec/Maria Mutola|2004 et 2008|2004 and 2008
Quel est le plus long fleuve du pays ?|What is the country’s longest river?|La Sanaga/Le Wouri/Le Nyong/Le Mungo|The Sanaga/The Wouri/The Nyong/The Mungo|Elle passe à Edéa|It flows through Edéa
Dans quelle ville est le palais des rois bamoun ?|In which town is the palace of the Bamoun kings?|Foumban/Bafut/Dschang/Ngaoundéré|Foumban/Bafut/Dschang/Ngaoundéré|Région de l’Ouest|West Region
Combien de pays ont une frontière terrestre avec le Cameroun ?|How many countries share a land border with Cameroon?|6/4/5/8|6/4/5/8|Nigeria, Tchad, RCA, Congo, Gabon, Guinée équatoriale|Nigeria, Chad, CAR, Congo, Gabon, Equatorial Guinea`,
`Qui a écrit « Une vie de boy » ?|Who wrote “Houseboy” (Une vie de boy)?|Ferdinand Oyono/Mongo Beti/Calixthe Beyala/Francis Bebey|Ferdinand Oyono/Mongo Beti/Calixthe Beyala/Francis Bebey|1956|1956
Qui a écrit « Le Pauvre Christ de Bomba » ?|Who wrote “The Poor Christ of Bomba”?|Mongo Beti/Ferdinand Oyono/René Philombé/Guillaume Oyônô Mbia|Mongo Beti/Ferdinand Oyono/René Philombé/Guillaume Oyônô Mbia|1956|1956
Quel sultan a fait créer une écriture bamoun ?|Which sultan had a Bamoun script created?|Njoya/Rey Bouba/Rudolf Douala Manga Bell/Charles Atangana|Njoya/Rey Bouba/Rudolf Douala Manga Bell/Charles Atangana|À Foumban|In Foumban
En quelle année a lieu la catastrophe du lac Nyos ?|In what year did the Lake Nyos disaster happen?|1986/1976/1996/1966|1986/1976/1996/1966|Un nuage de gaz carbonique|A cloud of carbon dioxide
Quel peuple célèbre le Ngondo ?|Which people celebrate the Ngondo?|Les Sawa/Les Bamoun/Les Peuls/Les Beti|The Sawa/The Bamoun/The Fulani/The Beti|Au bord du Wouri|By the Wouri
Quel groupe a chanté « Zangaléwa » avant Shakira ?|Which group sang “Zangaléwa” before Shakira’s Waka Waka?|Golden Sounds/Les Têtes Brulées/X-Maleya/Macase|Golden Sounds/Les Têtes Brulées/X-Maleya/Macase|1986|1986
Quelle réserve de forêt est classée à l’UNESCO en 1987 ?|Which forest reserve joined the UNESCO list in 1987?|Le Dja/Waza/Korup/La Bénoué|Dja/Waza/Korup/Bénoué|Dans le Sud et l’Est|In the South and East
Quel basketteur né à Yaoundé est élu MVP de la NBA en 2023 ?|Which Yaoundé-born player was named NBA MVP in 2023?|Joel Embiid/Pascal Siakam/Luc Mbah a Moute/Christian Koloko|Joel Embiid/Pascal Siakam/Luc Mbah a Moute/Christian Koloko|Avec Philadelphie|With Philadelphia
Quel parti Ruben Um Nyobè dirigeait-il ?|Which party did Ruben Um Nyobè lead?|L’UPC/Le RDPC/Le SDF/L’UNDP|UPC/CPDM/SDF/UNDP|Lutte pour l’indépendance|Struggle for independence
Quel est le titre français de l’hymne national ?|What is the national anthem’s French title?|Chant de ralliement/La Camerounaise/Debout, frères/L’Abidjanaise|Chant de ralliement/La Camerounaise/Debout, frères/L’Abidjanaise|Ô Cameroun, berceau de nos ancêtres|O Cameroon, Thou Cradle of Our Fathers`);

const X = "Quel est l’intrus ?|Which is the odd one out?|";
const INTRUS = [
`Judas/Matthieu/Marc/Luc|Judas/Matthew/Mark/Luke|Les autres ont donné leur nom à un Évangile|The others gave their name to a Gospel
Goliath/David/Salomon/Saül|Goliath/David/Solomon/Saul|Les autres sont rois d’Israël|The others are kings of Israel
Jérusalem/Genèse/Exode/Nombres|Jerusalem/Genesis/Exodus/Numbers|Les autres sont des livres|The others are books
Noé/Pierre/Jean/André|Noah/Peter/John/Andrew|Les autres sont apôtres|The others are apostles
Pomme/Or/Encens/Myrrhe|Apple/Gold/Frankincense/Myrrh|Les autres sont les cadeaux des mages|The others are the wise men’s gifts
Paris/Douala/Kribi/Garoua|Paris/Douala/Kribi/Garoua|Les autres sont au Cameroun|The others are in Cameroon
Sushi/Ndolé/Eru/Koki|Sushi/Ndolé/Eru/Koki|Les autres sont des plats camerounais|The others are Cameroonian dishes
Colère/Amour/Joie/Paix|Anger/Love/Joy/Peace|Les autres sont le fruit de l’Esprit|The others are fruit of the Spirit`,
`Tremblement de terre/Grêle/Grenouilles/Sauterelles|Earthquake/Hail/Frogs/Locusts|Les autres sont des plaies d’Égypte|The others are plagues of Egypt
Ruth/Débora/Gédéon/Samson|Ruth/Deborah/Gideon/Samson|Les autres sont juges|The others are judges
Ismaël/Ruben/Juda/Lévi|Ishmael/Reuben/Judah/Levi|Les autres sont fils de Jacob|The others are sons of Jacob
Romains/Actes/Luc/Jean|Romans/Acts/Luke/John|Les autres sont des récits, pas une lettre|The others are narratives, not a letter
Carmel/Jourdain/Nil/Euphrate|Carmel/Jordan/Nile/Euphrates|Les autres sont des fleuves|The others are rivers
Barnabas/Jacques/Philippe/Thomas|Barnabas/James/Philip/Thomas|Les autres font partie des douze|The others are among the twelve
Daniel/Schadrac/Méschac/Abed-Nego|Daniel/Shadrach/Meshach/Abednego|Les autres sont dans la fournaise|The others are in the furnace
Didier Drogba/Samuel Eto’o/Roger Milla/Rigobert Song|Didier Drogba/Samuel Eto’o/Roger Milla/Rigobert Song|Les autres ont joué pour le Cameroun|The others played for Cameroon`,
`Abdias/Tite/Philémon/Jude|Obadiah/Titus/Philemon/Jude|Les autres sont du Nouveau Testament|The others are in the New Testament
Naaman/Ézéchias/Josias/Asa|Naaman/Hezekiah/Josiah/Asa|Les autres sont rois de Juda|The others are kings of Judah
Patmos/Éphèse/Smyrne/Sardes|Patmos/Ephesus/Smyrna/Sardis|Les autres sont des Églises de l’Apocalypse|The others are churches in Revelation
Éphraïm/Hophni/Nadab/Abihu|Ephraim/Hophni/Nadab/Abihu|Les autres sont fils de prêtres|The others are sons of priests
Priscille/Naomi/Ruth/Orpa|Priscilla/Naomi/Ruth/Orpah|Les autres sont dans le livre de Ruth|The others are in the book of Ruth
Malte/Philippes/Corinthe/Thessalonique|Malta/Philippi/Corinth/Thessalonica|Les autres ont reçu une lettre de Paul|The others received a letter from Paul
Hulda/Jézabel/Athalie/Hérodias|Huldah/Jezebel/Athaliah/Herodias|Hulda est prophétesse, les autres font le mal|Huldah is a prophetess, the others do evil
Wouri/Foumban/Dschang/Bafoussam|Wouri/Foumban/Dschang/Bafoussam|Les autres sont des villes de l’Ouest|The others are towns in the West`].map(s => T(s).map(x => X + x));

const PREFERES = N3(
`Vivre sans musique ou sans dessert ?|Live without music or without dessert?
Manger du ndolé tous les jours ou ne plus jamais en manger ?|Eat ndolé every day or never again?
Pouvoir voler ou être invisible ?|Be able to fly or be invisible?
La mer ou la montagne pour toujours ?|The sea or the mountains forever?
Chanter tout ce que tu dis ou danser pour te déplacer ?|Sing everything you say or dance everywhere you go?
Toujours avoir trop chaud ou toujours trop froid ?|Always be too hot or always too cold?
Être en avance d’une heure ou en retard de dix minutes ?|Be an hour early or ten minutes late?
Perdre ton téléphone ou tes clés ?|Lose your phone or your keys?
Parler toutes les langues ou jouer de tous les instruments ?|Speak every language or play every instrument?
Un pasteur qui prêche 10 minutes ou 2 heures ?|A pastor who preaches 10 minutes or 2 hours?
Cuisiner pour 50 ou faire la vaisselle pour 50 ?|Cook for 50 or wash up for 50?
Lire l’avenir ou revivre le passé ?|See the future or relive the past?`,
`Traverser la mer Rouge avec Moïse ou marcher sur l’eau avec Pierre ?|Cross the Red Sea with Moses or walk on water with Peter?
Passer une nuit dans l’arche ou une nuit avec les lions de Daniel ?|Spend a night in the ark or a night with Daniel’s lions?
Être sage comme Salomon ou fort comme Samson ?|Be wise like Solomon or strong like Samson?
Manger de la manne 40 ans ou des sauterelles un mois ?|Eat manna for 40 years or locusts for a month?
Dîner avec Paul ou pêcher avec Pierre ?|Dine with Paul or fish with Peter?
Prêcher devant 1 000 personnes ou chanter seul devant 100 ?|Preach to 1,000 people or sing alone to 100?
Donner en secret ou recevoir en public ?|Give in secret or receive in public?
Être missionnaire loin ou servir dans ton quartier ?|Be a missionary far away or serve in your neighborhood?
Jeûner de nourriture ou de téléphone ?|Fast from food or from your phone?
Une grande maison sans amis ou une chambre pleine d’amis ?|A big house without friends or a room full of them?
Savoir quand tu mourras ou ne jamais y penser ?|Know when you will die or never think about it?
Travailler pour un chef dur et juste ou gentil et désordonné ?|Work for a tough, fair boss or a kind, messy one?`,
`Dire une vérité qui blesse ou garder un silence qui pèse ?|Tell a truth that hurts or keep a silence that weighs?
Être aimé sans être compris ou compris sans être aimé ?|Be loved without being understood or understood without being loved?
Pardonner sans excuses ou t’excuser sans avoir tort ?|Forgive without an apology or apologize when you are not wrong?
Réussir seul ou échouer en équipe ?|Succeed alone or fail as a team?
Une foi sans questions ou une foi pleine de questions ?|A faith without questions or one full of them?
Changer ton passé ou connaître le sens de tes épreuves ?|Change your past or know the meaning of your trials?
Être riche et inquiet ou modeste et en paix ?|Be rich and worried or modest and at peace?
Laisser un nom ou laisser une œuvre ?|Leave a name or leave a work?
Servir sans être remercié ou être remercié sans avoir servi ?|Serve unthanked or be thanked without serving?
Vivre au village en paix ou en ville avec des opportunités ?|Live peacefully in the village or in the city with opportunities?
Écouter un ami toute la nuit ou lui dire quoi faire en cinq minutes ?|Listen to a friend all night or tell them what to do in five minutes?
Une réponse rapide de Dieu ou une longue marche avec lui ?|A quick answer from God or a long walk with him?`);

const AV = {
verite: N3(
`Quel est ton plus gros fou rire ?|What was your biggest laugh?; Quel plat rates-tu à chaque fois ?|Which dish do you always ruin?; Quelle chanson connais-tu par cœur en secret ?|Which song do you secretly know by heart?; Quelle est ta pire coiffure ?|What was your worst haircut?; Qu’as-tu mangé en cachette ?|What have you eaten in secret?; Qui t’a fait rire aujourd’hui ?|Who made you laugh today?; Quel mot prononces-tu mal ?|Which word do you mispronounce?; Quel est ton péché mignon à table ?|What is your guilty pleasure at the table?`,
`Quelle bêtise d’enfance n’as-tu jamais avouée ?|What childhood mischief did you never admit?; Quand as-tu fait semblant de prier ?|When did you pretend to pray?; Quelle peur caches-tu ?|What fear do you hide?; Quel compliment gardes-tu en mémoire ?|Which compliment do you still remember?; Qui aimerais-tu mieux connaître ici ?|Who here would you like to know better?; Quel métier aurais-tu détesté ?|Which job would you have hated?; Quelle habitude veux-tu changer ?|Which habit do you want to change?; Quand as-tu menti pour éviter une sortie ?|When did you lie to avoid going out?`,
`Quelle excuse dois-tu encore à quelqu’un ?|What apology do you still owe someone?; Quand ta foi a-t-elle vacillé ?|When did your faith waver?; De quoi es-tu fier sans oser le dire ?|What are you proud of but do not dare say?; Quel échec t’a fait grandir ?|Which failure made you grow?; Quelle parole t’a marqué ?|Which words marked you?; Qu’est-ce qui te fait douter de toi ?|What makes you doubt yourself?; À qui penses-tu souvent en priant ?|Who do you often think of when praying?; Que ferais-tu si tu n’avais pas peur ?|What would you do if you were not afraid?`),
defi: N3(
`Imite un animal de l’arche|Imitate an animal from the ark; Danse le bikutsi dix secondes|Dance bikutsi for ten seconds; Dis l’alphabet à l’envers jusqu’à P|Say the alphabet backwards to P; Fais rire quelqu’un sans parler|Make someone laugh without speaking; Parle comme un commentateur de foot|Talk like a football commentator; Tiens sur un pied trente secondes|Stand on one foot for thirty seconds; Fais un compliment à ton voisin de gauche|Compliment the person on your left; Chante « Joyeux anniversaire » très grave|Sing “Happy Birthday” in a very deep voice`,
`Prêche trente secondes sur la banane|Preach for thirty seconds about bananas; Raconte David et Goliath en vingt secondes|Tell David and Goliath in twenty seconds; Parle sans la lettre A jusqu’à ton prochain tour|Speak without the letter E until your next turn; Fais deviner un personnage biblique en mimant|Mime a Bible character for others to guess; Invente une pub pour le piment|Invent an ad for hot pepper; Fais chanter tout le groupe|Get the whole group to sing; Imite quelqu’un ici, avec gentillesse|Imitate someone here, kindly; Marche comme un mannequin avec un livre sur la tête|Walk like a model with a book on your head`,
`Récite un verset en entier avec sa référence|Recite a whole verse with its reference; Prie pour quelqu’un ici, à voix haute ou en silence|Pray for someone here, aloud or silently; Dis trois qualités de la personne en face|Name three strengths of the person opposite; Improvise un chant de quatre mots|Improvise a four-word song; Appelle un proche pour lui dire merci|Call a loved one to say thank you; Tiens une minute sans sourire|Go one minute without smiling; Résume la Bible en trente secondes|Sum up the Bible in thirty seconds; Fais le service au prochain repas|Serve everyone at the next meal`)};

const BINGO = T(`a dormi moins de 6 heures|slept less than 6 hours; sait cuisiner le ndolé|can cook ndolé; a visité trois pays|has visited three countries; joue d’un instrument|plays an instrument; est l’aîné de sa famille|is the eldest sibling; a peur des araignées|is afraid of spiders; a déjà prêché|has preached before; parle trois langues|speaks three languages; aime le piment|likes hot pepper; a un prénom biblique|has a biblical first name; est né en décembre|was born in December; a perdu ses clés cette année|lost their keys this year; chante à la chorale|sings in the choir; sait faire du vélo sans les mains|can ride a bike no-handed; a déjà rencontré une célébrité|has met a celebrity; boit du café chaque matin|drinks coffee every morning; connaît le psaume 23 par cœur|knows Psalm 23 by heart; a plus de trois frères et sœurs|has more than three siblings; sait nager|can swim; a déjà raté un avion ou un bus|has missed a plane or a bus; porte des lunettes|wears glasses; a un verset préféré|has a favorite verse; aime se lever tôt|likes getting up early; a grandi dans un village|grew up in a village; sait danser le makossa|can dance makossa; a déjà jeûné plus d’un jour|has fasted for more than a day; n’est jamais allé à Douala|has never been to Douala; a un animal|has a pet; sait coudre|can sew; a changé de métier|has changed careers; est gaucher|is left-handed; a pleuré devant un film cette année|cried at a movie this year; a lu un livre ce mois-ci|read a book this month; a déjà dormi à l’église|has slept in a church; n’aime pas le chocolat|does not like chocolate; a fait plus de 100 km pour venir|traveled over 100 km to get here; connaît Jean 3:16 par cœur|knows John 3:16 by heart; a déjà gagné une médaille|has won a medal; rit très fort|laughs very loudly; a un surnom drôle|has a funny nickname`);

const OREILLE = N3(
`Trois gros rats gris ont grignoté le gros gâteau du gardien|Three fat gray rats gnawed the guard’s great cake; Zachée a mangé six sachets de safous secs|Zacchaeus ate six sachets of dried plums; La chorale chante chaque jeudi chez Charles|The choir sings each Thursday at Charles’s church; Mon oncle Moïse mange des mangues au marché|My uncle Moses munches mangoes at the market; Papa prépare des plantains pour le pasteur Pierre|Papa prepares plantains for Pastor Peter; Le lion de Limbé a perdu ses lunettes lundi|The lion of Limbe lost his glasses on Monday`,
`Sept sœurs sages servent six soupes salées sous la tente|Seven wise sisters serve six salty soups under the tent; Goliath a glissé sur une goyave en garant sa grosse moto|Goliath slipped on a guava while parking his big motorbike; Le cousin du cuisinier a caché quarante-quatre casseroles|The cook’s cousin hid forty-four cooking pots; Jonas a juré de ne jamais rejouer aux cartes avec un requin|Jonah swore never to play cards with a shark again; Tante Thérèse tricote trente-trois tapis tout tordus|Aunt Theresa knits thirty-three thoroughly twisted rugs; Le taxi jaune de Jean a jeté Jules juste devant l’église|John’s yellow taxi dropped Jules just outside the church`,
`Si six cents scies scient six cents saucisses, qui scie la dernière ?|If six hundred saws saw six hundred sausages, who saws the last one?; Un chasseur sachant chanter sans ses chaussettes cherche sa sacoche|A singing hunter seeking his satchel should show his socks; Barnabas a prêté sa barbe à papa à Barabbas pour le bal de Bafia|Barnabas lent his candy floss to Barabbas for the ball in Bafia; Le prophète a prêté trois pièces au prêtre, qui en a perdu treize|The prophet lent the priest three coins, and the priest lost thirteen; Quatre crabes très gras grimpent gravement sur le grand gradin|Four very fat crabs gravely climb the great grandstand; Mardochée marchait mardi matin avec un marchand de mortiers mauves|Mordecai marched on Tuesday morning with a merchant of mauve mortars`);

const MINUTE = N3(
`Empiler le plus de gobelets possible|Stack as many cups as possible; Citer 15 livres de la Bible|Name 15 books of the Bible; Faire passer un trombone ou un caillou de main en main dans toute l’équipe, aller-retour|Pass a pebble through the whole team and back; Faire tenir 5 cahiers sur la tête, chacun un|Five people each balance a notebook on their head; Citer 20 animaux|Name 20 animals; Se ranger par taille sans parler|Line up by height without talking; Plier 6 avions en papier qui volent|Fold 6 paper planes that fly; Souffler un gobelet d’un bout à l’autre d’une table|Blow a cup from one end of a table to the other`,
`Citer les douze apôtres|Name the twelve apostles; Se ranger par date d’anniversaire sans parler|Line up by birthday without talking; Lancer 5 boulettes de papier dans un seau à 3 mètres|Throw 5 paper balls into a bucket from 3 meters; Écrire 12 prénoms bibliques qui commencent par J ou S|Write 12 Bible names starting with J or S; Construire une tour de cartes à deux étages|Build a two-story house of cards; Citer 10 plats camerounais|Name 10 Cameroonian dishes; Transporter un biscuit du front à la bouche sans les mains, deux joueurs|Move a cookie from forehead to mouth without hands, two players; Se passer un ballon sans les mains, toute l’équipe|Pass a ball around the whole team without hands`,
`Citer les dix commandements|Name the Ten Commandments; Réciter le psaume 23 à tour de rôle, un mot chacun|Recite Psalm 23 one word each in turn; Citer les neuf aspects du fruit de l’Esprit|Name the nine fruits of the Spirit; Former le mot AMEN avec vos corps au sol|Spell AMEN with your bodies on the floor; Citer 12 villes du Cameroun|Name 12 towns in Cameroon; Citer 8 petits prophètes|Name 8 minor prophets; Faire deviner 6 mots en dessinant les yeux fermés|Get 6 words guessed while drawing with eyes closed; Chanter le début de 5 chants différents|Sing the start of 5 different songs`);

const IMPRO = N3(
`Un taxi trop plein à Douala, et une chèvre veut monter|An overcrowded Douala taxi, and a goat wants to get in; Un marchandage interminable pour trois tomates|Endless bargaining over three tomatoes; La chorale répète, mais chacun chante un autre chant|The choir rehearses, but everyone sings a different song; Un coiffeur a tout raté|A hairdresser got everything wrong; Le téléphone du pasteur sonne pendant le sermon|The pastor’s phone rings during the sermon; Coupure de courant en plein match|Power cut in the middle of the match; Une mère découvre les notes de son fils|A mother discovers her son’s grades; Deux personnes réclament la dernière cuisse de poulet|Two people claim the last chicken leg`,
`Noé explique son projet à ses voisins|Noah explains his project to his neighbors; Jonas raconte son voyage à l’agence qui l’a vendu|Jonah tells the travel agency about his trip; Les frères de Joseph expliquent la tunique à leur père|Joseph’s brothers explain the coat to their father; Zachée discute avec le propriétaire de l’arbre|Zacchaeus argues with the owner of the tree; Un présentateur météo le premier jour du déluge|A weather presenter on day one of the flood; Goliath cherche une assurance avant le combat|Goliath looks for insurance before the fight; Les mages demandent leur chemin|The wise men ask for directions; Lazare rentre chez lui, on frappe à la porte|Lazarus comes home and knocks on the door`,
`Le frère du fils prodigue refuse d’entrer à la fête|The prodigal son’s brother refuses to join the party; Moïse fait passer un entretien d’embauche à Aaron|Moses interviews Aaron for a job; Une réunion des douze pour choisir le repas|The twelve meet to choose dinner; Pilate cherche une serviette pour s’essuyer les mains|Pilate looks for a towel to dry his hands; Marthe et Marie règlent le partage du ménage|Martha and Mary settle the housework; Eutychus explique à sa mère pourquoi il est tombé|Eutychus explains to his mother why he fell; L’âne des Rameaux donne une interview|The Palm Sunday donkey gives an interview; Le geôlier de Philippes rentre au bureau le lendemain|The Philippi jailer goes back to work the next day`);

const PATATE = N3(
`Fruits|Fruits; Animaux de l’arche|Animals on the ark; Prénoms bibliques|Bible names; Choses dans une cuisine|Things in a kitchen; Couleurs|Colors; Métiers|Jobs; Villes du Cameroun|Towns in Cameroon; Choses à l’église|Things in a church; Parties du corps|Parts of the body; Plats du pays|Local dishes`,
`Livres de la Bible|Books of the Bible; Instruments de musique|Musical instruments; Choses qui font du bruit|Things that make noise; Femmes de la Bible|Women of the Bible; Footballeurs africains|African footballers; Titres de chants|Song titles; Choses qu’on oublie en voyage|Things you forget when traveling; Pays d’Afrique|African countries; Miracles de Jésus|Miracles of Jesus; Excuses pour un retard|Excuses for being late`,
`Prophètes|Prophets; Lieux de la Bible|Places in the Bible; Rois d’Israël et de Juda|Kings of Israel and Judah; Paraboles|Parables; Lettres du Nouveau Testament|New Testament letters; Qualités d’un ami, sans répéter|Qualities of a friend, no repeats; Métiers dans la Bible|Jobs in the Bible; Capitales africaines|African capitals; Mots en camfranglais|Words in Camfranglais; Animaux cités dans la Bible|Animals named in the Bible`);

const BAC = N3(
`Un personnage biblique|A Bible character; Un prénom|A first name; Un animal|An animal; Quelque chose à manger|Something to eat; Une ville|A town; Un objet|An object; Un métier|A job; Un pays|A country`,
`Un livre de la Bible|A book of the Bible; Un lieu de la Bible|A place in the Bible; Une qualité|A quality; Un instrument ou un chant|An instrument or a song; Un objet de l’église|An object found in church; Une excuse pour un retard|An excuse for being late; Un plat|A dish; Un sport|A sport`,
`Une femme de la Bible|A woman of the Bible; Un mot d’une parabole|A word from a parable; Un verbe qui parle de foi|A verb about faith; Un animal de la Bible|An animal in the Bible; Un défaut|A flaw; Un prophète ou un roi|A prophet or a king; Un mot de la météo|A weather word; Un cadeau à offrir|A gift to give`);

const DEUX = N3(
`Cuisinez un plat à deux, sans vous disputer|Cook a dish together without arguing; Racontez votre première rencontre, chacun sa version|Tell how you met, each with your own version; Dansez sur une chanson choisie par l’autre|Dance to a song the other chose; Marchez vingt minutes sans téléphone|Walk for twenty minutes without phones; Refaites votre plus vieille photo ensemble|Recreate your oldest photo together; Écrivez chacun trois mercis et échangez|Each write three thank-yous and swap; Imitez-vous l’un l’autre, avec tendresse|Imitate each other, tenderly; Regardez les étoiles ou le ciel dix minutes|Watch the stars or the sky for ten minutes`,
`Planifiez une journée de rêve avec 5 000 francs|Plan a dream day with a tiny budget; Écrivez une lettre à ouvrir dans un an|Write a letter to open in a year; Apprenez un verset à deux|Learn a verse together; Appelez un couple que vous admirez|Call a couple you admire; Échangez une corvée pendant une semaine|Swap a chore for a week; Choisissez une chanson pour votre année|Choose a song for your year; Faites la liste de dix bons souvenirs|List ten good memories; Posez-vous une question jamais posée|Ask each other a question you never asked`,
`Parlez dix minutes d’un sujet que vous évitez, sans couper l’autre|Talk for ten minutes about a topic you avoid, without interrupting; Priez l’un pour l’autre à voix haute|Pray aloud for each other; Écrivez votre mission de couple en une phrase|Write your mission as a couple in one sentence; Demandez pardon pour une chose précise|Ask forgiveness for one specific thing; Fixez un rendez-vous fixe chaque semaine|Set a fixed weekly date; Choisissez une personne à aider ensemble ce mois-ci|Choose someone to help together this month; Dites ce qui vous fait peur pour l’avenir|Share what scares you about the future; Relisez vos promesses, ou écrivez-les|Reread your vows, or write them`);

const PRIERES = N3(
`Dites chacun une joie et un besoin, puis priez l’un pour l’autre|Each share one joy and one need, then pray for each other; Remerciez Dieu pour trois choses de la journée|Thank God for three things from today; Priez pour vos familles, par leur prénom|Pray for your families by name; Lisez le psaume 23 à deux voix|Read Psalm 23 in two voices`,
`Confiez un projet et priez pour lui|Share a plan and pray about it; Priez pour quelqu’un avec qui c’est difficile|Pray for someone you find difficult; Lisez Philippiens 4:6-7, puis déposez un souci|Read Philippians 4:6-7, then lay down a worry; Priez pour votre pays et votre quartier|Pray for your country and your neighborhood`,
`Partagez une question sans réponse, sans chercher à la résoudre|Share an unanswered question without trying to solve it; Restez deux minutes en silence, puis dites un mot chacun|Stay two minutes in silence, then say one word each; Lisez le psaume 139 et dites ce qui vous touche|Read Psalm 139 and say what touches you; Demandez ce que l’autre veut garder de cette retraite, et priez pour cela|Ask what the other wants to keep from this retreat, and pray for it`);

// Qui l'a dit : citations Louis Segond 1910 et World English Bible
const QUIADIT = [
["« Suis-je le gardien de mon frère ? »|“Am I my brother’s keeper?”|Caïn/Marthe/Abraham/David|Cain/Martha/Abraham/David|Genèse 4:9|Genesis 4:9",
"« Je suis la servante du Seigneur ; qu’il me soit fait selon ta parole. »|“The servant of the Lord; let it be done to me according to your word.”|Marie/Nicodème/Le roi Agrippa/Jean-Baptiste|Mary/Nicodemus/King Agrippa/John the Baptist|Luc 1:38|Luke 1:38",
"« Tu es le Christ, le Fils du Dieu vivant. »|“You are the Christ, the Son of the living God.”|Pierre/Ève/Judas/Marie|Peter/Eve/Judas/Mary|Matthieu 16:16|Matthew 16:16",
"« Mon Seigneur et mon Dieu ! »|“My Lord and my God!”|Thomas/Nicodème/Caïphe/Esther|Thomas/Nicodemus/Caiaphas/Esther|Jean 20:28|John 20:28",
"« Je suis innocent du sang de ce juste. Cela vous regarde. »|“I am innocent of the blood of this righteous person. You see to it.”|Pilate/Thomas/Zachée/L’eunuque éthiopien|Pilate/Thomas/Zacchaeus/The Ethiopian eunuch|Matthieu 27:24|Matthew 27:24",
"« Que voulez-vous me donner, et je vous le livrerai. »|“What are you willing to give me, that I should deliver him to you?”|Judas/Saül/Jésus à Saul/Jacob|Judas/Saul/Jesus to Saul/Jacob|Matthieu 26:15|Matthew 26:15",
"« Le serpent m’a séduite, et j’en ai mangé. »|“The serpent deceived me, and I ate.”|Ève/Bartimée/David/Job|Eve/Bartimaeus/David/Job|Genèse 3:13|Genesis 3:13",
"« Tu marches contre moi avec l’épée, la lance et le javelot ; et moi, je marche contre toi au nom de l’Éternel des armées, du Dieu de l’armée d’Israël, que tu as insultée. »|“You come to me with a sword, with a spear, and with a javelin; but I come to you in the name of the LORD of Armies, the God of the armies of Israel, whom you have defied.”|David/Ésaïe/Marie/Job|David/Isaiah/Mary/Job|1 Samuel 17:45|1 Samuel 17:45",
"« Parle, car ton serviteur écoute. »|“Speak; for your servant hears.”|Samuel/Jacob/Joseph/Le brigand sur la croix|Samuel/Jacob/Joseph/The criminal on the cross|1 Samuel 3:10|1 Samuel 3:10",
"« Prenez des informations exactes sur le petit enfant ; quand vous l’aurez trouvé, faites-le-moi savoir, afin que j’aille aussi moi-même l’adorer. »|“Search diligently for the young child. When you have found him, bring me word, so that I also may come and worship him.”|Hérode/Abraham/Esther/Jésus à Saul|Herod/Abraham/Esther/Jesus to Saul|Matthieu 2:8|Matthew 2:8",
"« Moi, je vous baptise d’eau, pour vous amener à la repentance ; mais celui qui vient après moi est plus puissant que moi, et je ne suis pas digne de porter ses souliers. Lui, il vous baptisera du Saint Esprit et de feu. »|“I indeed baptize you in water for repentance, but he who comes after me is mightier than I, whose shoes I am not worthy to carry.”|Jean-Baptiste/Judas/Siméon/La Samaritaine|John the Baptist/Judas/Simeon/The Samaritan woman|Matthieu 3:11|Matthew 3:11",
"« Souviens-toi de moi, quand tu viendras dans ton règne. »|“Remember me when you come into your Kingdom.”|Le brigand sur la croix/Le centurion/Marthe/Bartimée|The criminal on the cross/The centurion/Martha/Bartimaeus|Luc 23:42|Luke 23:42",
"« Que je recouvre la vue. »|“That I may see again.”|Bartimée/Marthe/Le roi Agrippa/Jacob|Bartimaeus/Martha/King Agrippa/Jacob|Marc 10:51|Mark 10:51"],
["« Vous aviez médité de me faire du mal : Dieu l’a changé en bien, pour accomplir ce qui arrive aujourd’hui, pour sauver la vie à un peuple nombreux. »|“You meant evil against me, but God meant it for good.”|Joseph/Judas/Caïphe/Abraham|Joseph/Judas/Caiaphas/Abraham|Genèse 50:20|Genesis 50:20",
"« Malheur à moi ! je suis perdu, car je suis un homme dont les lèvres sont impures. »|“Woe is me! For I am undone, because I am a man of unclean lips.”|Ésaïe/Caïn/Esther/Le roi Darius|Isaiah/Cain/Esther/King Darius|Ésaïe 6:5|Isaiah 6:5",
"« Je donne aux pauvres la moitié de mes biens, et, si j’ai fait tort de quelque chose à quelqu’un, je lui rends le quadruple. »|“Half of my goods I give to the poor. If I have wrongfully exacted anything of anyone, I restore four times as much.”|Zachée/Abraham/Le centurion/Bartimée|Zacchaeus/Abraham/The centurion/Bartimaeus|Luc 19:8|Luke 19:8",
"« Si tu eusses été ici, mon frère ne serait pas mort. »|“If you would have been here, my brother wouldn’t have died.”|Marthe/Le geôlier de Philippes/Élie/Esther|Martha/The jailer at Philippi/Elijah/Esther|Jean 11:21|John 11:21",
"« L’Éternel a donné, et l’Éternel a ôté ; que le nom de l’Éternel soit béni ! »|“The LORD gave, and the LORD has taken away. Blessed be the LORD’s name.”|Job/Élie/Nathanaël/Jean-Baptiste|Job/Elijah/Nathanael/John the Baptist|Job 1:21|Job 1:21",
"« L’Éternel est en ce lieu, et moi, je ne le savais pas ! »|“The LORD is in this place, and I didn’t know it.”|Jacob/Ésaïe/Abraham/Marthe|Jacob/Isaiah/Abraham/Martha|Genèse 28:16|Genesis 28:16",
"« Et si je dois périr, je périrai. »|“If I perish, I perish.”|Esther/Pierre/Judas/L’ânesse de Balaam|Esther/Peter/Judas/Balaam’s donkey|Esther 4:16|Esther 4:16",
"« Mon fils, Dieu se pourvoira lui-même de l’agneau pour l’holocauste. »|“God will provide himself the lamb for a burnt offering.”|Abraham/Job/L’eunuque éthiopien/Saül|Abraham/Job/The Ethiopian eunuch/Saul|Genèse 22:8|Genesis 22:8",
"« Seigneur, ne leur impute pas ce péché. »|“Lord, don’t hold this sin against them.”|Étienne/Le roi Agrippa/Siméon/Hérode|Stephen/King Agrippa/Simeon/Herod|Actes 7:60|Acts 7:60",
"« Seigneur, tu laisses ton serviteur S’en aller en paix, selon ta parole. »|“Now you are releasing your servant, Master, according to your word, in peace.”|Siméon/Bartimée/Pilate/Le geôlier de Philippes|Simeon/Bartimaeus/Pilate/The jailer at Philippi|Luc 2:29|Luke 2:29",
"« Je suis Hébreu, et je crains l’Éternel, le Dieu des cieux, qui a fait la mer et la terre. »|“I am a Hebrew, and I fear the LORD, the God of heaven, who has made the sea and the dry land.”|Jonas/Bartimée/Nathanaël/Job|Jonah/Bartimaeus/Nathanael/Job|Jonas 1:9|Jonah 1:9",
"« Lève-toi, entre dans la ville, et on te dira ce que tu dois faire. »|“Rise up, and enter into the city, and you will be told what you must do.”|Jésus à Saul/Le brigand sur la croix/Siméon/Élie|Jesus to Saul/The criminal on the cross/Simeon/Elijah|Actes 9:6|Acts 9:6",
"« Seigneur, donne-moi cette eau, afin que je n’aie plus soif, et que je ne vienne plus puiser ici. »|“Sir, give me this water, so that I don’t get thirsty, neither come all the way here to draw.”|La Samaritaine/Abraham/Caïphe/Bartimée|The Samaritan woman/Abraham/Caiaphas/Bartimaeus|Jean 4:15|John 4:15"],
["« Comment un homme peut-il naître quand il est vieux ? »|“How can a man be born when he is old?”|Nicodème/Abraham/Ève/Thomas|Nicodemus/Abraham/Eve/Thomas|Jean 3:4|John 3:4",
"« Seigneurs, que faut-il que je fasse pour être sauvé ? »|“Sirs, what must I do to be saved?”|Le geôlier de Philippes/Ésaïe/Job/Zachée|The jailer at Philippi/Isaiah/Job/Zacchaeus|Actes 16:30|Acts 16:30",
"« Jusqu’à quand clocherez-vous des deux côtés ? Si l’Éternel est Dieu, allez après lui ; si c’est Baal, allez après lui ! »|“How long will you waver between the two sides? If the LORD is God, follow him.”|Élie/David/Étienne/Le brigand sur la croix|Elijah/David/Stephen/The criminal on the cross|1 Rois 18:21|1 Kings 18:21",
"« Peut-il venir de Nazareth quelque chose de bon ? »|“Can any good thing come out of Nazareth?”|Nathanaël/Jacob/L’ânesse de Balaam/Marie|Nathanael/Jacob/Balaam’s donkey/Mary|Jean 1:46|John 1:46",
"« Que t’ai-je fait, pour que tu m’aies frappée déjà trois fois ? »|“What have I done to you, that you have struck me these three times?”|L’ânesse de Balaam/Pierre/Siméon/Judas|Balaam’s donkey/Peter/Simeon/Judas|Nombres 22:28|Numbers 22:28",
"« Tu vas bientôt me persuader de devenir chrétien ! »|“With a little persuasion are you trying to make me a Christian?”|Le roi Agrippa/Jacob/Abraham/Marie|King Agrippa/Jacob/Abraham/Mary|Actes 26:28|Acts 26:28",
"« Tu es cet homme-là ! Ainsi parle l’Éternel, le Dieu d’Israël. »|“You are the man. This is what the LORD, the God of Israel, says: I anointed you king over Israel, and I delivered you out of the hand of Saul.”|Nathan/Abraham/Jacob/Hérode|Nathan/Abraham/Jacob/Herod|2 Samuel 12:7|2 Samuel 12:7",
"« Seigneur, je ne suis pas digne que tu entres sous mon toit ; mais dis seulement un mot, et mon serviteur sera guéri. »|“Lord, I’m not worthy for you to come under my roof. Just say the word, and my servant will be healed.”|Le centurion/Nicodème/Pilate/Jacob|The centurion/Nicodemus/Pilate/Jacob|Matthieu 8:8|Matthew 8:8",
"« Voici de l’eau ; qu’est-ce qui empêche que je ne sois baptisé ? »|“Behold, here is water. What is keeping me from being baptized?”|L’eunuque éthiopien/Bartimée/Élie/Jacob|The Ethiopian eunuch/Bartimaeus/Elijah/Jacob|Actes 8:36|Acts 8:36",
"« J’ai péché ; reviens, mon fils David, car je ne te ferai plus de mal. »|“I have sinned. Return, my son David; for I will no more do you harm.”|Saül/Samuel/Marthe/Jésus à Saul|Saul/Samuel/Martha/Jesus to Saul|1 Samuel 26:21|1 Samuel 26:21",
"« Il est dans votre intérêt qu’un seul homme meure pour le peuple, et que la nation entière ne périsse pas. »|“Nor do you consider that it is advantageous for us that one man should die for the people, and that the whole nation not perish.”|Caïphe/Jean-Baptiste/Étienne/Le roi Darius|Caiaphas/John the Baptist/Stephen/King Darius|Jean 11:50|John 11:50",
"« Daniel, serviteur du Dieu vivant, ton Dieu, que tu sers avec persévérance, a-t-il pu te délivrer des lions ? »|“Daniel, servant of the living God, is your God, whom you serve continually, able to deliver you from the lions?”|Le roi Darius/Caïn/Jonas/Pierre|King Darius/Cain/Jonah/Peter|Daniel 6:20|Daniel 6:20"]
];

const nv = (id, nom, pitch, cats, mode, min, max, ideal, duree, mat, prep, moteur, regles, niv, plus = {}) => ({id, nom, pitch, cats, mode, min, max, ideal, duree, mat, prep, moteur, regles, niv, ...plus});
const TEL = "Un téléphone|One phone", RIEN = "Rien|Nothing", EQ = "Former les équipes|Split into teams";
JEUX.push(
nv("interdits", "Mots interdits|Forbidden Words", "Faire deviner un mot sans dire les quatre qui aident trop.|Get a word guessed without saying the four most helpful ones.", ["equipe", "groupe", "rire"], "equipes", 4, 40, 6, "20–30", TEL, EQ, "tour",
 ["Un joueur voit le mot et les quatre mots interdits.|One player sees the word and four forbidden words.", "Il fait deviner le mot à son équipe en parlant, sans gestes.|They get their team to guess it by talking, no gestures.", "Un adversaire surveille l’écran : si un mot interdit sort, on passe la carte.|An opponent watches the screen: if a forbidden word slips out, skip the card."],
 ["Mots simples|Simple words", "Il faut ruser|You need cunning", "Idées abstraites|Abstract ideas"], {secs:60}),
nv("emojis", "La Bible en émojis|Emoji Bible", "Une histoire en quelques émojis. Laquelle ?|A story in a few emojis. Which one?", ["equipe", "groupe", "savoir", "rire"], "equipes", 2, 40, 6, "15–25", "Un téléphone, ou une télé pour les grands groupes|One phone, or a TV for big groups", EQ, "devine",
 ["L’animateur montre les émojis à tout le monde.|The host shows the emojis to everyone.", "La première équipe qui lève la main répond.|The first team to raise a hand answers.", "Touchez la réponse, puis l’équipe qui gagne le point.|Reveal the answer, then tap the team that wins the point."],
 ["Les grands récits|The great stories", "Un peu plus caché|A bit more hidden", "Pour les experts|For experts"]),
nv("patate", "La patate chaude|Hot Potato", "On dit un mot, on passe le téléphone. Il va sonner.|Say a word, pass the phone. It is going to ring.", ["petit", "groupe", "rire", "glace"], "groupes", 3, 15, 10, "10–20", "Un téléphone, volume monté|One phone, volume up", "Se mettre en cercle|Stand in a circle", "patate",
 ["Un thème s’affiche. Le premier dit un mot du thème et passe le téléphone.|A topic appears. The first player says a matching word and passes the phone.", "Chacun fait pareil, sans répéter un mot déjà dit.|Everyone does the same, without repeating a word.", "Celui qui tient le téléphone quand il sonne prend un gage ou sort.|Whoever holds the phone when it rings takes a forfeit or is out."],
 ["Thèmes faciles, longue mèche|Easy topics, long fuse", "Mèche plus courte|Shorter fuse", "Thèmes durs, mèche courte|Hard topics, short fuse"]),
nv("quiadit", "Qui l’a dit ?|Who Said It?", "Une phrase de la Bible. Qui parle ?|A line from the Bible. Who is speaking?", ["equipe", "groupe", "savoir"], "equipes", 2, 40, 6, "15–20", "Un téléphone pour l’animateur|One phone for the host", EQ, "quiz",
 ["L’animateur lit la phrase avec le ton.|The host reads the line with feeling.", "L’équipe choisit entre quatre personnages.|The team picks from four characters.", "Bonne réponse : 1, 2 ou 3 points selon la difficulté.|Correct answer: 1, 2 or 3 points depending on difficulty."],
 ["Phrases célèbres|Famous lines", "Il faut connaître le récit|You need to know the story", "Voix rares|Rare voices"]),
nv("bingo", "Bingo des rencontres|People Bingo", "Trouver quelqu’un qui… et remplir une ligne.|Find someone who… and complete a line.", ["glace", "groupe", "bouger"], "tous", 8, 60, 0, "15–20", "Une grille par personne, sur téléphone ou papier|One grid each, on phone or paper", "Partager le lien ou imprimer les grilles|Share the link or print the grids", "bingo",
 ["Chacun a une grille différente.|Everyone has a different grid.", "Trouvez une personne qui correspond à une case, demandez-lui son prénom et cochez.|Find a person who fits a square, ask their name and tick it.", "Une même personne ne sert qu’une fois. Le premier qui complète une ligne crie « Bingo ! ».|Use each person only once. The first to complete a line shouts “Bingo!”."],
 ["Grille de 9 cases|9-square grid", "Grille de 16 cases|16-square grid", "16 cases, il faut deux lignes|16 squares, two lines needed"]),
nv("preferes", "Tu préfères ?|Would You Rather?", "Deux choix, pas de réponse au milieu.|Two choices, no sitting on the fence.", ["glace", "petit", "groupe", "rire"], "tous", 2, 40, 0, "10–20", TEL, RIEN, "cartes",
 ["Lisez la question. Ceux du premier choix vont à gauche, les autres à droite.|Read the question. First choice goes left, second goes right.", "Une personne de chaque côté défend son choix.|One person from each side defends their choice.", "On a le droit de changer de côté après.|You may switch sides afterward."],
 ["Pour rire|For fun", "Avec la Bible et la vie|Bible and life", "Vraies discussions|Real discussions"]),
nv("minute", "Défis en une minute|One-Minute Challenges", "Soixante secondes pour réussir, pas une de plus.|Sixty seconds to do it, not one more.", ["equipe", "groupe", "bouger", "rire"], "equipes", 4, 40, 6, "20–30", "Gobelets, papier, un ballon, quelques biscuits|Cups, paper, a ball, a few cookies", "Rassembler le petit matériel|Gather the small items", "minute",
 ["Le défi s’affiche. L’équipe a trente secondes pour s’organiser.|The challenge appears. The team has thirty seconds to plan.", "Lancez le chrono : une minute.|Start the clock: one minute.", "Réussi : 1, 2 ou 3 points selon le niveau. Raté : zéro.|Success: 1, 2 or 3 points by level. Fail: zero."],
 ["Faisable|Doable", "Serré|Tight", "Héroïque|Heroic"]),
nv("vraifaux", "Vrai ou faux, debout !|True or False, Stand Up!", "Tout le monde joue debout. Une erreur, et on s’assoit.|Everyone plays standing. One mistake and you sit.", ["groupe", "savoir", "bouger"], "tous", 4, 60, 0, "10–15", "Un téléphone pour l’animateur|One phone for the host", "Tout le monde debout|Everyone standing", "devine",
 ["L’animateur lit la phrase. À trois : bras levés pour vrai, bras croisés pour faux.|The host reads the statement. On three: arms up for true, arms crossed for false.", "Ceux qui se trompent s’assoient.|Those who are wrong sit down.", "Les derniers debout gagnent. S’il ne reste personne, tout le monde se relève.|Last ones standing win. If nobody is left, everyone gets back up."],
 ["Tranquille|Easy going", "Des pièges|Some traps", "Vraiment tordu|Really tricky"], {solo:true}),
nv("culture", "Quiz du Cameroun|Cameroon Quiz", "Histoire, musique, foot et cuisine du pays.|History, music, football and food.", ["equipe", "groupe", "savoir"], "equipes", 2, 40, 6, "15–25", "Un téléphone pour l’animateur|One phone for the host", EQ, "quiz",
 ["L’animateur lit la question et les quatre réponses.|The host reads the question and the four answers.", "L’équipe se concerte, puis donne une seule réponse.|The team confers, then gives a single answer.", "Mélangez Camerounais et amis d’ailleurs dans chaque équipe.|Mix Cameroonians and friends from elsewhere in each team."],
 ["Tout le monde sait|Everyone knows", "Pour ceux du pays|For locals", "Pour les savants|For scholars"]),
nv("impro", "Théâtre d’impro|Improv Theater", "Une situation, deux minutes, aucun texte.|One situation, two minutes, no script.", ["creer", "rire", "groupe", "petit"], "tous", 4, 40, 0, "20–40", TEL, "Dégager un espace pour la scène|Clear a space for the stage", "cartes",
 ["Deux à quatre acteurs tirent une scène.|Two to four actors draw a scene.", "Ils ont une minute pour se préparer, deux pour jouer.|They have one minute to prepare, two to perform.", "On accepte toujours l’idée de l’autre : on répond « oui, et… ».|Always accept your partner’s idea: answer “yes, and…”."],
 ["Scènes du quotidien|Everyday scenes", "Bible en coulisses|Behind the scenes of the Bible", "Pour les courageux|For the brave"]),
nv("proche", "Le plus proche|Closest Wins", "Donner un nombre. Le plus proche gagne.|Give a number. The closest wins.", ["equipe", "groupe", "savoir"], "equipes", 2, 40, 6, "10–20", "Un téléphone, du papier et des stylos|One phone, paper and pens", EQ, "devine",
 ["L’animateur lit la question. Chaque équipe écrit un nombre en secret.|The host reads the question. Each team secretly writes a number.", "Tout le monde montre son papier en même temps.|Everyone shows their paper at once.", "L’équipe la plus proche marque le point.|The closest team scores."],
 ["Nombres connus|Known numbers", "Il faut estimer|Estimation needed", "Au flair|Pure instinct"]),
nv("actionverite", "Vérité ou défi, version douce|Truth or Dare, Gentle Edition", "Rien de gênant, rien de méchant.|Nothing awkward, nothing mean.", ["petit", "glace", "rire"], "groupes", 3, 15, 8, "20–40", TEL, RIEN, "verite",
 ["Chacun son tour choisit vérité ou défi.|Take turns choosing truth or dare.", "On peut passer deux fois dans la partie, sans se justifier.|You may skip twice per game, no explanation needed.", "Ce qui est dit dans le cercle reste dans le cercle.|What is said in the circle stays in the circle."],
 ["Léger|Light", "Plus personnel|More personal", "Sincère et courageux|Honest and brave"]),
nv("oreille", "De bouche à oreille|Whisper Down the Line", "Une phrase part. Qu’est-ce qui arrive ?|One sentence goes in. What comes out?", ["groupe", "glace", "rire"], "groupes", 5, 30, 12, "10–15", TEL, "Se mettre en file ou en cercle|Stand in a line or circle", "cartes",
 ["Le premier lit la phrase en secret et la chuchote une seule fois à son voisin.|The first player reads the sentence in secret and whispers it once to the next.", "On chuchote jusqu’au dernier, qui dit tout haut ce qu’il a compris.|Whisper to the last person, who says aloud what they understood.", "Avec deux files, la plus fidèle gagne un point.|With two lines, the most faithful wins a point."],
 ["Phrases courtes|Short sentences", "Ça accroche|Tongue-tying", "Impossible, ou presque|Nearly impossible"], {secret:true}),
nv("statues", "Statues musicales|Musical Statues", "On danse, la musique coupe, on ne bouge plus.|Dance, the music stops, freeze.", ["groupe", "bouger", "rire"], "tous", 4, 60, 0, "10–15", "Un téléphone, une enceinte si possible|One phone, a speaker if possible", "Dégager l’espace|Clear the space", "statues",
 ["Tout le monde danse tant que la musique joue.|Everyone dances while the music plays.", "Quand elle coupe, plus un geste. L’animateur passe entre les statues.|When it stops, not a move. The host walks among the statues.", "Ceux qui bougent sortent et aident à surveiller.|Those who move are out and help watch."],
 ["Arrêts espacés|Long stretches", "Arrêts imprévisibles|Unpredictable stops", "Avec de faux arrêts|With fake stops"]),
nv("bac", "Petit bac biblique|Bible Categories", "Une lettre, six catégories, le temps file.|One letter, six categories, time is ticking.", ["petit", "equipe", "savoir"], "tous", 2, 40, 0, "15–25", "Un téléphone, du papier et des stylos|One phone, paper and pens", "Distribuer papier et stylos|Hand out paper and pens", "bac",
 ["Une lettre sort. Pour chaque catégorie, écrivez un mot qui commence par cette lettre.|A letter is drawn. Write one word per category starting with it.", "Au signal, on pose les stylos et on compare.|At the signal, pens down and compare.", "Mot unique : 2 points. Mot trouvé par plusieurs : 1 point.|Unique word: 2 points. Shared word: 1 point."],
 ["Deux minutes|Two minutes", "Une minute trente|Ninety seconds", "Une minute|One minute"]),
nv("ordre", "Remettre dans l’ordre|Put in Order", "Quatre événements mélangés, une seule bonne suite.|Four shuffled events, one right sequence.", ["equipe", "savoir", "petit"], "equipes", 2, 40, 6, "10–20", TEL, EQ, "ordre",
 ["L’équipe touche les quatre éléments, du premier au dernier.|The team taps the four items from first to last.", "Tout bon : 3 points. Deux bien placés : 1 point.|All right: 3 points. Two in place: 1 point.", "On peut annuler avant de valider. Pour les livres, suivez l’ordre de la Bible.|You can undo before confirming. For books, use the order in the Bible."],
 ["Grandes étapes|Major milestones", "Récits en détail|Stories in detail", "Pour les spécialistes|For specialists"]),
nv("intrus", "L’intrus|Odd One Out", "Trois vont ensemble. Pas le quatrième.|Three belong together. The fourth does not.", ["equipe", "savoir", "petit"], "equipes", 2, 40, 6, "10–15", TEL, EQ, "quiz",
 ["Lisez les quatre mots à voix haute.|Read the four words aloud.", "L’équipe désigne l’intrus et dit pourquoi.|The team names the odd one out and says why.", "Une autre explication qui se tient ? À l’animateur de trancher.|Another valid explanation? The host decides."],
 ["Évident, presque|Almost obvious", "Il faut chercher|Needs some thought", "Subtil|Subtle"]),
nv("histoire", "Histoire à la chaîne|Chain Story", "Chacun ajoute une phrase, avec un mot imposé.|Everyone adds a sentence with a given word.", ["creer", "petit", "glace", "rire"], "groupes", 3, 15, 8, "10–20", TEL, "Se mettre en cercle|Sit in a circle", "cartes",
 ["Le premier commence : « Un matin, au village… »|The first begins: “One morning, in the village…”", "Le suivant tire un mot et continue l’histoire en l’utilisant.|The next draws a word and continues the story using it.", "Après deux tours, le dernier doit trouver une fin.|After two rounds, the last player must find an ending."],
 ["Mots faciles à placer|Easy words to use", "Mots plus rares|Rarer words", "Bon courage|Good luck"]),
nv("adeux", "Défis à deux|Challenges for Two", "De petites choses à vivre ensemble, pas à gagner.|Small things to do together, not to win.", ["couple"], "couple", 2, 2, 0, "20–60", TEL, RIEN, "cartes",
 ["Tirez un défi chacun votre tour.|Take turns drawing a challenge.", "Faites-le aujourd’hui, ou fixez tout de suite la date.|Do it today, or set the date right away.", "Un défi ne convient pas ? Tirez-en un autre.|If one does not suit you, draw another."],
 ["Léger|Light", "Complice|Close", "Engagé|Committed"]),
nv("binomes", "Binômes de prière|Prayer Partners", "Un tirage au sort, deux personnes, un moment à part.|A random draw, two people, a quiet moment together.", ["calme", "groupe"], "tous", 4, 60, 0, "15–20", TEL, "Entrer les prénoms|Enter the names", "binomes",
 ["L’appli forme les binômes. Si vous êtes en nombre impair, il y a un trio.|The app makes the pairs. With an odd number, there is one trio.", "Chaque binôme trouve un coin tranquille et suit l’invitation proposée.|Each pair finds a quiet spot and follows the suggested prompt.", "On peut prier en silence. Personne n’est obligé de parler.|You may pray silently. Nobody has to speak."],
 ["Simple|Simple", "Plus personnel|More personal", "Profond|Deep"]));

/* ---------- Cœur à cœur : écouter quelqu'un qui traverse quelque chose ---------- */
const ECOUTE = N3(
`Comment vas-tu, vraiment ?|How are you, really?
Qu’est-ce qui t’a fait du bien cette semaine ?|What did you good this week?
Qu’est-ce qui t’a fatigué ces derniers temps ?|What has worn you out lately?
Avec qui te sens-tu libre d’être toi-même ?|With whom do you feel free to be yourself?
Qu’est-ce qui occupe le plus tes pensées en ce moment ?|What is on your mind most right now?
De quoi as-tu besoin aujourd’hui : parler, rire ou te reposer ?|What do you need today: to talk, to laugh or to rest?
Qu’est-ce qui te redonne de la force quand tu es à plat ?|What gives you strength when you are drained?
Quelle nouvelle n’as-tu encore dite à personne ici ?|What news have you not told anyone here yet?
Quand as-tu pris du temps pour toi la dernière fois ?|When did you last take time for yourself?
Comment aimes-tu qu’on prenne de tes nouvelles ?|How do you like people to check in on you?`,
`Qu’est-ce qui te pèse en ce moment ?|What is weighing on you right now?
Y a-t-il quelque chose que tu portes seul ?|Is there something you are carrying alone?
Qu’est-ce que les gens ne voient pas quand ils te croisent ?|What do people not see when they run into you?
Quelle phrase t’a blessé alors qu’on voulait t’aider ?|Which words hurt you when someone was trying to help?
Qu’est-ce que tu aimerais qu’on comprenne de ta situation ?|What would you like people to understand about your situation?
Qu’est-ce qui a changé pour toi cette année ?|What has changed for you this year?
Qu’est-ce qui t’aide à tenir, même un peu ?|What helps you hold on, even a little?
Quelle aide n’oses-tu pas demander ?|What help do you not dare ask for?
De quoi es-tu fier malgré tout ?|What are you proud of despite everything?
Où en es-tu avec Dieu dans tout ça ?|Where are you with God in all of this?`,
`Quelle perte ou quel changement te fait encore mal ?|Which loss or change still hurts?
Dans les moments les plus durs, qu’est-ce qui se passe en toi ?|In the hardest moments, what goes on inside you?
Qui était là pour toi, et qui t’a manqué ?|Who was there for you, and who did you miss?
Qu’aurais-tu aimé entendre à ce moment-là ?|What would you have liked to hear back then?
Quelle question poses-tu à Dieu sans avoir de réponse ?|What question do you ask God without getting an answer?
Qui peux-tu appeler quand ça ne va pas ?|Who can you call when things are not okay?
Qu’est-ce que tu voudrais déposer aujourd’hui ?|What would you like to lay down today?
Qu’est-ce que je peux faire pour toi cette semaine, concrètement ?|What can I do for you this week, in practice?
Veux-tu qu’on prie ensemble, ou que je reste simplement là ?|Would you like us to pray together, or for me to simply stay here?
Qu’est-ce qui te donne une raison d’espérer, même petite ?|What gives you a reason to hope, even a small one?`);
const ECOUTER = T(`Laisse un silence avant de répondre. Il a peut-être autre chose à dire.|Leave a silence before you answer. They may have more to say.
Redis avec tes mots ce que tu as compris.|Say back in your own words what you understood.
Pas de conseil, sauf si on te le demande.|No advice, unless they ask for it.
« Merci de me le dire » suffit souvent.|“Thank you for telling me” is often enough.
Évite « moi aussi, une fois… ». C’est son histoire.|Avoid “me too, once…”. This is their story.
Demande : « Tu veux en dire plus, ou on s’arrête là ? »|Ask: “Do you want to say more, or shall we stop there?”
Évite « ça va passer » et « il y a pire ».|Avoid “it will pass” and “others have it worse”.
Regarde la personne, pas le téléphone.|Look at the person, not at the phone.`);

/* ---------- Jeux en solo ---------- */
const DUOS = N3(
`David=Fronde|David=Sling; Noé=Arche|Noah=Ark; Moïse=Bâton|Moses=Staff; Samson=Cheveux|Samson=Hair; Jonas=Poisson|Jonah=Fish; Daniel=Lions|Daniel=Lions; Judas=30 pièces|Judas=30 coins; Pierre=Coq|Peter=Rooster; Joseph=Tunique|Joseph=Coat; Ève=Serpent|Eve=Serpent`,
`Zachée=Sycomore|Zacchaeus=Sycamore; Salomon=Sagesse|Solomon=Wisdom; Élie=Corbeaux|Elijah=Ravens; Luc=Médecin|Luke=Doctor; Ruth=Boaz|Ruth=Boaz; Esther=Couronne|Esther=Crown; Thomas=Doute|Thomas=Doubt; Abraham=Étoiles|Abraham=Stars; Jacob=Échelle|Jacob=Ladder; Gédéon=Toison|Gideon=Fleece`,
`Lydie=Pourpre|Lydia=Purple; Naaman=Lèpre|Naaman=Leprosy; Jaël=Pieu|Jael=Tent peg; Eutychus=Fenêtre|Eutychus=Window; Balaam=Ânesse|Balaam=Donkey; Absalom=Arbre|Absalom=Tree; Néhémie=Muraille|Nehemiah=Wall; Amos=Tekoa|Amos=Tekoa; Naboth=Vigne|Naboth=Vineyard; Malchus=Oreille|Malchus=Ear`);
const MOMENT = N3(
`Quel mot te touche le plus dans ce verset ?|Which word in this verse touches you most?; De quoi veux-tu dire merci aujourd’hui ?|What do you want to give thanks for today?; Qu’est-ce que tu veux garder pour ta journée ?|What do you want to keep for your day?; À qui ce verset te fait-il penser ?|Who does this verse remind you of?`,
`Qu’est-ce que ce verset dit de ta semaine ?|What does this verse say about your week?; Qu’est-ce que tu aimerais confier maintenant ?|What would you like to entrust now?; Quel petit pas peux-tu faire aujourd’hui ?|What small step can you take today?; À qui pourrais-tu faire du bien avec ce verset ?|Who could you do good to with this verse?`,
`Qu’est-ce que tu as du mal à croire dans ce verset ?|What do you find hard to believe in this verse?; Qu’est-ce que tu n’as pas encore osé dire dans ta prière ?|What have you not yet dared to say in prayer?; Qu’est-ce que tu veux lâcher ?|What do you want to let go of?; Si ce verset était vrai pour toi ce soir, qu’est-ce qui changerait ?|If this verse were true for you tonight, what would change?`);
const solo = (id, nom, pitch, duree, moteur, regles, niv, plus) => JEUX.push(nv(id, nom, pitch, ["solo"], "solo", 1, 1, 0, duree, TEL, RIEN, moteur, regles, niv, plus));
JEUX.push(nv("nousdeux", "Rien que nous deux|Just Us Two", "Des questions pour se retrouver, en couple.|Questions to reconnect as a couple.", ["couple"], "couple", 2, 2, 0, "20–40", "Un téléphone, un coin tranquille|One phone, a quiet spot", RIEN, "cartes",
 ["Tirez une question. L’un répond, l’autre écoute sans couper.|Draw a question. One answers, the other listens without interrupting.", "Puis on inverse, sur la même question.|Then swap, with the same question.", "On peut toujours passer, sans se justifier.|You may always skip, no explanation needed."],
 ["Doux|Gentle", "Sincère|Honest", "Profond|Deep"]));
solo("defi", "Le défi du jour|Daily Challenge", "Dix questions, les mêmes pour tout le monde aujourd’hui.|Ten questions, the same for everyone today.", "5", "defi",
 ["Répondez aux dix questions du jour, seul et sans chercher.|Answer today’s ten questions, alone and without looking them up.", "Partagez votre score : les autres ont eu les mêmes questions.|Share your score: everyone else had the same questions.", "Dix nouvelles questions arrivent demain.|Ten new questions arrive tomorrow."],
 ["Mélangé|Mixed", "Mélangé|Mixed", "Mélangé|Mixed"], {fixe:true});
solo("serie", "Sans faute|Perfect Streak", "Répondre juste, encore et encore. Une erreur, et c’est fini.|Answer right, again and again. One mistake and it is over.", "5–10", "serie",
 ["Chaque bonne réponse allonge votre série.|Each right answer extends your streak.", "À la première erreur, la série s’arrête.|The first mistake ends it.", "Votre record est gardé sur ce téléphone.|Your best is kept on this phone."],
 ["Les grands récits|The great stories", "Personnages et lieux|People and places", "Les détails|The details"]);
solo("apprendre", "Apprendre un verset|Learn a Verse", "Les mots s’effacent peu à peu. À la fin, vous le savez.|The words fade bit by bit. By the end, you know it.", "5–10", "apprendre",
 ["Lisez le verset à voix haute.|Read the verse aloud.", "Cachez quelques mots, puis redites-le en entier. Touchez un trou pour vérifier.|Hide a few words, then say it all again. Tap a gap to check.", "Quand tout est caché et que vous le savez encore, gardez-le.|When everything is hidden and you still know it, keep it."],
 ["Versets très connus|Very well-known verses", "Versets qu’on aime citer|Verses people love to quote", "Pour aller plus loin|To go further"]);
solo("puzzle", "Verset en morceaux|Verse Puzzle", "Remettre le verset dans l’ordre, morceau par morceau.|Put the verse back in order, piece by piece.", "5", "puzzle",
 ["Touchez les morceaux dans le bon ordre.|Tap the pieces in the right order.", "Un mauvais morceau compte comme une erreur, et on continue.|A wrong piece counts as a mistake, and you go on.", "Visez zéro erreur sur cinq versets.|Aim for zero mistakes over five verses."],
 ["Versets très connus|Very well-known verses", "Versets qu’on aime citer|Verses people love to quote", "Pour ceux qui lisent leur Bible|For those who read their Bible"]);
solo("motcache", "Le mot caché|Hidden Word", "Trouver le nom, lettre par lettre, avant que les bougies s’éteignent.|Find the name, letter by letter, before the candles go out.", "5", "motcache",
 ["Touchez une lettre. Si elle est dans le mot, elle apparaît partout.|Tap a letter. If it is in the word, it shows everywhere.", "Sinon, une bougie s’éteint. Vous en avez sept.|If not, a candle goes out. You have seven."],
 ["Noms célèbres|Famous names", "Noms connus|Known names", "Noms rares|Rare names"]);
solo("paires", "Les paires|Matching Pairs", "Retrouver qui va avec quoi, de mémoire.|Match who goes with what, from memory.", "5", "paires",
 ["Retournez deux cartes. David va avec sa fronde, Noé avec son arche.|Turn over two cards. David goes with his sling, Noah with his ark.", "Si elles vont ensemble, elles restent. Sinon, elles se retournent.|If they match, they stay. If not, they flip back.", "Trouvez toutes les paires en peu de coups.|Find every pair in as few moves as you can."],
 ["6 paires faciles|6 easy pairs", "8 paires|8 pairs", "10 paires rares|10 rare pairs"], {trois:true});
solo("motsmeles", "Mots mêlés|Word Search", "Six noms bibliques cachés dans une grille.|Six Bible names hidden in a grid.", "5–10", "motsmeles",
 ["Touchez la première lettre d’un mot, puis la dernière.|Tap the first letter of a word, then the last.", "Les noms se lisent en ligne, en colonne ou en diagonale selon le niveau.|Names run across, down or diagonally, depending on the level."],
 ["Lignes et colonnes|Rows and columns", "Avec des diagonales|With diagonals", "Aussi à l’envers|Backwards too"], {trois:true});
solo("moment", "Un moment à part|A Moment Apart", "Un verset, deux questions et du silence.|A verse, two questions and silence.", "5–15", "moment",
 ["Installez-vous dans un endroit calme, avec un carnet si vous en avez un.|Settle somewhere quiet, with a notebook if you have one.", "Lisez le verset deux fois, lentement.|Read the verse twice, slowly.", "Gardez le silence jusqu’au son, puis répondez pour vous seul.|Keep silent until the sound, then answer just for yourself."],
 ["Une minute de silence|One minute of silence", "Trois minutes|Three minutes", "Cinq minutes|Five minutes"], {trois:true});

/* ---------- Pour qui est chaque jeu ---------- */
const PUBLICS = {solo:"Seul|Solo", couple:"Couple|Couples", amis:"Amis ou connaissances|Friends or acquaintances", groupe:"Groupe de retraite|Retreat group"};
const POUR = {
  couple: "nousdeux quideux adeux", amis: "actionverite", "amis couple": "connais", groupe: "bingo chasse relais binomes vraifaux statues chaise",
  "amis groupe couple": "coeur preferes nioui"
};
JEUX.forEach(j => { const p = Object.keys(POUR).find(k => POUR[k].split(" ").includes(j.id)); j.pour = (j.mode === "solo" ? "solo" : p || "amis groupe").split(" "); });

// Rubriques en plus pour les premiers jeux, puis classement général, du meilleur au moins bon
Object.entries({pharisien:["rire"], manches:["rire"], quiz:["savoir"], versets:["savoir"], blindtest:["creer"], karaoke:["creer"], dessin:["creer"], pate:["creer"], mime:["creer", "rire"], nioui:["rire"], chasse:["savoir"], verites:["rire"], quisuisje:["rire"], temoignages:[], ange:[]}).forEach(([id, c]) => JEUX.find(j => j.id === id).cats.push(...c));
const CLASSEMENT = "pharisien manches interdits blindtest quiz ange emojis versets patate quisuisje dessin verites quiadit bingo chaise preferes minute nioui coeur defi vraifaux culture impro mime proche nousdeux connais actionverite chasse oreille statues bac temoignages ordre adeux quideux relais intrus histoire karaoke binomes pate serie apprendre motcache moment paires puzzle motsmeles".split(" ");
JEUX.sort((a, b) => CLASSEMENT.indexOf(a.id) - CLASSEMENT.indexOf(b.id));
