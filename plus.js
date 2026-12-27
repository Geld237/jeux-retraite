"use strict";
// Contenu supplémentaire, ajouté aux listes de contenu.js. Même format, trois niveaux.
const ajoute = (liste, ...niveaux) => niveaux.forEach((n, i) => liste[i].push(...T(n)));

ajoute(PERSONNES,
`Joseph et ses frères|Joseph and his brothers; Abel|Abel; Isaac|Isaac; Jean|John; Matthieu|Matthew; Luc|Luke; Marc|Mark; Les rois mages|The wise men; L’ange Gabriel|The angel Gabriel; Jacques|James`,
`Rachel|Rachel; Léa|Leah; Rébecca|Rebekah; Saül|Saul; Jonathan|Jonathan; Pilate|Pilate; Barabbas|Barabbas; Étienne|Stephen; Marie-Madeleine|Mary Magdalene; Élisabeth|Elizabeth; Bathschéba|Bathsheba; Ismaël|Ishmael`,
`Haman|Haman; Onésime|Onesimus; Osée|Hosea; Jaël|Jael; Caïphe|Caiaphas; Corneille|Cornelius; Tabitha|Tabitha; Malchus|Malchus; Mephiboscheth|Mephibosheth; Priscille|Priscilla; Silas|Silas; Joseph d’Arimathée|Joseph of Arimathea`);

ajoute(CELEBRES,
`Vincent Aboubakar|Vincent Aboubakar; Pelé|Pelé; Lionel Messi|Lionel Messi; Barack Obama|Barack Obama`,
`Patrick Mboma|Patrick Mboma; Pascal Siakam|Pascal Siakam; Petit-Pays|Petit-Pays; Youssou N’Dour|Youssou N’Dour`,
`Charlotte Dipanda|Charlotte Dipanda; Lapiro de Mbanga|Lapiro de Mbanga; Imbolo Mbue|Imbolo Mbue; Achille Mbembe|Achille Mbembe`);

ajoute(SCENES,
`Samson renverse les colonnes|Samson pulls down the pillars; L’arc-en-ciel après le déluge|The rainbow after the flood; Jésus et les enfants|Jesus and the children; L’étoile de Bethléem|The star of Bethlehem; La couronne d’épines|The crown of thorns; Moïse bébé dans la corbeille|Baby Moses in the basket; L’entrée à Jérusalem sur un ânon|Entering Jerusalem on a donkey; Le coq de Pierre|Peter’s rooster; Joseph et sa tunique|Joseph and his coat; Prier à genoux|Praying on your knees`,
`Jésus tenté au désert|Jesus tempted in the desert; La femme au puits|The woman at the well; Le paralytique descendu par le toit|The man lowered through the roof; Le semeur|The sower; Les langues de feu|The tongues of fire; La maison sur le roc|The house on the rock; Lazare sort du tombeau|Lazarus comes out of the tomb; Les tables de pierre brisées|The broken stone tablets; La plaie des grenouilles|The plague of frogs; La pauvre veuve et ses deux pièces|The poor widow and her two coins`,
`La paille et la poutre|The speck and the plank; Élie nourri par les corbeaux|Elijah fed by ravens; Naaman se baigne sept fois|Naaman bathes seven times; Jacob lutte avec l’ange|Jacob wrestles with the angel; Le serpent d’airain|The bronze serpent; Josué arrête le soleil|Joshua stops the sun; Les murs rebâtis par Néhémie|Nehemiah rebuilds the walls; Le figuier desséché|The withered fig tree; Pierre libéré de prison par un ange|Peter freed from prison by an angel; Paul et la vipère|Paul and the viper`);

ajoute(PAYS,
`Riz sauce arachide|Rice and peanut sauce; Football|Football; Téléphone déchargé|Dead phone battery; Pagne|Wax print cloth; Saison des pluies|Rainy season; Taxi plein|Full taxi; Poisson braisé|Grilled fish; Grand-mère|Grandmother`,
`Kongossa|Gossip; Gari|Garri; Tapioca|Tapioca; Benskin|Motorbike taxi rider; Safou|African plum; Kribi|Kribi; Village|Village; Deuil|Funeral gathering`,
`Sanga|Sanga; Okok|Okok; Kati kati|Kati kati; Foumban|Foumban; Lac Nyos|Lake Nyos; Pic de Rhumsiki|Rhumsiki Peak; Nkui|Nkui; Bamiléké|Bamileke`);

