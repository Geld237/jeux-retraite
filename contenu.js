"use strict";
// TOUT LE CONTENU EST ICI. Format : français|anglais, un élément par « ; » ou par ligne.
// Chaque liste a trois niveaux : [facile, moyen, difficile].
const T = s => s.trim().split(/\s*[;\n]\s*/).filter(Boolean);
const N3 = (a, b, c) => [T(a), T(b), T(c)];

const PERSONNES = N3(
`Moïse|Moses; David|David; Noé|Noah; Adam|Adam; Ève|Eve; Marie|Mary; Joseph|Joseph; Pierre|Peter; Paul|Paul; Judas|Judas; Samson|Samson; Goliath|Goliath; Jonas|Jonah; Daniel|Daniel; Abraham|Abraham; Salomon|Solomon; Jean-Baptiste|John the Baptist; Caïn|Cain`,
`Esther|Esther; Ruth|Ruth; Sara|Sarah; Jacob|Jacob; Ésaü|Esau; Josué|Joshua; Gédéon|Gideon; Élie|Elijah; Lazare|Lazarus; Zachée|Zacchaeus; Marthe|Martha; Thomas|Thomas; Hérode|Herod; Pharaon|Pharaoh; Job|Job; Samuel|Samuel; Aaron|Aaron; Dalila|Delilah`,
`Débora|Deborah; Naaman|Naaman; Mardochée|Mordecai; Lydie|Lydia; Barnabas|Barnabas; Nicodème|Nicodemus; Balaam|Balaam; Rahab|Rahab; Absalom|Absalom; Néhémie|Nehemiah; Eutychus|Eutychus; Métuschélah|Methuselah; Boaz|Boaz; Séphora|Zipporah; Timothée|Timothy; Ézéchiel|Ezekiel; Jézabel|Jezebel; Melchisédek|Melchizedek`);

const CELEBRES = N3(
`Samuel Eto’o|Samuel Eto’o; Roger Milla|Roger Milla; Manu Dibango|Manu Dibango; Kylian Mbappé|Kylian Mbappé; Nelson Mandela|Nelson Mandela; Francis Ngannou|Francis Ngannou`,
`Yannick Noah|Yannick Noah; Joel Embiid|Joel Embiid; Richard Bona|Richard Bona; Rigobert Song|Rigobert Song; Martin Luther King|Martin Luther King; Miriam Makeba|Miriam Makeba`,
`Thomas Nkono|Thomas Nkono; Mongo Beti|Mongo Beti; Françoise Mbango|Françoise Mbango; Ferdinand Oyono|Ferdinand Oyono; Desmond Tutu|Desmond Tutu; Ruben Um Nyobè|Ruben Um Nyobè`);

const SCENES = N3(
`L’arche de Noé|Noah’s ark; David contre Goliath|David and Goliath; La crèche|The manger; Le serpent et la pomme|The serpent and the fruit; La mer Rouge s’ouvre|The parting of the Red Sea; Marcher sur l’eau|Walking on water; La fosse aux lions|The lions’ den; Un ange|An angel; La croix|The cross; La colombe|The dove; Le grand poisson de Jonas|Jonah’s big fish; Les rois mages|The wise men; Le berger|The shepherd; Le baptême|Baptism; La dernière Cène|The Last Supper; Le tombeau vide|The empty tomb`,
`La tour de Babel|The tower of Babel; Le buisson ardent|The burning bush; Les murs de Jéricho|The walls of Jericho; Le bon Samaritain|The good Samaritan; Le fils prodigue|The prodigal son; Zachée dans l’arbre|Zacchaeus in the tree; La brebis perdue|The lost sheep; Les noces de Cana|The wedding at Cana; La tempête apaisée|Calming the storm; Le veau d’or|The golden calf; La pêche miraculeuse|The miraculous catch of fish; Le lavement des pieds|Washing the disciples’ feet; La manne|Manna; La multiplication des pains|Feeding the five thousand; Les dix commandements|The Ten Commandments; Samson et ses cheveux|Samson and his hair`,
`L’échelle de Jacob|Jacob’s ladder; L’ânesse de Balaam|Balaam’s donkey; La femme de Lot|Lot’s wife; La fournaise ardente|The fiery furnace; Le char de feu d’Élie|Elijah’s chariot of fire; La vallée des ossements|The valley of dry bones; Le jugement de Salomon|The judgment of Solomon; Les dix vierges|The ten virgins; Paul dans le panier|Paul in the basket; Le naufrage de Paul|Paul’s shipwreck; Eutychus à la fenêtre|Eutychus at the window; La main qui écrit sur le mur|The writing on the wall; Le chameau et l’aiguille|The camel and the needle; Les sept vaches maigres|The seven thin cows; La toison de Gédéon|Gideon’s fleece; L’armure de Dieu|The armor of God`);

const PAYS = N3(
`Ndolé|Ndolé; Beignets haricots|Puff-puff and beans; Plantain|Plantain; Moto-taxi|Motorbike taxi; Lions Indomptables|Indomitable Lions; Mont Cameroun|Mount Cameroon; Poulet DG|Poulet DG; Soya|Soya; Piment|Hot pepper; Chorale|Choir; Marché|Market; Embouteillage à Douala|Douala traffic jam; Mariage|Wedding; Coupure de courant|Power cut`,
`Makossa|Makossa; Bikutsi|Bikutsi; Eru|Eru; Koki|Koki; Bâton de manioc|Cassava stick; Tontine|Savings club; Kabba|Kabba; Call-box|Call box; Folléré|Hibiscus juice; Chutes de la Lobé|Lobé Falls; Veillée de prière|Prayer night; Pasteur|Pastor; Tam-tam|Drum; Dot|Bride price`,
`Ndop|Ndop cloth; Toghu|Toghu; Njangi|Njangi; Ngondo|Ngondo; Mbongo tchobi|Mbongo tchobi; Bafoussam|Bafoussam; Balafon|Balafon; Achu et sauce jaune|Achu and yellow soup; Chefferie|Chiefdom; Mvet|Mvet; Assiko|Assiko; Camfranglais|Camfranglais; Kondrè|Kondrè; Harmattan|Harmattan`);

const CHANTS = N3(
`Oh Happy Day|Oh Happy Day; Amazing Grace|Amazing Grace; Douce nuit|Silent Night; Kumbaya|Kumbaya; When the Saints Go Marching In|When the Saints Go Marching In; Zangaléwa|Zangaléwa; Joyeux anniversaire|Happy Birthday; Jerusalema|Jerusalema; Way Maker|Way Maker; Vive le vent|Jingle Bells; Frère Jacques|Frère Jacques; This Little Light of Mine|This Little Light of Mine`,
`Soul Makossa|Soul Makossa; À toi la gloire|Thine Be the Glory; Les anges dans nos campagnes|Angels We Have Heard on High; African Typic Collection|African Typic Collection; Calée (Daphné)|Calée (Daphné); Goodness of God|Goodness of God; Pata Pata|Pata Pata; Alléluia de Haendel|Handel’s Hallelujah; Swing Low, Sweet Chariot|Swing Low, Sweet Chariot; Premier Gaou|Premier Gaou; 10,000 Reasons|10,000 Reasons; Minuit, chrétiens|O Holy Night`,
`Amio|Amio; Total Praise|Total Praise; Excess Love|Excess Love; Quel ami fidèle et tendre|What a Friend We Have in Jesus; C’est la vie (Henri Dikongué)|C’est la vie (Henri Dikongué); Oceans|Oceans; Hein Père (Stanley Enow)|Hein Père (Stanley Enow); Dieu tout-puissant|How Great Thou Art; Yéké Yéké|Yéké Yéké; We Are the World|We Are the World; Siyahamba|Siyahamba; Il est né, le divin enfant|He Is Born, the Holy Child`);

