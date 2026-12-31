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
Combien de temps après sa mort Jésus ressuscite-t-il ?|How long after his death did Jesus rise?|Le troisième jour/Le septième jour/Le dixième jour/Le quarantième jour|On the third day/On the seventh day/On the tenth day/On the fortieth day|1 Corinthiens 15:4|1 Corinthians 15:4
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

/* ---------- Deuxième vague ---------- */
ajoute(QUIZ,
`Quelle femme est changée en statue de sel ?|Who was turned into a pillar of salt?|La femme de Lot/La femme de Noé/Dalila/Rahab|Lot’s wife/Noah’s wife/Delilah/Rahab|Genèse 19:26|Genesis 19:26
Avec quoi Dieu forme-t-il Adam ?|What did God form Adam from?|De la poussière/De l’eau/Du feu/De la lumière|Dust/Water/Fire/Light|Genèse 2:7|Genesis 2:7
À partir de quoi Dieu forme-t-il la femme ?|What did God make the woman from?|Une côte d’Adam/Un arbre/Un rayon de lumière/Une pierre|Adam’s rib/A tree/A ray of light/A stone|Genèse 2:22|Genesis 2:22
Comment s’appelle la tour qui devait toucher le ciel ?|What was the tower meant to reach heaven called?|Babel/Sion/Siloé/David|Babel/Zion/Siloam/David|Genèse 11|Genesis 11
Quel fils Abraham est-il prêt à offrir ?|Which son was Abraham ready to offer?|Isaac/Ismaël/Jacob/Joseph|Isaac/Ishmael/Jacob/Joseph|Genèse 22|Genesis 22
Vers quelle ville Dieu envoie-t-il Jonas ?|To which city did God send Jonah?|Ninive/Jéricho/Babylone/Rome|Nineveh/Jericho/Babylon/Rome|Jonas 1:2|Jonah 1:2
Quel objet de Moïse devient un serpent ?|Which of Moses’ objects became a snake?|Son bâton/Sa ceinture/Sa sandale/Son manteau|His staff/His belt/His sandal/His cloak|Exode 4:3|Exodus 4:3
De quel pays Moïse fait-il sortir Israël ?|Out of which country did Moses lead Israel?|L’Égypte/La Perse/La Syrie/La Grèce|Egypt/Persia/Syria/Greece|Exode 12|Exodus 12
Quel animal en or Israël adore-t-il au désert ?|Which golden animal did Israel worship in the desert?|Un veau/Un lion/Un aigle/Un serpent|A calf/A lion/An eagle/A snake|Exode 32|Exodus 32
Dans la terre promise coulent le lait et…|The promised land flows with milk and…|Le miel/Le vin/L’huile/L’eau|Honey/Wine/Oil/Water|Exode 3:8|Exodus 3:8
Quel ange annonce à Marie la naissance de Jésus ?|Which angel told Mary about Jesus’ birth?|Gabriel/Michel/Raphaël/Uriel|Gabriel/Michael/Raphael/Uriel|Luc 1:26|Luke 1:26
À qui l’ange annonce-t-il la naissance de Jésus dans les champs ?|To whom did the angel announce Jesus’ birth in the fields?|À des bergers/À des soldats/À des pêcheurs/À des prêtres|Shepherds/Soldiers/Fishermen/Priests|Luc 2:8-11|Luke 2:8-11
Qu’est-ce qui guide les mages ?|What guided the wise men?|Une étoile/Une colombe/Un fleuve/Une nuée|A star/A dove/A river/A cloud|Matthieu 2|Matthew 2
Quel roi cherche à tuer l’enfant Jésus ?|Which king tried to kill the child Jesus?|Hérode/Saül/Pharaon/Achab|Herod/Saul/Pharaoh/Ahab|Matthieu 2:13|Matthew 2:13
Dans quelle ville Jésus grandit-il ?|In which town did Jesus grow up?|Nazareth/Bethléem/Damas/Jéricho|Nazareth/Bethlehem/Damascus/Jericho|Luc 2:39-40|Luke 2:39-40
Quel est le métier de Joseph, l’époux de Marie ?|What was the trade of Joseph, Mary’s husband?|Charpentier/Pêcheur/Berger/Potier|Carpenter/Fisherman/Shepherd/Potter|Matthieu 13:55|Matthew 13:55
Qui tente Jésus dans le désert ?|Who tempted Jesus in the desert?|Le diable/Hérode/Judas/Pilate|The devil/Herod/Judas/Pilate|Matthieu 4:1|Matthew 4:1
Combien de paniers restent après le repas des cinq mille ?|How many baskets were left after feeding the five thousand?|12/5/7/2|12/5/7/2|Matthieu 14:20|Matthew 14:20
Quelle prière Jésus enseigne-t-il à ses disciples ?|Which prayer did Jesus teach his disciples?|Le Notre Père/Le Magnificat/Le psaume 23/Le cantique de Moïse|The Lord’s Prayer/The Magnificat/Psalm 23/The song of Moses|Matthieu 6:9|Matthew 6:9
Que fait Jésus pendant la tempête, dans la barque ?|What was Jesus doing in the boat during the storm?|Il dort/Il rame/Il pêche/Il mange|Sleeping/Rowing/Fishing/Eating|Marc 4:38|Mark 4:38
Combien de brebis le berger laisse-t-il pour chercher la perdue ?|How many sheep did the shepherd leave to look for the lost one?|99/12/40/50|99/12/40/50|Luc 15:4|Luke 15:4
Dans la parabole, qui s’arrête pour aider le blessé ?|In the parable, who stopped to help the wounded man?|Un Samaritain/Un prêtre/Un lévite/Un soldat|A Samaritan/A priest/A Levite/A soldier|Luc 10:33|Luke 10:33
Que lave Jésus à ses disciples ?|What did Jesus wash for his disciples?|Les pieds/Les mains/Le visage/Les vêtements|Their feet/Their hands/Their faces/Their clothes|Jean 13:5|John 13:5
Que partage Jésus au dernier repas ?|What did Jesus share at the last supper?|Le pain et la coupe/Le poisson et le miel/Des figues et du lait/De la manne|Bread and the cup/Fish and honey/Figs and milk/Manna|Matthieu 26:26-27|Matthew 26:26-27
Quel animal chante après le reniement de Pierre ?|Which animal was heard after Peter’s denial?|Un coq/Un âne/Une colombe/Un corbeau|A rooster/A donkey/A dove/A raven|Matthieu 26:74|Matthew 26:74
Où Jésus est-il crucifié ?|Where was Jesus crucified?|Golgotha/Sinaï/Gethsémané/Carmel|Golgotha/Sinai/Gethsemane/Carmel|Matthieu 27:33|Matthew 27:33
Que découvrent les femmes en arrivant au tombeau ?|What did the women find on arriving at the tomb?|La pierre est roulée/La porte est murée/Des soldats prient/Le jardin brûle|The stone was rolled away/The door was walled up/Soldiers were praying/The garden was burning|Marc 16:4|Mark 16:4
Combien y a-t-il d’Évangiles dans la Bible ?|How many Gospels are in the Bible?|4/3/7/12|4/3/7/12|Matthieu à Jean|Matthew to John
Quel est le dernier livre de la Bible ?|What is the last book of the Bible?|L’Apocalypse/Malachie/Les Actes/Jude|Revelation/Malachi/Acts/Jude|Apocalypse 22|Revelation 22
Qui écrit la lettre aux Romains ?|Who wrote the letter to the Romans?|Paul/Pierre/Jean/Luc|Paul/Peter/John/Luke|Romains 1:1|Romans 1:1
Qui est vendu par ses propres frères ?|Who was sold by his own brothers?|Joseph/David/Moïse/Samuel|Joseph/David/Moses/Samuel|Genèse 37:28|Genesis 37:28
Que rapporte la colombe à Noé ?|What did the dove bring back to Noah?|Une feuille d’olivier/Un poisson/Une grappe/Une plume|An olive leaf/A fish/A bunch of grapes/A feather|Genèse 8:11|Genesis 8:11
Où Jésus fait-il son premier miracle ?|Where did Jesus do his first miracle?|À Cana/À Jérusalem/À Béthanie/À Jéricho|Cana/Jerusalem/Bethany/Jericho|Jean 2:11|John 2:11
Qui mange des sauterelles et du miel sauvage ?|Who ate locusts and wild honey?|Jean-Baptiste/Samson/Élie/Pierre|John the Baptist/Samson/Elijah/Peter|Matthieu 3:4|Matthew 3:4
Qui frappe un rocher pour donner de l’eau au peuple ?|Who struck a rock to give the people water?|Moïse/Josué/David/Noé|Moses/Joshua/David/Noah|Exode 17:6|Exodus 17:6
« Je vous ferai pêcheurs… » de quoi ?|“I will make you fishers…” of what?|D’hommes/De perles/De brebis/D’étoiles|Men/Pearls/Sheep/Stars|Matthieu 4:19|Matthew 4:19
À quelle petite graine Jésus compare-t-il le royaume ?|To which tiny seed did Jesus compare the kingdom?|La moutarde/Le blé/Le lin/Le raisin|Mustard/Wheat/Flax/Grape|Matthieu 13:31|Matthew 13:31
Quel apôtre est le frère de Pierre ?|Which apostle was Peter’s brother?|André/Philippe/Thomas/Judas|Andrew/Philip/Thomas/Judas|Matthieu 4:18|Matthew 4:18
Selon Jésus, quel est le plus grand commandement ?|According to Jesus, what is the greatest commandment?|Aimer Dieu de tout son cœur/Jeûner chaque semaine/Donner la dîme/Respecter le sabbat|Love God with all your heart/Fast every week/Give the tithe/Keep the Sabbath|Matthieu 22:37-38|Matthew 22:37-38
De quel arbre Adam et Ève cousent-ils les feuilles pour se couvrir ?|Which tree’s leaves did Adam and Eve sew together?|Le figuier/L’olivier/La vigne/Le palmier|The fig tree/The olive tree/The vine/The palm tree|Genèse 3:7|Genesis 3:7`,
`Quel oiseau Noé lâche-t-il en premier ?|Which bird did Noah send out first?|Un corbeau/Une colombe/Un aigle/Une caille|A raven/A dove/An eagle/A quail|Genèse 8:7|Genesis 8:7
Comment s’appellent les fils de Noé ?|What were the names of Noah’s sons?|Sem, Cham et Japhet/Caïn, Abel et Seth/Ruben, Lévi et Juda/Hophni, Phinées et Samuel|Shem, Ham and Japheth/Cain, Abel and Seth/Reuben, Levi and Judah/Hophni, Phinehas and Samuel|Genèse 9:18|Genesis 9:18
Quel neveu accompagne Abraham ?|Which nephew went with Abraham?|Lot/Laban/Ésaü/Nachor|Lot/Laban/Esau/Nahor|Genèse 12:5|Genesis 12:5
Qui est la mère d’Ismaël ?|Who was Ishmael’s mother?|Agar/Sara/Ketura/Léa|Hagar/Sarah/Keturah/Leah|Genèse 16|Genesis 16
Qui est la femme d’Isaac ?|Who was Isaac’s wife?|Rébecca/Rachel/Sara/Séphora|Rebekah/Rachel/Sarah/Zipporah|Genèse 24|Genesis 24
Quel nouveau nom Dieu donne-t-il à Jacob ?|What new name did God give Jacob?|Israël/Abraham/Juda/Éphraïm|Israel/Abraham/Judah/Ephraim|Genèse 32:28|Genesis 32:28
Comment s’appelle le beau-père de Moïse, prêtre de Madian ?|What was the name of Moses’ father-in-law, priest of Midian?|Jéthro/Laban/Éli/Pharaon|Jethro/Laban/Eli/Pharaoh|Exode 3:1|Exodus 3:1
Quelle est la première plaie d’Égypte ?|What was the first plague of Egypt?|L’eau changée en sang/Les grenouilles/La grêle/Les sauterelles|Water turned to blood/Frogs/Hail/Locusts|Exode 7:20|Exodus 7:20
Quelle est la dernière plaie d’Égypte ?|What was the last plague of Egypt?|La mort des premiers-nés/Les ténèbres/La grêle/Les mouches|Death of the firstborn/Darkness/Hail/Flies|Exode 12:29|Exodus 12:29
Avec quoi Samson bat-il mille Philistins ?|What did Samson use to strike down a thousand Philistines?|Une mâchoire d’âne/Une épée/Une fronde/Une torche|A donkey’s jawbone/A sword/A sling/A torch|Juges 15:15|Judges 15:15
À quel peuple Goliath appartient-il ?|To which people did Goliath belong?|Les Philistins/Les Égyptiens/Les Romains/Les Moabites|The Philistines/The Egyptians/The Romans/The Moabites|1 Samuel 17|1 Samuel 17
Quel fils de Saül est l’ami de David ?|Which son of Saul was David’s friend?|Jonathan/Absalom/Abner/Joab|Jonathan/Absalom/Abner/Joab|1 Samuel 18:1|1 Samuel 18:1
Qui était la femme d’Urie ?|Who was Uriah’s wife?|Bath-Schéba/Abigaïl/Mical/Tamar|Bathsheba/Abigail/Michal/Tamar|2 Samuel 11:3|2 Samuel 11:3
Quel roi fait construire le premier temple de Jérusalem ?|Which king had the first temple in Jerusalem built?|Salomon/David/Saül/Josias|Solomon/David/Saul/Josiah|1 Rois 6|1 Kings 6
Quelle reine vient éprouver la sagesse de Salomon ?|Which queen came to test Solomon’s wisdom?|La reine de Saba/Esther/Jézabel/Vasthi|The queen of Sheba/Esther/Jezebel/Vashti|1 Rois 10|1 Kings 10
Quels oiseaux nourrissent Élie ?|Which birds fed Elijah?|Des corbeaux/Des colombes/Des cailles/Des aigles|Ravens/Doves/Quails/Eagles|1 Rois 17:6|1 Kings 17:6
Qui reçoit le manteau d’Élie ?|Who received Elijah’s cloak?|Élisée/Ésaïe/Jonas/Samuel|Elisha/Isaiah/Jonah/Samuel|2 Rois 2:13|2 Kings 2:13
Quel roi fait jeter Daniel aux lions à contrecœur ?|Which king reluctantly had Daniel thrown to the lions?|Darius/Cyrus/Hérode/Saül|Darius/Cyrus/Herod/Saul|Daniel 6|Daniel 6
Qui perd ses biens et ses enfants mais garde la foi ?|Who lost his wealth and children but kept his faith?|Job/Jonas/Lot/Naaman|Job/Jonah/Lot/Naaman|Job 1|Job 1
Quel livre dit « Vanité des vanités » ?|Which book says “Vanity of vanities”?|L’Ecclésiaste/Les Proverbes/Job/Les Psaumes|Ecclesiastes/Proverbs/Job/Psalms|Ecclésiaste 1:2|Ecclesiastes 1:2
Quel psaume commence par « L’Éternel est mon berger » ?|Which psalm begins “The Lord is my shepherd”?|Le 23/Le 1/Le 91/Le 119|23/1/91/119|Psaume 23|Psalm 23
Comment s’appelle la mère de Samuel ?|What was the name of Samuel’s mother?|Anne/Naomi/Peninna/Élisabeth|Hannah/Naomi/Peninnah/Elizabeth|1 Samuel 1:20|1 Samuel 1:20
Dans quel village habitent Marthe, Marie et Lazare ?|In which village did Martha, Mary and Lazarus live?|Béthanie/Emmaüs/Cana/Nazareth|Bethany/Emmaus/Cana/Nazareth|Jean 11:1|John 11:1
Comment s’appelle le frère de Jean, fils de Zébédée ?|What was the name of John’s brother, son of Zebedee?|Jacques/André/Simon/Philippe|James/Andrew/Simon/Philip|Matthieu 4:21|Matthew 4:21
Quel aveugle crie vers Jésus à Jéricho ?|Which blind man cried out to Jesus at Jericho?|Bartimée/Zachée/Malchus/Lazare|Bartimaeus/Zacchaeus/Malchus/Lazarus|Marc 10:46|Mark 10:46
Quel âge a la fille de Jaïrus ?|How old was Jairus’ daughter?|12 ans/7 ans/16 ans/3 ans|12/7/16/3|Marc 5:42|Mark 5:42
Combien de fois Jésus dit-il à Pierre de pardonner ?|How many times did Jesus tell Peter to forgive?|Soixante-dix fois sept fois/Sept fois/Trois fois/Douze fois|Seventy times seven/Seven times/Three times/Twelve times|Matthieu 18:22|Matthew 18:22
Combien de vierges sages y a-t-il dans la parabole ?|How many wise virgins are in the parable?|5/10/7/2|5/10/7/2|Matthieu 25:2|Matthew 25:2
Que fait tuer le père pour le retour du fils prodigue ?|What did the father have killed for the prodigal son’s return?|Le veau gras/Un agneau/Un bouc/Un pigeon|The fattened calf/A lamb/A goat/A pigeon|Luc 15:23|Luke 15:23
Qui parle avec Jésus à la transfiguration ?|Who spoke with Jesus at the transfiguration?|Moïse et Élie/David et Salomon/Abraham et Isaac/Ésaïe et Jérémie|Moses and Elijah/David and Solomon/Abraham and Isaac/Isaiah and Jeremiah|Matthieu 17:3|Matthew 17:3
Selon Jean, qui prend Jésus ressuscité pour le jardinier ?|According to John, who mistook the risen Jesus for the gardener?|Marie de Magdala/Pierre/Thomas/Marthe|Mary Magdalene/Peter/Thomas/Martha|Jean 20:15|John 20:15
Vers quel village marchent deux disciples après la résurrection ?|Toward which village were two disciples walking after the resurrection?|Emmaüs/Béthanie/Cana/Bethphagé|Emmaus/Bethany/Cana/Bethphage|Luc 24:13|Luke 24:13
Qui rend la vue à Saul à Damas ?|Who restored Saul’s sight in Damascus?|Ananias/Pierre/Barnabas/Philippe|Ananias/Peter/Barnabas/Philip|Actes 9:17-18|Acts 9:17-18
Avec qui Paul fait-il son premier voyage missionnaire ?|With whom did Paul make his first missionary journey?|Barnabas/Silas/Luc/Apollos|Barnabas/Silas/Luke/Apollos|Actes 13:2|Acts 13:2
Combien de personnes environ sont ajoutées à la Pentecôte ?|About how many people were added at Pentecost?|3 000/500/120/12 000|3,000/500/120/12,000|Actes 2:41|Acts 2:41
Où les disciples sont-ils d’abord appelés chrétiens ?|Where were the disciples first called Christians?|Antioche/Rome/Corinthe/Jérusalem|Antioch/Rome/Corinth/Jerusalem|Actes 11:26|Acts 11:26
Quel couple ment aux apôtres sur le prix d’un champ ?|Which couple lied to the apostles about the price of a field?|Ananias et Saphira/Aquilas et Priscille/Zacharie et Élisabeth/Boaz et Ruth|Ananias and Sapphira/Aquila and Priscilla/Zechariah and Elizabeth/Boaz and Ruth|Actes 5|Acts 5
Combien d’hommes portent le paralytique jusqu’au toit ?|How many men carried the paralyzed man to the roof?|4/2/6/12|4/2/6/12|Marc 2:3|Mark 2:3
Au puits de quel patriarche Jésus parle-t-il à la Samaritaine ?|At which patriarch’s well did Jesus speak to the Samaritan woman?|Jacob/Abraham/Isaac/Joseph|Jacob/Abraham/Isaac/Joseph|Jean 4:6|John 4:6
À quel âge Jésus parle-t-il avec les docteurs au temple ?|How old was Jesus when he talked with the teachers in the temple?|12 ans/7 ans/18 ans/30 ans|12/7/18/30|Luc 2:42-46|Luke 2:42-46`,
`Comment s’appelle le père d’Abraham ?|What was the name of Abraham’s father?|Térach/Nachor/Haran/Sem|Terah/Nahor/Haran/Shem|Genèse 11:26|Genesis 11:26
Quel roi et sacrificateur bénit Abram ?|Which king and priest blessed Abram?|Melchisédek/Abimélec/Éli/Aaron|Melchizedek/Abimelech/Eli/Aaron|Genèse 14:18-19|Genesis 14:18-19
Quelle est la longueur de l’arche de Noé ?|How long was Noah’s ark?|300 coudées/100 coudées/50 coudées/1 000 coudées|300 cubits/100 cubits/50 cubits/1,000 cubits|Genèse 6:15|Genesis 6:15
Qui est le premier fils de Jacob ?|Who was Jacob’s first son?|Ruben/Juda/Lévi/Joseph|Reuben/Judah/Levi/Joseph|Genèse 29:32|Genesis 29:32
Qui est le plus jeune fils de Jacob ?|Who was Jacob’s youngest son?|Benjamin/Joseph/Gad/Aser|Benjamin/Joseph/Gad/Asher|Genèse 35:18|Genesis 35:18
Comment s’appelle la fille de Léa et de Jacob ?|What was the name of Leah and Jacob’s daughter?|Dina/Tamar/Myriam/Mical|Dinah/Tamar/Miriam/Michal|Genèse 30:21|Genesis 30:21
Qui sont les deux fils de Joseph ?|Who were Joseph’s two sons?|Éphraïm et Manassé/Gerschom et Éliézer/Nadab et Abihu/Hophni et Phinées|Ephraim and Manasseh/Gershom and Eliezer/Nadab and Abihu/Hophni and Phinehas|Genèse 48:1|Genesis 48:1
Quel officier égyptien achète Joseph ?|Which Egyptian officer bought Joseph?|Potiphar/Sisera/Naaman/Haman|Potiphar/Sisera/Naaman/Haman|Genèse 39:1|Genesis 39:1
Quel artisan Dieu choisit-il pour le tabernacle ?|Which craftsman did God choose for the tabernacle?|Betsaleel/Hiram/Caleb/Démétrius|Bezalel/Hiram/Caleb/Demetrius|Exode 31:2|Exodus 31:2
Quels fils d’Aaron offrent un feu étranger ?|Which sons of Aaron offered strange fire?|Nadab et Abihu/Éléazar et Ithamar/Hophni et Phinées/Joël et Abija|Nadab and Abihu/Eleazar and Ithamar/Hophni and Phinehas/Joel and Abijah|Lévitique 10:1|Leviticus 10:1
Quel homme entend parler son ânesse ?|Which man heard his donkey speak?|Balaam/Balak/Samson/Saül|Balaam/Balak/Samson/Saul|Nombres 22:28|Numbers 22:28
Avec Josué, quel espion fait confiance à Dieu ?|Along with Joshua, which spy trusted God?|Caleb/Acan/Hur/Coré|Caleb/Achan/Hur/Korah|Nombres 14:6-9|Numbers 14:6-9
À quel âge Moïse meurt-il ?|How old was Moses when he died?|120 ans/80 ans/175 ans/969 ans|120/80/175/969|Deutéronome 34:7|Deuteronomy 34:7
De quelle montagne Moïse voit-il la terre promise ?|From which mountain did Moses see the promised land?|Le Nebo/Le Carmel/Le Thabor/L’Hermon|Nebo/Carmel/Tabor/Hermon|Deutéronome 34:1|Deuteronomy 34:1
Qui cache du butin de Jéricho dans sa tente ?|Who hid plunder from Jericho in his tent?|Acan/Caleb/Guéhazi/Coré|Achan/Caleb/Gehazi/Korah|Josué 7|Joshua 7
Quel juge fait un vœu qui touche sa fille ?|Which judge made a vow that affected his daughter?|Jephthé/Gédéon/Éhud/Samson|Jephthah/Gideon/Ehud/Samson|Juges 11|Judges 11
Auprès de quel prêtre Samuel grandit-il ?|With which priest did Samuel grow up?|Éli/Aaron/Zadok/Abiathar|Eli/Aaron/Zadok/Abiathar|1 Samuel 3:1|1 Samuel 3:1
Qui est le premier mari d’Abigaïl ?|Who was Abigail’s first husband?|Nabal/Urie/Boaz/Joab|Nabal/Uriah/Boaz/Joab|1 Samuel 25:3|1 Samuel 25:3
Quel prophète reprend David après la mort d’Urie ?|Which prophet confronted David after Uriah’s death?|Nathan/Samuel/Gad/Élie|Nathan/Samuel/Gad/Elijah|2 Samuel 12|2 Samuel 12
Quel fils boiteux de Jonathan mange à la table de David ?|Which lame son of Jonathan ate at David’s table?|Mephiboscheth/Absalom/Siba/Isch-Boscheth|Mephibosheth/Absalom/Ziba/Ish-bosheth|2 Samuel 9|2 Samuel 9
Sous quel fils de Salomon le royaume se divise-t-il ?|Under which son of Solomon did the kingdom split?|Roboam/Jéroboam/Asa/Josaphat|Rehoboam/Jeroboam/Asa/Jehoshaphat|1 Rois 12|1 Kings 12
À qui appartient la vigne que veut Achab ?|Who owned the vineyard Ahab wanted?|Naboth/Nabal/Abdias/Jéhu|Naboth/Nabal/Obadiah/Jehu|1 Rois 21|1 Kings 21
Quel serviteur d’Élisée est frappé de la lèpre de Naaman ?|Which servant of Elisha was struck with Naaman’s leprosy?|Guéhazi/Baruc/Abdias/Siba|Gehazi/Baruch/Obadiah/Ziba|2 Rois 5:27|2 Kings 5:27
Quel roi monte sur le trône à huit ans ?|Which king came to the throne at age eight?|Josias/Ézéchias/Salomon/Achaz|Josiah/Hezekiah/Solomon/Ahaz|2 Rois 22:1|2 Kings 22:1
À quel roi Dieu ajoute-t-il quinze années de vie ?|To which king did God add fifteen years of life?|Ézéchias/Josias/Asa/Manassé|Hezekiah/Josiah/Asa/Manasseh|2 Rois 20:6|2 Kings 20:6
Quel roi de Perse laisse les Juifs rebâtir le temple ?|Which king of Persia let the Jews rebuild the temple?|Cyrus/Nebucadnetsar/Belschatsar/Sanchérib|Cyrus/Nebuchadnezzar/Belshazzar/Sennacherib|Esdras 1|Ezra 1
Vers quelle ville Jonas veut-il fuir ?|To which city did Jonah try to flee?|Tarsis/Ninive/Tyr/Joppé|Tarshish/Nineveh/Tyre/Joppa|Jonas 1:3|Jonah 1:3
Quel prophète est jeté dans une citerne pleine de boue ?|Which prophet was thrown into a muddy cistern?|Jérémie/Ésaïe/Ézéchiel/Amos|Jeremiah/Isaiah/Ezekiel/Amos|Jérémie 38:6|Jeremiah 38:6
Quel prophète était berger à Tekoa ?|Which prophet was a shepherd from Tekoa?|Amos/Osée/Joël/Nahum|Amos/Hosea/Joel/Nahum|Amos 1:1|Amos 1:1
Quel nom babylonien Daniel reçoit-il ?|What Babylonian name was Daniel given?|Beltschatsar/Schadrac/Belschatsar/Abed-Nego|Belteshazzar/Shadrach/Belshazzar/Abednego|Daniel 1:7|Daniel 1:7
Quel homme juste et pieux prend l’enfant Jésus dans ses bras au temple ?|Which righteous and devout man took the child Jesus in his arms at the temple?|Siméon/Zacharie/Nicodème/Gamaliel|Simeon/Zechariah/Nicodemus/Gamaliel|Luc 2:25-28|Luke 2:25-28
Quelle prophétesse âgée est au temple quand Jésus y est présenté ?|Which elderly prophetess was at the temple when Jesus was presented?|Anne/Hulda/Débora/Élisabeth|Anna/Huldah/Deborah/Elizabeth|Luc 2:36|Luke 2:36
Quelle piscine a cinq portiques ?|Which pool had five porches?|Béthesda/Siloé/Gabaon/Hesbon|Bethesda/Siloam/Gibeon/Heshbon|Jean 5:2|John 5:2
Quel disciple Jésus a-t-il vu sous un figuier ?|Which disciple did Jesus see under a fig tree?|Nathanaël/Philippe/André/Thomas|Nathanael/Philip/Andrew/Thomas|Jean 1:48|John 1:48
Quel magicien veut acheter le don de l’Esprit ?|Which magician wanted to buy the gift of the Spirit?|Simon/Élymas/Balaam/Démétrius|Simon/Elymas/Balaam/Demetrius|Actes 8:18|Acts 8:18
Qui explique Ésaïe à l’eunuque éthiopien ?|Who explained Isaiah to the Ethiopian eunuch?|Philippe/Pierre/Étienne/Paul|Philip/Peter/Stephen/Paul|Actes 8:30-35|Acts 8:30-35
Dans quelle ville vénère-t-on la grande Artémis (Diane) ?|In which city was the great Artemis (Diana) worshiped?|Éphèse/Corinthe/Philippes/Antioche|Ephesus/Corinth/Philippi/Antioch|Actes 19:28|Acts 19:28
Quel maître a instruit Paul ?|Which teacher trained Paul?|Gamaliel/Nicodème/Caïphe/Apollos|Gamaliel/Nicodemus/Caiaphas/Apollos|Actes 22:3|Acts 22:3
Dans quelle ville Paul parle-t-il à l’Aréopage ?|In which city did Paul speak at the Areopagus?|Athènes/Rome/Corinthe/Thessalonique|Athens/Rome/Corinth/Thessalonica|Actes 17:22|Acts 17:22
Quelle servante laisse Pierre à la porte tant elle est joyeuse ?|Which servant girl left Peter at the door out of joy?|Rhode/Lydie/Phœbé/Damaris|Rhoda/Lydia/Phoebe/Damaris|Actes 12:13-14|Acts 12:13-14`);