ajoute(CHANTS,
`Mon beau sapin|O Christmas Tree; Jésus m’aime, je le sais|Jesus Loves Me; Petit Papa Noël|Petit Papa Noël; Waka Waka|Waka Waka; Sur le pont d’Avignon|Sur le pont d’Avignon; We Wish You a Merry Christmas|We Wish You a Merry Christmas; Alouette|Alouette; La Marseillaise|La Marseillaise`,
`Lean on Me|Lean on Me; Go Down Moses|Go Down Moses; Joy to the World|Joy to the World; Magic in the Air|Magic in the Air; What a Beautiful Name|What a Beautiful Name; Stand By Me|Stand By Me; Adeste Fideles|O Come, All Ye Faithful; Redemption Song|Redemption Song`,
`It Is Well With My Soul|It Is Well With My Soul; Blessed Assurance|Blessed Assurance; Plus près de toi, mon Dieu|Nearer, My God, to Thee; Imela|Imela; Sweet Mother|Sweet Mother; Malaika|Malaika; Great Is Thy Faithfulness|Great Is Thy Faithfulness; Hymne national du Cameroun|National anthem of Cameroon`);

ajoute(PAIRES.bible,
`Adam/Noé|Adam/Noah; Marie/Ève|Mary/Eve; Étoile/Lune|Star/Moon; Bâton/Épée|Staff/Sword; Âne/Chameau|Donkey/Camel; Poisson/Pain|Fish/Bread; Mer/Fleuve|Sea/River; Ciel/Paradis|Sky/Paradise; Jardin/Champ|Garden/Field; Pomme/Raisin|Apple/Grape; Crèche/Étable|Manger/Stable; Serviteur/Soldat|Servant/Soldier`,
`Sara/Rachel|Sarah/Rachel; Isaac/Ismaël|Isaac/Ishmael; Saül/David|Saul/David; Miel/Lait|Honey/Milk; Or/Encens|Gold/Incense; Aigle/Corbeau|Eagle/Raven; Puits/Source|Well/Spring; Tente/Maison|Tent/House; Semeur/Moissonneur|Sower/Reaper; Roc/Sable|Rock/Sand; Égypte/Babylone|Egypt/Babylon; Tombeau/Grotte|Tomb/Cave`,
`Pilate/Hérode|Pilate/Herod; Naaman/Lazare|Naaman/Lazarus; Débora/Esther|Deborah/Esther; Parabole/Proverbe|Parable/Proverb; Disciple/Apôtre|Disciple/Apostle; Ézéchiel/Ésaïe|Ezekiel/Isaiah; Scribe/Prêtre|Scribe/Priest; Myrrhe/Encens|Myrrh/Incense; Sinaï/Carmel|Sinai/Carmel; Alliance/Promesse|Covenant/Promise; Cana/Capernaüm|Cana/Capernaum; Rahab/Dalila|Rahab/Delilah`);
ajoute(PAIRES.eglise,
`Pasteur/Professeur|Pastor/Teacher; Chant/Danse|Song/Dance; Croix/Cœur|Cross/Heart; Cloche/Tambour|Bell/Drum; Mariage/Anniversaire|Wedding/Birthday; Robe/Costume|Dress/Suit`,
`Chaire/Micro|Pulpit/Microphone; Retraite/Vacances|Retreat/Vacation; Quête/Dîme|Collection/Tithe; Accueil/Protocole|Welcome team/Ushers; Répétition/Concert|Rehearsal/Concert; Prophétie/Rêve|Prophecy/Dream`,
`Sainte Cène/Repas|Communion/Meal; Paix/Joie|Peace/Joy; Confession/Témoignage|Confession/Testimony; Louange/Adoration|Praise/Worship; Conversion/Baptême|Conversion/Baptism; Évangile/Épître|Gospel/Epistle`);
ajoute(PAIRES.pays,
`Lion/Panthère|Lion/Panther; Mère/Grand-mère|Mother/Grandmother; Village/Ville|Village/City; Poulet/Poisson|Chicken/Fish; Maïs/Arachide|Corn/Peanut; Bus/Train|Bus/Train`,
`Dot/Mariage|Bride price/Wedding; Safou/Avocat|African plum/Avocado; Gari/Tapioca|Garri/Tapioca; Call-box/Boutique|Call box/Shop; Kribi/Douala|Kribi/Douala; Deuil/Baptême|Funeral/Baptism`,
`Okok/Eru|Okok/Eru; Nkui/Achu|Nkui/Achu; Foumban/Bafoussam|Foumban/Bafoussam; Koki/Pistache|Koki/Egusi pudding; Mvet/Balafon|Mvet/Balafon; Chefferie/Palais|Chiefdom/Palace`);