// Le Pharisien : mot1/mot2 en français | mot1/mot2 en anglais
const PAIRES = {
bible: N3(
`Moïse/Abraham|Moses/Abraham; David/Salomon|David/Solomon; Pierre/Paul|Peter/Paul; Adam/Ève|Adam/Eve; Samson/Goliath|Samson/Goliath; Noé/Jonas|Noah/Jonah; Manne/Pain|Manna/Bread; Bethléem/Nazareth|Bethlehem/Nazareth; Berger/Pêcheur|Shepherd/Fisherman; Ange/Colombe|Angel/Dove; Désert/Montagne|Desert/Mountain; Fronde/Épée|Sling/Sword; Croix/Tombeau|Cross/Tomb; Lion/Serpent|Lion/Serpent; Arche/Barque|Ark/Boat; Roi/Prophète|King/Prophet`,
`Marie/Marthe|Mary/Martha; Joseph/Daniel|Joseph/Daniel; Caïn/Judas|Cain/Judas; Esther/Ruth|Esther/Ruth; Jacob/Ésaü|Jacob/Esau; Pharaon/Hérode|Pharaoh/Herod; Jérusalem/Jéricho|Jerusalem/Jericho; Mer Rouge/Jourdain|Red Sea/Jordan; Déluge/Tempête|Flood/Storm; Brebis/Chèvre|Sheep/Goat; Sel/Lumière|Salt/Light; Vigne/Figuier|Vine/Fig tree; Jardin d’Éden/Terre promise|Garden of Eden/Promised Land; Moïse/Aaron|Moses/Aaron; Goliath/Pharaon|Goliath/Pharaoh; Thomas/Pierre|Thomas/Peter; Bethléem/Jérusalem|Bethlehem/Jerusalem`,
`Élie/Élisée|Elijah/Elisha; Sara/Élisabeth|Sarah/Elizabeth; Gédéon/Josué|Gideon/Joshua; Luc/Marc|Luke/Mark; Rachel/Léa|Rachel/Leah; Job/Lazare|Job/Lazarus; Zachée/Matthieu|Zacchaeus/Matthew; Temple/Synagogue|Temple/Synagogue; Buisson ardent/Colonne de feu|Burning bush/Pillar of fire; Tour de Babel/Murs de Jéricho|Tower of Babel/Walls of Jericho; Huile/Vin|Oil/Wine; Harpe/Trompette|Harp/Trumpet; Samuel/Élie|Samuel/Elijah; Naomi/Ruth|Naomi/Ruth; Silas/Barnabas|Silas/Barnabas; Ninive/Babylone|Nineveh/Babylon`),
eglise: N3(
`Chorale/Fanfare|Choir/Brass band; Baptême/Mariage|Baptism/Wedding; Noël/Pâques|Christmas/Easter; Guitare/Piano|Guitar/Piano; Bougie/Lampe|Candle/Lamp; Offrande/Cadeau|Offering/Gift; Bible/Cantiques|Bible/Hymnal; Église/École|Church/School; Tambour/Guitare|Drum/Guitar; Banc/Chaise|Bench/Chair`,
`Pasteur/Prêtre|Pastor/Priest; Prière/Louange|Prayer/Praise; Sermon/Témoignage|Sermon/Testimony; Micro/Haut-parleur|Microphone/Speaker; Amen/Alléluia|Amen/Hallelujah; Choriste/Musicien|Singer/Musician; Ancien/Diacre|Elder/Deacon; Dimanche/Samedi|Sunday/Saturday; Miracle/Guérison|Miracle/Healing; École du dimanche/Catéchisme|Sunday school/Catechism`,
`Gospel/Cantique|Gospel/Hymn; Jeûne/Retraite|Fasting/Retreat; Psaume/Proverbe|Psalm/Proverb; Veillée/Culte|Vigil/Service; Foi/Espérance|Faith/Hope; Grâce/Pardon|Grace/Forgiveness; Bénédiction/Prière|Blessing/Prayer; Évangéliste/Missionnaire|Evangelist/Missionary; Verset/Chapitre|Verse/Chapter; Vocation/Mission|Calling/Mission`),
pays: N3(
`Beignet/Gâteau|Puff-puff/Cake; Douala/Yaoundé|Douala/Yaoundé; Plantain/Banane|Plantain/Banana; Taxi/Moto-taxi|Taxi/Motorbike taxi; Samuel Eto’o/Roger Milla|Samuel Eto’o/Roger Milla; Soya/Poisson braisé|Soya/Grilled fish; Marché/Boutique|Market/Shop; Football/Handball|Football/Handball; Riz/Couscous|Rice/Couscous; Pluie/Soleil|Rain/Sun`,
`Makossa/Bikutsi|Makossa/Bikutsi; Ndolé/Eru|Ndolé/Eru; Poulet DG/Poulet braisé|Poulet DG/Grilled chicken; Kribi/Limbé|Kribi/Limbe; Kabba/Pagne|Kabba/Wax print; Piment/Gingembre|Hot pepper/Ginger; Bafoussam/Bamenda|Bafoussam/Bamenda; Tontine/Réunion|Savings club/Meeting; Avocat/Mangue|Avocado/Mango; Beignets/Bouillie|Puff-puff/Porridge`,
`Bâton de manioc/Miondo|Cassava stick/Miondo; Achu/Koki|Achu/Koki; Folléré/Jus de gingembre|Hibiscus juice/Ginger juice; Ndop/Toghu|Ndop/Toghu; Mont Cameroun/Mont Sinaï|Mount Cameroon/Mount Sinai; Tontine/Banque|Savings club/Bank; Njama njama/Ndolé|Njama njama/Ndolé; Balafon/Tam-tam|Balafon/Drum; Garoua/Maroua|Garoua/Maroua; Assiko/Bikutsi|Assiko/Bikutsi`)
};

