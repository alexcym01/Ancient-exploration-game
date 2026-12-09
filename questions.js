// Strata question bank. Add new prompts at the END, each with a unique id. Never reorder or delete:
// ids link saved results to prompts, and the daily schedule depends on the order.
// t: answers by points (10 Contemporary, 25 Renaissance, 50 Medieval, 75 Ancient, 100 Pre-History).
// Each answer is "Display name|alias|alias". nope: tempting wrong answers and why they don't count.
window.QUESTIONS=[
{id:"pres",q:"Name a U.S. president who took office before 1900",t:{
 10:["George Washington|washington","Abraham Lincoln|lincoln|abe lincoln"],
 25:["Thomas Jefferson|jefferson","John Adams|adams","Andrew Jackson|jackson","Ulysses S. Grant|grant|ulysses grant","James Madison|madison","James Monroe|monroe","John Quincy Adams|quincy adams|jqa"],
 50:["Martin Van Buren|van buren","William Henry Harrison|harrison","James K. Polk|polk|james polk","Millard Fillmore|fillmore","James Buchanan|buchanan","Andrew Johnson|johnson","James Garfield|garfield","Grover Cleveland|cleveland","William McKinley|mckinley"],
 75:["John Tyler|tyler","Zachary Taylor|taylor","Franklin Pierce|pierce","Chester A. Arthur|arthur|chester arthur"],
 100:["Rutherford B. Hayes|hayes|rutherford hayes","Benjamin Harrison|ben harrison"]},
nope:{"theodore roosevelt":"Took office in 1901.","teddy roosevelt":"Took office in 1901.","benjamin franklin":"Never president.","alexander hamilton":"Never president."}},

{id:"rome",q:"Name a Roman emperor",t:{
 10:["Augustus|octavian|caesar augustus","Nero"],
 25:["Caligula","Marcus Aurelius|aurelius","Constantine|constantine the great","Tiberius","Claudius","Hadrian","Trajan","Commodus"],
 50:["Vespasian","Titus","Domitian","Diocletian","Septimius Severus|severus","Caracalla","Justinian"],
 75:["Nerva","Antoninus Pius|antoninus","Galba","Otho","Vitellius","Elagabalus|heliogabalus","Aurelian","Theodosius|theodosius the great","Valerian","Julian|julian the apostate","Valentinian"],
 100:["Romulus Augustulus","Pertinax","Didius Julianus","Maximinus Thrax","Philip the Arab","Gordian III|gordian","Probus","Jovian","Macrinus","Honorius","Gallienus","Decius","Lucius Verus","Galerius","Majorian"]},
nope:{"julius caesar":"Dictator, never emperor.","caesar":"Julius Caesar was dictator, never emperor.","pompey":"A general, never emperor."}},

{id:"cw",q:"Name a battle of the American Civil War",t:{
 10:["Gettysburg"],
 25:["Antietam|sharpsburg","Bull Run|manassas|first bull run|second bull run","Fort Sumter|sumter","Shiloh|pittsburg landing","Vicksburg"],
 50:["Fredericksburg","Chancellorsville","Chickamauga","Atlanta","Petersburg","Appomattox|appomattox court house","Chattanooga"],
 75:["Cold Harbor","The Wilderness|wilderness","Spotsylvania|spotsylvania court house","Franklin","Nashville","Mobile Bay","Fort Donelson","Lookout Mountain","Hampton Roads|monitor and merrimack|monitor vs merrimack","Fort Wagner|battery wagner"],
 100:["Stones River|murfreesboro","Pea Ridge|elkhorn tavern","Wilson's Creek|wilsons creek","Glorieta Pass","Seven Pines|fair oaks","Malvern Hill","Perryville","Olustee","Cedar Creek","Brandy Station","Monocacy","Fort Pillow","Gaines' Mill|gaines mill","Kennesaw Mountain","Champion Hill","Valverde"]},
nope:{"yorktown":"Revolutionary War (1781).","bunker hill":"Revolutionary War (1775).","alamo":"Texas Revolution (1836)."}},

{id:"ww2",q:"Name a country that fought on the Allied side in World War II",t:{
 10:["United States|usa|us|america","United Kingdom|uk|britain|great britain|england","Soviet Union|ussr|russia|soviets"],
 25:["France|free france","China","Canada","Australia","Poland"],
 50:["New Zealand","India","South Africa","Netherlands|holland","Belgium","Norway","Greece"],
 75:["Yugoslavia","Brazil","Mexico","Czechoslovakia","Philippines"],
 100:["Ethiopia","Luxembourg","Cuba","Mongolia","Iran","Iraq","Turkey","Egypt","Saudi Arabia","Liberia","Bolivia","Colombia","Peru","Chile","Argentina","Venezuela","Uruguay","Panama","Guatemala","Honduras","Haiti","Dominican Republic","Costa Rica","Nicaragua","El Salvador","Ecuador","Paraguay"]},
nope:{"italy":"Axis until 1943, then only a co-belligerent.","germany":"Axis power.","japan":"Axis power.","switzerland":"Neutral.","sweden":"Neutral.","spain":"Officially neutral.","ireland":"Neutral."}},

{id:"egypt",q:"Name a pharaoh of ancient Egypt",t:{
 10:["Tutankhamun|tutankhamen|king tut|tut","Ramesses II|ramses ii|ramesses|ramses|ramesses the great|ramses the great"],
 25:["Cleopatra|cleopatra vii","Khufu|cheops","Akhenaten|akhenaton|amenhotep iv","Hatshepsut"],
 50:["Thutmose III|tuthmosis iii|thutmose","Narmer|menes","Djoser|zoser","Khafre|chephren"],
 75:["Menkaure|mycerinus","Seti I|seti","Amenhotep III","Sneferu|snefru","Ptolemy I|ptolemy i soter|ptolemy","Ahmose I|ahmose","Ramesses III|ramses iii"],
 100:["Merneptah","Pepi II|pepi","Senusret III|senusret|sesostris","Amenemhat III|amenemhat","Taharqa","Psamtik I|psamtik","Thutmose I","Horemheb","Sobekneferu","Den","Mentuhotep II|mentuhotep","Ay","Smenkhkare","Nectanebo II|nectanebo","Khasekhemwy"]},
nope:{"nefertiti":"Queen consort; whether she ever ruled alone is still debated.","imhotep":"An architect and official, not a pharaoh.","moses":"Not a pharaoh."}},

{id:"henry",q:"Name a queen consort of England or Britain",t:{
 10:["Anne Boleyn|boleyn","Catherine of Aragon|katherine of aragon|aragon"],
 25:["Jane Seymour|seymour","Queen Camilla|camilla|camilla parker bowles","Elizabeth Bowes-Lyon|queen mother|elizabeth the queen mother|bowes lyon","Eleanor of Aquitaine|aquitaine"],
 50:["Anne of Cleves|cleves","Catherine Parr|katherine parr|parr","Catherine Howard|katherine howard|howard","Elizabeth of York","Elizabeth Woodville|woodville","Margaret of Anjou","Mary of Teck|teck","Charlotte of Mecklenburg-Strelitz|queen charlotte|charlotte"],
 75:["Isabella of France|she wolf of france","Eleanor of Castile","Catherine of Valois","Anne Neville","Philippa of Hainault","Matilda of Flanders","Alexandra of Denmark|queen alexandra|alexandra","Catherine of Braganza|braganza","Henrietta Maria","Caroline of Brunswick","Emma of Normandy|emma","Anne of Denmark","Mary of Modena|modena"],
 100:["Eleanor of Provence","Isabella of Angoulême|isabella of angouleme","Berengaria of Navarre|berengaria","Matilda of Scotland|edith of scotland","Adeliza of Louvain|adeliza","Matilda of Boulogne","Anne of Bohemia","Isabella of Valois","Joan of Navarre","Caroline of Ansbach","Adelaide of Saxe-Meiningen|queen adelaide|adelaide","Edith of Wessex","Margaret of France","Ælfthryth|aelfthryth|elfrida"]},
nope:{"elizabeth i":"A queen regnant, ruling in her own right.","victoria":"A queen regnant, ruling in her own right.","mary i":"A queen regnant, ruling in her own right.","elizabeth ii":"A queen regnant, ruling in her own right.","diana":"Never queen; she and Charles divorced in 1996.","princess diana":"Never queen; she and Charles divorced in 1996.","prince philip":"A prince consort, not a queen.","prince albert":"A prince consort, not a queen.","mary queen of scots":"Queen of Scotland in her own right.","wallis simpson":"Edward VIII abdicated to marry her; she was never queen.","mary boleyn":"Henry VIII's mistress, never his wife."}},

{id:"decl",q:"Name a signer of the Declaration of Independence",t:{
 10:["John Hancock|hancock","Benjamin Franklin|franklin|ben franklin","Thomas Jefferson|jefferson"],
 25:["John Adams|adams","Samuel Adams|sam adams"],
 50:["Benjamin Rush|rush","Roger Sherman|sherman","Robert Morris","Richard Henry Lee","Elbridge Gerry|gerry"],
 75:["Charles Carroll|carroll|charles carroll of carrollton","John Witherspoon|witherspoon","Caesar Rodney|rodney","Button Gwinnett|gwinnett","George Wythe|wythe","James Wilson"],
 100:["Stephen Hopkins","Francis Hopkinson|hopkinson","Josiah Bartlett|bartlett","Lyman Hall","Thomas McKean|mckean","Edward Rutledge|rutledge","Thomas Nelson Jr.|thomas nelson","Benjamin Harrison V|benjamin harrison","Carter Braxton|braxton","John Hart","Richard Stockton|stockton","George Read","Arthur Middleton|middleton","William Floyd|floyd","Philip Livingston|livingston","Lewis Morris","Robert Treat Paine|paine","William Ellery|ellery","Oliver Wolcott|wolcott","Samuel Chase","William Paca|paca","George Clymer|clymer","John Morton","James Smith","George Taylor","George Ross","Matthew Thornton|thornton","William Whipple|whipple","Samuel Huntington|huntington","William Williams","Thomas Heyward Jr.|thomas heyward","Thomas Lynch Jr.|thomas lynch","Abraham Clark","Francis Lewis","Thomas Stone","Joseph Hewes|hewes","William Hooper|hooper","John Penn","Francis Lightfoot Lee","George Walton"]},
nope:{"george washington":"Didn't sign: he was commanding the army in New York.","washington":"Didn't sign: he was commanding the army in New York.","alexander hamilton":"Not a signer.","hamilton":"Not a signer.","james madison":"Not a signer.","patrick henry":"Not a signer."}},

{id:"empire",q:"Name an empire that existed before 1500 CE",t:{
 10:["Roman|rome","Mongol|mongols|mongolian"],
 25:["Ottoman|ottomans","Persian|persia|achaemenid","Byzantine|eastern roman","Aztec|aztecs|mexica","Inca|incan|incas","Holy Roman","Babylonian|babylon","Macedonian|alexanders"],
 50:["Mali","Han","Maurya|mauryan","Carolingian|frankish","Abbasid","Umayyad","Assyrian|assyria|neo assyrian","Carthaginian|carthage","Tang","Ming"],
 75:["Gupta","Ghana","Songhai","Khmer|angkor","Akkadian|akkad","Parthian","Sasanian|sassanid|sasanid","Seleucid","Timurid","Song","Yuan","Golden Horde","Hittite"],
 100:["Kushan","Srivijaya","Majapahit","Aksumite|aksum|axum","Chola","Benin","Angevin","Kanem|kanem bornu","Qin","Toltec","Wari|huari","Tiwanaku","Ghaznavid","Seljuk","Fatimid","Delhi Sultanate|delhi","Vijayanagara","Khwarazmian","Ilkhanate","Mitanni","Elamite|elam"]},
nope:{"mughal":"Founded in 1526, just past the cutoff.","british":"Its empire grew after 1500.","spanish":"Its empire grew after 1500.","russian":"Proclaimed in 1721.","japanese":"The Empire of Japan dates from 1868."}},

{id:"explore",q:"Name a European explorer who reached the Americas before 1600",t:{
 10:["Christopher Columbus|columbus"],
 25:["Amerigo Vespucci|vespucci|amerigo","Leif Erikson|leif ericson|leif eriksson|leif","Ferdinand Magellan|magellan","Hernán Cortés|cortes|cortez","Francisco Pizarro|pizarro","Juan Ponce de León|ponce de leon"],
 50:["John Cabot|cabot|giovanni caboto","Hernando de Soto|de soto","Vasco Núñez de Balboa|balboa","Francisco Vázquez de Coronado|coronado","Jacques Cartier|cartier","Giovanni da Verrazzano|verrazzano|verrazano","Francis Drake|drake","Walter Raleigh|raleigh"],
 75:["Álvar Núñez Cabeza de Vaca|cabeza de vaca","Pedro Álvares Cabral|cabral","Francisco de Orellana|orellana","Sebastian Cabot","Pánfilo de Narváez|narvaez","Pedro de Valdivia|valdivia"],
 100:["Juan Rodríguez Cabrillo|cabrillo","Martin Frobisher|frobisher","Estevanico|esteban|estebanico","Juan de Grijalva|grijalva","Alonso de Ojeda|ojeda","Bjarni Herjólfsson|bjarni","Thorfinn Karlsefni|karlsefni","Vicente Yáñez Pinzón|pinzon","Diego de Almagro|almagro","Gaspar Corte-Real|corte real","Humphrey Gilbert","Tristán de Luna|de luna","Pedro Menéndez de Avilés|menendez","Juan de Oñate|onate"]},
nope:{"henry hudson":"First American voyage was 1609.","hudson":"First American voyage was 1609.","samuel de champlain":"First crossing was 1603.","champlain":"First crossing was 1603.","vasco da gama":"Sailed to India, not the Americas.","marco polo":"Went east to China.","lewis and clark":"1804, and they started in America."}},

{id:"ship",q:"Name a famous ship from before 1950",t:{
 10:["Titanic","Mayflower"],
 25:["Santa María|santa maria","Lusitania","USS Constitution|old ironsides|constitution","Niña|nina","Pinta","USS Arizona|arizona"],
 50:["Bismarck","HMS Victory|victory","USS Monitor|monitor","HMS Beagle|beagle","HMS Bounty|bounty","Amistad|la amistad","USS Maine|maine","USS Enterprise|enterprise"],
 75:["CSS Virginia|merrimack|merrimac|virginia","HMS Endeavour|endeavour|endeavor","Golden Hind|golden hinde","Mary Rose","Vasa|wasa","H. L. Hunley|hunley|hl hunley","Cutty Sark","Yamato","Graf Spee|admiral graf spee","USS Missouri|missouri","USS Indianapolis|indianapolis","HMS Hood|hood","HMS Dreadnought|dreadnought","Potemkin|battleship potemkin"],
 100:["Victoria|nao victoria","Half Moon|halve maen","Mary Celeste","Essex|whaleship essex","Clotilda","HMS Erebus|erebus","HMS Terror|terror","Endurance","Fram","SS Great Eastern|great eastern","Batavia","Whydah|whydah gally","Queen Anne's Revenge|queen annes revenge","Kon-Tiki|kon tiki"]},
nope:{"edmund fitzgerald":"Sank in 1975.","andrea doria":"Launched in 1951.","hindenburg":"An airship, not a ship."}},

{id:"queens",q:"Name a woman who ruled a country in her own right before 1900",t:{
 10:["Elizabeth I|elizabeth|queen elizabeth","Queen Victoria|victoria"],
 25:["Cleopatra|cleopatra vii","Catherine the Great|catherine ii|catherine","Mary, Queen of Scots|mary queen of scots","Isabella I of Castile|isabella|isabella i","Mary I|mary i of england|bloody mary"],
 50:["Maria Theresa","Hatshepsut","Wu Zetian|empress wu","Empress Dowager Cixi|cixi","Boudica|boudicca","Queen Anne|anne"],
 75:["Zenobia","Liliuokalani|liliuokalani","Elizabeth of Russia|elizabeth petrovna","Mary II","Christina of Sweden|christina","Empress Matilda|matilda","Nzinga|njinga"],
 100:["Tamar of Georgia|tamar","Seondeok of Silla|seondeok","Empress Suiko|suiko","Irene of Athens|irene","Ranavalona I|ranavalona","Margaret I of Denmark|margaret i","Urraca of León|urraca","Jadwiga of Poland|jadwiga","Sobekneferu","Anna of Russia|anna ioannovna","Maria II of Portugal|maria ii","Isabella II of Spain|isabella ii","Joanna of Castile|joanna","Wilhelmina|wilhelmina of the netherlands"]},
nope:{"marie antoinette":"Queen consort; she never ruled in her own right.","anne boleyn":"Queen consort only.","nefertiti":"Queen consort; whether she ruled alone is debated.","josephine":"Empress consort only.","queen elizabeth ii":"Reigned from 1952.","elizabeth ii":"Reigned from 1952."}},

{id:"olym",q:"Name a city that hosted the Summer Olympics before 2000",t:{
 10:["Athens"],
 25:["London","Paris","Los Angeles|la","Berlin","Atlanta","Barcelona","Moscow","Seoul","Tokyo"],
 50:["Mexico City","Munich","Montreal","Rome"],
 75:["Melbourne","Helsinki","Amsterdam","Antwerp","Stockholm"],
 100:["St. Louis|st louis|saint louis"]},
nope:{"sydney":"Hosted in 2000, one year too late.","beijing":"Hosted in 2008.","calgary":"Winter Games only.","lake placid":"Winter Games only.","sarajevo":"Winter Games only."}},

{id:"axisship",q:"Name a warship that served in an Axis navy during World War II",t:{
 10:["Bismarck"],
 25:["Yamato","Tirpitz"],
 50:["Admiral Graf Spee|graf spee","Musashi","Scharnhorst","Prinz Eugen","Akagi"],
 75:["Gneisenau","Kaga","Hiryu","Soryu","Shokaku","Zuikaku","Nagato","Shinano","Admiral Scheer|scheer","Admiral Hipper|hipper","Roma","U-47|u 47","U-505|u 505","Kongo","Blücher|blucher"],
 100:["Lützow|lutzow|deutschland","Vittorio Veneto","Littorio","Mutsu","Fuso","Yamashiro","Haruna","Kirishima","Hiei","Mikuma","Mogami","Atago","Takao","Chokai","Zara","Pola","Fiume","Giulio Cesare","Conte di Cavour","Shoho","Taiho","Chitose","Chiyoda","Zuiho","Ise","Hyuga","Haguro","Myoko","Ashigara","Nachi","Kumano","Suzuya","Tone","Chikuma","Yukikaze","Unryu","Junyo","Hiyo","Ryujo","Karlsruhe","Königsberg|konigsberg","Emden","Köln|koln","Nürnberg|nurnberg","Leipzig","Schleswig-Holstein|schleswig holstein"]},
nope:{"missouri":"US Navy, an Allied ship.","uss missouri":"US Navy, an Allied ship.","hood":"Royal Navy; Bismarck sank it.","hms hood":"Royal Navy; Bismarck sank it.","arizona":"US Navy.","enterprise":"US Navy.","titanic":"A liner that sank in 1912."}},

{id:"bronze",q:"Name a Bronze Age empire or kingdom",t:{
 10:["Egypt|egyptian|ancient egypt|old kingdom|middle kingdom|new kingdom"],
 25:["Hittite|hittites|hatti","Babylonian|babylon|babylonia|old babylonian","Akkadian|akkad|sargon","Sumer|sumerian|sumerians|ur iii|third dynasty of ur"],
 50:["Assyrian|assyria|old assyrian|middle assyrian","Minoan|minoans","Mycenaean|mycenae|mycenaeans","Shang|shang dynasty","Mitanni|hurrian|hurrians"],
 75:["Elam|elamite","Kassite|kassites","Ugarit","Indus Valley|harappan|indus","Xia|xia dynasty","Kerma|kush","Troy|trojan|wilusa","Uruk"],
 100:["Arzawa","Ebla","Mari","Hyksos","Yamhad","Kizzuwatna","Ahhiyawa","Isin","Larsa","Eshnunna","Lagash","Gutian|gutians","Qatna","Amurru","Assuwa","Alalakh|mukish","Erlitou"]},
nope:{"neo assyrian":"Iron Age (from 911 BCE); the earlier Assyrian kingdoms count.","persian":"Iron Age: the Persian Empire began about 550 BCE.","achaemenid":"Iron Age: founded about 550 BCE.","roman":"Iron Age: Rome was founded about 753 BCE.","israel":"An Iron Age kingdom.","macedonian":"Iron Age."}},

{id:"rev",q:"Name a battle of the American Revolutionary War",t:{
 10:["Yorktown"],
 25:["Saratoga","Lexington and Concord|lexington|concord","Bunker Hill|breeds hill"],
 50:["Trenton","Princeton","Brandywine","Long Island|brooklyn","Cowpens","Germantown","Monmouth","Camden"],
 75:["Kings Mountain","Guilford Court House|guilford courthouse","Bennington","Fort Ticonderoga|ticonderoga","Charleston","Savannah","White Plains","Harlem Heights","Oriskany","Quebec"],
 100:["Moores Creek Bridge|moores creek","Eutaw Springs","Stony Point","Waxhaws","Fort Washington","Hobkirk's Hill|hobkirks hill","Paulus Hook","Great Bridge","Freeman's Farm|freemans farm","Bemis Heights","Hubbardton","Red Bank|fort mercer","Chesapeake|battle of the capes|virginia capes","Flamborough Head","Blue Licks","Minisink","Newtown","Springfield","Sullivan's Island|sullivans island|fort moultrie","Valcour Island","Rhode Island","Groton Heights|fort griswold","Brier Creek","Stono Ferry","Ninety Six","Musgrove Mill","Green Spring"]},
nope:{"gettysburg":"Civil War.","valley forge":"A winter encampment, not a battle.","new orleans":"War of 1812.","fort sumter":"Civil War.","fort mchenry":"War of 1812."}},

{id:"ww1",q:"Name a battle or campaign of World War I",t:{
 10:["Somme"],
 25:["Verdun","Gallipoli|dardanelles","Ypres"],
 50:["Marne","Jutland","Tannenberg","Passchendaele|third ypres","Vimy Ridge|vimy","Cambrai"],
 75:["Caporetto","Isonzo","Meuse-Argonne|meuse argonne","Belleau Wood","Amiens","Arras","Brusilov Offensive|brusilov","Mons","Masurian Lakes","Loos","Messines","Hundred Days Offensive|hundred days","Spring Offensive|kaiserschlacht|ludendorff offensive","Saint-Mihiel|st mihiel|saint mihiel","Megiddo","Beersheba"],
 100:["Gorlice-Tarnów|gorlice tarnow","Kut|siege of kut","Aisne","Vittorio Veneto","Neuve Chapelle","Château-Thierry|chateau thierry","Heligoland Bight","Coronel","Falkland Islands|falklands","Dogger Bank","Le Cateau","Battle of the Frontiers|frontiers","Tsingtao|qingdao","Gaza","Romani","Sarikamish","Galicia","Lemberg","Piave","Asiago","Doiran","Cer|mount cer","Kolubara","Lake Naroch|naroch","Fromelles","Hamel"]},
nope:{"dunkirk":"World War II.","stalingrad":"World War II.","normandy":"World War II.","waterloo":"Fought in 1815.","midway":"World War II."}},

{id:"pacific",q:"Name a battle of the Pacific War in World War II",t:{
 10:["Pearl Harbor|pearl harbour","Midway","Iwo Jima"],
 25:["Okinawa","Guadalcanal"],
 50:["Coral Sea","Leyte Gulf|leyte","Saipan","Philippine Sea|marianas turkey shoot","Bataan","Corregidor","Tarawa","Peleliu"],
 75:["Singapore|fall of singapore","Kokoda|kokoda track","Savo Island","Tinian","Guam","Wake Island","Hong Kong","Imphal","Kohima","Java Sea","Santa Cruz Islands","Bougainville","Manila","Kwajalein","Rabaul","Malaya|malayan campaign","Burma|burma campaign","Truk|operation hailstone","Attu","Makin"],
 100:["Milne Bay","Eastern Solomons","Cape Esperance","Tassafaronga","Bismarck Sea","New Georgia","Kolombangara","Vella Gulf","Empress Augusta Bay","Cape Gloucester","Hollandia","Biak","Eniwetok","Ormoc Bay","Surigao Strait","Samar|battle off samar","Sunda Strait","Badung Strait","Indian Ocean Raid","Mindanao","Borneo","Kiska","Komandorski Islands","Buna-Gona|buna|buna gona","Wau"]},
nope:{"normandy":"Europe, not the Pacific.","stalingrad":"Eastern Front.","dunkirk":"Europe.","hiroshima":"An atomic bombing, not a battle.","nomonhan":"Fought in 1939, before the Pacific War began.","khalkhin gol":"Fought in 1939, before the Pacific War began."}},

{id:"chinadyn",q:"Name a Chinese imperial dynasty",t:{
 10:["Ming","Qing|manchu|ching"],
 25:["Han","Tang","Qin|chin"],
 50:["Song|sung","Yuan","Zhou|chou","Shang"],
 75:["Sui","Jin|western jin|eastern jin","Xia"],
 100:["Northern Wei|wei","Liao|khitan","Western Xia|xi xia|tangut","Jurchen Jin|jurchen","Later Liang","Later Tang","Later Jin","Later Han","Later Zhou","Northern Qi","Northern Zhou","Liu Song","Southern Qi","Liang","Chen","Xin","Shu Han|shu","Eastern Wu|wu","Cao Wei","Former Qin"]},
nope:{"mongol":"The Mongols' dynasty in China was the Yuan.","republic of china":"A republic from 1912, not a dynasty.","three kingdoms":"A period with three rival states, not one dynasty.","tokugawa":"Japanese, not Chinese.","joseon":"Korean, not Chinese."}},

{id:"greekcity",q:"Name a city-state of ancient Greece",t:{
 10:["Athens","Sparta"],
 25:["Corinth","Thebes"],
 50:["Argos","Delphi","Syracuse","Miletus","Megara","Rhodes"],
 75:["Ephesus","Samos","Aegina","Chalcis","Eretria","Plataea","Elis","Halicarnassus","Byzantium|byzantion","Massalia|massilia|marseille","Mytilene","Chios","Smyrna","Croton|kroton","Tarentum|taras","Sybaris","Phocaea","Naxos","Mycenae"],
 100:["Tegea","Mantinea","Sicyon","Phlius","Orchomenus","Epidaurus","Troezen","Thespiae","Locri","Rhegium|rhegion","Akragas|agrigento|acragas","Gela","Selinus","Himera","Abdera","Amphipolis","Potidaea","Olynthus","Cyrene","Naucratis","Sinope","Trapezus","Corcyra|kerkyra|corfu","Ambracia","Megalopolis","Messene"]},
nope:{"troy":"In Anatolia, and from the Bronze Age.","macedon":"A kingdom, not a city-state.","macedonia":"A kingdom, not a city-state.","crete":"An island, not a city-state.","olympia":"A sanctuary, not a city-state.","rome":"Italian, not Greek."}},

{id:"industrial",q:"Name an inventor of the Industrial Revolution (1760–1900)",t:{
 10:["Thomas Edison|edison","Alexander Graham Bell|bell|graham bell"],
 25:["Nikola Tesla|tesla","James Watt|watt","Samuel Morse|morse","Eli Whitney|whitney"],
 50:["Robert Fulton|fulton","George Stephenson|stephenson","Richard Arkwright|arkwright","Michael Faraday|faraday","Henry Bessemer|bessemer","Cyrus McCormick|mccormick","Charles Goodyear|goodyear","Samuel Colt|colt","Isaac Singer|singer","Elisha Otis|otis","George Westinghouse|westinghouse","Alfred Nobel|nobel","Louis Daguerre|daguerre","Charles Babbage|babbage","Karl Benz|benz","Guglielmo Marconi|marconi","George Eastman|eastman","Alessandro Volta|volta","Henry Ford|ford"],
 75:["James Hargreaves|hargreaves","Samuel Crompton|crompton","Edmund Cartwright|cartwright","Gottlieb Daimler|daimler","Rudolf Diesel|diesel","Elias Howe|howe","Richard Trevithick|trevithick","Isambard Kingdom Brunel|brunel","Charles Wheatstone|wheatstone","Werner von Siemens|siemens","Nikolaus Otto|otto","Richard Gatling|gatling","Christopher Latham Sholes|sholes","John Deere|deere","Humphry Davy|davy","Joseph Swan|swan","Lumière brothers|lumiere|lumiere brothers","Louis Braille|braille","George Pullman|pullman"],
 100:["Henry Maudslay|maudslay","William Fothergill Cooke|cooke","Étienne Lenoir|lenoir","William Murdoch|murdoch","Joseph Marie Jacquard|jacquard","Nicéphore Niépce|niepce","John Boyd Dunlop|dunlop","Ottmar Mergenthaler|mergenthaler","Hiram Maxim|maxim","Joseph Glidden|glidden","Elijah McCoy|mccoy","Granville Woods|woods","Lewis Latimer|latimer","Jan Matzeliger|matzeliger","Charles Macintosh|macintosh","Henry Cort|cort","Frank Sprague|sprague","Herman Hollerith|hollerith"]},
nope:{"benjamin franklin":"His inventions came before 1760.","wright brothers":"Their first powered flight was in 1903.","thomas newcomen":"His steam engine dates from 1712.","newcomen":"His steam engine dates from 1712.","john kay":"The flying shuttle dates from 1733.","leonardo da vinci":"Renaissance, centuries earlier."}},

{id:"treaty",q:"Name a treaty signed before 1900",t:{
 10:["Treaty of Paris|paris"],
 25:["Westphalia|peace of westphalia","Ghent","Tordesillas","Guadalupe Hidalgo"],
 50:["Utrecht","Congress of Vienna|vienna","Nanking|nanjing","Fort Laramie","Jay Treaty|jay","Shimonoseki","Aix-la-Chapelle|aix la chapelle|aachen","Treaty of Verdun|verdun","Kanagawa","Adams–Onís|adams onis","San Stefano","Congress of Berlin|berlin","Treaty of Frankfurt|frankfurt","Pinckney's Treaty|pinckneys treaty|pinckney|san lorenzo","Waitangi","Oregon Treaty|oregon","Gadsden Purchase|gadsden"],
 75:["Nerchinsk","Karlowitz","Ryswick","Breda","Amiens","Tilsit","Pressburg","Campo Formio","Lunéville|luneville","Küçük Kaynarca|kucuk kaynarca|kuchuk kainarji","Greenville","Fort Stanwix","Pyrenees|treaty of the pyrenees","Tientsin|tianjin","Aigun","Convention of Peking|peking","Kadesh|egyptian hittite treaty","Medicine Lodge","Webster–Ashburton|webster ashburton","Rush–Bagot|rush bagot","New Echota"],
 100:["Passarowitz","Cateau-Cambrésis|cateau cambresis","Lodi","Troyes","Brétigny|bretigny","Wedmore","Nystad","Hubertusburg","Andrusovo","Oliva","Roskilde","Zaragoza","Dancing Rabbit Creek","Fort Jackson","Velasco","Ancón|ancon","Bardo","Wuchale|ucciali","Adrianople|edirne","Hünkâr İskelesi|hunkar iskelesi|unkiar skelessi","Gulistan","Turkmenchay","Bucharest","Whampoa","Saigon","Ganghwa|kanghwa"]},
nope:{"versailles":"The famous one was signed in 1919.","treaty of versailles":"The famous one was signed in 1919.","portsmouth":"Signed in 1905.","brest litovsk":"Signed in 1918.","magna carta":"A charter, not a treaty.","declaration of independence":"A declaration, not a treaty."}},

{id:"scirev",q:"Name a scientist of the Scientific Revolution (1543–1700)",t:{
 10:["Isaac Newton|newton","Galileo Galilei|galileo"],
 25:["Nicolaus Copernicus|copernicus","Johannes Kepler|kepler"],
 50:["Francis Bacon|bacon","René Descartes|descartes","Robert Boyle|boyle","Tycho Brahe|tycho|brahe","Robert Hooke|hooke","William Harvey|harvey","Blaise Pascal|pascal","Christiaan Huygens|huygens","Gottfried Leibniz|leibniz","Antonie van Leeuwenhoek|leeuwenhoek|van leeuwenhoek"],
 75:["Andreas Vesalius|vesalius","Edmond Halley|halley","Evangelista Torricelli|torricelli","William Gilbert|gilbert","Pierre de Fermat|fermat","John Napier|napier","Marcello Malpighi|malpighi","Giovanni Cassini|cassini","Ole Rømer|romer|roemer","John Ray|ray","Christopher Wren|wren","Otto von Guericke|guericke","Marin Mersenne|mersenne"],
 100:["Johannes Hevelius|hevelius","Pierre Gassendi|gassendi","Jan Swammerdam|swammerdam","Nicolas Steno|steno","Giovanni Borelli|borelli","Thomas Willis|willis","Francesco Redi|redi","John Flamsteed|flamsteed","Edme Mariotte|mariotte","Jeremiah Horrocks|horrocks","Simon Stevin|stevin","Willebrord Snellius|snell|snellius","Hans Lipperhey|lippershey|lipperhey","Gabriele Falloppio|fallopius|falloppio","Maria Sibylla Merian|merian","Bonaventura Cavalieri|cavalieri","Jan Baptist van Helmont|van helmont|helmont","Nehemiah Grew|grew","Isaac Barrow|barrow","John Wallis|wallis","Giordano Bruno|bruno"]},
nope:{"albert einstein":"20th century.","einstein":"20th century.","aristotle":"Ancient Greece.","leonardo da vinci":"Died in 1519, before 1543.","charles darwin":"19th century.","darwin":"19th century.","benjamin franklin":"18th century."}},

{id:"renart",q:"Name an Italian Renaissance artist",t:{
 10:["Leonardo da Vinci|leonardo|da vinci","Michelangelo"],
 25:["Raphael|raffaello","Donatello","Sandro Botticelli|botticelli"],
 50:["Titian|tiziano","Giotto","Filippo Brunelleschi|brunelleschi","Masaccio","Giovanni Bellini|bellini","Tintoretto","Lorenzo Ghiberti|ghiberti","Fra Angelico|angelico"],
 75:["Andrea del Verrocchio|verrocchio","Andrea Mantegna|mantegna","Piero della Francesca","Giorgione","Pietro Perugino|perugino","Domenico Ghirlandaio|ghirlandaio","Correggio","Paolo Veronese|veronese","Paolo Uccello|uccello","Filippo Lippi|fra filippo lippi","Benvenuto Cellini|cellini","Donato Bramante|bramante"],
 100:["Leon Battista Alberti|alberti","Andrea Palladio|palladio","Pontormo","Bronzino","Parmigianino","Luca Signorelli|signorelli","Pisanello","Sofonisba Anguissola|anguissola","Andrea del Sarto|del sarto","Filippino Lippi","Benozzo Gozzoli|gozzoli","Antonello da Messina|antonello","Vittore Carpaccio|carpaccio","Lorenzo Lotto|lotto","Antonio del Pollaiuolo|pollaiuolo","Luca della Robbia|della robbia","Jacopo della Quercia|della quercia","Giulio Romano","Sodoma","Pinturicchio","Domenico Veneziano","Andrea del Castagno|castagno","Giorgio Vasari|vasari","Giambologna","Michelozzo","Desiderio da Settignano"]},
nope:{"caravaggio":"Usually classed as Baroque.","bernini":"Baroque.","artemisia gentileschi":"Baroque.","jan van eyck":"Flemish, not Italian.","van eyck":"Flemish, not Italian.","albrecht durer":"German, not Italian.","durer":"German, not Italian.","rembrandt":"Dutch Golden Age.","cimabue":"Pre-Renaissance (died about 1302)."}},

{id:"chiefjustice",q:"Name a Chief Justice of the U.S. Supreme Court",t:{
 10:["John Marshall|marshall"],
 25:["Earl Warren|warren","John Roberts|roberts"],
 50:["William Rehnquist|rehnquist","Roger Taney|taney","William Howard Taft|taft","Warren Burger|burger"],
 75:["John Jay|jay","Charles Evans Hughes|hughes","Salmon P. Chase|salmon chase|chase","Oliver Ellsworth|ellsworth","Harlan Fiske Stone|stone","Fred Vinson|vinson"],
 100:["John Rutledge|rutledge","Morrison Waite|waite","Melville Fuller|fuller","Edward Douglass White|edward white"]},
nope:{"thurgood marshall":"Associate Justice, never Chief.","ruth bader ginsburg":"Associate Justice, never Chief.","sandra day oconnor":"Associate Justice, never Chief.","clarence thomas":"Associate Justice, never Chief.","oliver wendell holmes":"Associate Justice, never Chief.","antonin scalia":"Associate Justice, never Chief."}},

{id:"vp",q:"Name a U.S. vice president who never became president",t:{
 10:["Dick Cheney|cheney","Al Gore|gore","Mike Pence|pence","Kamala Harris|harris"],
 25:["Aaron Burr|burr","Dan Quayle|quayle","Walter Mondale|mondale","JD Vance|j d vance|vance"],
 50:["Spiro Agnew|agnew","Nelson Rockefeller|rockefeller","Hubert Humphrey|humphrey","Henry Wallace|wallace","John C. Calhoun|calhoun"],
 75:["John Nance Garner|garner","Charles Dawes|dawes","Alben Barkley|barkley","Elbridge Gerry|gerry","George Clinton","John C. Breckinridge|breckinridge","Hannibal Hamlin|hamlin","Adlai Stevenson I|adlai stevenson"],
 100:["Daniel Tompkins|tompkins","Richard Mentor Johnson","George M. Dallas|dallas","William R. King","Schuyler Colfax|colfax","Henry Wilson","William Wheeler|wheeler","Thomas Hendricks|hendricks","Levi Morton|morton","Garret Hobart|hobart","Charles Fairbanks|fairbanks","James S. Sherman|sherman","Thomas R. Marshall","Charles Curtis|curtis"]},
nope:{"joe biden":"Became president in 2021.","lyndon johnson":"Became president.","richard nixon":"Became president.","gerald ford":"Became president.","george h w bush":"Became president.","harry truman":"Became president.","calvin coolidge":"Became president.","theodore roosevelt":"Became president.","thomas jefferson":"Became president.","john adams":"Became president.","martin van buren":"Became president.","andrew johnson":"Became president.","chester arthur":"Became president.","millard fillmore":"Became president.","john tyler":"Became president."}},

{id:"polar",q:"Name an explorer of the Arctic or Antarctic before 1960",t:{
 10:["Roald Amundsen|amundsen","Robert Falcon Scott|scott|captain scott","Ernest Shackleton|shackleton"],
 25:["Robert Peary|peary"],
 50:["Richard Byrd|byrd","Fridtjof Nansen|nansen","Matthew Henson|henson","John Franklin|franklin","Douglas Mawson|mawson"],
 75:["Frederick Cook","James Cook|cook|captain cook","Lawrence Oates|oates","James Clark Ross|ross","Umberto Nobile|nobile","Edmund Hillary|hillary","William Edward Parry|parry","Edward Wilson|wilson","Tom Crean|crean"],
 100:["Vivian Fuchs|fuchs","Lincoln Ellsworth|ellsworth","Hubert Wilkins|wilkins","Adolf Erik Nordenskiöld|nordenskiold","Fabian von Bellingshausen|bellingshausen","Jules Dumont d'Urville|dumont d urville|d urville","Henry Bowers|bowers","Edgar Evans","Frank Worsley|worsley","Carsten Borchgrevink|borchgrevink","Salomon August Andrée|andree","Adrien de Gerlache|de gerlache|gerlache","Otto Sverdrup|sverdrup","Knud Rasmussen|rasmussen","Frank Wild|wild","Charles Wilkes|wilkes","Elisha Kent Kane|kane","Vitus Bering|bering","Willem Barentsz|barentsz|barents","Henry Hudson|hudson","Martin Frobisher|frobisher","Nobu Shirase|shirase","Erich von Drygalski|drygalski","Jean-Baptiste Charcot|charcot","William Speirs Bruce|bruce","Apsley Cherry-Garrard|cherry garrard","Finn Ronne|ronne","Paul Siple|siple"]},
nope:{"neil armstrong":"The Moon, not the poles.","christopher columbus":"Never went near the poles.","columbus":"Never went near the poles.","jacques cousteau":"An ocean explorer, mostly after 1960."}},

{id:"wonders",q:"Name a Wonder of the World, ancient or modern",t:{
 10:["Great Pyramid of Giza|great pyramid|pyramids|pyramids of giza|pyramid of giza|giza","Great Wall of China|great wall","Colosseum|coliseum|roman colosseum"],
 25:["Taj Mahal","Machu Picchu","Hanging Gardens of Babylon|hanging gardens","Colossus of Rhodes|colossus","Petra"],
 50:["Christ the Redeemer|cristo redentor","Chichén Itzá|chichen itza","Lighthouse of Alexandria|pharos|pharos of alexandria","Statue of Zeus at Olympia|statue of zeus","Panama Canal","Empire State Building","Golden Gate Bridge"],
 75:["Temple of Artemis at Ephesus|temple of artemis|artemision","Mausoleum at Halicarnassus|mausoleum|mausoleum of halicarnassus","Channel Tunnel|chunnel","CN Tower"],
 100:["Itaipu Dam|itaipu","Delta Works|north sea protection works|zuiderzee works"]},
nope:{"stonehenge":"Not on the ancient list or either modern list.","parthenon":"Not on the ancient list or either modern list.","sphinx":"Not on the ancient list or either modern list.","great sphinx":"Not on the ancient list or either modern list.","eiffel tower":"Not on the ancient list or either modern list.","statue of liberty":"A 2007 finalist, but not chosen.","angkor wat":"A 2007 finalist, but not chosen.","alhambra":"A 2007 finalist, but not chosen.","sydney opera house":"A 2007 finalist, but not chosen.","hagia sophia":"A 2007 finalist, but not chosen.","mount rushmore":"Not on the ancient list or either modern list.","grand canyon":"A natural wonder, not on these lists."}},

{id:"revolution",q:"Name a political revolution that began before 1950",t:{
 10:["French Revolution|french","American Revolution|american"],
 25:["Russian Revolution|russian|october revolution|bolshevik revolution"],
 50:["Glorious Revolution|glorious","Haitian Revolution|haitian","Mexican Revolution|mexican","Xinhai Revolution|xinhai|1911 revolution|chinese revolution","Texas Revolution|texas","February Revolution","Chinese Communist Revolution|communist revolution"],
 75:["Revolutions of 1848|1848|springtime of nations","Young Turk Revolution|young turk","July Revolution|1830 revolution","Belgian Revolution|belgian","Greek War of Independence|greek revolution","Hungarian Revolution of 1848|hungarian revolution","Easter Rising","German Revolution|november revolution","Dutch Revolt|eighty years war"],
 100:["Persian Constitutional Revolution|iranian constitutional revolution|constitutional revolution","5 October 1910 Revolution|portuguese revolution","Egyptian Revolution of 1919|egyptian revolution","May Revolution|argentine revolution","Brazilian Revolution of 1930|revolution of 1930","Spanish Revolution of 1868|la gloriosa","Neapolitan Revolution","Philippine Revolution|philippine"]},
nope:{"cuban revolution":"Began in 1953.","iranian revolution":"The famous one was in 1979.","velvet revolution":"1989.","industrial revolution":"Economic, not political.","cultural revolution":"Began in 1966.","carnation revolution":"1974.","scientific revolution":"Not a political revolution.","meiji restoration":"Usually called a restoration rather than a revolution."}},

{id:"mesocity",q:"Name a city of ancient Mesopotamia",t:{
 10:["Babylon"],
 25:["Ur","Nineveh","Uruk|erech|warka"],
 50:["Nippur","Akkad|agade","Assur|ashur","Lagash","Eridu","Kish","Mari","Nimrud|kalhu|calah"],
 75:["Sippar","Larsa","Isin","Umma","Shuruppak","Eshnunna","Girsu","Dur-Sharrukin|khorsabad|dur sharrukin","Ctesiphon","Seleucia|seleucia on the tigris","Nuzi","Arbela|erbil|arbil","Borsippa","Kutha|cuthah"],
 100:["Adab","Bad-tibira|bad tibira","Larak","Tell Brak|nagar","Shubat-Enlil|tell leilan","Terqa","Emar","Harran","Der","Dilbat","Marad","Zabalam","Ekallatum","Kar-Tukulti-Ninurta","Tutub","Hamoukar","Tepe Gawra"]},
nope:{"jericho":"In the Levant.","memphis":"Egyptian.","thebes":"Egyptian (or Greek).","jerusalem":"In the Levant.","persepolis":"Persian.","baghdad":"Founded in 762 CE.","susa":"Elamite, east of Mesopotamia.","damascus":"In the Levant."}},

{id:"engmonarch",q:"Name a monarch of England before 1603",t:{
 10:["Henry VIII|henry the eighth","Elizabeth I"],
 25:["William the Conqueror|william i","Richard the Lionheart|richard i|richard lionheart","Richard III","Mary I|bloody mary"],
 50:["Henry V","Edward I|longshanks","King John|john|john lackland","Henry VII","Alfred the Great|alfred","Edward the Confessor","Edward VI","Henry II"],
 75:["Harold Godwinson|harold ii|harold","Edward III","Richard II","Henry IV","Henry VI","Edward IV","Henry III","Edward II","Stephen","Æthelstan|athelstan","Cnut|canute","William II|william rufus","Henry I","Lady Jane Grey|jane grey"],
 100:["Edward V","Edgar the Peaceful|edgar","Æthelred the Unready|aethelred|ethelred","Edmund Ironside","Harold Harefoot","Harthacnut","Edward the Martyr","Edmund I","Eadred","Eadwig|edwy","Edgar Ætheling|edgar atheling","Sweyn Forkbeard|sweyn","Empress Matilda|matilda","Edward the Elder"]},
nope:{"elizabeth ii":"Reigned from 1952.","james i":"Became king of England in 1603.","victoria":"Reigned from 1837.","arthur":"Legendary.","king arthur":"Legendary.","macbeth":"King of Scotland.","robert the bruce":"King of Scotland.","mary queen of scots":"Queen of Scotland."}},

{id:"france",q:"Name a ruler of France before 1800",t:{
 10:["Louis XIV|sun king","Charlemagne","Louis XVI"],
 25:["Napoleon Bonaparte|napoleon|bonaparte","Louis XV"],
 50:["Louis XIII","Henry IV|henri iv","Francis I|francois i","Clovis I|clovis","Hugh Capet|hugues capet","Philip II Augustus|philip augustus|philip ii","Louis IX|saint louis|st louis"],
 75:["Charles VII","Philip IV|philip the fair","Pepin the Short|pepin|pippin","Louis XI","Henry II|henri ii","Charles IX","Catherine de' Medici|catherine de medici","Louis the Pious"],
 100:["Charles the Bald","Francis II|francois ii","Henry III|henri iii","Charles V|charles the wise","Charles VI|charles the mad","Louis VII","Louis VI","Philip VI","John II|jean ii","Louis XII","Charles VIII","Dagobert I|dagobert","Robert II|robert the pious","Henry I","Philip I","Louis VIII","Philip III","Louis X","Philip V","Charles IV"]},
nope:{"charles martel":"Mayor of the palace, never king.","joan of arc":"A military leader, never a ruler.","marie antoinette":"Queen consort; she never ruled.","robespierre":"A revolutionary leader, never head of state.","napoleon iii":"Ruled from 1848.","louis xviii":"Reigned from 1814.","charles de gaulle":"20th century."}},

{id:"africa",q:"Name a kingdom or empire based in Africa before 1900",t:{
 10:["Ancient Egypt|egypt","Mali Empire|mali"],
 25:["Zulu Kingdom|zulu","Ghana Empire|ghana","Songhai","Kush|kushite|nubia","Carthage|carthaginian"],
 50:["Aksum|axum|aksumite","Ethiopian Empire|ethiopia|abyssinia","Great Zimbabwe|zimbabwe","Kingdom of Benin|benin","Ashanti|asante","Kingdom of Kongo|kongo","Dahomey","Mutapa|monomotapa|mwenemutapa","Kanem-Bornu|kanem|bornu","Morocco","Numidia","Ptolemaic Kingdom|ptolemaic"],
 75:["Oyo","Buganda","Sokoto Caliphate|sokoto","Mapungubwe","Kilwa|kilwa sultanate","Luba","Lunda","Ndongo","Jolof|wolof","Kerma","Ife","Mauretania","Hausa kingdoms|hausa","Rwanda","Merina|imerina|madagascar","Sultanate of Zanzibar|zanzibar","Lesotho|basotho","Swazi|eswatini","Kano","Fatimid Caliphate|fatimid","Mamluk Sultanate|mamluk","Almoravid","Almohad"],
 100:["Bunyoro","Ajuran","Adal","Makuria","Alodia","Nobatia","Wadai","Kaabu","Takrur|tekrur","Ndwandwe","Mthethwa","Kuba","Rozvi|rozwi","Funj|sennar","Darfur","Bamum","Vandal Kingdom|vandals","Ayyubid"]},
nope:{"south africa":"A union formed in 1910.","rome":"Based in Europe.","ottoman":"Based in Anatolia, though it ruled parts of Africa.","liberia":"A republic, not a kingdom."}},

{id:"civilrights",q:"Name a leader of the American civil rights movement of the 1950s and 1960s",t:{
 10:["Martin Luther King Jr.|martin luther king|mlk|king","Rosa Parks|parks"],
 25:["Malcolm X|malcolm","John Lewis|lewis","Thurgood Marshall|marshall"],
 50:["Medgar Evers|evers","Ralph Abernathy|abernathy","Bayard Rustin|rustin","Fannie Lou Hamer|hamer","Ella Baker","Stokely Carmichael|carmichael|kwame ture","A. Philip Randolph|randolph","Jesse Jackson","Andrew Young","James Meredith|meredith","Ruby Bridges|bridges","Coretta Scott King|coretta"],
 75:["Fred Shuttlesworth|shuttlesworth","Diane Nash","James Farmer","Roy Wilkins","Whitney Young","Julian Bond","Dorothy Height","Claudette Colvin|colvin","Daisy Bates","James Bevel|bevel","Bob Moses","Huey Newton","Angela Davis","Septima Clark","Joseph Lowery|lowery","Hosea Williams","James Baldwin|baldwin"],
 100:["Constance Baker Motley|motley","C. T. Vivian|ct vivian","Wyatt Tee Walker","Amelia Boynton|amelia boynton robinson","Jo Ann Robinson","E. D. Nixon|ed nixon","Viola Liuzzo|liuzzo","Dick Gregory","Harry Belafonte|belafonte","Glenn Smiley","Bernard Lafayette","James Lawson","John Doar","Unita Blackwell","Gloria Richardson"]},
nope:{"frederick douglass":"A 19th-century abolitionist.","harriet tubman":"19th century.","barack obama":"Born in 1961.","booker t washington":"Died in 1915.","abraham lincoln":"19th century."}},

{id:"greekphil",q:"Name a philosopher of ancient Greece",t:{
 10:["Socrates","Plato","Aristotle"],
 25:["Pythagoras","Diogenes|diogenes of sinope"],
 50:["Epicurus","Heraclitus","Democritus","Thales","Zeno|zeno of elea|zeno of citium","Parmenides"],
 75:["Anaximander","Anaxagoras","Empedocles","Protagoras","Xenophanes","Pyrrho","Plotinus","Hypatia","Antisthenes","Theophrastus","Chrysippus","Gorgias","Anaximenes","Leucippus","Epictetus"],
 100:["Cleanthes","Aristippus","Carneades","Speusippus","Xenocrates","Arcesilaus","Proclus","Porphyry","Iamblichus","Philolaus","Melissus","Crates","Hipparchia","Timon","Strato","Euclid of Megara","Prodicus","Hippias","Thrasymachus","Posidonius","Panaetius","Sextus Empiricus","Alcmaeon"]},
nope:{"confucius":"Chinese.","seneca":"Roman.","marcus aurelius":"Roman, though he wrote in Greek.","cicero":"Roman.","homer":"A poet, not a philosopher.","herodotus":"A historian."}},

{id:"medbattle",q:"Name a battle fought in Europe between 500 and 1500 CE",t:{
 10:["Hastings"],
 25:["Agincourt","Crécy|crecy","Tours|poitiers 732"],
 50:["Bannockburn","Stirling Bridge","Poitiers","Bosworth|bosworth field","Orléans|orleans|siege of orleans","Lechfeld","Grunwald|tannenberg","Fall of Constantinople|constantinople|siege of constantinople","Kosovo|kosovo polje","Stamford Bridge"],
 75:["Las Navas de Tolosa","Legnano","Bouvines","Golden Spurs|courtrai|kortrijk","Battle on the Ice|lake peipus","Kulikovo","Towton","Falkirk","Mohi","Legnica|liegnitz","Sluys","Nicopolis","Varna","Formigny","Castillon","Lewes","Evesham","Maldon","Brunanburh","Clontarf","Edington","Roncevaux|roncesvalles","Morgarten"],
 100:["Lincoln","Battle of the Standard|northallerton","Sempach","Laupen","Visby","Grandson","Morat|murten","Nancy","Aljubarrota","Nájera|najera","Halidon Hill","Neville's Cross|nevilles cross","Otterburn","Shrewsbury","St Albans|saint albans","Barnet","Tewkesbury","Wakefield","Verneuil","Patay","Benevento","Tagliacozzo","Montaperti","Campaldino","Fornovo","Kressenbrunn","Marchfeld|durnkrut"]},
nope:{"hattin":"Fought in the Holy Land.","manzikert":"Fought in Anatolia.","ankara":"Fought in Anatolia.","mohacs":"Fought in 1526.","lepanto":"Fought in 1571.","waterloo":"Fought in 1815.","marathon":"Fought in 490 BCE.","thermopylae":"Fought in 480 BCE."}},

{id:"ottoman",q:"Name an Ottoman sultan",t:{
 10:["Suleiman the Magnificent|suleiman|suleiman i|suleyman"],
 25:["Mehmed II|mehmed the conqueror|mehmet ii|mehmed","Osman I|osman"],
 50:["Selim I|selim the grim|selim","Bayezid I|bayezid|beyazid","Murad I|murad","Orhan","Abdul Hamid II|abdulhamid ii|abdul hamid"],
 75:["Murad II","Mehmed IV","Selim III","Mahmud II","Bayezid II","Mehmed VI"],
 100:["Selim II","Murad IV","Ahmed I","Abdulmejid I|abdulmejid","Mehmed V","Abdulaziz","Mustafa I","Osman II","Mehmed I","Mehmed III","Murad III","Murad V","Ibrahim|ibrahim i","Suleiman II","Ahmed II","Mustafa II","Ahmed III","Mahmud I","Osman III","Mustafa III","Abdul Hamid I|abdulhamid i","Mustafa IV"]},
nope:{"ataturk":"Founded the Turkish Republic; never a sultan.","mustafa kemal ataturk":"Founded the Turkish Republic; never a sultan.","saladin":"An Ayyubid sultan, not Ottoman.","hurrem":"Suleiman's wife.","roxelana":"Suleiman's wife.","vlad the impaler":"Prince of Wallachia, an Ottoman enemy."}},

{id:"states",q:"Name a U.S. state admitted to the Union in 1850 or later",t:{
 10:["Alaska","Hawaii","California"],
 25:["Arizona","Utah","Oklahoma","New Mexico","Washington|washington state","Colorado","Nevada"],
 50:["Oregon","Kansas","Nebraska","Montana","Idaho","Wyoming","North Dakota","South Dakota","West Virginia"],
 75:["Minnesota"]},
nope:{"texas":"Admitted in 1845.","florida":"Admitted in 1845.","iowa":"Admitted in 1846.","wisconsin":"Admitted in 1848.","puerto rico":"A territory, not a state.","washington dc":"Not a state.","dc":"Not a state.","michigan":"Admitted in 1837."}},

{id:"pres20",q:"Name a U.S. president who took office in the 20th century",t:{
 10:["Franklin D. Roosevelt|fdr|franklin roosevelt|roosevelt","John F. Kennedy|jfk|kennedy","Ronald Reagan|reagan"],
 25:["Theodore Roosevelt|teddy roosevelt|teddy","Richard Nixon|nixon","Dwight D. Eisenhower|eisenhower|ike","Bill Clinton|clinton","Harry S. Truman|truman"],
 50:["Woodrow Wilson|wilson","Lyndon B. Johnson|lbj|lyndon johnson|johnson","Jimmy Carter|carter","George H. W. Bush|george bush|bush|george hw bush|bush sr","Gerald Ford|ford","Herbert Hoover|hoover"],
 75:["Calvin Coolidge|coolidge","William Howard Taft|taft","Warren G. Harding|harding"]},
nope:{"george w bush":"Took office in 2001.","barack obama":"Took office in 2009.","obama":"Took office in 2009.","donald trump":"Took office in 2017.","trump":"Took office in 2017.","joe biden":"Took office in 2021.","biden":"Took office in 2021.","william mckinley":"Took office in 1897.","mckinley":"Took office in 1897.","abraham lincoln":"19th century."}},

{id:"royalhouse",q:"Name a European royal house or dynasty",t:{
 10:["Habsburg|hapsburg","Tudor","Romanov|romanovs"],
 25:["Bourbon","Stuart|stewart","Plantagenet","Windsor","Medici","York","Lancaster"],
 50:["Hohenzollern","Valois","Capetian","Carolingian","Hanover|hanoverian","Savoy","Orange-Nassau|orange|nassau","Merovingian","Normandy|norman","Saxe-Coburg and Gotha|saxe coburg|saxe coburg gotha","Bonaparte","Ottoman|osmanli"],
 75:["Wittelsbach","Jagiellonian|jagiellon","Vasa","Oldenburg","Braganza|braganca","Trastámara|trastamara","Sforza","Este","Visconti","Angevin|anjou","Wessex","Piast","Árpád|arpad","Rurikid|rurik","Bernadotte","Ottonian","Hohenstaufen|staufer","Palaiologos|palaeologus","Komnenos|comnenus"],
 100:["Glücksburg|glucksburg","Wettin","Luxembourg","Přemyslid|premyslid","Holstein-Gottorp|holstein gottorp","Hesse","Godwin","Gonzaga","Farnese","Hauteville","Salian","Welf|guelph","Lusignan","Macedonian dynasty","Dunkeld","Bruce","Grimaldi","Liechtenstein","Orléans|orleans"]},
nope:{"ming":"Chinese, not European.","tokugawa":"Japanese, not European.","kennedy":"An American political family, not royalty.","rothschild":"A banking family, not royalty."}},

{id:"yalta",q:"Name someone who attended the Yalta or Potsdam conference in 1945",t:{
 10:["Winston Churchill|churchill","Franklin D. Roosevelt|fdr|roosevelt|franklin roosevelt","Joseph Stalin|stalin"],
 25:["Harry S. Truman|truman"],
 50:["Clement Attlee|attlee","Vyacheslav Molotov|molotov"],
 75:["Anthony Eden|eden","James Byrnes|byrnes","Edward Stettinius|stettinius","Harry Hopkins|hopkins","Averell Harriman|harriman","George Marshall|marshall"],
 100:["Alger Hiss|hiss","Andrei Gromyko|gromyko","Ernest Bevin|bevin","Charles Bohlen|bohlen","Alan Brooke|alanbrooke","William Leahy|leahy","Ernest King","Andrei Vyshinsky|vyshinsky","Lavrentiy Beria|beria","Alexander Cadogan|cadogan","Sarah Churchill","Anna Roosevelt","Ivan Maisky|maisky","Hastings Ismay|ismay","Charles Portal|portal","Henry Arnold|hap arnold"]},
nope:{"charles de gaulle":"Not invited to either conference.","de gaulle":"Not invited to either conference.","adolf hitler":"Dead by then.","hitler":"Dead by then.","mussolini":"Dead by then.","chiang kai shek":"Attended Cairo in 1943, not Yalta or Potsdam."}},

{id:"confed",q:"Name a state that seceded and joined the Confederacy",t:{
 10:["South Carolina","Virginia"],
 25:["Georgia","Alabama","Mississippi","Texas"],
 50:["Louisiana","Tennessee","North Carolina"],
 75:["Florida","Arkansas"]},
nope:{"kentucky":"A border state that stayed in the Union.","missouri":"A border state that stayed in the Union.","maryland":"A border state that stayed in the Union.","delaware":"A border state that stayed in the Union.","west virginia":"Split from Virginia to stay with the Union.","oklahoma":"Indian Territory then, not a state."}},

{id:"hre",q:"Name a Holy Roman Emperor",t:{
 10:["Charlemagne","Frederick Barbarossa|barbarossa|frederick i"],
 25:["Charles V","Otto I|otto the great"],
 50:["Frederick II","Maximilian I","Joseph II","Henry IV","Rudolf I|rudolf of habsburg","Francis II"],
 75:["Rudolf II","Sigismund","Charles IV","Leopold I","Ferdinand I","Ferdinand II","Ferdinand III","Frederick III","Charles VI","Louis the Pious"],
 100:["Conrad II","Henry II","Henry III","Henry V","Henry VI","Henry VII","Lothair III","Otto II","Otto III","Otto IV","Louis IV|louis the bavarian","Matthias","Charles VII","Francis I","Leopold II","Joseph I","Maximilian II","Lothair I","Arnulf|arnulf of carinthia","Charles the Bald"]},
nope:{"napoleon":"Emperor of the French, not Holy Roman Emperor.","augustus":"A Roman emperor, centuries earlier.","constantine":"A Roman emperor, centuries earlier.","kaiser wilhelm":"German Emperor, after the Holy Roman Empire ended in 1806.","wilhelm ii":"German Emperor, after the Holy Roman Empire ended in 1806."}}
];