ajoute(QUIZ,
`Qui sont les deux premiers fils d’Adam et Ève ?|Who were the first two sons of Adam and Eve?|Caïn et Abel/Jacob et Ésaü/Moïse et Aaron/Isaac et Ismaël|Cain and Abel/Jacob and Esau/Moses and Aaron/Isaac and Ishmael|Genèse 4|Genesis 4
Quel signe Dieu place-t-il dans le ciel après le déluge ?|What sign did God set in the sky after the flood?|L’arc-en-ciel/Une étoile/Un éclair/Une colombe|The rainbow/A star/A lightning bolt/A dove|Genèse 9:13|Genesis 9:13
Avec quelle arme David abat-il Goliath ?|With which weapon did David bring down Goliath?|Une fronde/Un arc/Une lance/Un filet|A sling/A bow/A spear/A net|1 Samuel 17:49|1 Samuel 17:49
Quel animal parle à Ève dans le jardin ?|Which animal spoke to Eve in the garden?|Le serpent/Le lion/L’âne/Le corbeau|The serpent/The lion/The donkey/The raven|Genèse 3|Genesis 3
Combien y a-t-il de tribus d’Israël ?|How many tribes of Israel were there?|12/10/7/40|12/10/7/40|Genèse 49:28|Genesis 49:28
Quel était le métier de Pierre ?|What was Peter’s job?|Pêcheur/Berger/Médecin/Charpentier|Fisherman/Shepherd/Doctor/Carpenter|Matthieu 4:18|Matthew 4:18
Où Marie couche-t-elle Jésus à sa naissance ?|Where did Mary lay Jesus when he was born?|Dans une crèche/Dans une barque/Dans une corbeille/Dans le temple|In a manger/In a boat/In a basket/In the temple|Luc 2:7|Luke 2:7
Sur quel animal Jésus entre-t-il à Jérusalem ?|On which animal did Jesus enter Jerusalem?|Un ânon/Un cheval/Un chameau/Un bœuf|A donkey/A horse/A camel/An ox|Jean 12:14|John 12:14
Combien de jours Jésus jeûne-t-il au désert ?|For how many days did Jesus fast in the desert?|40/3/7/12|40/3/7/12|Matthieu 4:2|Matthew 4:2
Sous quelle forme l’Esprit descend-il au baptême de Jésus ?|In what form did the Spirit descend at Jesus’ baptism?|Une colombe/Un nuage/Une flamme/Un aigle|A dove/A cloud/A flame/An eagle|Matthieu 3:16|Matthew 3:16
De quoi est faite la couronne posée sur la tête de Jésus ?|What was the crown placed on Jesus’ head made of?|D’épines/D’or/De laurier/De roseaux|Thorns/Gold/Laurel/Reeds|Jean 19:2|John 19:2
Quel jour Jésus ressuscite-t-il ?|On which day did Jesus rise?|Le troisième/Le premier/Le septième/Le quarantième|The third/The first/The seventh/The fortieth|1 Corinthiens 15:4|1 Corinthians 15:4
Quel cadeau Jacob fait-il à Joseph ?|What gift did Jacob give Joseph?|Une tunique/Un anneau/Un troupeau/Une épée|A coat/A ring/A flock/A sword|Genèse 37:3|Genesis 37:3
Quel disciple marche sur l’eau vers Jésus ?|Which disciple walked on water toward Jesus?|Pierre/Jean/Judas/Thomas|Peter/John/Judas/Thomas|Matthieu 14:29|Matthew 14:29
Quel titre porte le roi d’Égypte face à Moïse ?|What title did the king of Egypt who faced Moses have?|Pharaon/César/Tétrarque/Gouverneur|Pharaoh/Caesar/Tetrarch/Governor|Exode 5|Exodus 5
Qu’offrent les mages à Jésus ?|What did the wise men offer Jesus?|Or, encens et myrrhe/Pain, vin et huile/Lait et miel/Argent et bronze|Gold, frankincense and myrrh/Bread, wine and oil/Milk and honey/Silver and bronze|Matthieu 2:11|Matthew 2:11
Combien de pièces d’argent Judas reçoit-il ?|How many pieces of silver did Judas receive?|30/12/40/100|30/12/40/100|Matthieu 26:15|Matthew 26:15
Quel jour l’Esprit descend-il sur les apôtres ?|On which day did the Spirit come upon the apostles?|La Pentecôte/La Pâque/Le sabbat/La fête des tentes|Pentecost/Passover/The Sabbath/The feast of tents|Actes 2|Acts 2
Qui est l’époux de Marie, mère de Jésus ?|Who was the husband of Mary, mother of Jesus?|Joseph/Zacharie/Siméon/Alphée|Joseph/Zechariah/Simeon/Alphaeus|Matthieu 1|Matthew 1
Dans quel jardin vivent Adam et Ève ?|In which garden did Adam and Eve live?|Éden/Gethsémané/Canaan/Carmel|Eden/Gethsemane/Canaan/Carmel|Genèse 2:15|Genesis 2:15`,
`Combien de plaies frappent l’Égypte ?|How many plagues struck Egypt?|10/7/12/3|10/7/12/3|Exode 7 à 12|Exodus 7 to 12
Sur les montagnes de quel pays l’arche de Noé s’arrête-t-elle ?|On the mountains of which land did Noah’s ark come to rest?|Ararat/Sinaï/Moab/Liban|Ararat/Sinai/Moab/Lebanon|Genèse 8:4|Genesis 8:4
Quel fils Sara donne-t-elle à Abraham ?|Which son did Sarah give Abraham?|Isaac/Ismaël/Jacob/Lot|Isaac/Ishmael/Jacob/Lot|Genèse 21:3|Genesis 21:3
Qui explique les rêves de Pharaon ?|Who explained Pharaoh’s dreams?|Joseph/Daniel/Moïse/Aaron|Joseph/Daniel/Moses/Aaron|Genèse 41|Genesis 41
Dans quoi la mère de Moïse le cache-t-elle sur le fleuve ?|What did Moses’ mother hide him in on the river?|Une corbeille/Une jarre/Une barque/Un filet|A basket/A jar/A boat/A net|Exode 2:3|Exodus 2:3
Quelle femme livre Samson aux Philistins ?|Which woman handed Samson over to the Philistines?|Dalila/Jézabel/Rahab/Mical|Delilah/Jezebel/Rahab/Michal|Juges 16|Judges 16
Quel prophète défie les prophètes de Baal au Carmel ?|Which prophet challenged the prophets of Baal on Carmel?|Élie/Élisée/Ésaïe/Jonas|Elijah/Elisha/Isaiah/Jonah|1 Rois 18|1 Kings 18
Combien d’années Israël erre-t-il dans le désert ?|How many years did Israel wander in the desert?|40/12/70/7|40/12/70/7|Nombres 14:33|Numbers 14:33
Que demande Salomon à Dieu ?|What did Solomon ask God for?|La sagesse/La richesse/Une longue vie/La victoire|Wisdom/Wealth/Long life/Victory|1 Rois 3:9|1 Kings 3:9
Qui cache les espions d’Israël à Jéricho ?|Who hid the Israelite spies in Jericho?|Rahab/Ruth/Débora/Dalila|Rahab/Ruth/Deborah/Delilah|Josué 2|Joshua 2
Quel gouverneur romain juge Jésus ?|Which Roman governor judged Jesus?|Pilate/Félix/Festus/Auguste|Pilate/Felix/Festus/Augustus|Matthieu 27|Matthew 27
Quel prisonnier la foule fait-elle libérer à la place de Jésus ?|Which prisoner did the crowd have freed instead of Jesus?|Barabbas/Barnabas/Simon/Malchus|Barabbas/Barnabas/Simon/Malchus|Matthieu 27|Matthew 27
Quel disciple veut voir la marque des clous pour croire ?|Which disciple wanted to see the nail marks to believe?|Thomas/Philippe/André/Matthieu|Thomas/Philip/Andrew/Matthew|Jean 20:25|John 20:25
Qui est lapidé en priant pour ses bourreaux ?|Who was stoned while praying for his killers?|Étienne/Jacques/Paul/Silas|Stephen/James/Paul/Silas|Actes 7|Acts 7
Comment s’appellent les sœurs de Lazare ?|What were the names of Lazarus’ sisters?|Marthe et Marie/Rachel et Léa/Anne et Élisabeth/Ruth et Orpa|Martha and Mary/Rachel and Leah/Anna and Elizabeth/Ruth and Orpah|Jean 11|John 11
Où Jésus prie-t-il juste avant son arrestation ?|Where did Jesus pray just before his arrest?|À Gethsémané/À Bethléem/Au temple/À Cana|Gethsemane/Bethlehem/The temple/Cana|Matthieu 26:36|Matthew 26:36
Pendant combien de jours Jésus ressuscité se montre-t-il aux apôtres ?|For how many days did the risen Jesus appear to the apostles?|40/3/7/50|40/3/7/50|Actes 1:3|Acts 1:3
Sur dix lépreux guéris, combien reviennent remercier ?|Of ten healed lepers, how many came back to give thanks?|1/2/5/9|1/2/5/9|Luc 17|Luke 17
Quels animaux le fils prodigue garde-t-il ?|Which animals did the prodigal son look after?|Des porcs/Des chèvres/Des brebis/Des chameaux|Pigs/Goats/Sheep/Camels|Luc 15:15|Luke 15:15
Qui chante en prison avec Paul à Philippes ?|Who sang in prison with Paul in Philippi?|Silas/Timothée/Barnabas/Luc|Silas/Timothy/Barnabas/Luke|Actes 16:25|Acts 16:25`,
`Qui a élevé Esther ?|Who raised Esther?|Mardochée/Haman/Esdras/Néhémie|Mordecai/Haman/Ezra/Nehemiah|Esther 2:7|Esther 2:7
Qui complote contre les Juifs dans le livre d’Esther ?|Who plotted against the Jews in the book of Esther?|Haman/Assuérus/Mardochée/Sanballat|Haman/Ahasuerus/Mordecai/Sanballat|Esther 3|Esther 3
Qui survit dans la fournaise ardente ?|Who survived the fiery furnace?|Schadrac, Méschac et Abed-Nego/Daniel, Osée et Joël/Pierre, Jacques et Jean/Sem, Cham et Japhet|Shadrach, Meshach and Abednego/Daniel, Hosea and Joel/Peter, James and John/Shem, Ham and Japheth|Daniel 3|Daniel 3
En combien de jours Néhémie termine-t-il la muraille ?|In how many days did Nehemiah finish the wall?|52/7/40/120|52/7/40/120|Néhémie 6:15|Nehemiah 6:15
Quelle est la charge de Néhémie auprès du roi ?|What was Nehemiah’s role with the king?|Échanson/Scribe/Général/Musicien|Cupbearer/Scribe/General/Musician|Néhémie 1:11|Nehemiah 1:11
Quelle femme tue Sisera avec un pieu ?|Which woman killed Sisera with a tent peg?|Jaël/Débora/Judith/Athalie|Jael/Deborah/Judith/Athaliah|Juges 4:21|Judges 4:21
Comment s’appelle le père du roi Saül ?|What was the name of King Saul’s father?|Kis/Jessé/Ner/Elkana|Kish/Jesse/Ner/Elkanah|1 Samuel 9:1-2|1 Samuel 9:1-2
Quel fils de David reste suspendu à un arbre ?|Which son of David was caught hanging in a tree?|Absalom/Amnon/Adonija/Salomon|Absalom/Amnon/Adonijah/Solomon|2 Samuel 18:9|2 Samuel 18:9
Quel prophète épouse Gomer ?|Which prophet married Gomer?|Osée/Amos/Joël/Michée|Hosea/Amos/Joel/Micah|Osée 1:3|Hosea 1:3
Quel prophète voit une vallée d’ossements ?|Which prophet saw a valley of dry bones?|Ézéchiel/Jérémie/Daniel/Zacharie|Ezekiel/Jeremiah/Daniel/Zechariah|Ézéchiel 37|Ezekiel 37
Pour quel esclave Paul écrit-il à Philémon ?|For which slave did Paul write to Philemon?|Onésime/Épaphras/Tychique/Archippe|Onesimus/Epaphras/Tychicus/Archippus|Philémon 10|Philemon 10
Comment s’appelle la grand-mère de Timothée ?|What was the name of Timothy’s grandmother?|Loïs/Eunice/Lydie/Phœbé|Lois/Eunice/Lydia/Phoebe|2 Timothée 1:5|2 Timothy 1:5
Quelle femme Pierre ressuscite-t-il à Joppé ?|Which woman did Peter raise from the dead in Joppa?|Tabitha/Lydie/Saphira/Rhode|Tabitha/Lydia/Sapphira/Rhoda|Actes 9:36-41|Acts 9:36-41
Quel centurion de Césarée accueille Pierre ?|Which centurion of Caesarea welcomed Peter?|Corneille/Julius/Lysias/Publius|Cornelius/Julius/Lysias/Publius|Actes 10|Acts 10
Quel pharisien vient voir Jésus de nuit ?|Which Pharisee came to see Jesus at night?|Nicodème/Gamaliel/Caïphe/Simon|Nicodemus/Gamaliel/Caiaphas/Simon|Jean 3|John 3
Qui offre son tombeau pour Jésus ?|Who gave his tomb for Jesus?|Joseph d’Arimathée/Simon de Cyrène/Lazare/Zachée|Joseph of Arimathea/Simon of Cyrene/Lazarus/Zacchaeus|Matthieu 27:57-60|Matthew 27:57-60
À quel serviteur Pierre coupe-t-il l’oreille ?|Which servant’s ear did Peter cut off?|Malchus/Barabbas/Alexandre/Rufus|Malchus/Barabbas/Alexander/Rufus|Jean 18:10|John 18:10
À combien d’Églises d’Asie l’Apocalypse s’adresse-t-elle ?|To how many churches in Asia is Revelation addressed?|7/3/10/12|7/3/10/12|Apocalypse 1:4|Revelation 1:4
Qui est le souverain sacrificateur au procès de Jésus ?|Who was the high priest at Jesus’ trial?|Caïphe/Gamaliel/Éli/Zadok|Caiaphas/Gamaliel/Eli/Zadok|Matthieu 26:57|Matthew 26:57
Qui est la femme du roi Achab ?|Who was King Ahab’s wife?|Jézabel/Athalie/Vasthi/Hérodias|Jezebel/Athaliah/Vashti/Herodias|1 Rois 16:31|1 Kings 16:31`);