// Quiz : question fr | question en | bonne/fausse/fausse/fausse | idem en anglais | référence
const QUIZ = N3(
`Qui a construit l’arche ?|Who built the ark?|Noé/Moïse/Abraham/Josué|Noah/Moses/Abraham/Joshua|Genèse 6|Genesis 6
Qui a vaincu Goliath ?|Who defeated Goliath?|David/Samson/Saül/Gédéon|David/Samson/Saul/Gideon|1 Samuel 17|1 Samuel 17
Quel jour Dieu se repose-t-il après la création ?|On which day did God rest after creation?|Le septième/Le premier/Le troisième/Le dixième|The seventh/The first/The third/The tenth|Genèse 2:2|Genesis 2:2
Dans quelle ville Jésus est-il né ?|In which town was Jesus born?|Bethléem/Nazareth/Jérusalem/Jéricho|Bethlehem/Nazareth/Jerusalem/Jericho|Matthieu 2:1|Matthew 2:1
Qui a passé trois jours dans un grand poisson ?|Who spent three days inside a big fish?|Jonas/Pierre/Job/Élie|Jonah/Peter/Job/Elijah|Jonas 1:17 (ou 2:1)|Jonah 1:17
Qui a été jeté dans la fosse aux lions ?|Who was thrown into the lions’ den?|Daniel/Joseph/Samson/Jérémie|Daniel/Joseph/Samson/Jeremiah|Daniel 6|Daniel 6
Combien d’apôtres Jésus a-t-il choisis ?|How many apostles did Jesus choose?|12/7/10/40|12/7/10/40|Luc 6:13|Luke 6:13
Quelle mer s’est ouverte devant Moïse ?|Which sea parted before Moses?|La mer Rouge/La mer Morte/La mer de Galilée/La Méditerranée|The Red Sea/The Dead Sea/The Sea of Galilee/The Mediterranean|Exode 14|Exodus 14
Qui a renié Jésus trois fois ?|Who denied Jesus three times?|Pierre/Jean/Thomas/André|Peter/John/Thomas/Andrew|Luc 22|Luke 22
Qui est la mère de Jésus ?|Who is the mother of Jesus?|Marie/Marthe/Élisabeth/Anne|Mary/Martha/Elizabeth/Anna|Luc 1|Luke 1
Qui est le premier homme ?|Who was the first man?|Adam/Abel/Noé/Abraham|Adam/Abel/Noah/Abraham|Genèse 2|Genesis 2
À Cana, Jésus change l’eau en…|At Cana, Jesus turned water into…|Vin/Huile/Lait/Miel|Wine/Oil/Milk/Honey|Jean 2|John 2
Qui a trahi Jésus ?|Who betrayed Jesus?|Judas/Pilate/Hérode/Barabbas|Judas/Pilate/Herod/Barabbas|Matthieu 26|Matthew 26
Que mange Israël dans le désert ?|What did Israel eat in the desert?|La manne/Du maïs/Du riz/Des figues|Manna/Corn/Rice/Figs|Exode 16|Exodus 16
D’où Dieu parle-t-il à Moïse ?|From where did God speak to Moses?|Un buisson en feu/Une grotte/Un puits/Une barque|A burning bush/A cave/A well/A boat|Exode 3|Exodus 3
Que coupe-t-on à Samson pour lui ôter sa force ?|What was cut off Samson to take away his strength?|Ses cheveux/Sa ceinture/Son manteau/Ses sandales|His hair/His belt/His cloak/His sandals|Juges 16|Judges 16
Qui a baptisé Jésus ?|Who baptized Jesus?|Jean-Baptiste/Pierre/Paul/Zacharie|John the Baptist/Peter/Paul/Zechariah|Matthieu 3|Matthew 3
Combien de commandements Moïse reçoit-il sur les tables de pierre ?|How many commandments were on Moses’ stone tablets?|10/7/12/40|10/7/12/40|Exode 34:28|Exodus 34:28
Dans quel fleuve Jésus est-il baptisé ?|In which river was Jesus baptized?|Le Jourdain/Le Nil/L’Euphrate/Le Tigre|The Jordan/The Nile/The Euphrates/The Tigris|Marc 1:9|Mark 1:9
Quel est le premier livre de la Bible ?|What is the first book of the Bible?|La Genèse/L’Exode/Matthieu/Les Psaumes|Genesis/Exodus/Matthew/Psalms|Genèse 1|Genesis 1`,
`Comment s’appelle le frère de Moïse ?|What was the name of Moses’ brother?|Aaron/Josué/Caleb/Benjamin|Aaron/Joshua/Caleb/Benjamin|Exode 4:14|Exodus 4:14
Qui est le père de Salomon ?|Who was Solomon’s father?|David/Saül/Samuel/Jessé|David/Saul/Samuel/Jesse|2 Samuel 12:24|2 Samuel 12:24
Pendant combien de jours et de nuits la pluie du déluge tombe-t-elle ?|For how many days and nights did the flood rain fall?|40/7/12/100|40/7/12/100|Genèse 7:12|Genesis 7:12
Comment s’appelle la femme d’Abraham, mère d’Isaac ?|What was the name of Abraham’s wife, mother of Isaac?|Sara/Rébecca/Rachel/Léa|Sarah/Rebekah/Rachel/Leah|Genèse 21|Genesis 21
Quel est le métier de Luc ?|What was Luke’s profession?|Médecin/Pêcheur/Charpentier/Berger|Doctor/Fisherman/Carpenter/Shepherd|Colossiens 4:14|Colossians 4:14
Dans quel arbre Zachée grimpe-t-il ?|Which tree did Zacchaeus climb?|Un sycomore/Un olivier/Un cèdre/Un palmier|A sycamore/An olive tree/A cedar/A palm tree|Luc 19:4|Luke 19:4
Quelle ville voit ses murs s’écrouler au son des trompettes ?|Which city’s walls fell at the sound of trumpets?|Jéricho/Ninive/Babylone/Damas|Jericho/Nineveh/Babylon/Damascus|Josué 6|Joshua 6
Qui succède à Moïse ?|Who succeeded Moses?|Josué/Aaron/Gédéon/Samuel|Joshua/Aaron/Gideon/Samuel|Josué 1|Joshua 1
Qui vend son droit d’aînesse contre un plat ?|Who sold his birthright for a meal?|Ésaü/Jacob/Ruben/Ismaël|Esau/Jacob/Reuben/Ishmael|Genèse 25|Genesis 25
Combien de frères Joseph, fils de Jacob, a-t-il ?|How many brothers did Joseph, son of Jacob, have?|11/7/10/3|11/7/10/3|Genèse 35:22-26|Genesis 35:22-26
Vers quelle ville va Saul quand Jésus l’arrête ?|To which city was Saul traveling when Jesus stopped him?|Damas/Rome/Antioche/Éphèse|Damascus/Rome/Antioch/Ephesus|Actes 9|Acts 9
Quel ami Jésus fait-il sortir du tombeau ?|Which friend did Jesus call out of the tomb?|Lazare/Nicodème/Zachée/Étienne|Lazarus/Nicodemus/Zacchaeus/Stephen|Jean 11|John 11
Quelle reine sauve le peuple juif en Perse ?|Which queen saved the Jewish people in Persia?|Esther/Jézabel/Vasthi/La reine de Saba|Esther/Jezebel/Vashti/The queen of Sheba|Esther 7|Esther 7
Comment s’appelle la belle-mère de Ruth ?|What was the name of Ruth’s mother-in-law?|Naomi/Orpa/Anne/Rahab|Naomi/Orpah/Hannah/Rahab|Ruth 1|Ruth 1
Qui est le premier roi d’Israël oint par Samuel ?|Who was the first king of Israel anointed by Samuel?|Saül/David/Salomon/Roboam|Saul/David/Solomon/Rehoboam|1 Samuel 10|1 Samuel 10
Sur quelle montagne Moïse reçoit-il la Loi ?|On which mountain did Moses receive the Law?|Le Sinaï/Le Carmel/L’Ararat/Le mont des Oliviers|Sinai/Carmel/Ararat/The Mount of Olives|Exode 19|Exodus 19
Avec quoi Jésus nourrit-il cinq mille hommes ?|What did Jesus use to feed five thousand men?|5 pains et 2 poissons/7 pains et 3 poissons/2 pains et 5 poissons/12 pains|5 loaves and 2 fish/7 loaves and 3 fish/2 loaves and 5 fish/12 loaves|Matthieu 14|Matthew 14
Qui réclame la tête de Jean-Baptiste ?|Who asked for the head of John the Baptist?|La fille d’Hérodiade/La femme de Pilate/Jézabel/Dalila|Herodias’ daughter/Pilate’s wife/Jezebel/Delilah|Marc 6|Mark 6
Que faisait Matthieu avant de suivre Jésus ?|What did Matthew do before following Jesus?|Collecteur d’impôts/Pêcheur/Soldat/Berger|Tax collector/Fisherman/Soldier/Shepherd|Matthieu 9:9|Matthew 9:9
Quel prophète monte au ciel dans un tourbillon ?|Which prophet was taken to heaven in a whirlwind?|Élie/Élisée/Ésaïe/Jérémie|Elijah/Elisha/Isaiah/Jeremiah|2 Rois 2|2 Kings 2`,
`Qui a vécu 969 ans ?|Who lived 969 years?|Métuschélah/Noé/Adam/Hénoc|Methuselah/Noah/Adam/Enoch|Genèse 5:27|Genesis 5:27
Comment s’appelle le père de Jean-Baptiste ?|What was the name of John the Baptist’s father?|Zacharie/Siméon/Joseph/Alphée|Zechariah/Simeon/Joseph/Alphaeus|Luc 1|Luke 1
Quel juge d’Israël est gaucher ?|Which judge of Israel was left-handed?|Éhud/Gédéon/Jephté/Samson|Ehud/Gideon/Jephthah/Samson|Juges 3:15|Judges 3:15
Qui prend la place de Judas parmi les douze ?|Who took Judas’ place among the twelve?|Matthias/Barnabas/Silas/Étienne|Matthias/Barnabas/Silas/Stephen|Actes 1:26|Acts 1:26
Sur quelle île Paul fait-il naufrage ?|On which island was Paul shipwrecked?|Malte/Chypre/Crète/Patmos|Malta/Cyprus/Crete/Patmos|Actes 28:1|Acts 28:1
Combien d’hommes Gédéon garde-t-il pour combattre ?|How many men did Gideon keep to fight?|300/1 000/70/12|300/1,000/70/12|Juges 7|Judges 7
Quel roi voit une main écrire sur le mur ?|Which king saw a hand writing on the wall?|Belschatsar/Nebucadnetsar/Cyrus/Achab|Belshazzar/Nebuchadnezzar/Cyrus/Ahab|Daniel 5|Daniel 5
Quelle femme est juge en Israël ?|Which woman was a judge in Israel?|Débora/Jaël/Anne/Hulda|Deborah/Jael/Hannah/Huldah|Juges 4|Judges 4
Qui s’endort pendant un discours de Paul et tombe de la fenêtre ?|Who fell asleep while Paul was speaking and fell from the window?|Eutychus/Tite/Onésime/Démas|Eutychus/Titus/Onesimus/Demas|Actes 20:9|Acts 20:9
Quelle marchande de pourpre accueille Paul à Philippes ?|Which seller of purple cloth hosted Paul in Philippi?|Lydie/Phœbé/Priscille/Dorcas|Lydia/Phoebe/Priscilla/Dorcas|Actes 16:14|Acts 16:14
De quelle ville vient la famille d’Abraham ?|Which city did Abraham’s family come from?|Ur/Sodome/Ninive/Tyr|Ur/Sodom/Nineveh/Tyre|Genèse 11:31|Genesis 11:31
Comment s’appelle le père de Samuel ?|What was the name of Samuel’s father?|Elkana/Éli/Jessé/Kis|Elkanah/Eli/Jesse/Kish|1 Samuel 1|1 Samuel 1
Quel général syrien est guéri de la lèpre ?|Which Syrian commander was healed of leprosy?|Naaman/Sisera/Holopherne/Abner|Naaman/Sisera/Holofernes/Abner|2 Rois 5|2 Kings 5
Combien d’années David règne-t-il en tout ?|How many years did David reign in total?|40/20/33/50|40/20/33/50|2 Samuel 5:4|2 Samuel 5:4
Sur quelle île Jean reçoit-il l’Apocalypse ?|On which island did John receive the Revelation?|Patmos/Malte/Crète/Chypre|Patmos/Malta/Crete/Cyprus|Apocalypse 1:9|Revelation 1:9
Qui est forcé de porter la croix de Jésus ?|Who was forced to carry Jesus’ cross?|Simon de Cyrène/Joseph d’Arimathée/Nicodème/Barabbas|Simon of Cyrene/Joseph of Arimathea/Nicodemus/Barabbas|Marc 15:21|Mark 15:21
Comment s’appelle la femme de Moïse, fille de Jéthro ?|What was the name of Moses’ wife, daughter of Jethro?|Séphora/Myriam/Abigaïl/Dina|Zipporah/Miriam/Abigail/Dinah|Exode 2:21|Exodus 2:21
Qui Ruth épouse-t-elle à Bethléem ?|Whom did Ruth marry in Bethlehem?|Boaz/Obed/Élimélec/Jessé|Boaz/Obed/Elimelech/Jesse|Ruth 4:13|Ruth 4:13
Quel couple fabrique des tentes avec Paul ?|Which couple made tents with Paul?|Aquilas et Priscille/Ananias et Saphira/Zacharie et Élisabeth/Félix et Drusille|Aquila and Priscilla/Ananias and Sapphira/Zechariah and Elizabeth/Felix and Drusilla|Actes 18:2-3|Acts 18:2-3
Combien de fils Jessé présente-t-il à Samuel avant David ?|How many sons did Jesse present to Samuel before David?|7/3/5/11|7/3/5/11|1 Samuel 16:10|1 Samuel 16:10`);