ajoute(PAIRES.bible,
`Joseph/Jésus|Joseph/Jesus; Lion/Ours|Lion/Bear; Pluie/Grêle|Rain/Hail; Feu/Lumière|Fire/Light; Roi/Reine|King/Queen; Ange/Démon|Angel/Demon; Mouton/Âne|Sheep/Donkey; Barque/Filet|Boat/Net; Baleine/Poisson|Whale/Fish; Serpent/Dragon|Snake/Dragon; Armée/Peuple|Army/People; Pierre/Montagne|Stone/Mountain; Naissance/Mariage|Birth/Wedding; Berger/Roi|Shepherd/King; Vigne/Olivier|Vine/Olive tree; Pain/Vin|Bread/Wine`,
`Benjamin/Joseph|Benjamin/Joseph; Caïn/Abel|Cain/Abel; Rébecca/Rachel|Rebekah/Rachel; Lot/Noé|Lot/Noah; Dalila/Jézabel|Delilah/Jezebel; Sodome/Babel|Sodom/Babel; Fournaise/Fosse aux lions|Furnace/Lions’ den; Grenouilles/Sauterelles|Frogs/Locusts; Couronne/Trône|Crown/Throne; Sandale/Manteau|Sandal/Cloak; Lépreux/Aveugle|Leper/Blind man; Pharisien/Publicain|Pharisee/Tax collector; Miracle/Signe|Miracle/Sign; Golgotha/Gethsémané|Golgotha/Gethsemane; Résurrection/Ascension|Resurrection/Ascension; Figue/Datte|Fig/Date`,
`Gédéon/Samson|Gideon/Samson; Amos/Osée|Amos/Hosea; Esdras/Néhémie|Ezra/Nehemiah; Joab/Abner|Joab/Abner; Nathan/Samuel|Nathan/Samuel; Timothée/Tite|Timothy/Titus; Lydie/Priscille|Lydia/Priscilla; Éphèse/Corinthe|Ephesus/Corinth; Malte/Patmos|Malta/Patmos; Sabbat/Jubilé|Sabbath/Jubilee; Circoncision/Baptême|Circumcision/Baptism; Chérubin/Séraphin|Cherub/Seraph; Tabernacle/Temple|Tabernacle/Temple; Dîme/Offrande|Tithe/Offering; Manne/Cailles|Manna/Quails; Psaume/Cantique|Psalm/Song`);
ajoute(PAIRES.eglise,
`Prière/Sommeil|Prayer/Sleep; Église/Maison|Church/House; Bible/Livre|Bible/Book; Chant/Musique|Song/Music; Père/Pasteur|Father/Pastor; Famille/Équipe|Family/Team; Fête/Culte|Party/Service; Fleur/Bougie|Flower/Candle`,
`Orgue/Synthé|Organ/Keyboard; Soprano/Alto|Soprano/Alto; Annonce/Sermon|Announcement/Sermon; Jeunesse/Enfance|Youth/Childhood; Aumône/Offrande|Alms/Offering; Missionnaire/Voyageur|Missionary/Traveler; Croisade/Concert|Crusade/Concert; Foi/Courage|Faith/Courage`,
`Intercession/Louange|Intercession/Praise; Repentance/Regret|Repentance/Regret; Méditation/Silence|Meditation/Silence; Discipline/Obéissance|Discipline/Obedience; Humilité/Timidité|Humility/Shyness; Onction/Bénédiction|Anointing/Blessing; Espérance/Rêve|Hope/Dream; Sagesse/Intelligence|Wisdom/Intelligence`);
ajoute(PAIRES.pays,
`Chien/Chat|Dog/Cat; Plage/Piscine|Beach/Pool; Ballon/Orange|Ball/Orange; Lit/Natte|Bed/Mat; Eau/Jus|Water/Juice; Tomate/Piment|Tomato/Pepper; École/Bureau|School/Office; Robe/Pagne|Dress/Wax print`,
`Omelette/Beignet|Omelet/Puff-puff; Coiffeur/Tailleur|Hairdresser/Tailor; Manioc/Igname|Cassava/Yam; Feu rouge/Embouteillage|Red light/Traffic jam; Goyave/Papaye|Guava/Papaya; Crevette/Crabe|Shrimp/Crab; Tante/Marraine|Aunt/Godmother; Bouteille/Gobelet|Bottle/Cup`,
`Sanga/Kwem|Sanga/Kwem; Ngondo/Nguon|Ngondo/Nguon; Edéa/Kribi|Edéa/Kribi; Wouri/Sanaga|Wouri/Sanaga; Taro/Macabo|Taro/Cocoyam; Raphia/Rotin|Raffia/Rattan; Sahel/Savane|Sahel/Savanna; Proverbe/Conte|Proverb/Folktale`);