NIOUI.push(...T(`Tu as déjà menti à ta mère ?|Have you ever lied to your mother?
Elle le sait ?|Does she know?
Tu aimes te lever tôt ?|Do you like getting up early?
Tu as pris une douche ce matin ?|Did you shower this morning?
Tu es stressé, là ?|Are you stressed right now?
On dirait que si, non ?|It looks like it, doesn’t it?
Tu connais Jean 3:16 par cœur ?|Do you know John 3:16 by heart?
Tu peux le réciter ?|Can you recite it?
Tu as déjà raté un avion ou un bus ?|Have you ever missed a plane or a bus?
C’était ta faute ?|Was it your fault?
Tu parles camfranglais ?|Do you speak Camfranglais?
Tu as déjà fait semblant de connaître un chant ?|Have you ever pretended to know a song?
Ici, cette semaine ?|Here, this week?
Tu partages ton dessert ?|Do you share your dessert?
Avec moi aussi ?|With me too?
Tu as une phobie ?|Do you have a phobia?
Tu as déjà gagné quelque chose ?|Have you ever won anything?
Tu crois que tu vas gagner maintenant ?|Do you think you will win now?
Tu veux un verre d’eau ?|Would you like a glass of water?
C’est ton dernier mot ?|Is that your final answer?`));