const NIOUI = T(`Tu es bien assis ?|Are you sitting comfortably?
Tu as compris les règles ?|Did you understand the rules?
Tu t’appelles bien comme ça ?|Is that really your name?
Tu as mangé aujourd’hui ?|Have you eaten today?
Tu es sûr ?|Are you sure?
Tu aimes le ndolé ?|Do you like ndolé?
Plus que le poulet DG ?|More than poulet DG?
Tu ronfles la nuit ?|Do you snore at night?
Qui te l’a dit ?|Who told you?
Tu chantes sous la douche ?|Do you sing in the shower?
Et tu chantes juste ?|And do you sing in tune?
Tu es déjà arrivé en retard au culte ?|Have you ever been late for church?
Tu t’es déjà endormi pendant un sermon ?|Have you ever fallen asleep during a sermon?
Devant le pasteur ?|In front of the pastor?
Tu sais danser le bikutsi ?|Can you dance bikutsi?
Tu nous montres ?|Will you show us?
Tu as peur des souris ?|Are you afraid of mice?
Tu as déjà dit « j’arrive » en étant encore au lit ?|Have you ever said “on my way” while still in bed?
Tu trouves ce jeu facile ?|Do you find this game easy?
Tu as failli répondre, non ?|You nearly slipped, didn’t you?
Tu as ton téléphone sur toi ?|Do you have your phone on you?
Il est chargé ?|Is it charged?
Tu préfères la mer ou la montagne ?|Do you prefer the sea or the mountains?
La mer, donc ?|The sea, then?
Tu as déjà mangé en cachette ?|Have you ever eaten in secret?
Tu regrettes ?|Do you regret it?
Tu es marié ?|Are you married?
Tu sais cuisiner ?|Can you cook?
Quelqu’un ici peut le confirmer ?|Can anyone here confirm that?
On arrête là ?|Shall we stop here?`);

const VERITES = N3(
`Un plat que tu as goûté|A food you have tried; Ton enfance|Your childhood; Un voyage|A trip; L’école|School; Un talent|A talent; Ta famille|Your family; Un animal|An animal; Le sport|Sports`,
`Un premier travail|A first job; Une grosse honte|An embarrassing moment; Une rencontre célèbre|Meeting someone famous; Un accident de cuisine|A cooking disaster; Une peur|A fear; Un cadeau reçu|A gift you received; Une punition|A punishment; Un retard mémorable|A memorable late arrival`,
`Une prière exaucée|An answered prayer; Un rêve jamais raconté|A dream you never shared; Un choix difficile|A hard choice; Une habitude secrète|A secret habit; Une chose que tu as failli faire|Something you almost did; Un objet que tu gardes|An object you keep; Une erreur utile|A useful mistake; Une personne qui t’a changé|Someone who changed you`);

const COEUR = N3(
`Quel est ton souvenir préféré de nous deux ?|What is your favorite memory of us?
Qu’est-ce qui t’a plu chez moi en premier ?|What did you first like about me?
Quel repas te fait penser à nous ?|Which meal reminds you of us?
Quelle petite chose que je fais te fait sourire ?|What little thing I do makes you smile?
Où aimerais-tu qu’on parte un week-end ?|Where would you like us to go for a weekend?
Quelle chanson nous va bien ?|Which song suits us?
Quelle qualité de ta famille veux-tu garder chez nous ?|What strength from your family do you want to keep in ours?
De quoi es-tu reconnaissant cette semaine ?|What are you grateful for this week?
Quel est notre meilleur fou rire ?|What was our best laugh together?
Si on avait une journée libre demain, on ferait quoi ?|If we had a free day tomorrow, what would we do?`,
`Quand te sens-tu le plus aimé par moi ?|When do you feel most loved by me?
Qu’est-ce que je pourrais faire pour alléger tes journées ?|What could I do to lighten your days?
Quel projet aimerais-tu qu’on commence cette année ?|What project would you like us to start this year?
Qu’est-ce que nous faisons mieux qu’avant ?|What do we do better than before?
Comment préfères-tu qu’on règle un désaccord ?|How do you prefer we settle a disagreement?
Qu’est-ce que tu admires dans ma façon de croire ?|What do you admire about my faith?
De quoi as-tu besoin quand tu es fatigué ?|What do you need when you are tired?
Quelle habitude aimerais-tu qu’on prenne à deux ?|What habit would you like us to build together?
Quel couple t’inspire, et pourquoi ?|Which couple inspires you, and why?
Comment veux-tu qu’on parle d’argent ?|How would you like us to talk about money?`,
`Y a-t-il une chose que tu n’oses pas me demander ?|Is there something you do not dare ask me?
Quel moment difficile nous a rapprochés ?|Which hard time brought us closer?
Pour quoi aimerais-tu que je prie pour toi ?|What would you like me to pray about for you?
Qu’est-ce que tu as besoin d’entendre de moi ?|What do you need to hear from me?
Quelle peur portes-tu en ce moment ?|What fear are you carrying right now?
Y a-t-il un pardon que nous devons encore nous donner ?|Is there forgiveness we still owe each other?
Dans vingt ans, qu’est-ce que tu voudrais qu’on dise de nous ?|In twenty years, what would you want people to say about us?
Quand t’es-tu senti seul, même avec moi ?|When have you felt alone, even with me?
Quel rêve as-tu mis de côté ?|What dream have you set aside?
Que voudrais-tu qu’on protège à tout prix ?|What would you want us to protect at all costs?`);