ajoute(PERSONNES,
`Salomé et sa danse|Salome and her dance; Le bon Samaritain|The good Samaritan; Le fils prodigue|The prodigal son; La reine de Saba|The queen of Sheba; Le serpent d’Éden|The serpent of Eden; Les bergers de Noël|The Christmas shepherds; Jésus enfant|Jesus as a child; La femme de Noé|Noah’s wife`,
`Agar|Hagar; Lot|Lot; Jéthro|Jethro; Myriam|Miriam; Éli|Eli; Anne|Hannah; Caleb|Caleb; Bartimée|Bartimaeus; Jaïrus|Jairus; Philippe|Philip; André|Andrew; Ananias|Ananias`,
`Nabal|Nabal; Abigaïl|Abigail; Jephthé|Jephthah; Éhud|Ehud; Guéhazi|Gehazi; Siméon|Simeon; Josias|Josiah; Ézéchias|Hezekiah; Naboth|Naboth; Potiphar|Potiphar; Rhode|Rhoda; Apollos|Apollos; Nathanaël|Nathanael; Laban|Laban`);
ajoute(SCENES,
`Dieu crée les étoiles|God creates the stars; Les animaux deux par deux|Animals two by two; Un ange au tombeau|An angel at the tomb; Jésus porte sa croix|Jesus carries his cross; La pêche au filet|Fishing with a net; Un roi sur son trône|A king on his throne; David joue de la harpe|David plays the harp; Moïse et son bâton|Moses and his staff; Le pain et la coupe|The bread and the cup; Le paradis|Paradise; Jésus dort dans la barque|Jesus asleep in the boat; Un chameau dans le désert|A camel in the desert`,
`Joseph vendu par ses frères|Joseph sold by his brothers; Pierre s’enfonce dans l’eau|Peter sinks in the water; Les dix lépreux|The ten lepers; Judas et les trente pièces|Judas and the thirty coins; Jésus chasse les marchands du temple|Jesus drives out the temple merchants; Caïn et Abel|Cain and Abel; Le veau gras|The fattened calf; Marthe au ménage, Marie assise|Martha working, Mary sitting; Les disciples d’Emmaüs|The disciples of Emmaus; La couronne et l’épée de Saül|Saul’s crown and sword; Zacharie devenu muet|Zechariah struck silent; La plaie des sauterelles|The plague of locusts`,
`Éhud le gaucher|Ehud the left-handed; Acan cache son butin|Achan hides his plunder; Jonathan tire des flèches|Jonathan shoots arrows; La cruche d’huile qui ne finit pas|The jar of oil that never runs out; La hache qui flotte|The floating axe head; Absalom pris dans l’arbre|Absalom caught in the tree; Le songe de Nebucadnetsar|Nebuchadnezzar’s dream; La nappe remplie d’animaux|The sheet full of animals; Rhode oublie d’ouvrir|Rhoda forgets to open; Le filet aux 153 poissons|The net with 153 fish; Les quatre cavaliers|The four horsemen; Ruth glane dans le champ|Ruth gleaning in the field`);
ajoute(PAYS,
`Beurre d’arachide|Peanut butter; Mangue|Mango; Pluie sur la tôle|Rain on a tin roof; Coiffure tressée|Braided hair; Cahier d’école|School notebook; Match à la télé|Match on TV; Moustiquaire|Mosquito net; Poulet qui court|Running chicken; Photo de famille|Family photo; Car de voyage|Travel coach`,
`Couscous maïs|Corn fufu; Njama njama|Njama njama; Poisson fumé|Smoked fish; Bouillie du matin|Morning porridge; Gare routière|Bus station; Crédit de téléphone|Phone credit; Vendeur ambulant|Street vendor; Champ de cacao|Cocoa farm; Pirogue|Dugout canoe; Tailleur du quartier|Neighborhood tailor`,
`Sauce jaune|Yellow soup; Ekwang|Ekwang; Nnam owondo|Peanut cake; Wouri|Wouri River; Masque bamoun|Bamoun mask; Chutes d’Ekom|Ekom Falls; Parc de Waza|Waza Park; Case obus|Musgum mud hut; Fantasia du Nord|Northern horse parade; Réunification|Reunification monument`);
ajoute(CHANTS,
`Bella ciao|Bella ciao; Despacito|Despacito; Un, deux, trois, nous irons au bois|Un, deux, trois, nous irons au bois; Au clair de la lune|Au clair de la lune; Hallelujah|Hallelujah; Dieu est bon (God Is So Good)|God Is So Good; He’s Got the Whole World|He’s Got the Whole World; Feliz Navidad|Feliz Navidad; Let It Be|Let It Be`,
`Shout to the Lord|Shout to the Lord; Blessed Be Your Name|Blessed Be Your Name; Here I Am to Worship|Here I Am to Worship; You Raise Me Up|You Raise Me Up; Yahweh Sabaoth|Yahweh Sabaoth; Ave Maria|Ave Maria; Wade in the Water|Wade in the Water; Aïcha|Aïcha; Sawa Sawa|Sawa Sawa; 7 Seconds|7 Seconds`,
`Because He Lives|Because He Lives; The Old Rugged Cross|The Old Rugged Cross; Majesty|Majesty; To God Be the Glory|To God Be the Glory; Be Thou My Vision|Be Thou My Vision; In Christ Alone|In Christ Alone; Ancient of Days|Ancient of Days; Pass Me Not|Pass Me Not; Rock of Ages|Rock of Ages; Come Thou Fount|Come Thou Fount`);
ajoute(CELEBRES,
`Usain Bolt|Usain Bolt; Beyoncé|Beyoncé; Cristiano Ronaldo|Cristiano Ronaldo; Michael Jackson|Michael Jackson`,
`Didier Drogba|Didier Drogba; Kofi Annan|Kofi Annan; Serena Williams|Serena Williams; Rosa Parks|Rosa Parks`,
`Wole Soyinka|Wole Soyinka; Cesária Évora|Cesária Évora; Thomas Sankara|Thomas Sankara; Mahalia Jackson|Mahalia Jackson`);
NIOUI.push(...T(`Tu as déjà oublié un anniversaire ?|Have you ever forgotten a birthday?
Celui de qui ?|Whose?
Il t’a pardonné ?|Did they forgive you?
Tu sais nager ?|Can you swim?
Même en mer ?|Even in the sea?
Tu as déjà pleuré devant un dessin animé ?|Have you ever cried at a cartoon?
C’était le Roi lion ?|Was it The Lion King?
Tu bois du café ?|Do you drink coffee?
Chaque matin ?|Every morning?
Tu tiens toujours tes promesses ?|Do you always keep your promises?
Toujours, toujours ?|Always, always?
Tu as déjà mangé du savon ?|Have you ever eaten soap?
Tu me trouves sympathique ?|Do you find me nice?
Tu dis ça pour me faire plaisir ?|Are you saying that to please me?
Tu as un frère ou une sœur ?|Do you have a brother or sister?
Plus beau que toi ?|Better looking than you?
Tu sais siffler ?|Can you whistle?
Vas-y, on écoute ?|Go on, we are listening?
Tu as rangé ton lit ce matin ?|Did you make your bed this morning?
Quelqu’un a vérifié ?|Did anyone check?
Tu as déjà parlé tout seul ?|Have you ever talked to yourself?
Et tu t’es répondu ?|And did you answer?
Tu as peur dans le noir ?|Are you afraid of the dark?
Tu aimes les surprises ?|Do you like surprises?
Tu veux en avoir une maintenant ?|Would you like one now?
Tu as faim ?|Are you hungry?
Tu pourrais manger du piment cru ?|Could you eat raw hot pepper?
Tu l’as déjà fait ?|Have you done it before?
Tu connais le nom de tout le monde ici ?|Do you know everyone’s name here?
Même le mien ?|Even mine?
Tu as déjà ri pendant une prière ?|Have you ever laughed during a prayer?
Le pasteur t’a vu ?|Did the pastor see you?
Tu as un verset préféré ?|Do you have a favorite verse?
C’est Jean 11:35 ?|Is it John 11:35?
Tu lis vraiment les conditions d’utilisation ?|Do you really read the terms of use?
Tu as bientôt fini ?|Are you nearly done?
Tu penses à un mot interdit, là ?|Are you thinking of a forbidden word right now?
Tu réfléchis trop, non ?|You are thinking too much, aren’t you?
Tu veux arrêter ?|Do you want to stop?
On continue, alors ?|Shall we go on, then?`));