ajoute(VERITES,
`Un surnom|A nickname; Une collection|A collection; Un sport raté|A sport you failed at; La musique|Music`,
`Une langue|A language; Une blessure|An injury; Un voisin|A neighbor; Une chose perdue|Something you lost`,
`Une rencontre qui a compté|A meeting that mattered; Un rêve d’enfant|A childhood dream; Un risque que tu as pris|A risk you took; Une promesse|A promise`);
ajoute(COEUR,
`Quelle photo de nous préfères-tu ?|Which photo of us is your favorite?; Quel est le plus beau cadeau que je t’ai fait ?|What is the best gift I have given you?; Quelle odeur te rappelle nos débuts ?|What smell reminds you of our early days?; Quel surnom te plaît ?|Which nickname do you like?; Qu’est-ce que je fais mieux que toi ?|What do I do better than you?`,
`Comment sais-tu que je suis fatigué ?|How can you tell I am tired?; Qu’est-ce qui nous vole du temps ensemble ?|What steals our time together?; Quand as-tu été fier de moi ?|When have you been proud of me?; Comment pourrions-nous prier plus souvent à deux ?|How could we pray together more often?; Que veux-tu qu’on fasse différemment en famille ?|What would you like us to do differently as a family?`,
`Quelle parole de moi t’a blessé, même sans que je le sache ?|Which words of mine hurt you, even without my knowing?; Qu’est-ce que notre histoire t’a appris sur Dieu ?|What has our story taught you about God?; De quoi as-tu besoin pour te sentir en sécurité avec moi ?|What do you need to feel safe with me?; Quelle étape t’impressionne pour nous ?|Which step ahead feels daunting for us?; Qu’est-ce que tu veux que je n’oublie jamais ?|What do you want me never to forget?`);
ajoute(QUIDEUX,
`Qui finit son assiette en premier ?|Who finishes their plate first?; Qui s’endort devant la télé ?|Who falls asleep in front of the TV?; Qui choisit le film ?|Who picks the movie?; Qui a toujours froid ?|Who is always cold?; Qui répond le plus vite aux messages ?|Who replies to messages faster?`,
`Qui parle aux inconnus ?|Who talks to strangers?; Qui n’avoue jamais s’être perdu ?|Who never admits being lost?; Qui range le mieux ?|Who tidies better?; Qui gagne les débats ?|Who wins arguments?; Qui prépare les valises en avance ?|Who packs early?`,
`Qui a le plus besoin de calme ?|Who needs quiet more?; Qui dit « je t’aime » le plus souvent ?|Who says “I love you” more often?; Qui garde ses soucis pour soi ?|Who keeps worries to themselves?; Qui voit le bon côté des choses ?|Who sees the bright side?; Qui prend le plus soin de l’autre famille ?|Who takes more care of the other’s family?`);
ajoute(CONNAIS,
`Mon fruit préféré ?|My favorite fruit?; Ce que je fais en me levant ?|The first thing I do when I get up?; Mon film préféré ?|My favorite movie?; Ce que je ne mange jamais ?|What I never eat?; Mon heure de coucher ?|My bedtime?`,
`Mon surnom d’enfance ?|My childhood nickname?; Le métier que je voulais faire petit ?|The job I wanted as a child?; Mon chant préféré à l’église ?|My favorite church song?; L’objet que je ne prêterais jamais ?|The object I would never lend?; Ma plus grosse bêtise ?|My biggest mischief?`,
`Ce qui me fait pleurer ?|What makes me cry?; La parole qui m’a le plus encouragé ?|The words that encouraged me most?; Ce que je n’ose pas demander ?|What I do not dare ask for?; Mon personnage biblique préféré ?|My favorite Bible character?; Ce que je veux transmettre ?|What I want to pass on?`);
ajoute(TEMOIGNAGES,
`Un repas partagé que tu n’oublies pas|A shared meal you will not forget; Une aide reçue au bon moment|Help that came at the right time; Une chose simple qui te rend heureux|A simple thing that makes you happy; Un lieu où tu pries bien|A place where you pray well`,
`Un conseil qui t’a guidé|Advice that guided you; Un service qui t’a changé|An act of service that changed you; Ta première Bible|Your first Bible; Une amitié née dans la foi|A friendship born in faith`,
`Un échec devenu utile|A failure that became useful; Une attente trop longue|A wait that felt too long; Une séparation|A separation; Une paix reçue sans explication|A peace you could not explain`);
ajoute(MISSIONS,
`L’appeler par son prénom toute la journée|Call them by name all day; Lui laisser passer son tour dans la file|Let them go ahead in line; Lui demander son chant préféré|Ask for their favorite song; Lui souhaiter une bonne nuit|Wish them good night`,
`Partager une photo prise de lui ou d’elle|Share a photo you took of them; Lui faire goûter quelque chose|Have them taste something; Apprendre un mot de sa langue maternelle|Learn a word in their mother tongue; L’aider à ranger|Help them tidy up`,
`Lui apprendre quelque chose que tu sais faire|Teach them something you can do; Demander à trois personnes de prier pour lui ou elle|Ask three people to pray for them; Lui dessiner un portrait souriant|Draw them a smiling portrait; Lui raconter une histoire qui l’encourage|Tell them a story that encourages them`);
ajoute(CHASSE,
`Matthieu 11:28. Viens t’y reposer si tu es fatigué.=Un canapé ou un fauteuil|Matthew 11:28. Come and rest here if you are tired.=A sofa or armchair
Ésaïe 1:18. Je rends les taches blanches comme neige.=Le lave-linge ou la lessive|Isaiah 1:18. I make stains white as snow.=The washing machine or detergent
Exode 16:31. Le goût de la manne me ressemblait un peu.=Le miel ou le sucre|Exodus 16:31. Manna tasted a little like me.=The honey or sugar`,
`Genèse 8:9. La colombe n’a trouvé aucun lieu pour poser le sien.=Un repose-pied ou un paillasson|Genesis 8:9. The dove found no place to rest hers.=A footrest or doormat
1 Rois 17:12. La veuve n’en avait plus qu’un peu, dans une cruche.=La bouteille d’huile|1 Kings 17:12. The widow had only a little left, in a jar.=The bottle of oil
Matthieu 7:24. Le sage a bâti sur lui.=Un gros rocher ou le bas d’un mur|Matthew 7:24. The wise man built on it.=A large rock or the foot of a wall`,
`Ecclésiaste 3:1. Il y en a un pour chaque chose, et je te le montre.=Une horloge|Ecclesiastes 3:1. There is one for everything, and I show it to you.=A clock
Proverbes 6:6. Va voir la plus petite travailleuse.=Une fourmilière ou le bord du jardin|Proverbs 6:6. Go and see the smallest worker.=An anthill or the edge of the garden
Psaume 150:3-5. Loue Dieu avec ce que tu trouves ici.=Un instrument de musique|Psalm 150:3-5. Praise God with what you find here.=A musical instrument`);
ajoute(RELAIS,
`Passer une balle au-dessus puis entre les jambes|Pass a ball overhead, then between the legs; Enfiler une chemise, courir, la passer au suivant|Put on a shirt, run, pass it on; Pousser une balle avec un bâton|Push a ball with a stick`,
`Remplir une bouteille avec une éponge|Fill a bottle with a sponge; Porter un livre sur la tête|Carry a book on your head; Faire tomber des gobelets avec une balle|Knock down cups with a ball`,
`Construire la plus haute tour de gobelets, un par coureur|Build the tallest cup tower, one cup per runner; Se ranger par date de naissance sans parler, puis courir|Line up by birthday without speaking, then run; Transmettre un verset de bouche à oreille avant de courir|Whisper a verse down the line before running`);