const QUIDEUX = N3(
`Qui se lève le plus tôt ?|Who gets up earlier?; Qui cuisine le mieux ?|Who cooks better?; Qui est toujours en retard ?|Who is always late?; Qui chante le plus fort ?|Who sings louder?; Qui perd ses clés ?|Who loses their keys?; Qui mange le plus de piment ?|Who eats more hot pepper?; Qui prend toute la couverture ?|Who steals the blanket?; Qui parle le plus au téléphone ?|Who talks more on the phone?; Qui danse le mieux ?|Who dances better?; Qui rit le plus ?|Who laughs more?`,
`Qui a fait le premier pas ?|Who made the first move?; Qui s’excuse en premier ?|Who apologizes first?; Qui dépense le plus vite ?|Who spends faster?; Qui est le plus têtu ?|Who is more stubborn?; Qui oublie les dates ?|Who forgets dates?; Qui pleure devant un film ?|Who cries at movies?; Qui prend les photos ?|Who takes the photos?; Qui conduit le mieux ?|Who drives better?; Qui garde le mieux un secret ?|Who keeps secrets better?; Qui demande son chemin ?|Who asks for directions?`,
`Qui s’inquiète en silence ?|Who worries in silence?; Qui pardonne le plus vite ?|Who forgives faster?; Qui a le plus changé ?|Who has changed more?; Qui encourage le plus l’autre ?|Who encourages the other more?; Qui prend les grandes décisions ?|Who makes the big decisions?; Qui rappelle de prier ?|Who reminds us to pray?; Qui a le plus de mal à dire non ?|Who finds it harder to say no?; Qui voit quand l’autre va mal ?|Who notices when the other is down?; Qui rêve le plus grand ?|Who dreams bigger?; Qui a le plus de patience ?|Who is more patient?`);

const CONNAIS = N3(
`Mon plat préféré ?|My favorite dish?; Ma couleur préférée ?|My favorite color?; Ma boisson du matin ?|My morning drink?; Le prénom de mon meilleur ami ?|My best friend’s name?; Mon jour préféré de la semaine ?|My favorite day of the week?; Ma pointure ?|My shoe size?; La chanson que je mets en boucle ?|The song I play on repeat?; Mer ou montagne ?|Sea or mountains?; Ce que je commande toujours ?|What I always order?; Mon dernier fou rire ?|My last good laugh?`,
`Ma plus grande peur ?|My biggest fear?; Mon premier travail ?|My first job?; Le cadeau que j’ai préféré ?|My favorite gift ever?; Ce qui m’énerve le plus vite ?|What annoys me fastest?; Mon verset préféré ?|My favorite verse?; Le pays que je veux visiter ?|The country I want to visit?; Ma matière préférée à l’école ?|My favorite school subject?; Mon meilleur souvenir d’enfance ?|My best childhood memory?; Ce que j’achèterais avec un million ?|What I would buy with a million?; Mon talent caché ?|My hidden talent?`,
`La personne qui m’a le plus marqué ?|The person who influenced me most?; Mon plus grand regret ?|My biggest regret?; Ma prière la plus fréquente ?|My most frequent prayer?; Ce dont je suis le plus fier ?|What I am proudest of?; Le compliment qui me touche le plus ?|The compliment that touches me most?; Ce qui m’empêche de dormir ?|What keeps me awake?; Le rêve que je n’ai pas lâché ?|The dream I have not given up?; Ce que je changerais chez moi ?|What I would change about myself?; Le jour où j’ai eu le plus peur ?|The day I was most afraid?; Ce qui me calme ?|What calms me down?`);

const TEMOIGNAGES = N3(
`Une bonne nouvelle de cette année|A piece of good news from this year; Quelqu’un que tu veux remercier|Someone you want to thank; Un chant qui t’accompagne|A song that stays with you; Un moment de joie à l’église|A joyful moment at church; Une rencontre qui t’a fait du bien|An encounter that did you good; Un verset que tu connais par cœur|A verse you know by heart; Un petit miracle du quotidien|A small everyday miracle; Ce que tu gardes de cette retraite|What you will keep from this retreat`,
`Une prière exaucée autrement que prévu|A prayer answered differently than expected; Le jour où ta foi est devenue la tienne|The day your faith became your own; Une personne qui t’a montré Dieu|Someone who showed you God; Une porte fermée qui t’a protégé|A closed door that protected you; Un verset arrivé au bon moment|A verse that came at the right time; Un pardon donné ou reçu|Forgiveness given or received; Une décision prise dans la prière|A decision made in prayer; Ce que tu aimerais confier au groupe|What you would like to entrust to the group`,
`Un temps de doute et ce qui t’a tenu|A time of doubt and what held you; Une perte et ce qu’elle t’a appris|A loss and what it taught you; Une prière encore sans réponse|A prayer still unanswered; Un changement que tu n’espérais plus|A change you had stopped hoping for; Une faiblesse que tu apprends à accepter|A weakness you are learning to accept; Un appel que tu hésites à suivre|A calling you hesitate to follow; Une peur que tu veux déposer|A fear you want to lay down; Ce que tu dirais à celui que tu étais il y a dix ans|What you would tell yourself ten years ago`);

const MISSIONS = N3(
`Lui faire un compliment sincère|Give them a sincere compliment; Lui apporter à boire|Bring them a drink; Lui garder une place à table|Save them a seat; Lui demander comment il ou elle va, vraiment|Ask how they really are; Prier pour cette personne ce soir|Pray for them tonight; Lui offrir une petite douceur|Give them a small treat; La faire rire|Make them laugh; La remercier pour quelque chose de précis|Thank them for something specific`,
`Lui écrire un mot anonyme|Write them an anonymous note; Glisser un verset choisi pour lui ou elle|Slip them a verse chosen for them; Faire une corvée à sa place|Do a chore for them; Apprendre trois choses sur sa vie|Learn three things about their life; Faire passer un cadeau par quelqu’un d’autre|Have someone else deliver a gift; Dire du bien de cette personne à quelqu’un|Say something good about them to someone; L’inviter dans une conversation|Invite them into a conversation; Lui rendre un service avant qu’on te le demande|Help them before being asked`,
`Lui faire chanter un chant par le groupe|Get the group to sing them a song; Fabriquer un cadeau avec ce qu’il y a sur place|Make a gift from what is available on site; Lui écrire une prière et la déposer en secret|Write them a prayer and leave it secretly; Réunir trois compliments venant de trois personnes|Collect three compliments from three people; Découvrir un de ses rêves et l’encourager|Discover one of their dreams and encourage it; Lui faire trois attentions sans être repéré|Do three kind things without being noticed; Organiser une petite surprise à deux complices|Plan a small surprise with one accomplice; Lui préparer un mot à lire après la retraite|Prepare a note to read after the retreat`);

// Chasse : indice fr=lieu fr | indice en=lieu en
const CHASSE = N3(
`Psaume 119:105. Je t’éclaire quand il fait nuit.=Une lampe|Psalm 119:105. I give you light at night.=A lamp
Jean 6:35. On me rompt et on me partage.=Là où l’on range le pain|John 6:35. I am broken and shared.=Where the bread is kept
Jean 10:9. Tu passes par moi pour entrer.=La porte d’entrée|John 10:9. You go through me to enter.=The front door
Matthieu 5:13. Sans moi, le repas est fade.=La salière|Matthew 5:13. Without me the meal is bland.=The salt shaker
Jean 4:14. Tourne, et je coule.=Un robinet|John 4:14. Turn me and I flow.=A tap
Josué 1:8. Ouvre-moi et lis.=Une Bible|Joshua 1:8. Open me and read.=A Bible`,
`Luc 19:4. Un homme petit y a grimpé.=Un arbre|Luke 19:4. A short man climbed one.=A tree
Exode 3:5. Moïse a dû les enlever.=Les chaussures|Exodus 3:5. Moses had to take them off.=The shoes
Psaume 23:5. On la dresse avant de manger.=La table|Psalm 23:5. It is set before you eat.=The table
1 Samuel 17:49. Petite, mais elle a fait tomber un géant.=Une pierre dehors|1 Samuel 17:49. Small, yet it felled a giant.=A stone outside
Matthieu 16:19. Pierre les a reçues.=Le porte-clés|Matthew 16:19. Peter received them.=The key rack
Marc 2:9. Prends-le et marche.=Un lit ou un matelas|Mark 2:9. Pick it up and walk.=A bed or mattress`,
`Actes 20:9. Eutychus aurait dû s’asseoir ailleurs.=Une fenêtre|Acts 20:9. Eutychus should have sat elsewhere.=A window
Genèse 28:12. Jacob en a rêvé, tu y montes chaque jour.=L’escalier|Genesis 28:12. Jacob dreamed of one, you climb it every day.=The stairs
2 Rois 2:11. Élie avait des chevaux, toi un moteur.=Une voiture|2 Kings 2:11. Elijah had horses, you have an engine.=A car
Actes 9:25. Paul s’est échappé dedans.=Un panier|Acts 9:25. Paul escaped in one.=A basket
Jean 13:5. Jésus s’en sert après le repas.=Une bassine|John 13:5. Jesus used one after supper.=A basin
1 Corinthiens 13:12. On s’y voit, mais pas encore clairement.=Un miroir|1 Corinthians 13:12. You see yourself, but not yet clearly.=A mirror`);

const RELAIS = N3(
`Œuf dans la cuillère|Egg and spoon; Course en sac|Sack race; Ballon entre les genoux|Ball between the knees; Marche en file, mains sur les épaules|Walk in line, hands on shoulders; Course à reculons, lentement|Slow backwards walk`,
`Course à trois jambes|Three-legged race; Transporter de l’eau dans un gobelet troué|Carry water in a leaky cup; Verre d’eau sur un plateau|Glass of water on a tray; Passer le cerceau sans lâcher les mains|Pass the hoop without letting go of hands; Porter un ballon dos à dos|Carry a ball back to back`,
`Parcours les yeux bandés, guidé par la voix|Blindfold course guided by voice; Puzzle d’un verset à remettre en ordre au bout du parcours|Unscramble a verse at the end of the course; Relais en silence total|Relay in total silence; Porter un ballon à quatre, avec une serviette|Four people carry a ball on a towel; Enchaîner trois épreuves faciles sans pause|Chain three easy events without a break`);

// Les jeux, du meilleur au moins bon selon moi. Changez l'ordre ici si vous n'êtes pas d'accord.
const JEUX = [
{id:"pharisien",nom:"Le Pharisien|The Pharisee",pitch:"Un joueur n’a pas le mot secret. Il fait semblant.|One player does not know the secret word and has to bluff.",cats:["petit","groupe"],mode:"groupes",min:3,max:12,ideal:8,duree:"15–25",mat:"Un téléphone par groupe|One phone per group",prep:"Entrer les prénoms|Enter the names",moteur:"pharisien",
 regles:["On se passe le téléphone. Chacun découvre sa carte en secret.|Pass the phone around. Each player looks at their card in secret.","Les Disciples ont tous le même mot. La Brebis égarée a un mot proche, sans le savoir. Le Pharisien n’a rien.|Disciples share the same word. The Lost Sheep has a similar word and does not know it. The Pharisee has nothing.","Chacun donne un seul mot d’indice, sans être trop clair.|Each player gives a one-word clue, without being too obvious.","On discute, puis on vote pour faire sortir quelqu’un.|Discuss, then vote someone out.","Les Disciples gagnent si tous les autres sont sortis. Les autres gagnent s’il ne reste qu’un Disciple. Un Pharisien sorti gagne quand même s’il devine le mot.|Disciples win once all the others are out. The others win if only one Disciple is left. A Pharisee voted out still wins by guessing the word."],
 niv:["Mots très connus|Very familiar words","Mots plus proches|Closer words","Mots pointus, presque jumeaux|Tricky words, near twins"]},
{id:"manches",nom:"Trois manches|Three Rounds",pitch:"Les mêmes cartes trois fois : décrire, un seul mot, mimer.|The same cards three times: describe, one word, mime.",cats:["equipe","groupe"],mode:"equipes",min:4,max:40,ideal:6,duree:"30–45",mat:"Un téléphone|One phone",prep:"Former les équipes|Split into teams",moteur:"tour",secs:40,
 regles:["À chaque tour, un joueur fait deviner le plus de cartes possible à son équipe.|Each turn, one player gets their team to guess as many cards as possible.","Manche 1 : on décrit librement, sans dire le nom.|Round 1: describe freely, without saying the name.","Manche 2 : un seul mot par carte.|Round 2: one word per card.","Manche 3 : on mime, sans un son.|Round 3: mime only, no sound.","Ce sont les mêmes cartes à chaque manche, donc écoutez bien les autres équipes.|The same cards return every round, so listen to the other teams."],
 niv:["Noms connus de tous|Names everyone knows","Il faut un peu réfléchir|Needs some thought","Pour les bons lecteurs de la Bible|For keen Bible readers"]},
{id:"blindtest",nom:"Blind test fredonné|Hum That Tune",pitch:"On fredonne l’air, l’équipe trouve le titre.|Hum the tune, your team names the song.",cats:["equipe","groupe"],mode:"equipes",min:4,max:40,ideal:6,duree:"20–40",mat:"Un téléphone|One phone",prep:"Rien. Ou une playlist et une enceinte pour la version musicale|Nothing. Or a playlist and a speaker for the music version",moteur:"tour",secs:60,
 regles:["Un joueur lit le titre en secret et fredonne l’air, sans les paroles.|One player reads the title in secret and hums the tune, without lyrics.","Son équipe a une minute pour trouver un maximum de titres.|Their team has one minute to name as many songs as possible.","Vous ne connaissez pas l’air ? Passez.|Do not know the tune? Skip it.","Version musicale : lancez votre propre playlist et donnez un point à la première équipe qui trouve.|Music version: play your own playlist and give a point to the first team to name the song."],
 niv:["Airs que tout le monde connaît|Tunes everyone knows","Classiques et louange|Classics and worship","Pour les mélomanes|For music lovers"]},
{id:"quiz",nom:"Quiz biblique|Bible Quiz",pitch:"Des questions à choix multiples, par équipes.|Multiple-choice questions, in teams.",cats:["equipe","groupe"],mode:"equipes",min:2,max:40,ideal:6,duree:"20–30",mat:"Un téléphone pour l’animateur|One phone for the host",prep:"Former les équipes|Split into teams",moteur:"quiz",
 regles:["L’animateur lit la question et les quatre réponses.|The host reads the question and the four answers.","L’équipe se concerte, puis donne une seule réponse.|The team confers, then gives a single answer.","Bonne réponse : 1, 2 ou 3 points selon la difficulté.|Correct answer: 1, 2 or 3 points depending on difficulty.","La référence s’affiche, pour vérifier dans la Bible.|The reference is shown so you can check it in the Bible."],
 niv:["Les grands récits|The great stories","Personnages et lieux|People and places","Les détails que peu retiennent|Details few remember"]},
{id:"versets",nom:"Versets à trous|Finish the Verse",pitch:"Compléter le verset, trouver la référence ou la terminer.|Complete the verse, find the reference or finish it.",cats:["equipe","groupe","petit"],mode:"equipes",min:2,max:40,ideal:6,duree:"20–30",mat:"Un téléphone pour l’animateur, les Bibles fermées|One phone for the host, Bibles closed",prep:"Former les équipes|Split into teams",moteur:"quiz",
 regles:["L’animateur lit la question et les quatre réponses.|The host reads the question and the four answers.","L’équipe trouve le mot qui manque, ou la référence du verset : livre, chapitre, numéro.|The team finds the missing word, or the verse’s reference: book, chapter, number.","Bonne réponse : 1, 2 ou 3 points selon la difficulté.|Correct answer: 1, 2 or 3 points depending on difficulty.","Pour corser le jeu, faites réciter le verset entier : un point de plus, compté à la main.|To spice it up, have the team recite the whole verse: one extra point, counted by hand."],
 niv:["Les versets que tout le monde a entendus|Verses everyone has heard","Les versets qu’on aime citer|Verses people love to quote","Pour ceux qui lisent vraiment leur Bible|For those who really read their Bible"]},
{id:"ange",nom:"L’ange gardien|Guardian Angel",pitch:"Chacun prend soin de quelqu’un en secret pendant tout le séjour.|Everyone secretly looks after someone for the whole stay.",cats:["glace","calme","groupe"],mode:"tous",min:3,max:60,duree:"48 h",mat:"Un seul téléphone, gardé par l’organisateur|A single phone, kept by the organizer",prep:"Entrer tous les prénoms avant l’arrivée|Enter all the names before arrival",moteur:"ange",
 regles:["À l’arrivée, chacun vient lire en secret le prénom de son protégé et une mission.|On arrival, each person secretly reads the name of who they will look after, and a mission.","Pendant le séjour, il lui fait de petites attentions sans se faire repérer.|During the stay, they do small kind things without being noticed.","À la fin, chacun essaie de deviner son ange, puis on révèle tout.|At the end, everyone guesses their angel, then all is revealed."],
 niv:["Petites attentions|Small kindnesses","Missions discrètes|Discreet missions","Missions à préparer|Missions that need planning"]},
{id:"quisuisje",nom:"Qui suis-je ?|Who Am I?",pitch:"Le téléphone sur le front, les autres vous font deviner.|Phone on your forehead while the others help you guess.",cats:["glace","petit","equipe"],mode:"equipes",min:3,max:40,ideal:6,duree:"15–25",mat:"Un téléphone, ou des post-it|One phone, or sticky notes",prep:"Rien|Nothing",moteur:"tour",secs:60,
 regles:["Un coéquipier lance le chrono. Le joueur pose le téléphone sur son front sans regarder l’écran.|A teammate starts the clock. The player holds the phone to their forehead without looking at the screen.","Il pose des questions, son équipe répond par oui ou par non.|They ask questions, and their team answers yes or no.","Quand il trouve, un coéquipier touche « Trouvé ».|When they get it, a teammate taps “Got it”.","Version post-it : l’organisateur imprime les cartes et en colle une sur chaque front.|Sticky-note version: the organizer prints the cards and puts one on each forehead."],
 niv:["Les plus célèbres|The most famous","Connus, mais à creuser|Known, but less obvious","Les oubliés|The forgotten ones"]},
{id:"dessin",nom:"Dessin biblique|Bible Sketch",pitch:"Une scène à dessiner, l’équipe devine.|Draw a scene, your team guesses.",cats:["equipe","groupe"],mode:"equipes",min:4,max:40,ideal:6,duree:"20–30",mat:"Des feuilles et des feutres, un téléphone|Paper, markers and one phone",prep:"Installer un support visible de tous|Set up a surface everyone can see",moteur:"tour",secs:90,
 regles:["Le dessinateur lit la carte en secret.|The artist reads the card in secret.","Il dessine sans parler, sans lettres ni chiffres.|They draw without speaking, letters or numbers.","Son équipe devine avant la fin du chrono.|Their team guesses before time runs out."],
 niv:["Facile à dessiner|Easy to draw","Scènes connues|Well-known scenes","Bon courage|Good luck"]},
{id:"verites",nom:"Deux vérités, un mensonge|Two Truths and a Lie",pitch:"Trois phrases sur soi, dont une fausse.|Three statements about yourself, one of them false.",cats:["glace","petit"],mode:"groupes",min:3,max:12,ideal:8,duree:"15–25",mat:"Un téléphone|One phone",prep:"Rien|Nothing",moteur:"cartes",
 regles:["Tirez un thème.|Draw a topic.","Le joueur dit deux choses vraies et une fausse sur lui.|The player says two true things and one false thing about themselves.","Les autres votent pour le mensonge.|The others vote for the lie.","Un point par personne trompée.|One point per person fooled."],
 niv:["Thèmes légers|Light topics","Souvenirs|Memories","Plus personnel|More personal"]},
{id:"chaise",nom:"Chaise musicale|Musical Chairs",pitch:"La musique s’arrête, il manque des chaises.|The music stops and there are not enough chairs.",cats:["groupe","bouger"],mode:"tous",min:5,max:40,duree:"15–20",mat:"Des chaises solides, une enceinte|Sturdy chairs, a speaker",prep:"Dégager l’espace et placer les chaises en cercle|Clear the space and put the chairs in a circle",moteur:"chaise",
 regles:["L’appli joue un rythme et le coupe au hasard. Personne ne sait quand, même pas l’animateur.|The app plays a beat and cuts it at random. Nobody knows when, not even the host.","Au silence, tout le monde s’assoit. Ceux qui restent debout sortent.|When it goes silent, everyone sits. Those left standing are out.","Retirez le nombre de chaises indiqué, puis recommencez.|Remove the number of chairs shown, then go again.","On ne pousse pas et on ne tire pas les chaises.|No pushing and no pulling chairs."],
 niv:["Arrêts espacés|Long stretches","Arrêts imprévisibles|Unpredictable stops","Avec de faux arrêts|With fake stops"]},
{id:"nioui",nom:"Ni oui ni non|Neither Yes nor No",pitch:"Répondre à tout sans jamais dire oui ou non.|Answer everything without ever saying yes or no.",cats:["glace","petit","groupe"],mode:"tous",min:2,max:40,duree:"10–20",mat:"Un téléphone|One phone",prep:"Rien|Nothing",moteur:"nioui",
 regles:["Un joueur s’assoit face au groupe. L’animateur lit les questions, vite.|One player faces the group. The host reads the questions, fast.","Interdit de dire oui ou non, ou de hocher la tête.|No saying yes or no, and no nodding.","S’il craque, on arrête le chrono. Celui qui tient le plus longtemps gagne.|If they slip, stop the clock. The longest time wins."],
 niv:["Tenir 45 secondes|Last 45 seconds","Tenir 1 minute|Last 1 minute","Tenir 1 minute 30|Last 1 minute 30"]},
{id:"coeur",nom:"Cœur à cœur|Heart to Heart",pitch:"Écouter quelqu’un qui traverse un moment difficile.|Listen to someone going through a hard time.",cats:["calme"],mode:"duo",min:2,max:40,duree:"20–40",mat:"Un téléphone par binôme, un coin tranquille|One phone per pair, a quiet spot",prep:"Rien|Nothing",moteur:"ecoute",
 regles:["Mettez-vous à deux, avec quelqu’un en qui vous avez confiance.|Pair up with someone you trust.","Tirez une question. L’un parle, l’autre écoute sans couper et sans donner de conseil.|Draw a question. One talks, the other listens without interrupting or giving advice.","On peut passer ou s’arrêter à tout moment, sans se justifier.|You may skip or stop at any time, no explanation needed.","Ce qui est dit reste entre vous. Changez de rôle si l’autre en a envie.|What is said stays between you. Swap roles if the other wants to."],
 alerte:"Ce jeu aide à s’écouter, il ne remplace pas un soignant. Si quelqu’un parle de mourir ou de se faire du mal, ne gardez pas cela pour vous : restez avec cette personne et cherchez tout de suite l’aide d’un responsable, d’un soignant ou des urgences.|This helps people listen to each other; it does not replace professional care. If someone talks about dying or hurting themselves, do not keep it to yourself: stay with them and get help right away from a leader, a health professional or emergency services.",
 niv:["Prendre des nouvelles|Checking in","Dire ce qui pèse|Saying what weighs on you","Traverser une épreuve|Going through a trial"]},
{id:"mime",nom:"Mime biblique|Bible Charades",pitch:"Une scène à jouer, sans un son.|Act out a scene without a sound.",cats:["equipe","groupe","bouger"],mode:"equipes",min:4,max:40,ideal:6,duree:"20–30",mat:"Un téléphone|One phone",prep:"Rien|Nothing",moteur:"tour",secs:75,
 regles:["Le mime lit la carte en secret.|The actor reads the card in secret.","Il joue la scène sans parler et sans montrer d’objet.|They act it out without speaking or pointing at objects.","Son équipe devine avant la fin du chrono.|Their team guesses before time runs out."],
 niv:["Gestes évidents|Obvious gestures","Scènes connues|Well-known scenes","Pour les vrais acteurs|For real actors"]},
{id:"connais",nom:"Tu me connais ?|Do You Know Me?",pitch:"L’un écrit sa réponse, l’autre la devine.|One writes their answer, the other guesses it.",cats:["couple"],mode:"duo",min:2,max:40,duree:"15–25",mat:"Du papier et deux stylos|Paper and two pens",prep:"Rien|Nothing",moteur:"accord",
 regles:["À tour de rôle, l’un écrit sa vraie réponse en secret.|Take turns secretly writing your true answer.","L’autre dit ce qu’il pense, puis on compare.|The other says their guess, then compare.","Un point pour le duo à chaque bonne réponse.|The pair scores a point for each match."],
 niv:["Goûts et habitudes|Tastes and habits","Histoire et caractère|History and character","Intime|Personal"]},
{id:"chasse",nom:"Chasse au trésor|Treasure Hunt",pitch:"Des versets mènent d’une cachette à l’autre.|Verses lead from one hiding place to the next.",cats:["equipe","groupe","bouger"],mode:"equipes",min:4,max:40,ideal:6,duree:"40–60",mat:"Indices imprimés, une Bible par équipe, un petit trésor|Printed clues, one Bible per team, a small treasure",prep:"Imprimer les indices et les cacher à l’avance|Print the clues and hide them beforehand",moteur:"chasse",
 regles:["L’organisateur imprime les indices et vérifie que chaque lieu existe sur place.|The organizer prints the clues and checks that each place exists on site.","Il donne le premier indice. Le deuxième est caché au lieu que le premier désigne, et ainsi de suite.|They hand out the first clue. The second is hidden where the first one points, and so on.","Les équipes lisent le verset, trouvent le lieu et avancent.|Teams read the verse, find the place and move on.","Le trésor attend au dernier lieu.|The treasure waits at the last place."],
 niv:["Lieux évidents|Obvious places","Il faut ouvrir la Bible|You need the Bible","Énigmes|Riddles"]},
{id:"temoignages",nom:"Veillée témoignages|Testimony Night",pitch:"Un moment calme autour d’un feu ou de bougies.|A quiet moment around a fire or candles.",cats:["calme","groupe"],mode:"tous",min:3,max:40,duree:"45–60",mat:"Des bougies ou un feu surveillé|Candles or a supervised fire",prep:"Demander à deux personnes de commencer|Ask two people to go first",moteur:"cartes",
 regles:["Tirez un thème. Parle qui veut, deux ou trois minutes.|Draw a topic. Anyone may speak, two or three minutes each.","On écoute sans commenter ni conseiller.|Listen without comments or advice.","Ce qui est dit ici reste ici.|What is said here stays here."],
 niv:["Reconnaissance|Gratitude","Chemin de foi|Faith journey","Épreuves|Trials"]},
{id:"quideux",nom:"Qui de nous deux ?|Which of Us?",pitch:"On pointe l’autre ou soi-même, en même temps.|Point at each other or yourself, at the same time.",cats:["couple"],mode:"couple",min:2,max:2,duree:"10–15",mat:"Un téléphone|One phone",prep:"Rien|Nothing",moteur:"accord",
 regles:["Lisez la question à voix haute.|Read the question aloud.","À trois, chacun pointe celui des deux qui correspond.|On three, each points at whoever fits.","Même personne désignée : un point pour le couple. Sinon, expliquez-vous !|Same person: one point for the couple. If not, explain yourselves!","À plusieurs couples, jouez dos à dos et comparez les scores.|With several couples, compare scores."],
 niv:["Quotidien|Everyday life","Caractère|Character","Plus sincère|More honest"]},
{id:"relais",nom:"Relais en équipes|Team Relays",pitch:"Des courses simples, dehors.|Simple races, outdoors.",cats:["equipe","groupe","bouger"],mode:"equipes",min:6,max:40,ideal:6,duree:"30–45",mat:"Cuillères, œufs, sacs, ballons, gobelets|Spoons, eggs, sacks, balls, cups",prep:"Tracer un départ et une arrivée sur un sol plat|Mark a start and finish on flat ground",moteur:"cartes",
 regles:["Tirez une épreuve et montrez-la une fois.|Draw an event and demonstrate it once.","Chaque joueur fait l’aller-retour, puis touche la main du suivant.|Each player goes there and back, then tags the next.","La première équipe complète gagne 3 points, la deuxième 2, la troisième 1.|First team home scores 3 points, second 2, third 1."],
 niv:["Tout public|For everyone","Coordination|Coordination","Confiance et équipe|Trust and teamwork"]},
{id:"karaoke",nom:"Karaoké|Karaoke",pitch:"Un titre tiré au hasard, et on se lance.|Draw a random title and go for it.",cats:["groupe"],mode:"tous",min:4,max:40,duree:"30–60",mat:"Une enceinte, du réseau pour les vidéos avec paroles|A speaker, internet for lyric videos",prep:"Repérer les vidéos à l’avance|Find the videos beforehand",moteur:"cartes",
 regles:["Tirez un titre. Chantez seul, à deux ou en équipe.|Draw a title. Sing solo, as a duet or as a team.","Le public note de 1 à 5 avec les doigts.|The audience scores from 1 to 5 with their fingers.","Personne n’est obligé de chanter seul.|Nobody has to sing alone."],
 niv:["Tout le monde suit|Everyone can join in","Classiques|Classics","Défi|Challenge"]},
{id:"pate",nom:"Pâte à modeler|Clay Challenge",pitch:"Sculpter une scène pour la faire deviner.|Sculpt a scene for your team to guess.",cats:["equipe","petit"],mode:"equipes",min:4,max:24,ideal:5,duree:"20–30",mat:"Un pot de pâte à modeler par équipe|One tub of modeling clay per team",prep:"Protéger la table|Cover the table",moteur:"tour",secs:120,
 regles:["Le sculpteur lit la carte en secret.|The sculptor reads the card in secret.","Il modèle sans parler et sans former de lettres.|They sculpt without speaking or forming letters.","Son équipe devine en deux minutes.|Their team has two minutes to guess."],
 niv:["Formes simples|Simple shapes","Scènes connues|Well-known scenes","Vraiment dur|Really hard"]}
];
