// Strata question bank. Add new prompts at the END, each with a unique id. Never reorder:
// ids link saved results to prompts, and the daily schedule depends on the order.
// t: answers by points (10 Contemporary, 25 Renaissance, 50 Medieval, 75 Ancient, 100 Pre-History).
// Each answer is "Display name|alias|alias". nope: tempting wrong answers and why they don't count.
// since: "YYYY-MM-DD" (optional). Give new prompts tomorrow's date or later so the cycle in progress is never reshuffled.
// Never delete a prompt: replace it in place instead, or every upcoming day reshuffles.
window.QUESTIONS=[
{id:"pres",topic:"uspolitics",q:"Name a U.S. president who took office before 1900",t:{
 10:["George Washington|washington","Abraham Lincoln|lincoln|abe lincoln"],
 25:["Thomas Jefferson|jefferson","John Adams|adams","Andrew Jackson|jackson","Ulysses S. Grant|grant|ulysses grant","James Madison|madison","James Monroe|monroe","John Quincy Adams|quincy adams|jqa"],
 50:["Martin Van Buren|van buren","William Henry Harrison|harrison","James K. Polk|polk|james polk","Millard Fillmore|fillmore","James Buchanan|buchanan","Andrew Johnson|johnson","James Garfield|garfield","Grover Cleveland|cleveland","William McKinley|mckinley"],
 75:["John Tyler|tyler","Zachary Taylor|taylor","Franklin Pierce|pierce","Chester A. Arthur|arthur|chester arthur"],
 100:["Rutherford B. Hayes|hayes|rutherford hayes","Benjamin Harrison|ben harrison"]},
nope:{"theodore roosevelt":"Took office in 1901.","teddy roosevelt":"Took office in 1901.","benjamin franklin":"Never president.","alexander hamilton":"Never president."}},

{id:"rome",topic:"rome",q:"Name a Roman emperor",t:{
 10:["Augustus|octavian|caesar augustus","Nero"],
 25:["Caligula","Marcus Aurelius|aurelius","Constantine|constantine the great","Tiberius","Claudius","Hadrian","Trajan","Commodus"],
 50:["Vespasian","Titus","Domitian","Diocletian","Septimius Severus|severus","Caracalla","Justinian"],
 75:["Nerva","Antoninus Pius|antoninus","Galba","Otho","Vitellius","Elagabalus|heliogabalus","Aurelian","Theodosius|theodosius the great","Valerian","Julian|julian the apostate","Valentinian"],
 100:["Romulus Augustulus","Pertinax","Didius Julianus","Maximinus Thrax","Philip the Arab","Gordian III|gordian","Probus","Jovian","Macrinus","Honorius","Gallienus","Decius","Lucius Verus","Galerius","Majorian"]},
nope:{"julius caesar":"Dictator, never emperor.","caesar":"Julius Caesar was dictator, never emperor.","pompey":"A general, never emperor."}},

{id:"cw",topic:"ushistory",q:"Name a battle of the American Civil War",t:{
 10:["Gettysburg"],
 25:["Antietam|sharpsburg","Bull Run|manassas|first bull run|second bull run","Fort Sumter|sumter","Shiloh|pittsburg landing","Vicksburg"],
 50:["Fredericksburg","Chancellorsville","Chickamauga","Atlanta","Petersburg","Appomattox|appomattox court house","Chattanooga","Capture of New Orleans|new orleans","Corinth|siege of corinth"],
 75:["Cold Harbor","The Wilderness|wilderness","Spotsylvania|spotsylvania court house","Franklin","Nashville","Mobile Bay","Fort Donelson","Lookout Mountain","Hampton Roads|monitor and merrimack|monitor vs merrimack","Fort Wagner|battery wagner","Yorktown|siege of yorktown 1862","Ball's Bluff|leesburg","Mill Springs|logan's cross roads","Fort Henry","Roanoke Island","Island Number Ten|island no 10|island ten|new madrid","Kernstown","Fort Pulaski","Winchester|third winchester|opequon","Beaver Dam Creek|mechanicsville","Savage's Station","Glendale|frayser's farm","Cedar Mountain","Chantilly|ox hill","Harpers Ferry","South Mountain|boonsboro","Prairie Grove","Chickasaw Bayou","Arkansas Post|fort hindman","Kelly's Ford","Port Gibson","Salem Church","Big Black River Bridge|big black river","Port Hudson|siege of port hudson","Milliken's Bend","Lawrence Massacre|quantrill's raid|lawrence raid","Bristoe Station","Missionary Ridge","Mine Run","Mansfield|sabine cross roads","Pleasant Hill","Yellow Tavern","Resaca","New Market","North Anna","Brice's Crossroads|brice's cross roads","Fort Stevens","Peachtree Creek","Ezra Church","The Crater|crater|battle of the crater","Jonesborough|jonesboro","Fisher's Hill","Allatoona","Westport","Spring Hill","Fort Fisher","Hatcher's Run","Bentonville","Fort Stedman","Five Forks","Sailor's Creek|sayler's creek","Palmito Ranch|palmito hill","Cherbourg|sinking of css alabama|kearsarge and alabama"],
 100:["Stones River|murfreesboro","Pea Ridge|elkhorn tavern","Wilson's Creek|wilsons creek","Glorieta Pass","Seven Pines|fair oaks","Malvern Hill","Perryville","Olustee","Cedar Creek","Brandy Station","Monocacy","Fort Pillow","Gaines' Mill|gaines mill","Kennesaw Mountain","Champion Hill","Valverde","Sewell's Point","Aquia Creek","Philippi","Big Bethel","Boonville","Hoke's Run","Carthage","Rich Mountain","Blackburn's Ford","Kessler's Cross Lanes","Hatteras Inlet|hatteras inlet batteries|hatteras","Dry Wood Creek","Carnifex Ferry","Cheat Mountain","Lexington","Blue Mills Landing","Barbourville","Greenbrier River","Santa Rosa Island","Camp Wildcat","Fredericktown","Springfield","Belmont","Ivy Mountain","Round Mountain","Chusto-Talasah","Camp Allegheny","Rowlett's Station","Dranesville","Chustenahlah","Mount Zion Church","Cockpit Point","Hancock","Roan's Tan Yard","Middle Creek","New Bern","Fort Macon","Forts Jackson and St. Philip|fort jackson|fort st philip","South Mills","Williamsburg","Eltham's Landing","McDowell","Drewry's Bluff","Princeton Court House","Front Royal","Hanover Court House","Tranter's Creek","Memphis","Cross Keys","Port Republic","Secessionville","Saint Charles|st charles","Simmon's Bluff","Oak Grove","Garnett's and Golding's Farm|garnetts farm","Tampa","White Oak Swamp","Cotton Plant|hill's plantation","Baton Rouge","Kirksville","Donaldsonville","Independence","Lone Jack","Rappahannock Station","Thoroughfare Gap","Richmond","Munfordville","Shepherdstown","Iuka","Sabine Pass","Newtonia","Saint John's Bluff|st johns bluff","Galveston","Hatchie Bridge","Old Fort Wayne","Georgia Landing","Clark's Mill","Cane Hill","Hartsville","Kinston","White Hall","Goldsborough Bridge","Jackson","Parker's Cross Roads","Hartville","Dover","Fort McAllister","Thompson's Station","Fort Anderson","Vaught's Hill","Brentwood","Washington, North Carolina","Charleston Harbor","Suffolk|siege of suffolk|fort huger","Fort Bisland","Irish Bend","Vermilion Bayou","Cape Girardeau","Grand Gulf","Snyder's Bluff","Day's Gap","Chalk Bluff","Raymond","Plains Store","Lake Providence","Aldie","Middleburg","LaFourche Crossing","Upperville","Hoover's Gap","Goodrich's Landing","Hanover","Cabin Creek","Helena","Williamsport","Corydon","Kock's Plantation","Grimball's Landing","Honey Springs","Buffington Island","Manassas Gap","Salineville","Devil's Backbone","Bayou Fourche","Davis's Cross Roads","Blountville","Stirling's Plantation","Baxter Springs","Blue Springs","Auburn","Fort Brooke","Buckland Mills","Pine Bluff","Wauhatchie","Collierville","Droop Mountain","Campbell's Station","Ringgold Gap","Fort Sanders","Bean's Station","Mossy Creek","Dandridge","Athens","Fair Garden","Morton's Ford","Middle Boggy Depot","Meridian","Okolona","Dalton","Walkerton","Fort DeRussy","Paducah","Elkin's Ferry","Prairie D'Ane","Blair's Landing","Plymouth","Poison Spring","Monett's Ferry","Marks' Mills","Jenkins' Ferry","Albemarle Sound","Port Walthall Junction","Rocky Face Ridge","Swift Creek","Cloyd's Mountain","Chester Station","Cove Mountain","Proctor's Creek","Mansura","Adairsville","Yellow Bayou","Ware Bottom Church","Wilson's Wharf","New Hope Church","Dallas","Pickett's Mill","Haw's Shop","Totopotomoy Creek","Old Church","Piedmont","Old River Lake","Marietta","Cynthiana","Trevilian Station","Lynchburg","Jerusalem Plank Road","Kolb's Farm","Saint Mary's Church","Staunton River Bridge","Sappony Church","Ream's Station","Tupelo","Cool Spring","Rutherford's Farm","Deep Bottom","Folck's Mill","Utoy Creek","Moorefield","Guard Hill","Globe Tavern|weldon railroad","Lovejoy's Station","Summit Point","Smithfield Crossing","Berryville","Fort Davidson|pilot knob","Chaffin's Farm|new market heights","Peebles' Farm","Saltville","Darbytown Road","Tom's Brook","Glasgow","Little Blue River","Byram's Ford","Marais des Cygnes","Mine Creek","Marmiton River","Decatur","Boydton Plank Road","Johnsonville","Bull's Gap","Griswoldville","Columbia","Buck Head Creek","Honey Hill","Waynesboro","Marion","Rivers' Bridge","Wilmington","Natural Bridge","Wyse Fork","Monroe's Cross Roads","Averasborough|averasboro","Spanish Fort","Lewis's Farm","White Oak Road","Dinwiddie Court House","Selma","Sutherland's Station","Namozine Church","Amelia Springs","Rice's Station","High Bridge","Cumberland Church","Appomattox Station","Fort Blakeley","Gloucester Point","Fairfax Court House","Arlington Mills","Pig Point","Cole Camp","Mathias Point","Corrick's Ford","Scary Creek","Mesilla","Lewinsville","Canada Alamosa","Cockle Creek","Head of Passes","Port Royal","Blackwater Creek","Sacramento","Elizabeth City","Stanwix Station","Peralta","Picacho Pass","Whitney's Lane","Tucson","Lewisburg","Pocotaligo","Good's Farm","Nueces","Compton's Ferry","Britton's Lane","Charleston","Crampton's Gap","Raid on Chambersburg|chambersburg","Island Mound","Unison","Van Buren","Yazoo Pass Expedition|yazoo pass","Portland Harbor","Sporting Hill","Carlisle","Hunterstown","Fairfield","Tebbs Bend","Monterey Pass","Funkstown","Wytheville Raid|wytheville","White Sulphur Springs","Bayou Meto|reed's bridge","Cherokee Station","James City","Brown's Ferry","Bayou Bourbeux","Rogersville","Laredo","Salyersville","Calcasieu Pass","Meadow Bridge","Camden Point","Brown's Mill","Fort Smith","Gainesville","Sulphur Creek Trestle","Marianna","Sedalia","St. Albans Raid|st albans","Ladiga","Morristown","Anthony's Hill","Trent's Reach","Broxton Bridge","Aiken","Fort Myers","Morrisville","West Point","Columbus|girard","Munford","Anderson"]},
nope:{"bunker hill":"Revolutionary War (1775).","alamo":"Texas Revolution (1836)."}},

{id:"ww2",topic:"ww2",q:"Name a country that fought on the Allied side in World War II",t:{
 10:["United States|usa|us|america","United Kingdom|uk|britain|great britain|england","Soviet Union|ussr|russia|soviets"],
 25:["France|free france","China","Canada","Australia","Poland"],
 50:["New Zealand","India","South Africa","Netherlands|holland","Belgium","Norway","Greece"],
 75:["Yugoslavia","Brazil","Mexico","Czechoslovakia","Philippines"],
 100:["Ethiopia","Luxembourg","Cuba","Mongolia","Iran","Iraq","Turkey","Egypt","Saudi Arabia","Liberia","Bolivia","Colombia","Peru","Chile","Argentina","Venezuela","Uruguay","Panama","Guatemala","Honduras","Haiti","Dominican Republic","Costa Rica","Nicaragua","El Salvador","Ecuador","Paraguay"]},
nope:{"italy":"Axis until 1943, then only a co-belligerent.","germany":"Axis power.","japan":"Axis power.","switzerland":"Neutral.","sweden":"Neutral.","spain":"Officially neutral.","ireland":"Neutral."}},

{id:"egypt",topic:"egypt",q:"Name a pharaoh of ancient Egypt",t:{
 10:["Tutankhamun|tutankhamen|king tut|tut","Ramesses II|ramses ii|ramesses|ramses|ramesses the great|ramses the great"],
 25:["Cleopatra|cleopatra vii","Khufu|cheops","Akhenaten|akhenaton|amenhotep iv","Hatshepsut"],
 50:["Thutmose III|tuthmosis iii|thutmose","Narmer|menes","Djoser|zoser","Khafre|chephren"],
 75:["Menkaure|mycerinus","Seti I|seti","Amenhotep III","Sneferu|snefru","Ptolemy I|ptolemy i soter|ptolemy","Ahmose I|ahmose","Ramesses III|ramses iii"],
 100:["Merneptah","Pepi II|pepi","Senusret III|senusret|sesostris","Amenemhat III|amenemhat","Taharqa","Psamtik I|psamtik","Thutmose I","Horemheb","Sobekneferu","Den","Mentuhotep II|mentuhotep","Ay","Smenkhkare","Nectanebo II|nectanebo","Khasekhemwy"]},
nope:{"nefertiti":"Queen consort; whether she ever ruled alone is still debated.","imhotep":"An architect and official, not a pharaoh.","moses":"Not a pharaoh."}},

{id:"henry",topic:"monarchs",q:"Name a queen consort or empress consort from any country",t:{
 10:["Marie Antoinette|antoinette","Anne Boleyn|boleyn","Nefertiti"],
 25:["Catherine of Aragon|katherine of aragon|aragon","Empress Joséphine|josephine|josephine de beauharnais","Eleanor of Aquitaine|aquitaine","Queen Camilla|camilla|camilla parker bowles","Jane Seymour|seymour","Elizabeth Bowes-Lyon|queen mother|elizabeth the queen mother|bowes lyon"],
 50:["Nefertari","Theodora","Livia|livia drusilla","Mumtaz Mahal|mumtaz","Alexandra Feodorovna|alexandra|tsarina alexandra","Empress Elisabeth of Austria|sisi|elisabeth of austria","Catherine de' Medici|catherine de medici","Anne of Cleves|cleves","Catherine Parr|katherine parr|parr","Catherine Howard|katherine howard|howard","Queen Rania|rania","Isabella I of Castile|isabella of castile|isabella","Catherine the Great|catherine ii","Mary of Teck|teck","Charlotte of Mecklenburg-Strelitz|queen charlotte|charlotte","Elizabeth of York","Elizabeth Woodville|woodville","Margaret of Anjou"],
 75:["Marie Louise|marie louise of austria","Agrippina the Younger|agrippina","Messalina","Empress Michiko|michiko","Queen Noor|noor","Queen Letizia|letizia","Queen Máxima|maxima","Farah Pahlavi|farah|farah diba","Empress Eugénie|eugenie","Jezebel","Esther|queen esther","Tiye","Ankhesenamun","Olympias","Roxana|roxane","Poppaea Sabina|poppaea","Empress Myeongseong|queen min|myeongseong","Wu Zetian|empress wu","Nur Jahan","Mariam-uz-Zamani|jodha bai|jodha","Isabella of France|she wolf of france","Eleanor of Castile","Catherine of Valois","Anne Neville","Philippa of Hainault","Matilda of Flanders","Alexandra of Denmark","Catherine of Braganza|braganza","Henrietta Maria","Caroline of Brunswick","Emma of Normandy|emma","Anne of Denmark","Mary of Modena|modena"],
 100:["Empress Masako|masako","Queen Silvia|silvia","Queen Mathilde|mathilde","Soraya Esfandiary|soraya","Empress Shōken|shoken","Queen Kapiolani|kapiolani","Emma of Hawaii","Empress Matilda","Eleanor of Provence","Isabella of Angoulême|isabella of angouleme","Berengaria of Navarre|berengaria","Matilda of Scotland|edith of scotland","Adeliza of Louvain|adeliza","Matilda of Boulogne","Anne of Bohemia","Isabella of Valois","Joan of Navarre","Caroline of Ansbach","Adelaide of Saxe-Meiningen|queen adelaide|adelaide","Edith of Wessex","Margaret of France","Ælfthryth|aelfthryth|elfrida"]},
nope:{"cleopatra":"She ruled Egypt in her own right.","elizabeth i":"A queen regnant, ruling in her own right.","victoria":"A queen regnant, ruling in her own right.","mary i":"A queen regnant, ruling in her own right.","elizabeth ii":"A queen regnant, ruling in her own right.","diana":"Never queen; she and Charles divorced in 1996.","princess diana":"Never queen; she and Charles divorced in 1996.","prince philip":"A prince consort, not a queen.","prince albert":"A prince consort, not a queen.","wallis simpson":"Edward VIII abdicated to marry her; she was never queen.","cixi":"A concubine and later regent, never empress consort.","helen of troy":"Legendary.","queen of sheba":"Legendary, and said to rule in her own right.","kate middleton":"Princess of Wales, not (yet) queen.","mary boleyn":"Henry VIII's mistress, never his wife."}},

{id:"decl",topic:"uspolitics",q:"Name a signer of the Declaration of Independence",t:{
 10:["John Hancock|hancock","Benjamin Franklin|franklin|ben franklin","Thomas Jefferson|jefferson"],
 25:["John Adams|adams","Samuel Adams|sam adams"],
 50:["Benjamin Rush|rush","Roger Sherman|sherman","Robert Morris","Richard Henry Lee","Elbridge Gerry|gerry"],
 75:["Charles Carroll|carroll|charles carroll of carrollton","John Witherspoon|witherspoon","Caesar Rodney|rodney","Button Gwinnett|gwinnett","George Wythe|wythe","James Wilson"],
 100:["Stephen Hopkins","Francis Hopkinson|hopkinson","Josiah Bartlett|bartlett","Lyman Hall","Thomas McKean|mckean","Edward Rutledge|rutledge","Thomas Nelson Jr.|thomas nelson","Benjamin Harrison V|benjamin harrison","Carter Braxton|braxton","John Hart","Richard Stockton|stockton","George Read","Arthur Middleton|middleton","William Floyd|floyd","Philip Livingston|livingston","Lewis Morris","Robert Treat Paine|paine","William Ellery|ellery","Oliver Wolcott|wolcott","Samuel Chase","William Paca|paca","George Clymer|clymer","John Morton","James Smith","George Taylor","George Ross","Matthew Thornton|thornton","William Whipple|whipple","Samuel Huntington|huntington","William Williams","Thomas Heyward Jr.|thomas heyward","Thomas Lynch Jr.|thomas lynch","Abraham Clark","Francis Lewis","Thomas Stone","Joseph Hewes|hewes","William Hooper|hooper","John Penn","Francis Lightfoot Lee","George Walton"]},
nope:{"george washington":"Didn't sign: he was commanding the army in New York.","washington":"Didn't sign: he was commanding the army in New York.","alexander hamilton":"Not a signer.","hamilton":"Not a signer.","james madison":"Not a signer.","patrick henry":"Not a signer."}},

{id:"classical",topic:"rome",q:"Name an empire of classical antiquity (about 800 BCE to 500 CE)",t:{
 10:["Roman|rome"],
 25:["Persian|persia|achaemenid","Macedonian|alexanders|alexander the great","Han|han dynasty","Carthaginian|carthage"],
 50:["Maurya|mauryan","Qin","Parthian|parthia","Neo-Assyrian|assyrian|assyria","Neo-Babylonian|babylonian|babylon|chaldean","Seleucid","Ptolemaic|ptolemaic egypt","Sasanian|sassanid|sasanid","Byzantine|eastern roman","Gupta","Western Roman"],
 75:["Kushan","Aksumite|aksum|axum","Median|medes|media","Kush|kushite|meroe","Athenian|delian league","Hunnic|huns|attila","Xiongnu","Satavahana","Lydian|lydia","Urartu","Greco-Bactrian|bactrian|bactria","Teotihuacan","Palmyrene|palmyra"],
 100:["Indo-Greek","Indo-Scythian","Pontus|pontic","Armenian|tigranes","Nabataean|nabataea|nabatean","Funan","Shunga","Rouran","Xianbei","Hephthalite|hephthalites|white huns","Gallic","Sabaean|saba"]},
nope:{"mongol":"Founded in 1206.","ottoman":"Founded around 1299.","holy roman":"Founded in 800 (or 962).","carolingian":"Founded in 800.","aztec":"15th century.","inca":"15th century.","akkadian":"Bronze Age; try the Bronze Age prompt.","hittite":"Bronze Age; try the Bronze Age prompt.","egyptian":"Its great empire was in the Bronze Age; the Ptolemaic kingdom counts.","egypt":"Its great empire was in the Bronze Age; the Ptolemaic kingdom counts.","mali":"13th century onward.","tang":"Founded in 618.","umayyad":"Founded in 661.","abbasid":"Founded in 750."}},

{id:"explore",topic:"explorers",q:"Name a European explorer who reached the Americas before 1600",t:{
 10:["Christopher Columbus|columbus"],
 25:["Amerigo Vespucci|vespucci|amerigo","Leif Erikson|leif ericson|leif eriksson|leif","Ferdinand Magellan|magellan","Hernán Cortés|cortes|cortez","Francisco Pizarro|pizarro","Juan Ponce de León|ponce de leon"],
 50:["John Cabot|cabot|giovanni caboto","Hernando de Soto|de soto","Vasco Núñez de Balboa|balboa","Francisco Vázquez de Coronado|coronado","Jacques Cartier|cartier","Giovanni da Verrazzano|verrazzano|verrazano","Francis Drake|drake","Walter Raleigh|raleigh"],
 75:["Álvar Núñez Cabeza de Vaca|cabeza de vaca","Pedro Álvares Cabral|cabral","Francisco de Orellana|orellana","Sebastian Cabot","Pánfilo de Narváez|narvaez","Pedro de Valdivia|valdivia"],
 100:["Juan Rodríguez Cabrillo|cabrillo","Martin Frobisher|frobisher","Estevanico|esteban|estebanico","Juan de Grijalva|grijalva","Alonso de Ojeda|ojeda","Bjarni Herjólfsson|bjarni","Thorfinn Karlsefni|karlsefni","Vicente Yáñez Pinzón|pinzon","Diego de Almagro|almagro","Gaspar Corte-Real|corte real","Humphrey Gilbert","Tristán de Luna|de luna","Pedro Menéndez de Avilés|menendez","Juan de Oñate|onate"]},
nope:{"henry hudson":"First American voyage was 1609.","hudson":"First American voyage was 1609.","samuel de champlain":"First crossing was 1603.","champlain":"First crossing was 1603.","vasco da gama":"Sailed to India, not the Americas.","marco polo":"Went east to China.","lewis and clark":"1804, and they started in America."}},

{id:"ship",topic:"ships",q:"Name a famous ship from before 1906",t:{
 10:["Mayflower","Santa María|santa maria"],
 25:["USS Constitution|old ironsides|constitution","Niña|nina","Pinta","HMS Victory|victory","USS Monitor|monitor"],
 50:["HMS Beagle|beagle","HMS Bounty|bounty","La Amistad|amistad","USS Maine|maine","CSS Virginia|merrimack|merrimac|virginia","Golden Hind|golden hinde","Mary Rose","Cutty Sark","HMS Endeavour|endeavour|endeavor","Mary Celeste"],
 75:["Vasa|wasa","H. L. Hunley|hunley|hl hunley","Battleship Potemkin|potemkin","Victoria|nao victoria","Half Moon|halve maen","Essex|whaleship essex","HMS Erebus|erebus","HMS Terror|terror","Clotilda","SS Great Eastern|great eastern","Queen Anne's Revenge|queen annes revenge","Whydah|whydah gally","CSS Alabama|alabama","HMS Resolution|resolution","Clermont|north river steamboat","SS Great Britain|great britain","Sultana","Mikasa","USS Olympia|olympia","HMS Warrior|warrior","Fram","Batavia"],
 100:["Turtle","HMS Challenger|challenger","USS Kearsarge|kearsarge","SS Savannah|savannah","SS Great Western|great western","Flying Cloud","Thermopylae","Royal George","Bucentaur|bucintoro","HMS Bellerophon|bellerophon","Santísima Trinidad|santisima trinidad","L'Orient|lorient|orient","USS Oregon|oregon","Henry Grace à Dieu|great harry|henry grace a dieu","Revenge","Ark Royal","Aurora","Grace Dieu","USS Housatonic|housatonic","Nemesis"]},
nope:{"titanic":"Launched in 1911.","lusitania":"Launched in 1906, just too late.","hms dreadnought":"Launched in February 1906.","dreadnought":"Launched in February 1906.","bismarck":"World War II.","uss arizona":"Launched in 1915.","arizona":"Launched in 1915.","endurance":"Launched in 1912.","kon tiki":"1947.","black pearl":"Fictional.","pequod":"Fictional.","nautilus":"Fictional (or the 1954 submarine).","argo":"Mythical.","noahs ark":"Biblical.","ark":"Biblical."}},

{id:"queens",topic:"monarchs",q:"Name a woman who ruled a country in her own right before 1900",t:{
 10:["Elizabeth I|elizabeth|queen elizabeth","Queen Victoria|victoria"],
 25:["Cleopatra|cleopatra vii","Catherine the Great|catherine ii|catherine","Mary, Queen of Scots|mary queen of scots","Isabella I of Castile|isabella|isabella i","Mary I|mary i of england|bloody mary"],
 50:["Maria Theresa","Hatshepsut","Wu Zetian|empress wu","Empress Dowager Cixi|cixi","Boudica|boudicca","Queen Anne|anne"],
 75:["Zenobia","Liliuokalani|liliuokalani","Elizabeth of Russia|elizabeth petrovna","Mary II","Christina of Sweden|christina","Empress Matilda|matilda","Nzinga|njinga"],
 100:["Tamar of Georgia|tamar","Seondeok of Silla|seondeok","Empress Suiko|suiko","Irene of Athens|irene","Ranavalona I|ranavalona","Margaret I of Denmark|margaret i","Urraca of León|urraca","Jadwiga of Poland|jadwiga","Sobekneferu","Anna of Russia|anna ioannovna","Maria II of Portugal|maria ii","Isabella II of Spain|isabella ii","Joanna of Castile|joanna","Wilhelmina|wilhelmina of the netherlands"]},
nope:{"marie antoinette":"Queen consort; she never ruled in her own right.","anne boleyn":"Queen consort only.","nefertiti":"Queen consort; whether she ruled alone is debated.","josephine":"Empress consort only.","queen elizabeth ii":"Reigned from 1952.","elizabeth ii":"Reigned from 1952."}},

{id:"olym",topic:"events",q:"Name a city that hosted the Summer Olympics before 2000",t:{
 10:["Athens"],
 25:["London","Paris","Los Angeles|la","Berlin","Atlanta","Barcelona","Moscow","Seoul","Tokyo"],
 50:["Mexico City","Munich","Montreal","Rome"],
 75:["Melbourne","Helsinki","Amsterdam","Antwerp","Stockholm"],
 100:["St. Louis|st louis|saint louis"]},
nope:{"sydney":"Hosted in 2000, one year too late.","beijing":"Hosted in 2008.","calgary":"Winter Games only.","lake placid":"Winter Games only.","sarajevo":"Winter Games only."}},

{id:"axisship",topic:"ships",q:"Name a warship that served in World War I or II, on any side",t:{
 10:["Bismarck","USS Arizona|arizona"],
 25:["Yamato","USS Missouri|missouri|mighty mo","Tirpitz","USS Enterprise|enterprise|big e","HMS Hood|hood"],
 50:["Admiral Graf Spee|graf spee","Musashi","Scharnhorst","Prinz Eugen","Akagi","USS Indianapolis|indianapolis","HMS Dreadnought|dreadnought","SMS Emden|emden","USS Yorktown|yorktown","USS Lexington|lexington","HMS Prince of Wales|prince of wales","HMS Ark Royal|ark royal","USS Iowa|iowa","HMS Repulse|repulse"],
 75:["Gneisenau","Kaga","Hiryu","Soryu","Shokaku","Zuikaku","Nagato","Shinano","Admiral Scheer|scheer","Admiral Hipper|hipper","Roma","U-47|u 47","U-505|u 505","Kongo","Blücher|blucher","USS Hornet|hornet","USS Johnston|johnston","USS Franklin|franklin","USS Wasp|wasp","USS Saratoga|saratoga","USS Houston|houston","USS Juneau|juneau","USS Laffey|laffey","HMS Warspite|warspite","HMS Rodney|rodney","HMS King George V|king george v","HMS Glorious|glorious","HMS Royal Oak|royal oak","HMS Belfast|belfast","HMS Invincible|invincible","HMS Queen Mary|queen mary","SMS Goeben|goeben|yavuz","SMS Seydlitz|seydlitz","U-20|u 20","PT-109|pt 109","USS Nevada|nevada","USS Texas|texas"],
 100:["Lützow|lutzow|deutschland","Vittorio Veneto","Littorio","Mutsu","Fuso","Yamashiro","Haruna","Kirishima","Hiei","Mikuma","Mogami","Atago","Takao","Chokai","Zara","Pola","Fiume","Giulio Cesare","Conte di Cavour","Shoho","Taiho","Chitose","Chiyoda","Zuiho","Ise","Hyuga","Haguro","Myoko","Ashigara","Nachi","Kumano","Suzuya","Tone","Chikuma","Yukikaze","Unryu","Junyo","Hiyo","Ryujo","Karlsruhe","Königsberg|konigsberg","Köln|koln","Nürnberg|nurnberg","Leipzig","Schleswig-Holstein|schleswig holstein","SMS Dresden|dresden","U-9|u 9","Aurora","Richelieu","Jean Bart","Dunkerque","Bretagne","USS West Virginia|west virginia","USS Oklahoma|oklahoma","USS Bunker Hill|bunker hill","HMAS Sydney|sydney","Marat","Kirov","ORP Orzeł|orzel","ORP Błyskawica|blyskawica","HMS Exeter|exeter","HMS Ajax|ajax","HMS Achilles|achilles","USS Hoel|hoel","USS Samuel B. Roberts|samuel b roberts","USS Reuben James|reuben james"]},
nope:{"titanic":"A liner that sank in 1912.","lusitania":"An ocean liner, not a warship.","wilhelm gustloff":"A transport ship, not a warship.","edmund fitzgerald":"A freighter that sank in 1975.","uss constitution":"Launched in 1797; no wartime service in either world war.","hms victory":"Launched in 1765; a museum ship by the world wars."}},

{id:"bronze",topic:"neareast",q:"Name a Bronze Age empire or kingdom",t:{
 10:["Egypt|egyptian|ancient egypt|old kingdom|middle kingdom|new kingdom"],
 25:["Hittite|hittites|hatti","Babylonian|babylon|babylonia|old babylonian","Akkadian|akkad|sargon","Sumer|sumerian|sumerians|ur iii|third dynasty of ur"],
 50:["Assyrian|assyria|old assyrian|middle assyrian","Minoan|minoans","Mycenaean|mycenae|mycenaeans","Shang|shang dynasty","Mitanni|hurrian|hurrians"],
 75:["Elam|elamite","Kassite|kassites","Ugarit","Indus Valley|harappan|indus","Xia|xia dynasty","Kerma|kush","Troy|trojan|wilusa","Uruk"],
 100:["Arzawa","Ebla","Mari","Hyksos","Yamhad","Kizzuwatna","Ahhiyawa","Isin","Larsa","Eshnunna","Lagash","Gutian|gutians","Qatna","Amurru","Assuwa","Alalakh|mukish","Erlitou"]},
nope:{"neo assyrian":"Iron Age (from 911 BCE); the earlier Assyrian kingdoms count.","persian":"Iron Age: the Persian Empire began about 550 BCE.","achaemenid":"Iron Age: founded about 550 BCE.","roman":"Iron Age: Rome was founded about 753 BCE.","israel":"An Iron Age kingdom.","macedonian":"Iron Age."}},

{id:"rev",topic:"ushistory",q:"Name a battle of the American Revolutionary War",t:{
 10:["Yorktown"],
 25:["Saratoga","Lexington and Concord|lexington|concord","Bunker Hill|breeds hill"],
 50:["Trenton","Princeton","Brandywine","Long Island|brooklyn","Cowpens","Germantown","Monmouth","Camden"],
 75:["Kings Mountain","Guilford Court House|guilford courthouse","Bennington","Fort Ticonderoga|ticonderoga","Charleston","Savannah","White Plains","Harlem Heights","Oriskany","Quebec"],
 100:["Moores Creek Bridge|moores creek","Eutaw Springs","Stony Point","Waxhaws","Fort Washington","Hobkirk's Hill|hobkirks hill","Paulus Hook","Great Bridge","Freeman's Farm|freemans farm","Bemis Heights","Hubbardton","Red Bank|fort mercer","Chesapeake|battle of the capes|virginia capes","Flamborough Head","Blue Licks","Minisink","Newtown","Springfield","Sullivan's Island|sullivans island|fort moultrie","Valcour Island","Rhode Island","Groton Heights|fort griswold","Brier Creek","Stono Ferry","Ninety Six","Musgrove Mill","Green Spring"]},
nope:{"gettysburg":"Civil War.","valley forge":"A winter encampment, not a battle.","new orleans":"War of 1812.","fort sumter":"Civil War.","fort mchenry":"War of 1812."}},

{id:"ww1",topic:"ww1",q:"Name a battle or campaign of World War I",t:{
 10:["Somme"],
 25:["Verdun","Gallipoli|dardanelles","Ypres"],
 50:["Marne","Jutland","Tannenberg","Passchendaele|third ypres","Vimy Ridge|vimy","Cambrai"],
 75:["Caporetto","Isonzo","Meuse-Argonne|meuse argonne","Belleau Wood","Amiens","Arras","Brusilov Offensive|brusilov","Mons","Masurian Lakes","Loos","Messines","Hundred Days Offensive|hundred days","Spring Offensive|kaiserschlacht|ludendorff offensive","Saint-Mihiel|st mihiel|saint mihiel","Megiddo","Beersheba"],
 100:["Gorlice-Tarnów|gorlice tarnow","Kut|siege of kut","Aisne","Vittorio Veneto","Neuve Chapelle","Château-Thierry|chateau thierry","Heligoland Bight","Coronel","Falkland Islands|falklands","Dogger Bank","Le Cateau","Battle of the Frontiers|frontiers","Tsingtao|qingdao","Gaza","Romani","Sarikamish","Galicia","Lemberg","Piave","Asiago","Doiran","Cer|mount cer","Kolubara","Lake Naroch|naroch","Fromelles","Hamel"]},
nope:{"dunkirk":"World War II.","stalingrad":"World War II.","normandy":"World War II.","waterloo":"Fought in 1815.","midway":"World War II."}},

{id:"pacific",topic:"ww2",q:"Name a battle of the Pacific War in World War II",t:{
 10:["Pearl Harbor|pearl harbour","Midway","Iwo Jima"],
 25:["Okinawa","Guadalcanal"],
 50:["Coral Sea","Leyte Gulf|leyte","Saipan","Philippine Sea|marianas turkey shoot","Bataan","Corregidor","Tarawa","Peleliu"],
 75:["Singapore|fall of singapore","Kokoda|kokoda track","Savo Island","Tinian","Guam","Wake Island","Hong Kong","Imphal","Kohima","Java Sea","Santa Cruz Islands","Bougainville","Manila","Kwajalein","Rabaul","Malaya|malayan campaign","Burma|burma campaign","Truk|operation hailstone","Attu","Makin"],
 100:["Milne Bay","Eastern Solomons","Cape Esperance","Tassafaronga","Bismarck Sea","New Georgia","Kolombangara","Vella Gulf","Empress Augusta Bay","Cape Gloucester","Hollandia","Biak","Eniwetok","Ormoc Bay","Surigao Strait","Samar|battle off samar","Sunda Strait","Badung Strait","Indian Ocean Raid","Mindanao","Borneo","Kiska","Komandorski Islands","Buna-Gona|buna|buna gona","Wau"]},
nope:{"normandy":"Europe, not the Pacific.","stalingrad":"Eastern Front.","dunkirk":"Europe.","hiroshima":"An atomic bombing, not a battle.","nomonhan":"Fought in 1939, before the Pacific War began.","khalkhin gol":"Fought in 1939, before the Pacific War began."}},

{id:"chinadyn",topic:"eastasia",q:"Name a Chinese imperial dynasty",t:{
 10:["Ming","Qing|manchu|ching"],
 25:["Han","Tang","Qin|chin"],
 50:["Song|sung","Yuan","Zhou|chou","Shang"],
 75:["Sui","Jin|western jin|eastern jin","Xia"],
 100:["Northern Wei|wei","Liao|khitan","Western Xia|xi xia|tangut","Jurchen Jin|jurchen","Later Liang","Later Tang","Later Jin","Later Han","Later Zhou","Northern Qi","Northern Zhou","Liu Song","Southern Qi","Liang","Chen","Xin","Shu Han|shu","Eastern Wu|wu","Cao Wei","Former Qin"]},
nope:{"mongol":"The Mongols' dynasty in China was the Yuan.","republic of china":"A republic from 1912, not a dynasty.","three kingdoms":"A period with three rival states, not one dynasty.","tokugawa":"Japanese, not Chinese.","joseon":"Korean, not Chinese."}},

{id:"greekcity",topic:"greece",q:"Name a city-state of ancient Greece",t:{
 10:["Athens","Sparta"],
 25:["Corinth","Thebes"],
 50:["Argos","Delphi","Syracuse","Miletus","Megara","Rhodes"],
 75:["Ephesus","Samos","Aegina","Chalcis","Eretria","Plataea","Elis","Halicarnassus","Byzantium|byzantion","Massalia|massilia|marseille","Mytilene","Chios","Smyrna","Croton|kroton","Tarentum|taras","Sybaris","Phocaea","Naxos","Mycenae"],
 100:["Tegea","Mantinea","Sicyon","Phlius","Orchomenus","Epidaurus","Troezen","Thespiae","Locri","Rhegium|rhegion","Akragas|agrigento|acragas","Gela","Selinus","Himera","Abdera","Amphipolis","Potidaea","Olynthus","Cyrene","Naucratis","Sinope","Trapezus","Corcyra|kerkyra|corfu","Ambracia","Megalopolis","Messene"]},
nope:{"troy":"In Anatolia, and from the Bronze Age.","macedon":"A kingdom, not a city-state.","macedonia":"A kingdom, not a city-state.","crete":"An island, not a city-state.","olympia":"A sanctuary, not a city-state.","rome":"Italian, not Greek."}},

{id:"industrial",topic:"science",q:"Name an inventor of the Industrial Revolution (1760–1900)",t:{
 10:["Thomas Edison|edison","Alexander Graham Bell|bell|graham bell"],
 25:["Nikola Tesla|tesla","James Watt|watt","Samuel Morse|morse","Eli Whitney|whitney"],
 50:["Robert Fulton|fulton","George Stephenson|stephenson","Richard Arkwright|arkwright","Michael Faraday|faraday","Henry Bessemer|bessemer","Cyrus McCormick|mccormick","Charles Goodyear|goodyear","Samuel Colt|colt","Isaac Singer|singer","Elisha Otis|otis","George Westinghouse|westinghouse","Alfred Nobel|nobel","Louis Daguerre|daguerre","Charles Babbage|babbage","Karl Benz|benz","Guglielmo Marconi|marconi","George Eastman|eastman","Alessandro Volta|volta","Henry Ford|ford"],
 75:["James Hargreaves|hargreaves","Samuel Crompton|crompton","Edmund Cartwright|cartwright","Gottlieb Daimler|daimler","Rudolf Diesel|diesel","Elias Howe|howe","Richard Trevithick|trevithick","Isambard Kingdom Brunel|brunel","Charles Wheatstone|wheatstone","Werner von Siemens|siemens","Nikolaus Otto|otto","Richard Gatling|gatling","Christopher Latham Sholes|sholes","John Deere|deere","Humphry Davy|davy","Joseph Swan|swan","Lumière brothers|lumiere|lumiere brothers","Louis Braille|braille","George Pullman|pullman"],
 100:["Henry Maudslay|maudslay","William Fothergill Cooke|cooke","Étienne Lenoir|lenoir","William Murdoch|murdoch","Joseph Marie Jacquard|jacquard","Nicéphore Niépce|niepce","John Boyd Dunlop|dunlop","Ottmar Mergenthaler|mergenthaler","Hiram Maxim|maxim","Joseph Glidden|glidden","Elijah McCoy|mccoy","Granville Woods|woods","Lewis Latimer|latimer","Jan Matzeliger|matzeliger","Charles Macintosh|macintosh","Henry Cort|cort","Frank Sprague|sprague","Herman Hollerith|hollerith"]},
nope:{"benjamin franklin":"His inventions came before 1760.","wright brothers":"Their first powered flight was in 1903.","thomas newcomen":"His steam engine dates from 1712.","newcomen":"His steam engine dates from 1712.","john kay":"The flying shuttle dates from 1733.","leonardo da vinci":"Renaissance, centuries earlier."}},

{id:"treaty",topic:"events",q:"Name a treaty signed before 1900",t:{
 10:["Treaty of Paris|paris"],
 25:["Westphalia|peace of westphalia","Ghent","Tordesillas","Guadalupe Hidalgo"],
 50:["Utrecht","Congress of Vienna|vienna","Nanking|nanjing","Fort Laramie","Jay Treaty|jay","Shimonoseki","Aix-la-Chapelle|aix la chapelle|aachen","Treaty of Verdun|verdun","Kanagawa","Adams–Onís|adams onis","San Stefano","Congress of Berlin|berlin","Treaty of Frankfurt|frankfurt","Pinckney's Treaty|pinckneys treaty|pinckney|san lorenzo","Waitangi","Oregon Treaty|oregon","Gadsden Purchase|gadsden"],
 75:["Nerchinsk","Karlowitz","Ryswick","Breda","Amiens","Tilsit","Pressburg","Campo Formio","Lunéville|luneville","Küçük Kaynarca|kucuk kaynarca|kuchuk kainarji","Greenville","Fort Stanwix","Pyrenees|treaty of the pyrenees","Tientsin|tianjin","Aigun","Convention of Peking|peking","Kadesh|egyptian hittite treaty","Medicine Lodge","Webster–Ashburton|webster ashburton","Rush–Bagot|rush bagot","New Echota"],
 100:["Passarowitz","Cateau-Cambrésis|cateau cambresis","Lodi","Troyes","Brétigny|bretigny","Wedmore","Nystad","Hubertusburg","Andrusovo","Oliva","Roskilde","Zaragoza","Dancing Rabbit Creek","Fort Jackson","Velasco","Ancón|ancon","Bardo","Wuchale|ucciali","Adrianople|edirne","Hünkâr İskelesi|hunkar iskelesi|unkiar skelessi","Gulistan","Turkmenchay","Bucharest","Whampoa","Saigon","Ganghwa|kanghwa"]},
nope:{"versailles":"The famous one was signed in 1919.","treaty of versailles":"The famous one was signed in 1919.","portsmouth":"Signed in 1905.","brest litovsk":"Signed in 1918.","magna carta":"A charter, not a treaty.","declaration of independence":"A declaration, not a treaty."}},

{id:"scirev",topic:"science",q:"Name a scientist of the Scientific Revolution (1543–1700)",t:{
 10:["Isaac Newton|newton","Galileo Galilei|galileo"],
 25:["Nicolaus Copernicus|copernicus","Johannes Kepler|kepler"],
 50:["Francis Bacon|bacon","René Descartes|descartes","Robert Boyle|boyle","Tycho Brahe|tycho|brahe","Robert Hooke|hooke","William Harvey|harvey","Blaise Pascal|pascal","Christiaan Huygens|huygens","Gottfried Leibniz|leibniz","Antonie van Leeuwenhoek|leeuwenhoek|van leeuwenhoek"],
 75:["Andreas Vesalius|vesalius","Edmond Halley|halley","Evangelista Torricelli|torricelli","William Gilbert|gilbert","Pierre de Fermat|fermat","John Napier|napier","Marcello Malpighi|malpighi","Giovanni Cassini|cassini","Ole Rømer|romer|roemer","John Ray|ray","Christopher Wren|wren","Otto von Guericke|guericke","Marin Mersenne|mersenne"],
 100:["Johannes Hevelius|hevelius","Pierre Gassendi|gassendi","Jan Swammerdam|swammerdam","Nicolas Steno|steno","Giovanni Borelli|borelli","Thomas Willis|willis","Francesco Redi|redi","John Flamsteed|flamsteed","Edme Mariotte|mariotte","Jeremiah Horrocks|horrocks","Simon Stevin|stevin","Willebrord Snellius|snell|snellius","Hans Lipperhey|lippershey|lipperhey","Gabriele Falloppio|fallopius|falloppio","Maria Sibylla Merian|merian","Bonaventura Cavalieri|cavalieri","Jan Baptist van Helmont|van helmont|helmont","Nehemiah Grew|grew","Isaac Barrow|barrow","John Wallis|wallis","Giordano Bruno|bruno"]},
nope:{"albert einstein":"20th century.","einstein":"20th century.","aristotle":"Ancient Greece.","leonardo da vinci":"Died in 1519, before 1543.","charles darwin":"19th century.","darwin":"19th century.","benjamin franklin":"18th century."}},

{id:"renart",topic:"arts",q:"Name an Italian Renaissance artist",t:{
 10:["Leonardo da Vinci|leonardo|da vinci","Michelangelo"],
 25:["Raphael|raffaello","Donatello","Sandro Botticelli|botticelli"],
 50:["Titian|tiziano","Giotto","Filippo Brunelleschi|brunelleschi","Masaccio","Giovanni Bellini|bellini","Tintoretto","Lorenzo Ghiberti|ghiberti","Fra Angelico|angelico"],
 75:["Andrea del Verrocchio|verrocchio","Andrea Mantegna|mantegna","Piero della Francesca","Giorgione","Pietro Perugino|perugino","Domenico Ghirlandaio|ghirlandaio","Correggio","Paolo Veronese|veronese","Paolo Uccello|uccello","Filippo Lippi|fra filippo lippi","Benvenuto Cellini|cellini","Donato Bramante|bramante"],
 100:["Leon Battista Alberti|alberti","Andrea Palladio|palladio","Pontormo","Bronzino","Parmigianino","Luca Signorelli|signorelli","Pisanello","Sofonisba Anguissola|anguissola","Andrea del Sarto|del sarto","Filippino Lippi","Benozzo Gozzoli|gozzoli","Antonello da Messina|antonello","Vittore Carpaccio|carpaccio","Lorenzo Lotto|lotto","Antonio del Pollaiuolo|pollaiuolo","Luca della Robbia|della robbia","Jacopo della Quercia|della quercia","Giulio Romano","Sodoma","Pinturicchio","Domenico Veneziano","Andrea del Castagno|castagno","Giorgio Vasari|vasari","Giambologna","Michelozzo","Desiderio da Settignano"]},
nope:{"caravaggio":"Usually classed as Baroque.","bernini":"Baroque.","artemisia gentileschi":"Baroque.","jan van eyck":"Flemish, not Italian.","van eyck":"Flemish, not Italian.","albrecht durer":"German, not Italian.","durer":"German, not Italian.","rembrandt":"Dutch Golden Age.","cimabue":"Pre-Renaissance (died about 1302)."}},

{id:"chiefjustice",topic:"uspolitics",q:"Name a Chief Justice of the U.S. Supreme Court",t:{
 10:["John Marshall|marshall"],
 25:["Earl Warren|warren","John Roberts|roberts"],
 50:["William Rehnquist|rehnquist","Roger Taney|taney","William Howard Taft|taft","Warren Burger|burger"],
 75:["John Jay|jay","Charles Evans Hughes|hughes","Salmon P. Chase|salmon chase|chase","Oliver Ellsworth|ellsworth","Harlan Fiske Stone|stone","Fred Vinson|vinson"],
 100:["John Rutledge|rutledge","Morrison Waite|waite","Melville Fuller|fuller","Edward Douglass White|edward white"]},
nope:{"thurgood marshall":"Associate Justice, never Chief.","ruth bader ginsburg":"Associate Justice, never Chief.","sandra day oconnor":"Associate Justice, never Chief.","clarence thomas":"Associate Justice, never Chief.","oliver wendell holmes":"Associate Justice, never Chief.","antonin scalia":"Associate Justice, never Chief."}},

{id:"vp",topic:"uspolitics",q:"Name a U.S. vice president who never became president",t:{
 10:["Dick Cheney|cheney","Al Gore|gore","Mike Pence|pence","Kamala Harris|harris"],
 25:["Aaron Burr|burr","Dan Quayle|quayle","Walter Mondale|mondale","JD Vance|j d vance|vance"],
 50:["Spiro Agnew|agnew","Nelson Rockefeller|rockefeller","Hubert Humphrey|humphrey","Henry Wallace|wallace","John C. Calhoun|calhoun"],
 75:["John Nance Garner|garner","Charles Dawes|dawes","Alben Barkley|barkley","Elbridge Gerry|gerry","George Clinton","John C. Breckinridge|breckinridge","Hannibal Hamlin|hamlin","Adlai Stevenson I|adlai stevenson"],
 100:["Daniel Tompkins|tompkins","Richard Mentor Johnson","George M. Dallas|dallas","William R. King","Schuyler Colfax|colfax","Henry Wilson","William Wheeler|wheeler","Thomas Hendricks|hendricks","Levi Morton|morton","Garret Hobart|hobart","Charles Fairbanks|fairbanks","James S. Sherman|sherman","Thomas R. Marshall","Charles Curtis|curtis"]},
nope:{"joe biden":"Became president in 2021.","lyndon johnson":"Became president.","richard nixon":"Became president.","gerald ford":"Became president.","george h w bush":"Became president.","harry truman":"Became president.","calvin coolidge":"Became president.","theodore roosevelt":"Became president.","thomas jefferson":"Became president.","john adams":"Became president.","martin van buren":"Became president.","andrew johnson":"Became president.","chester arthur":"Became president.","millard fillmore":"Became president.","john tyler":"Became president."}},

{id:"africaexp",topic:"explorers",q:"Name an explorer of Africa before 1900",t:{
 10:["David Livingstone|livingstone","Henry Morton Stanley|stanley"],
 25:["Mungo Park","Richard Francis Burton|richard burton|burton","John Hanning Speke|speke"],
 50:["Vasco da Gama|da gama","Bartolomeu Dias|dias|diaz|bartholomew diaz","Ibn Battuta|battuta","Samuel Baker","James Bruce","Pierre Savorgnan de Brazza|de brazza|brazza","Mary Kingsley|kingsley","Heinrich Barth|barth","René Caillié|caillie","Hanno the Navigator|hanno"],
 75:["Florence Baker","Verney Lovett Cameron|cameron","Hugh Clapperton|clapperton","Richard Lander|lander","Alexander Gordon Laing|laing","James Augustus Grant|james grant","Joseph Thomson","Gustav Nachtigal|nachtigal","Georg Schweinfurth|schweinfurth","Diogo Cão|diogo cao","Leo Africanus|africanus","Samuel Teleki|teleki","Alexandrine Tinné|tinne","Gerhard Rohlfs|rohlfs","Paul Du Chaillu|du chaillu","Pedro Páez|pedro paez","Zheng He"],
 100:["Dixon Denham|denham","Walter Oudney|oudney","John Kirk","Hermenegildo Capelo|capelo","Roberto Ivens|ivens","Alexandre de Serpa Pinto|serpa pinto","Johann Ludwig Krapf|krapf","Johannes Rebmann|rebmann","Emin Pasha","Gil Eanes|eanes","Nuno Tristão|nuno tristao","Alvise Cadamosto|cadamosto","Jerónimo Lobo|jeronimo lobo","Francisco de Lacerda|lacerda","Wilhelm Junker|junker","Oskar Lenz","Eduard Vogel","Hermann von Wissmann|wissmann","Pêro da Covilhã|pero da covilha|covilha"]},
nope:{"christopher columbus":"Sailed west to the Americas.","columbus":"Sailed west to the Americas.","marco polo":"Travelled overland to Asia.","henry the navigator":"Sponsored African voyages, but never sailed them himself.","roald amundsen":"A polar explorer.","cecil rhodes":"A colonial businessman and politician, not an explorer.","ernest hemingway":"A writer on safari, in the 20th century."}},

{id:"wonders",topic:"egypt",q:"Name a Wonder of the World, ancient or modern",t:{
 10:["Great Pyramid of Giza|great pyramid|pyramids|pyramids of giza|pyramid of giza|giza","Great Wall of China|great wall","Colosseum|coliseum|roman colosseum"],
 25:["Taj Mahal","Machu Picchu","Hanging Gardens of Babylon|hanging gardens","Colossus of Rhodes|colossus","Petra"],
 50:["Christ the Redeemer|cristo redentor","Chichén Itzá|chichen itza","Lighthouse of Alexandria|pharos|pharos of alexandria","Statue of Zeus at Olympia|statue of zeus","Panama Canal","Empire State Building","Golden Gate Bridge"],
 75:["Temple of Artemis at Ephesus|temple of artemis|artemision","Mausoleum at Halicarnassus|mausoleum|mausoleum of halicarnassus","Channel Tunnel|chunnel","CN Tower"],
 100:["Itaipu Dam|itaipu","Delta Works|north sea protection works|zuiderzee works"]},
nope:{"stonehenge":"Not on the ancient list or either modern list.","parthenon":"Not on the ancient list or either modern list.","sphinx":"Not on the ancient list or either modern list.","great sphinx":"Not on the ancient list or either modern list.","eiffel tower":"Not on the ancient list or either modern list.","statue of liberty":"A 2007 finalist, but not chosen.","angkor wat":"A 2007 finalist, but not chosen.","alhambra":"A 2007 finalist, but not chosen.","sydney opera house":"A 2007 finalist, but not chosen.","hagia sophia":"A 2007 finalist, but not chosen.","mount rushmore":"Not on the ancient list or either modern list.","grand canyon":"A natural wonder, not on these lists."}},

{id:"revolution",topic:"events",q:"Name a political revolution that began before 1950",t:{
 10:["French Revolution|french","American Revolution|american"],
 25:["Russian Revolution|russian|october revolution|bolshevik revolution"],
 50:["Glorious Revolution|glorious","Haitian Revolution|haitian","Mexican Revolution|mexican","Xinhai Revolution|xinhai|1911 revolution|chinese revolution","Texas Revolution|texas","February Revolution","Chinese Communist Revolution|communist revolution"],
 75:["Revolutions of 1848|1848|springtime of nations","Young Turk Revolution|young turk","July Revolution|1830 revolution","Belgian Revolution|belgian","Greek War of Independence|greek revolution","Hungarian Revolution of 1848|hungarian revolution","Easter Rising","German Revolution|november revolution","Dutch Revolt|eighty years war"],
 100:["Persian Constitutional Revolution|iranian constitutional revolution|constitutional revolution","5 October 1910 Revolution|portuguese revolution","Egyptian Revolution of 1919|egyptian revolution","May Revolution|argentine revolution","Brazilian Revolution of 1930|revolution of 1930","Spanish Revolution of 1868|la gloriosa","Neapolitan Revolution","Philippine Revolution|philippine"]},
nope:{"cuban revolution":"Began in 1953.","iranian revolution":"The famous one was in 1979.","velvet revolution":"1989.","industrial revolution":"Economic, not political.","cultural revolution":"Began in 1966.","carnation revolution":"1974.","scientific revolution":"Not a political revolution.","meiji restoration":"Usually called a restoration rather than a revolution."}},

{id:"mesocity",topic:"neareast",q:"Name a city of ancient Mesopotamia",t:{
 10:["Babylon"],
 25:["Ur","Nineveh","Uruk|erech|warka"],
 50:["Nippur","Akkad|agade","Assur|ashur","Lagash","Eridu","Kish","Mari","Nimrud|kalhu|calah"],
 75:["Sippar","Larsa","Isin","Umma","Shuruppak","Eshnunna","Girsu","Dur-Sharrukin|khorsabad|dur sharrukin","Ctesiphon","Seleucia|seleucia on the tigris","Nuzi","Arbela|erbil|arbil","Borsippa","Kutha|cuthah"],
 100:["Adab","Bad-tibira|bad tibira","Larak","Tell Brak|nagar","Shubat-Enlil|tell leilan","Terqa","Emar","Harran","Der","Dilbat","Marad","Zabalam","Ekallatum","Kar-Tukulti-Ninurta","Tutub","Hamoukar","Tepe Gawra"]},
nope:{"jericho":"In the Levant.","memphis":"Egyptian.","thebes":"Egyptian (or Greek).","jerusalem":"In the Levant.","persepolis":"Persian.","baghdad":"Founded in 762 CE.","susa":"Elamite, east of Mesopotamia.","damascus":"In the Levant."}},

{id:"engmonarch",topic:"monarchs",q:"Name a monarch of England before 1603",t:{
 10:["Henry VIII|henry the eighth","Elizabeth I"],
 25:["William the Conqueror|william i","Richard the Lionheart|richard i|richard lionheart","Richard III","Mary I|bloody mary"],
 50:["Henry V","Edward I|longshanks","King John|john|john lackland","Henry VII","Alfred the Great|alfred","Edward the Confessor","Edward VI","Henry II"],
 75:["Harold Godwinson|harold ii|harold","Edward III","Richard II","Henry IV","Henry VI","Edward IV","Henry III","Edward II","Stephen","Æthelstan|athelstan","Cnut|canute","William II|william rufus","Henry I","Lady Jane Grey|jane grey"],
 100:["Edward V","Edgar the Peaceful|edgar","Æthelred the Unready|aethelred|ethelred","Edmund Ironside","Harold Harefoot","Harthacnut","Edward the Martyr","Edmund I","Eadred","Eadwig|edwy","Edgar Ætheling|edgar atheling","Sweyn Forkbeard|sweyn","Empress Matilda|matilda","Edward the Elder"]},
nope:{"elizabeth ii":"Reigned from 1952.","james i":"Became king of England in 1603.","victoria":"Reigned from 1837.","arthur":"Legendary.","king arthur":"Legendary.","macbeth":"King of Scotland.","robert the bruce":"King of Scotland.","mary queen of scots":"Queen of Scotland."}},

{id:"france",topic:"monarchs",q:"Name a ruler of France before 1800",t:{
 10:["Louis XIV|sun king","Charlemagne","Louis XVI"],
 25:["Napoleon Bonaparte|napoleon|bonaparte","Louis XV"],
 50:["Louis XIII","Henry IV|henri iv","Francis I|francois i","Clovis I|clovis","Hugh Capet|hugues capet","Philip II Augustus|philip augustus|philip ii","Louis IX|saint louis|st louis"],
 75:["Charles VII","Philip IV|philip the fair","Pepin the Short|pepin|pippin","Louis XI","Henry II|henri ii","Charles IX","Catherine de' Medici|catherine de medici","Louis the Pious"],
 100:["Charles the Bald","Francis II|francois ii","Henry III|henri iii","Charles V|charles the wise","Charles VI|charles the mad","Louis VII","Louis VI","Philip VI","John II|jean ii","Louis XII","Charles VIII","Dagobert I|dagobert","Robert II|robert the pious","Henry I","Philip I","Louis VIII","Philip III","Louis X","Philip V","Charles IV"]},
nope:{"charles martel":"Mayor of the palace, never king.","joan of arc":"A military leader, never a ruler.","marie antoinette":"Queen consort; she never ruled.","robespierre":"A revolutionary leader, never head of state.","napoleon iii":"Ruled from 1848.","louis xviii":"Reigned from 1814.","charles de gaulle":"20th century."}},

{id:"africa",topic:"africa",q:"Name a kingdom or empire based in Africa",t:{
 10:["Ancient Egypt|egypt","Mali Empire|mali"],
 25:["Zulu Kingdom|zulu","Ghana Empire|ghana","Songhai","Kush|kushite|nubia","Carthage|carthaginian"],
 50:["Aksum|axum|aksumite","Ethiopian Empire|ethiopia|abyssinia","Great Zimbabwe|zimbabwe","Kingdom of Benin|benin","Ashanti|asante","Kingdom of Kongo|kongo","Dahomey","Mutapa|monomotapa|mwenemutapa","Kanem-Bornu|kanem|bornu","Morocco","Numidia","Ptolemaic Kingdom|ptolemaic"],
 75:["Oyo","Buganda","Sokoto Caliphate|sokoto","Mapungubwe","Kilwa|kilwa sultanate","Luba","Lunda","Ndongo","Jolof|wolof","Kerma","Ife","Mauretania","Hausa kingdoms|hausa","Rwanda","Merina|imerina|madagascar","Sultanate of Zanzibar|zanzibar","Lesotho|basotho","Swazi|eswatini","Kano","Fatimid Caliphate|fatimid","Mamluk Sultanate|mamluk","Almoravid","Almohad","Central African Empire|bokassa","Kingdom of Libya|libya","Kingdom of Egypt","Barotseland|lozi|lozi kingdom"],
 100:["Bunyoro","Ajuran","Adal","Makuria","Alodia","Nobatia","Wadai","Kaabu","Takrur|tekrur","Ndwandwe","Mthethwa","Kuba","Rozvi|rozwi","Funj|sennar","Darfur","Bamum","Vandal Kingdom|vandals","Ayyubid","Kingdom of Burundi|burundi","Kingdom of Tunisia|tunisia|beylik of tunis"]},
nope:{"south africa":"A British dominion and later a republic, not a kingdom.","rome":"Based in Europe.","ottoman":"Based in Anatolia, though it ruled parts of Africa.","liberia":"A republic, not a kingdom.","british empire":"Based in Europe.","italian east africa":"A colony of Italy, based in Europe."}},

{id:"civilrights",topic:"uspolitics",q:"Name a leader of the American civil rights movement of the 1950s and 1960s",t:{
 10:["Martin Luther King Jr.|martin luther king|mlk|king","Rosa Parks|parks"],
 25:["Malcolm X|malcolm","John Lewis|lewis","Thurgood Marshall|marshall"],
 50:["Medgar Evers|evers","Ralph Abernathy|abernathy","Bayard Rustin|rustin","Fannie Lou Hamer|hamer","Ella Baker","Stokely Carmichael|carmichael|kwame ture","A. Philip Randolph|randolph","Jesse Jackson","Andrew Young","James Meredith|meredith","Ruby Bridges|bridges","Coretta Scott King|coretta"],
 75:["Fred Shuttlesworth|shuttlesworth","Diane Nash","James Farmer","Roy Wilkins","Whitney Young","Julian Bond","Dorothy Height","Claudette Colvin|colvin","Daisy Bates","James Bevel|bevel","Bob Moses","Huey Newton","Angela Davis","Septima Clark","Joseph Lowery|lowery","Hosea Williams","James Baldwin|baldwin"],
 100:["Constance Baker Motley|motley","C. T. Vivian|ct vivian","Wyatt Tee Walker","Amelia Boynton|amelia boynton robinson","Jo Ann Robinson","E. D. Nixon|ed nixon","Viola Liuzzo|liuzzo","Dick Gregory","Harry Belafonte|belafonte","Glenn Smiley","Bernard Lafayette","James Lawson","John Doar","Unita Blackwell","Gloria Richardson"]},
nope:{"frederick douglass":"A 19th-century abolitionist.","harriet tubman":"19th century.","barack obama":"Born in 1961.","booker t washington":"Died in 1915.","abraham lincoln":"19th century."}},

{id:"greekphil",topic:"greece",q:"Name a philosopher of ancient Greece",t:{
 10:["Socrates","Plato","Aristotle"],
 25:["Pythagoras","Diogenes|diogenes of sinope"],
 50:["Epicurus","Heraclitus","Democritus","Thales","Zeno|zeno of elea|zeno of citium","Parmenides"],
 75:["Anaximander","Anaxagoras","Empedocles","Protagoras","Xenophanes","Pyrrho","Plotinus","Hypatia","Antisthenes","Theophrastus","Chrysippus","Gorgias","Anaximenes","Leucippus","Epictetus"],
 100:["Cleanthes","Aristippus","Carneades","Speusippus","Xenocrates","Arcesilaus","Proclus","Porphyry","Iamblichus","Philolaus","Melissus","Crates","Hipparchia","Timon","Strato","Euclid of Megara","Prodicus","Hippias","Thrasymachus","Posidonius","Panaetius","Sextus Empiricus","Alcmaeon"]},
nope:{"confucius":"Chinese.","seneca":"Roman.","marcus aurelius":"Roman, though he wrote in Greek.","cicero":"Roman.","homer":"A poet, not a philosopher.","herodotus":"A historian."}},

{id:"ottoman",topic:"empires",q:"Name an Ottoman sultan",t:{
 10:["Suleiman the Magnificent|suleiman|suleiman i|suleyman"],
 25:["Mehmed II|mehmed the conqueror|mehmet ii|mehmed","Osman I|osman"],
 50:["Selim I|selim the grim|selim","Bayezid I|bayezid|beyazid","Murad I|murad","Orhan","Abdul Hamid II|abdulhamid ii|abdul hamid"],
 75:["Murad II","Mehmed IV","Selim III","Mahmud II","Bayezid II","Mehmed VI"],
 100:["Selim II","Murad IV","Ahmed I","Abdulmejid I|abdulmejid","Mehmed V","Abdulaziz","Mustafa I","Osman II","Mehmed I","Mehmed III","Murad III","Murad V","Ibrahim|ibrahim i","Suleiman II","Ahmed II","Mustafa II","Ahmed III","Mahmud I","Osman III","Mustafa III","Abdul Hamid I|abdulhamid i","Mustafa IV"]},
nope:{"ataturk":"Founded the Turkish Republic; never a sultan.","mustafa kemal ataturk":"Founded the Turkish Republic; never a sultan.","saladin":"An Ayyubid sultan, not Ottoman.","hurrem":"Suleiman's wife.","roxelana":"Suleiman's wife.","vlad the impaler":"Prince of Wallachia, an Ottoman enemy."}},

{id:"states",topic:"ushistory",q:"Name a U.S. state admitted to the Union in 1850 or later",t:{
 10:["Alaska","Hawaii","California"],
 25:["Arizona","Utah","Oklahoma","New Mexico","Washington|washington state","Colorado","Nevada"],
 50:["Oregon","Kansas","Nebraska","Montana","Idaho","Wyoming","North Dakota","South Dakota","West Virginia"],
 75:["Minnesota"]},
nope:{"texas":"Admitted in 1845.","florida":"Admitted in 1845.","iowa":"Admitted in 1846.","wisconsin":"Admitted in 1848.","puerto rico":"A territory, not a state.","washington dc":"Not a state.","dc":"Not a state.","michigan":"Admitted in 1837."}},

{id:"pres20",topic:"uspolitics",q:"Name a U.S. president who took office in the 20th century",t:{
 10:["Franklin D. Roosevelt|fdr|franklin roosevelt|roosevelt","John F. Kennedy|jfk|kennedy","Ronald Reagan|reagan"],
 25:["Theodore Roosevelt|teddy roosevelt|teddy","Richard Nixon|nixon","Dwight D. Eisenhower|eisenhower|ike","Bill Clinton|clinton","Harry S. Truman|truman"],
 50:["Woodrow Wilson|wilson","Lyndon B. Johnson|lbj|lyndon johnson|johnson","Jimmy Carter|carter","George H. W. Bush|george bush|bush|george hw bush|bush sr","Gerald Ford|ford","Herbert Hoover|hoover"],
 75:["Calvin Coolidge|coolidge","William Howard Taft|taft","Warren G. Harding|harding"]},
nope:{"george w bush":"Took office in 2001.","barack obama":"Took office in 2009.","obama":"Took office in 2009.","donald trump":"Took office in 2017.","trump":"Took office in 2017.","joe biden":"Took office in 2021.","biden":"Took office in 2021.","william mckinley":"Took office in 1897.","mckinley":"Took office in 1897.","abraham lincoln":"19th century."}},

{id:"royalhouse",topic:"monarchs",q:"Name a European royal house or dynasty",t:{
 10:["Habsburg|hapsburg","Tudor","Romanov|romanovs"],
 25:["Bourbon","Stuart|stewart","Plantagenet","Windsor","Medici","York","Lancaster"],
 50:["Hohenzollern","Valois","Capetian","Carolingian","Hanover|hanoverian","Savoy","Orange-Nassau|orange|nassau","Merovingian","Normandy|norman","Saxe-Coburg and Gotha|saxe coburg|saxe coburg gotha","Bonaparte","Ottoman|osmanli"],
 75:["Wittelsbach","Jagiellonian|jagiellon","Vasa","Oldenburg","Braganza|braganca","Trastámara|trastamara","Sforza","Este","Visconti","Angevin|anjou","Wessex","Piast","Árpád|arpad","Rurikid|rurik","Bernadotte","Ottonian","Hohenstaufen|staufer","Palaiologos|palaeologus","Komnenos|comnenus"],
 100:["Glücksburg|glucksburg","Wettin","Luxembourg","Přemyslid|premyslid","Holstein-Gottorp|holstein gottorp","Hesse","Godwin","Gonzaga","Farnese","Hauteville","Salian","Welf|guelph","Lusignan","Macedonian dynasty","Dunkeld","Bruce","Grimaldi","Liechtenstein","Orléans|orleans"]},
nope:{"ming":"Chinese, not European.","tokugawa":"Japanese, not European.","kennedy":"An American political family, not royalty.","rothschild":"A banking family, not royalty."}},

{id:"yalta",topic:"ww2",q:"Name someone who attended the Yalta or Potsdam conference in 1945",t:{
 10:["Winston Churchill|churchill","Franklin D. Roosevelt|fdr|roosevelt|franklin roosevelt","Joseph Stalin|stalin"],
 25:["Harry S. Truman|truman"],
 50:["Clement Attlee|attlee","Vyacheslav Molotov|molotov"],
 75:["Anthony Eden|eden","James Byrnes|byrnes","Edward Stettinius|stettinius","Harry Hopkins|hopkins","Averell Harriman|harriman","George Marshall|marshall"],
 100:["Alger Hiss|hiss","Andrei Gromyko|gromyko","Ernest Bevin|bevin","Charles Bohlen|bohlen","Alan Brooke|alanbrooke","William Leahy|leahy","Ernest King","Andrei Vyshinsky|vyshinsky","Lavrentiy Beria|beria","Alexander Cadogan|cadogan","Sarah Churchill","Anna Roosevelt","Ivan Maisky|maisky","Hastings Ismay|ismay","Charles Portal|portal","Henry Arnold|hap arnold"]},
nope:{"charles de gaulle":"Not invited to either conference.","de gaulle":"Not invited to either conference.","adolf hitler":"Dead by then.","hitler":"Dead by then.","mussolini":"Dead by then.","chiang kai shek":"Attended Cairo in 1943, not Yalta or Potsdam."}},

{id:"confed",topic:"ushistory",q:"Name a state that seceded and joined the Confederacy",t:{
 10:["South Carolina","Virginia"],
 25:["Georgia","Alabama","Mississippi","Texas"],
 50:["Louisiana","Tennessee","North Carolina"],
 75:["Florida","Arkansas"]},
nope:{"kentucky":"A border state that stayed in the Union.","missouri":"A border state that stayed in the Union.","maryland":"A border state that stayed in the Union.","delaware":"A border state that stayed in the Union.","west virginia":"Split from Virginia to stay with the Union.","oklahoma":"Indian Territory then, not a state."}},

{id:"hre",topic:"monarchs",q:"Name a Holy Roman Emperor",t:{
 10:["Charlemagne","Frederick Barbarossa|barbarossa|frederick i"],
 25:["Charles V","Otto I|otto the great"],
 50:["Frederick II","Maximilian I","Joseph II","Henry IV","Rudolf I|rudolf of habsburg","Francis II"],
 75:["Rudolf II","Sigismund","Charles IV","Leopold I","Ferdinand I","Ferdinand II","Ferdinand III","Frederick III","Charles VI","Louis the Pious"],
 100:["Conrad II","Henry II","Henry III","Henry V","Henry VI","Henry VII","Lothair III","Otto II","Otto III","Otto IV","Louis IV|louis the bavarian","Matthias","Charles VII","Francis I","Leopold II","Joseph I","Maximilian II","Lothair I","Arnulf|arnulf of carinthia","Charles the Bald"]},
nope:{"napoleon":"Emperor of the French, not Holy Roman Emperor.","augustus":"A Roman emperor, centuries earlier.","constantine":"A Roman emperor, centuries earlier.","kaiser wilhelm":"German Emperor, after the Holy Roman Empire ended in 1806.","wilhelm ii":"German Emperor, after the Holy Roman Empire ended in 1806."}},

{id:"romanext",since:"2026-12-10",topic:"rome",q:"Name a modern country that was at least partly in the Roman Empire at its height (117 CE)",t:{
 10:["Italy"],
 25:["France","Spain","Greece","Egypt","Turkey","United Kingdom|uk|britain|great britain|england|wales"],
 50:["Portugal","Israel","Tunisia","Germany","Syria","Lebanon","Libya","Morocco","Algeria","Croatia","Belgium","Switzerland","Austria","Cyprus","Jordan"],
 75:["Romania","Bulgaria","Serbia","Albania","Netherlands|holland","Luxembourg","Hungary","Slovenia","Bosnia and Herzegovina|bosnia","Montenegro","North Macedonia|macedonia","Malta","Monaco","Vatican City|vatican","San Marino","Armenia","Iraq","Kosovo","Palestine"],
 100:["Andorra","Liechtenstein","Saudi Arabia"]},
nope:{"ireland":"Never conquered by Rome.","scotland":"Rome only briefly held the south; try the United Kingdom.","denmark":"Beyond the frontier.","sweden":"Beyond the frontier.","poland":"Beyond the frontier.","russia":"Beyond the frontier.","iran":"Home of Rome's rival, Parthia.","india":"A trading partner, never ruled by Rome.","czech republic":"Beyond the Danube frontier."}},

{id:"ussr",since:"2026-12-10",topic:"coldwar",q:"Name a country that was once a republic of the Soviet Union",t:{
 10:["Russia","Ukraine"],
 25:["Belarus","Kazakhstan","Georgia","Lithuania"],
 50:["Latvia","Estonia","Armenia","Azerbaijan","Uzbekistan"],
 75:["Moldova","Kyrgyzstan|kyrgyz republic","Tajikistan","Turkmenistan"]},
nope:{"poland":"A Warsaw Pact ally, never a Soviet republic.","east germany":"A Warsaw Pact ally, never a Soviet republic.","hungary":"A Warsaw Pact ally, never a Soviet republic.","czechoslovakia":"A Warsaw Pact ally, never a Soviet republic.","bulgaria":"A Warsaw Pact ally, never a Soviet republic.","romania":"A Warsaw Pact ally, never a Soviet republic.","mongolia":"A Soviet satellite, never a Soviet republic.","finland":"Independent from Russia in 1917.","yugoslavia":"Communist, but independent of Moscow.","cuba":"An ally, never a Soviet republic."}},

{id:"nato49",since:"2026-12-10",topic:"coldwar",q:"Name a founding member of NATO (1949)",t:{
 10:["United States|usa|us|america","United Kingdom|uk|britain|great britain|england"],
 25:["France","Canada","Italy"],
 50:["Netherlands|holland","Belgium","Norway","Denmark"],
 75:["Luxembourg","Portugal","Iceland"]},
nope:{"germany":"West Germany joined in 1955.","west germany":"Joined in 1955.","greece":"Joined in 1952.","turkey":"Joined in 1952.","spain":"Joined in 1982.","poland":"Joined in 1999.","ireland":"Neutral; never a member.","sweden":"Joined in 2024.","finland":"Joined in 2023.","australia":"Never a member."}},

{id:"colonies",since:"2026-12-10",topic:"ushistory",q:"Name one of the Thirteen Colonies",t:{
 10:["Virginia","Massachusetts|massachusetts bay|plymouth","New York"],
 25:["Pennsylvania","Georgia","New Jersey","Connecticut","Maryland"],
 50:["North Carolina","South Carolina","Rhode Island|providence plantations"],
 75:["Delaware","New Hampshire"]},
nope:{"maine":"Part of Massachusetts until 1820.","vermont":"Not one of the thirteen; it became a state in 1791.","florida":"Spanish, then a separate British colony.","quebec":"A British province that stayed loyal.","nova scotia":"A British colony that stayed loyal.","ohio":"Western territory, not a colony.","carolina":"Split into North and South Carolina in 1712."}},

{id:"frindep",since:"2026-12-10",topic:"independence",q:"Name a country that won independence from French rule",t:{
 10:["Algeria","Vietnam"],
 25:["Morocco","Tunisia","Haiti","Senegal","Madagascar","Lebanon","Syria"],
 50:["Mali","Ivory Coast|cote divoire|cote d ivoire","Cameroon","Cambodia","Laos","Chad","Niger","Guinea"],
 75:["Burkina Faso|upper volta","Benin|dahomey","Togo","Mauritania","Gabon","Republic of the Congo|congo brazzaville|congo","Central African Republic|car","Djibouti"],
 100:["Comoros","Vanuatu"]},
nope:{"united states":"Independent from Britain.","canada":"Independent from Britain.","quebec":"Still part of Canada.","louisiana":"Sold by France in 1803, not independent.","democratic republic of the congo":"Independent from Belgium.","drc":"Independent from Belgium.","rwanda":"Independent from Belgium.","burundi":"Independent from Belgium.","new caledonia":"Still a French territory.","french guiana":"Still part of France."}},

{id:"spindep",since:"2026-12-10",topic:"independence",q:"Name a country that won independence from Spanish rule",t:{
 10:["Mexico","Cuba"],
 25:["Argentina","Chile","Peru","Colombia","Venezuela","Philippines"],
 50:["Bolivia","Ecuador","Paraguay","Uruguay","Guatemala","Honduras","El Salvador","Nicaragua","Costa Rica","Dominican Republic"],
 75:["Panama","Equatorial Guinea","Netherlands|holland|dutch republic"],
 100:["Portugal","Morocco"]},
nope:{"brazil":"Independent from Portugal.","puerto rico":"Ceded to the US in 1898; still a US territory.","united states":"Independent from Britain.","haiti":"Independent from France.","jamaica":"Independent from Britain.","belize":"Independent from Britain.","guam":"Ceded to the US in 1898."}},

{id:"mongolext",since:"2026-12-10",topic:"asia",q:"Name a modern country that was at least partly in the Mongol Empire at its height",t:{
 10:["Mongolia","China"],
 25:["Russia","Iran|persia","Kazakhstan"],
 50:["Iraq","Ukraine","Afghanistan","Uzbekistan"],
 75:["Georgia","Armenia","Azerbaijan","Turkmenistan","Kyrgyzstan","Tajikistan","Turkey"],
 100:["Pakistan","Korea|south korea|north korea","Moldova"]},
nope:{"japan":"Mongol invasions in 1274 and 1281 failed.","vietnam":"Repelled three Mongol invasions.","hungary":"Invaded in 1241, but never held.","poland":"Raided, but never held.","egypt":"The Mamluks defeated the Mongols at Ain Jalut in 1260.","india":"Mongol raids were repelled by the Delhi Sultanate.","indonesia":"A 1293 expedition to Java failed."}},

{id:"ottomanext",since:"2026-12-10",topic:"empires",q:"Name a modern country that was at least partly in the Ottoman Empire",t:{
 10:["Turkey"],
 25:["Greece","Egypt","Iraq","Syria"],
 50:["Bulgaria","Serbia","Saudi Arabia","Israel","Lebanon","Jordan","Hungary","Romania","Bosnia and Herzegovina|bosnia","Albania"],
 75:["Libya","Tunisia","Algeria","Cyprus","North Macedonia|macedonia","Montenegro","Kosovo","Croatia","Ukraine","Moldova","Georgia","Armenia","Yemen","Palestine"],
 100:["Kuwait","Qatar","Slovakia","Sudan"]},
nope:{"austria":"Vienna was besieged in 1529 and 1683, but never taken.","morocco":"Never under Ottoman rule.","iran":"A Safavid rival, never Ottoman.","spain":"Never under Ottoman rule.","italy":"Only Otranto, briefly, in 1480–81.","russia":"A frequent enemy, never Ottoman."}},

{id:"austrohung",since:"2026-12-10",topic:"empires",q:"Name a modern country that was at least partly in Austria-Hungary",t:{
 10:["Austria","Hungary"],
 25:["Czech Republic|czechia","Slovakia","Croatia"],
 50:["Slovenia","Bosnia and Herzegovina|bosnia","Poland","Ukraine","Romania"],
 75:["Serbia","Italy","Montenegro"]},
nope:{"germany":"A separate empire and its ally.","liechtenstein":"Tied by customs union, but never part of it.","switzerland":"Never part of it.","bulgaria":"An ally, never part of it.","turkey":"An ally (as the Ottoman Empire), never part of it.","yugoslavia":"Formed after the empire broke up."}},

{id:"ww1allies",since:"2026-12-10",topic:"ww1",q:"Name a country on the Allied side in World War I",t:{
 10:["France","United Kingdom|uk|britain|great britain|england","Russia","United States|usa|us|america"],
 25:["Italy","Belgium","Serbia","Canada","Australia","Japan"],
 50:["New Zealand","India","Romania","Portugal","Greece","South Africa","Montenegro"],
 75:["Brazil","China","Thailand|siam","Armenia","Saudi Arabia|hejaz","Newfoundland","Cuba"],
 100:["Liberia","Panama","Guatemala","Nicaragua","Costa Rica","Haiti","Honduras","Czechoslovakia|czech legion","San Marino"]},
nope:{"germany":"A Central Power.","austria hungary":"A Central Power.","austria":"A Central Power (as Austria-Hungary).","hungary":"A Central Power (as Austria-Hungary).","ottoman empire":"A Central Power.","turkey":"A Central Power (as the Ottoman Empire).","bulgaria":"A Central Power.","netherlands":"Neutral.","switzerland":"Neutral.","spain":"Neutral.","sweden":"Neutral.","norway":"Neutral.","denmark":"Neutral.","mexico":"Neutral.","argentina":"Neutral.","ireland":"Part of the UK then; try the United Kingdom."}},

{id:"louisiana",since:"2026-12-10",topic:"ushistory",q:"Name a U.S. state that was at least partly in the Louisiana Purchase",t:{
 10:["Louisiana"],
 25:["Missouri","Arkansas"],
 50:["Iowa","Oklahoma","Kansas","Nebraska","Minnesota"],
 75:["North Dakota","South Dakota","Montana","Wyoming","Colorado"],
 100:["New Mexico","Texas"]},
nope:{"florida":"Spanish until 1821.","california":"Mexican until 1848.","oregon":"Claimed separately, not part of the Purchase.","mississippi":"Already US territory east of the river.","illinois":"Already US territory east of the river.","idaho":"Part of the Oregon Country, not the Purchase.","utah":"Mexican until 1848."}},

{id:"pacificexp",since:"2026-12-10",topic:"explorers",q:"Name an explorer of the Pacific or Australia before 1900",t:{
 10:["James Cook|captain cook|cook","Ferdinand Magellan|magellan"],
 25:["Abel Tasman|tasman","William Bligh|bligh","Louis Antoine de Bougainville|bougainville"],
 50:["Matthew Flinders|flinders","Jean-François de La Pérouse|la perouse|laperouse","William Dampier|dampier","Willem Janszoon|janszoon|jansz","Joseph Banks|banks","Dirk Hartog|hartog","Álvaro de Mendaña|mendana","Pedro Fernandes de Queirós|queiros|quiros","Luis Váez de Torres|torres","Jacob Roggeveen|roggeveen"],
 75:["Samuel Wallis|wallis","Philip Carteret|carteret","Jules Dumont d'Urville|dumont d urville|d urville","George Vancouver|vancouver","Charles Sturt|sturt","Burke and Wills|robert o hara burke|burke|wills","Ludwig Leichhardt|leichhardt","John McDouall Stuart|mcdouall stuart","Edward John Eyre|eyre","Antoine Bruni d'Entrecasteaux|d entrecasteaux|entrecasteaux","Otto von Kotzebue|kotzebue","Adam Johann von Krusenstern|krusenstern","Nicolas Baudin|baudin","George Bass","Kupe","Tupaia"],
 100:["Alessandro Malaspina|malaspina","Jacob Le Maire|le maire","Willem Schouten|schouten","John Byron","Pieter Nuyts|nuyts","Willem de Vlamingh|de vlamingh|vlamingh","Ruy López de Villalobos|villalobos","Álvaro de Saavedra|saavedra","Jorge de Menezes|menezes","Gregory Blaxland|blaxland","William Lawson","William Wentworth|wentworth","John Oxley|oxley","Hamilton Hume|hume","William Hovell|hovell","Thomas Mitchell","Ernest Giles|giles","Peter Warburton|warburton","John Forrest","Paweł Strzelecki|strzelecki|pawel strzelecki","Charles Wilkes|wilkes","Juan Fernández|juan fernandez","Louis de Freycinet|freycinet","Louis Isidore Duperrey|duperrey"]},
nope:{"christopher columbus":"Never reached the Pacific.","columbus":"Never reached the Pacific.","vasco da gama":"Sailed to India around Africa.","thor heyerdahl":"His Kon-Tiki voyage was in 1947.","marco polo":"Travelled overland to Asia.","charles darwin":"A naturalist aboard the Beagle, not the expedition's leader.","captain hook":"Fictional."}},

{id:"renemp",since:"2026-12-10",topic:"empires",q:"Name an empire that existed during the 14th to 17th centuries",t:{
 10:["Ottoman|ottomans","Spanish|spain"],
 25:["Mughal|mughals","Ming|ming dynasty","Aztec|aztecs|mexica","Inca|incas|incan","Portuguese|portugal","Holy Roman"],
 50:["Safavid|persian|persia","Mali","Songhai","Russian|tsardom of russia|muscovy|russia","Dutch|dutch republic|netherlands","British|english|england","French|france","Qing|manchu","Timurid","Byzantine|eastern roman","Yuan"],
 75:["Golden Horde","Swedish|sweden","Vijayanagara","Kingdom of Benin|benin","Ethiopian|ethiopia|abyssinia","Polish-Lithuanian Commonwealth|polish lithuanian|commonwealth","Delhi Sultanate|delhi","Mamluk|mamluks","Majapahit","Khmer"],
 100:["Kanem-Bornu|bornu","Ayutthaya|siam","Denmark-Norway|danish|denmark norway","Mutapa|monomotapa","Oyo","Ajuran","Crimean Khanate|crimean","Kazan Khanate|kazan","Chagatai Khanate|chagatai","Ilkhanate","Bahmani Sultanate|bahmani","Aq Qoyunlu","Qara Qoyunlu|kara koyunlu","Aceh Sultanate|aceh","Malacca Sultanate|malacca","Bruneian Empire|brunei","Ternate","Toungoo|taungoo","Mataram","Adal","Kalmar Union"]},
nope:{"roman":"The Western Empire fell in 476; try the Byzantine Empire.","mongol":"The united Mongol Empire had split apart by about 1300; try the Golden Horde or the Yuan.","german":"The German Empire began in 1871.","japanese":"The Empire of Japan began in 1868.","austrian":"The Austrian Empire began in 1804; try the Holy Roman Empire.","austro hungarian":"Formed in 1867.","napoleonic":"Began in 1804.","achaemenid":"Ended in 330 BCE.","carolingian":"Broke apart in the 9th century.","zulu":"Rose in the 19th century."}},

{id:"colonial",since:"2026-12-10",topic:"empires",q:"Name a country that built an overseas colonial empire",t:{
 10:["United Kingdom|uk|britain|great britain|england","France","Spain"],
 25:["Portugal","Netherlands|holland|dutch","Belgium"],
 50:["Germany","Italy","Japan","Denmark|denmark norway","United States|usa|us|america","Russia|russian america"],
 75:["Sweden","Oman|omani empire"],
 100:["Austria|austria hungary"]},
nope:{"china":"Expanded over land, but held no overseas colonies.","switzerland":"Never had colonies.","canada":"A former colony itself.","australia":"A former colony itself.","india":"A former colony itself.","ottoman":"A land empire rather than an overseas colonial one.","mongolia":"A land empire, not an overseas one."}},

{id:"warindep",since:"2026-12-10",topic:"independence",q:"Name a country that fought a war of independence since 1700",t:{
 10:["United States|usa|us|america"],
 25:["Mexico","Haiti","Algeria","Vietnam","Ireland","Greece","Israel"],
 50:["Argentina","Chile","Peru","Colombia","Venezuela","Bolivia","Ecuador","Cuba","Indonesia","Bangladesh","Croatia","Brazil","Turkey","Philippines"],
 75:["Angola","Mozambique","Guinea-Bissau|guinea bissau","Eritrea","Slovenia","Bosnia and Herzegovina|bosnia","Estonia","Latvia","Lithuania","Serbia","Belgium","Zimbabwe","Namibia","South Sudan","East Timor|timor leste","Kosovo","Uruguay","Dominican Republic","Romania","Cyprus"]},
nope:{"india":"Won independence mainly through a non-violent movement.","canada":"Gained independence gradually and peacefully.","australia":"Gained independence gradually and peacefully.","new zealand":"Gained independence gradually and peacefully.","scotland":"Its wars of independence were in the 1300s, and it remains in the UK.","netherlands":"Its Eighty Years' War ended in 1648.","switzerland":"Independent long before 1700.","texas":"Won independence from Mexico in 1836, but joined the US in 1845.","confederacy":"Lost the war, so never became an independent country.","ukraine":"Its 1917–21 war for independence failed; it became independent peacefully in 1991."}},

{id:"breakaway",since:"2026-12-10",topic:"independence",q:"Name a country that broke away from a larger country (not a colonial empire) since 1900",t:{
 10:["Ukraine","Czech Republic|czechia","Slovakia","Croatia"],
 25:["Slovenia","Bosnia and Herzegovina|bosnia","Bangladesh","Estonia","Latvia","Lithuania","Belarus","South Sudan","Montenegro","Kosovo"],
 50:["Kazakhstan","Georgia","Armenia","Azerbaijan","Moldova","Uzbekistan","Kyrgyzstan","Tajikistan","Turkmenistan","North Macedonia|macedonia","Eritrea","Panama","Singapore","Finland","Norway"],
 75:["Ireland","Iceland","East Timor|timor leste","Mongolia","Austria","Hungary","Poland","Serbia","Albania"],
 100:["Syria","Senegal","Gambia"]},
nope:{"russia":"The core of the USSR and its main successor, not a breakaway.","india":"Independence from a colonial empire.","pakistan":"Independence from a colonial empire.","algeria":"Independence from a colonial empire.","scotland":"Still part of the UK.","catalonia":"Still part of Spain.","quebec":"Still part of Canada.","taiwan":"Its status is disputed.","germany":"Reunified in 1990 rather than splitting off.","yemen":"Formed by a merger in 1990."}},

{id:"korea",since:"2026-12-10",topic:"modernwars",q:"Name a country that sent combat forces to the Korean War",t:{
 10:["United States|usa|us|america","South Korea","North Korea","China"],
 25:["United Kingdom|uk|britain|great britain|england","Canada","Australia","Turkey"],
 50:["France","Philippines","Thailand","New Zealand","Greece"],
 75:["Ethiopia","Colombia","Belgium","South Africa","Netherlands|holland","Soviet Union|ussr|russia"],
 100:["Luxembourg"]},
nope:{"japan":"Served mainly as a base, not a combatant.","india":"Sent a medical unit, not combat forces.","sweden":"Sent a field hospital, not combat forces.","denmark":"Sent a hospital ship, not combat forces.","norway":"Sent a mobile surgical hospital, not combat forces.","italy":"Sent a hospital, not combat forces.","west germany":"Sent a hospital only after the fighting.","vietnam":"Not involved."}},

{id:"vietnam",since:"2026-12-10",topic:"modernwars",q:"Name a country that took part in the Vietnam War",t:{
 10:["United States|usa|us|america","North Vietnam|vietnam","South Vietnam"],
 25:["Australia","South Korea","Laos","Cambodia"],
 50:["New Zealand","Thailand","China","Philippines"],
 75:["Soviet Union|ussr|russia"],
 100:["North Korea","Taiwan|republic of china"]},
nope:{"france":"Fought the earlier First Indochina War (1946–54).","canada":"Officially neutral, though many Canadians volunteered.","united kingdom":"Stayed out of the war.","japan":"Not a combatant.","india":"Chaired the truce commission; not a combatant.","korea":"North and South Korea both took part; name one."}},

{id:"native",since:"2026-12-10",topic:"ushistory",q:"Name a Native American nation of what is now the U.S. or Canada",t:{
 10:["Cherokee","Navajo|dine","Sioux|lakota|dakota|nakota","Apache"],
 25:["Comanche","Iroquois|haudenosaunee","Cheyenne","Seminole","Shawnee","Mohawk","Hopi","Creek|muscogee"],
 50:["Pueblo","Choctaw","Chickasaw","Blackfoot|blackfeet","Crow","Nez Perce","Ojibwe|chippewa|ojibwa|anishinaabe","Arapaho","Pawnee","Wampanoag","Powhatan","Seneca","Oneida","Mohican|mahican","Cree","Inuit","Shoshone","Ute"],
 75:["Lenape|delaware","Aleut|unangan","Kiowa","Osage","Paiute","Zuni","Algonquin","Huron|wyandot|wendat","Miami","Potawatomi","Sauk|sac","Narragansett","Pequot","Onondaga","Cayuga","Tuscarora"],
 100:["Menominee","Ho-Chunk|winnebago","Meskwaki|fox","Kickapoo","Massachusett","Abenaki","Mi'kmaq|mikmaq|micmac","Penobscot","Passamaquoddy","Catawba","Yamasee","Natchez","Caddo","Wichita","Tonkawa","Karankawa","Tohono O'odham|papago","Akimel O'odham|pima","Yaqui","Mojave|mohave","Havasupai","Hualapai","Yavapai","Modoc","Klamath","Yurok","Hupa","Pomo","Miwok","Chumash","Tongva","Ohlone","Washoe","Bannock","Salish|flathead","Kootenai","Coeur d'Alene","Spokane","Yakama","Umatilla","Chinook","Makah","Tlingit","Haida","Tsimshian","Kwakwaka'wakw|kwakiutl","Nuu-chah-nulth|nootka","Mandan","Hidatsa","Arikara","Assiniboine","Omaha","Ponca","Otoe|oto","Missouria","Ioway","Quapaw","Timucua","Calusa","Apalachee","Lumbee","Shinnecock","Montaukett|montauk"]},
nope:{"aztec":"Mesoamerican, in what is now Mexico.","maya":"Mesoamerican, in Mexico and Central America.","mayan":"Mesoamerican, in Mexico and Central America.","inca":"South American.","olmec":"Mesoamerican.","toltec":"Mesoamerican.","taino":"Caribbean."}},

{id:"islamic",since:"2026-12-10",topic:"empires",q:"Name a modern country with land once ruled by a Muslim empire or caliphate",t:{
 10:["Saudi Arabia","Turkey","Iran|persia","Iraq","Egypt","Spain"],
 25:["Syria","Morocco","Pakistan","India","Afghanistan","Algeria","Tunisia","Israel","Jordan","Portugal"],
 50:["Libya","Lebanon","Yemen","Bangladesh","Uzbekistan","Greece","Bulgaria","Bosnia and Herzegovina|bosnia","Albania","Hungary","Italy|sicily","Cyprus","Oman","Kuwait","Palestine","Turkmenistan","Tajikistan","Azerbaijan","Serbia"],
 75:["France","Malta","Armenia","Georgia","North Macedonia|macedonia","Kosovo","Montenegro","Croatia","Romania","Ukraine","Sudan","Mali","Niger","Nigeria","Mauritania","Kazakhstan","Kyrgyzstan","United Arab Emirates|uae","Qatar","Bahrain"],
 100:["Brunei","Malaysia","Chad","Tanzania|zanzibar","Kenya","Somalia","Russia","Slovakia","Moldova"]},
nope:{"china":"Never under a Muslim empire.","japan":"Never under a Muslim empire.","united kingdom":"Never under a Muslim empire.","england":"Never under a Muslim empire.","germany":"Never under a Muslim empire.","austria":"Vienna held out in 1529 and 1683.","poland":"Never under a Muslim empire."}},

{id:"chinaemp",since:"2026-12-10",topic:"eastasia",q:"Name a modern country with land once ruled by a Chinese imperial dynasty",t:{
 10:["China"],
 25:["Taiwan","Mongolia","Vietnam"],
 50:["Korea|north korea|south korea","Russia"],
 75:["Kazakhstan","Kyrgyzstan","Tajikistan","Myanmar|burma"],
 100:["Uzbekistan","Afghanistan"]},
nope:{"japan":"Never ruled by China; the Yuan invasions failed.","india":"Never ruled by China.","nepal":"Sent tribute to the Qing, but was never ruled.","thailand":"A tributary, never ruled.","laos":"A tributary, never ruled.","hong kong":"Part of China today, not a separate country.","macau":"Part of China today, not a separate country.","tibet":"Part of China today, not a separate country."}},

{id:"romancity",since:"2026-12-10",topic:"rome",q:"Name a city of the Roman Empire (ancient or modern name)",t:{
 10:["Rome","Pompeii","Constantinople|byzantium|istanbul","London|londinium"],
 25:["Alexandria","Carthage","Paris|lutetia","Athens","Jerusalem|aelia capitolina","Antioch","Herculaneum","Ostia","Milan|mediolanum","Naples|neapolis","Ravenna"],
 50:["Ephesus","Corinth","Thessaloniki|thessalonica","Trier|augusta treverorum","Cologne|colonia agrippina|koln","Vienna|vindobona","Budapest|aquincum","Lyon|lugdunum","Marseille|massilia","Barcelona|barcino","York|eboracum","Bath|aquae sulis","Leptis Magna","Damascus","Caesarea|caesarea maritima","Palmyra","Verona","Florence|florentia","Turin|augusta taurinorum","Bologna|bononia","Mérida|merida|emerita augusta","Córdoba|cordoba|corduba","Seville|hispalis","Cádiz|cadiz|gades","Lisbon|olisipo","Nîmes|nimes|nemausus","Arles|arelate","Colchester|camulodunum","Tarragona|tarraco","Split|spalatum","Syracuse","Petra"],
 75:["Chester|deva","Gloucester|glevum","Lincoln|lindum","St Albans|verulamium","Narbonne|narbo","Bordeaux|burdigala","Toulouse|tolosa","Mainz|mogontiacum","Strasbourg|argentoratum","Belgrade|singidunum","Sofia|serdica","Beirut|berytus","Tyre","Sidon","Baalbek|heliopolis","Pergamon|pergamum","Izmir|smyrna","Ankara|ancyra","Tarsus","Palermo|panormus","Genoa|genua","Pisa|pisae","Rimini|ariminum","Padua|patavium","Aquileia","Capua","Brindisi|brundisium"],
 100:["Timgad|thamugadi","Volubilis","Sabratha","Jerash|gerasa","Ljubljana|emona","Xanten","Regensburg|castra regina","Augsburg|augusta vindelicorum","Bonn|bonna","Geneva|genava","Aosta|augusta praetoria","Trieste|tergeste","Brescia|brixia","Como|comum","Tivoli|tibur","Messina","Pula|pola","Salona","Nicaea|iznik","Nicomedia|izmit","Tangier|tingis","Dura-Europos|dura europos","Apamea","Cyrene","Utica","Hippo Regius|hippo","Silchester|calleva atrebatum","Exeter|isca dumnoniorum","Caerleon|isca augusta"]},
nope:{"venice":"Founded after the Western Empire fell.","moscow":"Never Roman.","berlin":"Never Roman.","madrid":"Founded in the 9th century.","baghdad":"Founded in 762.","cairo":"Founded in 969.","edinburgh":"Beyond the frontier.","dublin":"Never Roman.","amsterdam":"A medieval town.","troy":"A Bronze Age city long before Rome."}},

{id:"phoenicia",since:"2026-12-10",topic:"neareast",q:"Name a modern country with land once controlled by the Phoenicians or Carthage",t:{
 10:["Lebanon","Tunisia"],
 25:["Spain","Italy|sicily|sardinia","Cyprus"],
 50:["Syria","Libya","Algeria","Malta","Morocco"],
 75:["Israel","Portugal"]},
nope:{"greece":"Traded with the Phoenicians, but was never theirs.","egypt":"A trading partner, never controlled by them.","united kingdom":"The Cornish tin trade is legend, not Phoenician control.","france":"Massalia was a rival Greek colony.","turkey":"Mostly Greek and Anatolian, not Phoenician.","iraq":"Mesopotamian, not Phoenician."}},

{id:"venice",since:"2026-12-10",topic:"empires",q:"Name a modern country with land once ruled by Venice or Genoa",t:{
 10:["Italy","Croatia"],
 25:["Greece","Cyprus"],
 50:["Slovenia","Montenegro","France|corsica","Turkey"],
 75:["Albania","Ukraine|crimea","Monaco"],
 100:["Lebanon","Tunisia"]},
nope:{"spain":"A trading partner, never ruled by either republic.","egypt":"A trading partner, never ruled.","bosnia and herzegovina":"Inland, beyond Venetian Dalmatia.","austria":"Took over Venice in 1797, not the other way round.","malta":"Ruled by the Knights of St John, not Venice or Genoa."}},

{id:"sweden",since:"2026-12-10",topic:"empires",q:"Name a modern country with land once ruled by the Swedish Empire (1611–1721)",t:{
 10:["Sweden","Finland"],
 25:["Estonia","Latvia|livonia","Germany|swedish pomerania"],
 50:["Russia|ingria","Poland","Norway"],
 75:["United States|usa|us|america|new sweden|delaware"],
 100:["Ghana|swedish gold coast"]},
nope:{"denmark":"A great rival: Sweden took Scania from it, but held no land still Danish today.","lithuania":"Occupied in wartime, but not ruled.","ukraine":"Charles XII campaigned there in 1708–09 but held no land.","iceland":"Danish, never Swedish.","st barthelemy":"Swedish from 1784, after the empire's era (and not a country)."}},

{id:"alexander",since:"2026-12-10",topic:"greece",q:"Name a modern country with land conquered or crossed by Alexander the Great",t:{
 10:["Greece","Egypt","North Macedonia|macedonia"],
 25:["Turkey","Iran|persia","Iraq","Afghanistan"],
 50:["Syria","Lebanon","Israel","Pakistan","Bulgaria","Uzbekistan"],
 75:["India","Albania","Tajikistan","Turkmenistan","Jordan","Palestine","Cyprus"],
 100:["Libya","Serbia","Romania"]},
nope:{"italy":"Alexander never went west; his uncle campaigned there.","rome":"Alexander never went west.","china":"His conquests stopped in Central Asia.","saudi arabia":"He planned an Arabian campaign, but died first.","nepal":"Beyond his furthest advance.","ethiopia":"Never reached."}},

{id:"axis2",since:"2026-12-10",topic:"ww2",q:"Name a country on the Axis side in World War II",t:{
 10:["Germany","Italy","Japan"],
 25:["Hungary","Romania","Bulgaria"],
 50:["Finland","Thailand|siam","Croatia","Slovakia"],
 75:["Iraq","Manchukuo","Albania","Burma|myanmar","Philippines"],
 100:["Serbia|nedic","Wang Jingwei regime|reorganized national government"]},
nope:{"spain":"Officially neutral.","vichy france":"Collaborated, but never joined the Axis.","switzerland":"Neutral.","sweden":"Neutral.","soviet union":"Allied with Germany in 1939–41, but never Axis.","argentina":"Neutral until 1945.","austria":"Annexed by Germany in 1938.","china":"Fought Japan; only a puppet regime sided with the Axis."}},

{id:"waragainstde",since:"2026-12-10",topic:"ww2",q:"Name a country that was at war with Germany in World War II",t:{
 10:["United Kingdom|uk|britain|great britain|england","France","United States|usa|us|america","Soviet Union|ussr|russia"],
 25:["Canada","Poland","Australia","New Zealand","Netherlands|holland","Belgium","Norway","Greece","Yugoslavia","South Africa"],
 50:["Brazil","China","India","Mexico","Luxembourg","Italy","Romania","Bulgaria"],
 75:["Czechoslovakia","Finland","Ethiopia","Iraq","Iran","Turkey","Egypt","Cuba","Philippines","Argentina","Chile","Peru","Colombia","Venezuela","Uruguay","Ecuador","Paraguay","Bolivia","Saudi Arabia","Syria","Lebanon","Liberia"],
 100:["Hungary","Nepal","Panama","Costa Rica","Dominican Republic","Nicaragua","Haiti","Honduras","Guatemala","El Salvador"]},
nope:{"japan":"Germany's ally.","denmark":"Occupied in 1940, but never formally at war.","sweden":"Neutral.","switzerland":"Neutral.","spain":"Neutral.","portugal":"Neutral.","ireland":"Neutral.","mongolia":"Declared war on Japan only."}},

{id:"warsaw",since:"2026-12-10",topic:"coldwar",q:"Name a member of the Warsaw Pact or Comecon",t:{
 10:["Soviet Union|ussr|russia","Poland","East Germany|gdr|german democratic republic"],
 25:["Czechoslovakia|czech republic|czechia|slovakia","Hungary","Romania","Bulgaria"],
 50:["Cuba","Albania"],
 75:["Mongolia","Vietnam"]},
nope:{"germany":"East Germany was a member; West Germany was in NATO.","yugoslavia":"Only an associate of Comecon.","china":"An ally for a time, but never a member.","north korea":"An observer, never a member.","finland":"Had a cooperation agreement only.","austria":"Neutral.","ukraine":"Part of the Soviet Union, not a member in its own right."}},

{id:"space",since:"2026-12-10",topic:"coldwar",q:"Name a country that has put a satellite into orbit on its own rocket",t:{
 10:["United States|usa|us|america","Russia|soviet union|ussr"],
 25:["China","France","Japan","India"],
 50:["United Kingdom|uk|britain|great britain|england","Israel","Iran","North Korea"],
 75:["South Korea"],
 100:["New Zealand","Ukraine"]},
nope:{"germany":"Contributes through ESA, but has never launched its own.","brazil":"Its VLS launches failed.","canada":"Its satellites have flown on foreign rockets.","italy":"Its early San Marco satellites flew on US Scout rockets.","australia":"WRESAT (1967) flew on a US-supplied rocket.","kazakhstan":"Hosts Baikonur, but the rockets are Russian.","european union":"Not a country; ESA is an agency."}},

{id:"nuclear",since:"2026-12-10",topic:"coldwar",q:"Name a country that has had nuclear weapons of its own (now or in the past)",t:{
 10:["United States|usa|us|america","Russia|soviet union|ussr"],
 25:["United Kingdom|uk|britain|great britain|england","France","China","North Korea"],
 50:["India","Pakistan","Israel"],
 75:["South Africa","Ukraine","Kazakhstan","Belarus"]},
nope:{"iran":"Has enriched uranium, but is not known to have built a weapon.","germany":"Hosts US weapons under NATO sharing, but has none of its own.","italy":"Hosts US weapons under NATO sharing.","turkey":"Hosts US weapons under NATO sharing.","belgium":"Hosts US weapons under NATO sharing.","netherlands":"Hosts US weapons under NATO sharing.","libya":"Abandoned its program in 2003.","iraq":"Its program was dismantled before it built a weapon.","japan":"Never built one.","sweden":"Researched them, but never built one."}},

{id:"japaninv",since:"2026-12-10",topic:"ww2",q:"Name a country invaded by Japan during World War II (1937–45)",t:{
 10:["China","Philippines"],
 25:["Indonesia|dutch east indies","Malaysia|malaya","Singapore","Myanmar|burma","Vietnam|french indochina|indochina"],
 50:["Thailand|siam","Papua New Guinea|new guinea","United States|usa|us|america|guam|wake island|alaska|aleutians","India","Solomon Islands|guadalcanal"],
 75:["Laos","Cambodia","Brunei","East Timor|timor leste"],
 100:["Nauru","Kiribati|gilbert islands|tarawa"]},
nope:{"australia":"Bombed, but its mainland was never invaded.","korea":"A Japanese colony since 1910.","taiwan":"A Japanese colony since 1895.","hong kong":"Invaded, but part of China today.","sri lanka":"Raided by Japan's navy, but not invaded.","mongolia":"Fought a 1939 border war; Japan was pushed back.","manchuria":"Part of China today.","marshall islands":"Already a Japanese mandate before the war."}},

{id:"historian",since:"2026-12-10",topic:"ancient",q:"Name a historian of the ancient world",t:{
 10:["Herodotus","Thucydides"],
 25:["Livy","Tacitus","Plutarch","Josephus|flavius josephus"],
 50:["Xenophon","Polybius","Suetonius","Sima Qian","Julius Caesar|caesar","Sallust","Cassius Dio|dio cassius","Arrian","Procopius"],
 75:["Diodorus Siculus|diodorus","Appian","Ammianus Marcellinus|ammianus","Eusebius","Ban Gu","Manetho","Strabo","Dionysius of Halicarnassus","Quintus Curtius Rufus|curtius","Pausanias","Herodian","Berossus"],
 100:["Hecataeus","Velleius Paterculus","Cornelius Nepos|nepos","Zosimus","Orosius","Ctesias","Ephorus","Timaeus","Fabius Pictor","Cato the Elder","Megasthenes","Zuo Qiuming|zuo zhuan","Priscus","Sozomen","Socrates of Constantinople"]},
nope:{"homer":"A poet, not a historian.","edward gibbon":"18th century.","gibbon":"18th century.","bede":"Wrote in the 8th century.","plato":"A philosopher.","aristotle":"A philosopher.","cicero":"An orator and politician, not mainly a historian."}},

{id:"polynesia",since:"2026-12-10",topic:"events",q:"Name a country or territory first settled by Polynesians",t:{
 10:["New Zealand|aotearoa","Hawaii|United States|usa|us|america"],
 25:["Samoa","Tonga","Easter Island|rapa nui|chile","French Polynesia|tahiti"],
 50:["Tuvalu","Cook Islands","Niue","American Samoa"],
 75:["Tokelau","Wallis and Futuna","Pitcairn Islands|pitcairn"],
 100:["Solomon Islands","Vanuatu","Papua New Guinea","Federated States of Micronesia|micronesia","New Caledonia"]},
nope:{"fiji":"Settled by Lapita peoples before Polynesian culture formed; Fijians are Melanesian.","madagascar":"Settled by Austronesians from Borneo, not Polynesians.","australia":"Settled by Aboriginal Australians.","philippines":"An earlier Austronesian homeland, not Polynesian.","japan":"Not Polynesian.","indonesia":"Austronesian, but not Polynesian."}},

{id:"ancgeneral",since:"2026-12-10",topic:"ancient",q:"Name a general or military commander of the ancient world",t:{
 10:["Alexander the Great|alexander","Hannibal|hannibal barca","Julius Caesar|caesar"],
 25:["Scipio Africanus|scipio","Leonidas","Sun Tzu|sunzi","Spartacus","Pompey"],
 50:["Mark Antony|marcus antonius","Gaius Marius|marius","Sulla","Agrippa|marcus agrippa","Belisarius","Vercingetorix","Arminius","Boudica|boudicca","Cyrus the Great|cyrus","Philip II of Macedon|philip ii","Themistocles","Attila|attila the hun","Ramesses II|ramses ii","Xerxes"],
 75:["Germanicus","Stilicho","Flavius Aetius|aetius","Thutmose III","Sargon of Akkad|sargon","Parmenion","Ptolemy I|ptolemy","Seleucus I|seleucus","Antigonus","Pyrrhus","Epaminondas","Miltiades","Lysander","Alcibiades","Hamilcar Barca|hamilcar","Hasdrubal","Fabius Maximus|fabius","Crassus","Trajan","Vespasian","Titus","Aurelian","Constantine","Han Xin","Bai Qi","Cao Cao","Zhuge Liang","Chandragupta Maurya|chandragupta","Alaric","Shapur I|shapur","Darius I|darius"],
 100:["Wei Qing","Huo Qubing","Surena","Pericles","Brasidas","Iphicrates","Agesilaus","Eumenes","Craterus","Corbulo","Agricola","Quintus Sertorius|sertorius","Lucullus","Narses","Totila","Gaiseric|genseric","Odoacer","Tiglath-Pileser III|tiglath pileser","Ashurbanipal","Nebuchadnezzar II|nebuchadnezzar","Mithridates VI|mithridates","Viriathus","Jugurtha","Decebalus","Caratacus","Zenobia"]},
nope:{"napoleon":"Modern, not ancient.","genghis khan":"Medieval (13th century).","saladin":"Medieval (12th century).","charlemagne":"Early medieval (around 800).","achilles":"A mythical hero.","hector":"A mythical hero.","leonardo":"An artist."}},

{id:"eastasia",since:"2026-12-10",topic:"eastasia",q:"Name a dynasty or ruling house of China, Korea or Japan",t:{
 10:["Ming","Qing|manchu|ching","Han"],
 25:["Tang","Song|sung","Yuan","Qin|chin","Joseon|choson|yi dynasty","Tokugawa|tokugawa shogunate"],
 50:["Zhou|chou","Shang","Sui","Jin","Goryeo|koryo","Silla","Goguryeo|koguryo","Baekje|paekche","Ashikaga|ashikaga shogunate","Kamakura|kamakura shogunate|minamoto","Yamato|imperial house of japan"],
 75:["Xia","Balhae|parhae","Gojoseon","Gaya|gaya confederacy","Fujiwara","Taira","Northern Wei","Liao|khitan","Western Xia|xi xia","Later Silla|unified silla"],
 100:["Xin","Shu Han|shu","Eastern Wu|wu","Cao Wei","Liu Song","Southern Qi","Liang","Chen","Northern Qi","Northern Zhou","Later Liang","Later Tang","Later Jin","Later Han","Later Zhou","Jurchen Jin|jurchen","Former Qin","Taebong","Later Baekje","Hōjō|hojo|hojo regents","Toyotomi"]},
nope:{"meiji":"An era name, not a dynasty.","edo":"A period, not a dynasty.","heian":"A period, not a dynasty.","nguyen":"Vietnamese, not Chinese, Korean or Japanese.","mughal":"South Asian.","three kingdoms":"A period with three rival states; name one."}},

{id:"india",since:"2026-12-10",topic:"asia",q:"Name a kingdom or empire of the Indian subcontinent",t:{
 10:["Mughal|mughals","Maurya|mauryan"],
 25:["Gupta","Chola","Maratha|maratha empire|marathas","Vijayanagara","Delhi Sultanate|delhi"],
 50:["Pala","Pallava","Chalukya","Rashtrakuta","Pandya","Chera","Kushan","Satavahana","Magadha","Nanda","Sikh Empire|sikh","Kingdom of Mysore|mysore","Hyderabad|nizam|hyderabad state"],
 75:["Shunga","Kanva","Pushyabhuti|harsha|vardhana","Travancore","Kakatiya","Hoysala","Yadava|seuna","Bahmani|bahmani sultanate","Bijapur|adil shahi","Golconda|qutb shahi","Ahmadnagar|nizam shahi","Ahom","Kalinga","Gandhara","Bengal Sultanate","Gujarat Sultanate","Kashmir","Mewar","Marwar|jodhpur","Gurjara-Pratihara|pratihara","Eastern Ganga"],
 100:["Kosala","Avanti","Vatsa","Kuru","Panchala","Licchavi|vaishali","Malwa Sultanate|malwa","Kamarupa","Paramara","Chandela","Chaulukya|solanki","Sena","Vakataka","Kadamba","Indo-Greek","Western Satraps","Kalachuri","Gajapati","Durrani|durrani empire"]},
nope:{"british raj":"A colonial regime, not a native kingdom.","east india company":"A company, not a kingdom.","persian":"Based in Iran.","mongol":"Raided India but never held it."}},

{id:"ww2general",since:"2026-12-10",topic:"ww2",q:"Name a general or admiral of World War II",t:{
 10:["George Patton|patton","Dwight Eisenhower|eisenhower|ike","Douglas MacArthur|macarthur","Erwin Rommel|rommel"],
 25:["Bernard Montgomery|montgomery|monty","Georgy Zhukov|zhukov","Omar Bradley|bradley","Chester Nimitz|nimitz","Isoroku Yamamoto|yamamoto"],
 50:["George Marshall|marshall","William Halsey|halsey|bull halsey","Charles de Gaulle|de gaulle","Heinz Guderian|guderian","Erich von Manstein|manstein","Gerd von Rundstedt|rundstedt","Albert Kesselring|kesselring","Friedrich Paulus|paulus","Mark Clark","William Slim|slim","Louis Mountbatten|mountbatten","Hideki Tojo|tojo","Tomoyuki Yamashita|yamashita","Karl Dönitz|donitz|doenitz","Hermann Göring|goring|goering","Joseph Stilwell|stilwell|vinegar joe","Raymond Spruance|spruance","Chiang Kai-shek|chiang kai shek","Carl Gustaf Mannerheim|mannerheim"],
 75:["Walter Model|model","Konstantin Rokossovsky|rokossovsky","Ivan Konev|konev","Vasily Chuikov|chuikov","Aleksandr Vasilevsky|vasilevsky","Semyon Timoshenko|timoshenko","Harold Alexander","Archibald Wavell|wavell","Claude Auchinleck|auchinleck","Alan Brooke|alanbrooke","Jonathan Wainwright|wainwright","Matthew Ridgway|ridgway","James Gavin|gavin","Curtis LeMay|lemay","Jimmy Doolittle|doolittle","Henry Arnold|hap arnold","Ernest King","Husband Kimmel|kimmel","Masaharu Homma|homma","Tadamichi Kuribayashi|kuribayashi","Chuichi Nagumo|nagumo","Alfred Jodl|jodl","Wilhelm Keitel|keitel","Erich Raeder|raeder","Rodolfo Graziani|graziani","Pietro Badoglio|badoglio","Philippe Leclerc|leclerc","Władysław Anders|anders","Zhu De","Peng Dehuai","Lin Biao","Bernard Freyberg|freyberg"],
 100:["William Simpson","Courtney Hodges|hodges","Alexander Patch|patch","Jacob Devers|devers","Carl Spaatz|spaatz","Mitsuru Ushijima|ushijima","Alphonse Juin|juin","Jean de Lattre de Tassigny|de lattre","Kurt Student","Giovanni Messe|messe","Thomas Blamey|blamey","Leslie Morshead|morshead","Harry Crerar|crerar","Guy Simonds|simonds","Miles Dempsey|dempsey","Richard O'Connor|oconnor","Arthur Percival|percival","Ivan Bagramyan|bagramyan","Fyodor Tolbukhin|tolbukhin","Rodion Malinovsky|malinovsky","Ewald von Kleist|kleist","Fedor von Bock|bock","Wilhelm Ritter von Leeb|leeb","Hasso von Manteuffel|manteuffel","Josef Harpe|harpe"]},
nope:{"adolf hitler":"A dictator, not a general.","hitler":"A dictator, not a general.","winston churchill":"Prime minister, not a general.","franklin roosevelt":"President, not a general.","joseph stalin":"A dictator (later titled Generalissimo, but a political leader).","ulysses grant":"Civil War.","robert e lee":"Civil War.","john pershing":"World War I.","pershing":"World War I.","ferdinand foch":"World War I.","foch":"World War I."}},

{id:"greekcol",since:"2026-12-10",topic:"greece",q:"Name a city founded by ancient Greeks outside Greece (ancient or modern name)",t:{
 10:["Marseille|massalia|massilia","Naples|neapolis","Istanbul|byzantium|byzantion","Alexandria"],
 25:["Syracuse","Nice|nikaia","Antioch","Taranto|tarentum|taras"],
 50:["Reggio Calabria|rhegium|rhegion","Messina|zancle","Agrigento|akragas|acragas","Catania|katane","Crotone|croton|kroton","Paestum|poseidonia","Cumae|kyme","Cyrene","Izmir|smyrna","Sinop|sinope","Trabzon|trapezus|trebizond","Ephesus","Miletus"],
 75:["Antibes|antipolis","Empúries|empuries|emporion|ampurias","Sybaris","Locri","Gela","Naukratis|naucratis","Benghazi|euesperides|berenice","Samsun|amisos","Sevastopol|chersonesus|chersonesos","Kerch|panticapaeum","Feodosia|theodosia","Varna|odessos","Constanța|constanta|tomis","Nesebar|nessebar|mesembria","Sozopol|apollonia","Durrës|durres|epidamnos|dyrrhachium","Dura-Europos|dura europos","Phocaea"],
 100:["Mangalia|callatis","Kadıköy|kadikoy|chalcedon","Lampsacus","Herat|alexandria ariana","Kandahar|alexandria arachosia","Khujand|alexandria eschate","Ai-Khanoum|ai khanoum","Hvar|pharos","Vis|issa","Trogir|tragurion","Selinunte|selinus","Himera","Elea|velia","Abdera"]},
nope:{"athens":"Greek, but not founded by colonists abroad.","sparta":"Greek, but not founded by colonists abroad.","rome":"Founded by Latins.","carthage":"Founded by Phoenicians.","cadiz":"Founded by Phoenicians.","troy":"A Bronze Age Anatolian city."}},

{id:"meso",since:"2026-12-10",topic:"events",q:"Name a Mesoamerican civilization, empire or city-state",t:{
 10:["Aztec|aztecs|mexica","Maya|mayan|mayans"],
 25:["Olmec|olmecs","Toltec|toltecs","Teotihuacan"],
 50:["Zapotec|zapotecs","Mixtec|mixtecs","Purépecha|purepecha|tarascan|tarascans","Tlaxcala|tlaxcalteca","Chichen Itza","Tikal","Monte Albán|monte alban","Tula|tollan"],
 75:["Totonac|totonacs","Huastec|huastecs|teenek","Tepanec|tepanecs|azcapotzalco","Texcoco|acolhua","Tlacopan","Cholula","Calakmul|kaan|snake kingdom","Palenque","Copán|copan","Mayapan","El Tajín|el tajin"],
 100:["Caracol","Xochicalco","Izapa","Epi-Olmec|epi olmec","Uxmal","Dos Pilas","Yaxchilan","Kaminaljuyu","Cantona","Cacaxtla","Zaachila","Tututepec","Itza|peten itza|nojpeten","Kʼicheʼ|kiche|quiche","Kaqchikel"]},
nope:{"inca":"South American, in the Andes.","moche":"South American, in the Andes.","pueblo":"North of Mesoamerica.","anasazi":"North of Mesoamerica.","mississippian":"North of Mesoamerica.","taino":"Caribbean."}},

{id:"columbian",since:"2026-12-10",topic:"science",q:"Name a crop that crossed the Atlantic in the Columbian Exchange (either direction)",t:{
 10:["Potato|potatoes","Corn|maize","Tomato|tomatoes"],
 25:["Sugarcane|sugar|sugar cane","Coffee","Wheat","Tobacco","Cacao|cocoa|chocolate"],
 50:["Rice","Chili pepper|chili|chilli|peppers|chili peppers","Banana|bananas","Squash|pumpkin","Beans|common bean","Peanut|peanuts|groundnut","Cassava|manioc|yuca","Sweet potato|sweet potatoes","Orange|oranges|citrus","Pineapple"],
 75:["Avocado","Vanilla","Rubber","Sunflower","Barley","Oats","Grapes|grape|vines","Olives|olive","Onions|onion","Cotton","Lemon|lemons","Peach|peaches","Apple|apples"],
 100:["Quinoa","Papaya","Rye","Cabbage","Lettuce","Turnip|turnips","Watermelon","Okra","Black-eyed peas|black eyed peas|cowpea","Yam|yams","Sorghum","Mango","Indigo","Tamarind"]},
nope:{"tea":"Came from Asia via other routes, not the Columbian Exchange.","horse":"An animal, not a crop.","horses":"Animals, not crops.","cattle":"Animals, not crops.","smallpox":"A disease, not a crop.","soybean":"Spread from Asia much later.","kiwi":"Spread from China and New Zealand in the 20th century."}},

{id:"hremember",since:"2026-12-10",topic:"events",q:"Name a state, city or territory of the Holy Roman Empire",t:{
 10:["Austria","Bavaria","Bohemia"],
 25:["Saxony","Brandenburg","Palatinate|electoral palatinate|pfalz","Hanover|brunswick luneburg"],
 50:["Mainz","Cologne|koln","Trier","Württemberg|wurttemberg","Hesse|hesse kassel|hesse darmstadt","Baden","Mecklenburg","Holstein","Pomerania","Silesia","Moravia","Burgundy|free county of burgundy|franche comte","Lorraine","Savoy","Milan|duchy of milan","Tuscany|florence","Netherlands|habsburg netherlands|burgundian netherlands|holland","Luxembourg","Switzerland|swiss confederacy"],
 75:["Liège|liege","Hamburg","Lübeck|lubeck","Bremen","Frankfurt","Nuremberg|nurnberg","Augsburg","Strasbourg","Brabant","Westphalia","Thuringia","Anhalt","Salzburg","Tyrol","Carinthia","Styria","Carniola","Mantua","Modena","Liechtenstein","Oldenburg"],
 100:["East Frisia","Trent|trento|prince bishopric of trent","Aquileia","Jülich|julich","Cleves|kleve","Berg","Münster|munster","Würzburg|wurzburg","Bamberg","Regensburg","Ulm","Worms","Speyer","Brunswick-Wolfenbüttel|wolfenbuttel","Lippe","Schwarzburg","Fulda","Passau"]},
nope:{"france":"Outside the empire.","poland":"Outside the empire.","hungary":"Ruled by Habsburgs, but outside the empire.","venice":"Never part of the empire.","denmark":"Outside the empire (though its king held Holstein).","prussia":"Ducal Prussia lay outside the empire; Brandenburg counts.","papal states":"Independent of the empire.","naples":"Outside the empire."}},

{id:"composer",since:"2026-12-10",topic:"arts",q:"Name a European classical composer",t:{
 10:["Johann Sebastian Bach|bach|js bach","Wolfgang Amadeus Mozart|mozart","Ludwig van Beethoven|beethoven"],
 25:["Antonio Vivaldi|vivaldi","George Frideric Handel|handel","Joseph Haydn|haydn","Franz Schubert|schubert","Frédéric Chopin|chopin","Pyotr Ilyich Tchaikovsky|tchaikovsky","Johannes Brahms|brahms","Richard Wagner|wagner","Giuseppe Verdi|verdi"],
 50:["Franz Liszt|liszt","Felix Mendelssohn|mendelssohn","Robert Schumann|schumann","Claude Debussy|debussy","Maurice Ravel|ravel","Antonín Dvořák|dvorak|antonin dvorak","Sergei Rachmaninoff|rachmaninoff|rachmaninov","Igor Stravinsky|stravinsky","Giacomo Puccini|puccini","Gioachino Rossini|rossini","Edvard Grieg|grieg","Gustav Mahler|mahler","Johann Strauss II|johann strauss","Richard Strauss","Georges Bizet|bizet","Hector Berlioz|berlioz","Modest Mussorgsky|mussorgsky","Nikolai Rimsky-Korsakov|rimsky korsakov","Sergei Prokofiev|prokofiev","Dmitri Shostakovich|shostakovich","Jean Sibelius|sibelius","Edward Elgar|elgar","Gustav Holst|holst","Johann Pachelbel|pachelbel"],
 75:["Ralph Vaughan Williams|vaughan williams","Henry Purcell|purcell","Claudio Monteverdi|monteverdi","Giovanni Pierluigi da Palestrina|palestrina","Georg Philipp Telemann|telemann","Domenico Scarlatti|scarlatti","Arcangelo Corelli|corelli","Christoph Willibald Gluck|gluck","Niccolò Paganini|paganini","Anton Bruckner|bruckner","Camille Saint-Saëns|saint saens","Gabriel Fauré|faure","Erik Satie|satie","Jacques Offenbach|offenbach","Bedřich Smetana|smetana","Béla Bartók|bartok","Leoš Janáček|janacek","Alexander Borodin|borodin","Mikhail Glinka|glinka","Vincenzo Bellini|bellini","Gaetano Donizetti|donizetti","Jean-Philippe Rameau|rameau","Jean-Baptiste Lully|lully","Hildegard of Bingen|hildegard","Clara Schumann","Antonio Salieri|salieri","Carl Maria von Weber|weber","Benjamin Britten|britten","Thomas Tallis|tallis","William Byrd|byrd","Carl Orff|orff","Arnold Schoenberg|schoenberg","Manuel de Falla|de falla","Isaac Albéniz|albeniz"],
 100:["François Couperin|couperin","Fanny Mendelssohn","Luigi Boccherini|boccherini","Tomaso Albinoni|albinoni","Charles Gounod|gounod","Jules Massenet|massenet","Léo Delibes|delibes","César Franck|franck","Ottorino Respighi|respighi","Pietro Mascagni|mascagni","Ruggero Leoncavallo|leoncavallo","Enrique Granados|granados","Joaquín Rodrigo|rodrigo","William Walton|walton","John Dowland|dowland","Paul Hindemith|hindemith","Alban Berg|berg","Anton Webern|webern","Carl Nielsen|nielsen","Franz Lehár|lehar","Zoltán Kodály|kodaly","Johann Nepomuk Hummel|hummel","Carl Czerny|czerny","Muzio Clementi|clementi","John Field","Giacomo Meyerbeer|meyerbeer","Amilcare Ponchielli|ponchielli","Arrigo Boito|boito","Ernest Chausson|chausson","Guillaume de Machaut|machaut","Josquin des Prez|josquin","Heinrich Schütz|schutz","Dieterich Buxtehude|buxtehude","Arvo Pärt|part|arvo part","Olivier Messiaen|messiaen","Francis Poulenc|poulenc"]},
nope:{"george gershwin":"American.","gershwin":"American.","aaron copland":"American.","leonard bernstein":"American.","john williams":"An American film composer.","scott joplin":"American.","hans zimmer":"A film composer.","philip glass":"American."}},

{id:"unescoit",since:"2026-12-10",topic:"arts",q:"Name a building or monument in Italy on the UNESCO World Heritage list",t:{
 10:["Colosseum|coliseum","Leaning Tower of Pisa|tower of pisa|pisa tower|leaning tower"],
 25:["Pantheon","Florence Cathedral|duomo|santa maria del fiore|il duomo","Doge's Palace|doges palace|palazzo ducale venice","St Mark's Basilica|st marks basilica|san marco","Pompeii","Roman Forum|forum"],
 50:["Trevi Fountain|trevi","Ponte Vecchio","Uffizi|uffizi gallery","Palazzo Vecchio","Rialto Bridge|rialto","Santa Maria delle Grazie|last supper","Royal Palace of Caserta|reggia di caserta|caserta","Herculaneum","Valley of the Temples|agrigento","Siena Cathedral","Piazza del Campo","Arena di Verona|verona arena","Basilica of San Francesco|assisi|basilica of st francis","Spanish Steps","Castel Sant'Angelo|castel santangelo","Trulli of Alberobello|trulli|alberobello"],
 75:["Castel del Monte","Villa d'Este|villa deste","Hadrian's Villa|hadrians villa|villa adriana","San Vitale|basilica of san vitale","Mausoleum of Galla Placidia|galla placidia","Villa Rotonda|villa capra|palladian villas","Teatro Olimpico","San Gimignano","Ducal Palace of Urbino|palazzo ducale urbino","Palazzo Te","Monreale Cathedral|monreale","Cappella Palatina|palatine chapel","Cefalù Cathedral|cefalu cathedral","Modena Cathedral|ghirlandina","Paestum temples|paestum","Sassi di Matera|sassi|matera","Villa Romana del Casale|piazza armerina"],
 100:["Venaria Reale|residences of savoy","Palazzina di Stupinigi|stupinigi","Ducal Palace of Mantua|palazzo ducale mantua","Castello Estense","Su Nuraxi|barumini","Certosa di Padula|padula","Scrovegni Chapel|cappella degli scrovegni","Porticoes of Bologna|portici","Palermo Cathedral","Castel Nuovo","Royal Palace of Turin|palazzo reale turin","Basilica of Sant'Apollinare Nuovo|sant apollinare nuovo","Piazza della Signoria","Palazzo Pitti|pitti palace","Baptistery of San Giovanni|florence baptistery"]},
nope:{"st peters basilica":"In Vatican City, its own country.","st peter's basilica":"In Vatican City, its own country.","sistine chapel":"In Vatican City, its own country.","vatican":"Its own country.","milan cathedral":"Not on the World Heritage list.","duomo di milano":"Not on the World Heritage list.","la scala":"Not on the World Heritage list.","eiffel tower":"In France."}},

{id:"capitals",since:"2026-12-10",topic:"independence",q:"Name a country whose capital city's name has changed since 1900",t:{
 10:["Kazakhstan|astana|nur sultan|akmola","Indonesia|jakarta|batavia"],
 25:["Norway|oslo|kristiania|christiania","Zimbabwe|harare|salisbury","Democratic Republic of the Congo|drc|kinshasa|leopoldville","Mongolia|ulaanbaatar|ulan bator|urga"],
 50:["Mozambique|maputo|lourenco marques","Kyrgyzstan|bishkek|frunze","Tajikistan|dushanbe|stalinabad","Georgia|tbilisi|tiflis","Bangladesh|dhaka|dacca","Russia|saint petersburg|petrograd|leningrad","Turkey|ankara|angora"],
 75:["Chad|ndjamena|fort lamy","Burundi|bujumbura|usumbura","Turkmenistan|ashgabat|poltoratsk","Estonia|tallinn|reval","Armenia|yerevan|erivan","Moldova|chisinau|kishinev","Equatorial Guinea|malabo|santa isabel","Botswana|gaborone|gaberones"],
 100:["Finland|helsinki|helsingfors","Ukraine|kyiv|kiev"]},
nope:{"brazil":"Moved its capital to a new city (Brasília) rather than renaming one.","nigeria":"Moved its capital to Abuja rather than renaming one.","myanmar":"Moved its capital to Naypyidaw rather than renaming one.","pakistan":"Moved its capital to Islamabad rather than renaming one.","india":"Delhi kept its name.","china":"Beijing kept its name; Peking is an older romanization."}},

{id:"borders",since:"2026-12-10",topic:"geography",q:"Name two countries that share a land border longer than 1,500 miles",t:{
 10:["Canada – United States|Canada United States|United States Canada|Canada and United States|United States and Canada|Canada usa|usa Canada|Canada and usa|usa and Canada|Canada us|us Canada|Canada and us|us and Canada|Canada america|america Canada|Canada and america|america and Canada","Kazakhstan – Russia|Kazakhstan Russia|Russia Kazakhstan|Kazakhstan and Russia|Russia and Kazakhstan"],
 25:["Argentina – Chile|Argentina Chile|Chile Argentina|Argentina and Chile|Chile and Argentina","China – Mongolia|China Mongolia|Mongolia China|China and Mongolia|Mongolia and China","China – Russia|China Russia|Russia China|China and Russia|Russia and China","Bangladesh – India|Bangladesh India|India Bangladesh|Bangladesh and India|India and Bangladesh"],
 50:["Brazil – Bolivia|Brazil Bolivia|Bolivia Brazil|Brazil and Bolivia|Bolivia and Brazil","Mexico – United States|Mexico United States|United States Mexico|Mexico and United States|United States and Mexico|Mexico usa|usa Mexico|Mexico and usa|usa and Mexico|Mexico us|us Mexico|Mexico and us|us and Mexico|Mexico america|america Mexico|Mexico and america|america and Mexico","China – India|China India|India China|China and India|India and China","Brazil – Peru|Brazil Peru|Peru Brazil|Brazil and Peru|Peru and Brazil"],
 75:["Mongolia – Russia|Mongolia Russia|Russia Mongolia|Mongolia and Russia|Russia and Mongolia","India – Pakistan|India Pakistan|Pakistan India|India and Pakistan|Pakistan and India","Afghanistan – Pakistan|Afghanistan Pakistan|Pakistan Afghanistan|Afghanistan and Pakistan|Pakistan and Afghanistan"],
 100:["Argentina – Paraguay|Argentina Paraguay|Paraguay Argentina|Argentina and Paraguay|Paraguay and Argentina","Angola – Democratic Republic of the Congo|Angola Democratic Republic of the Congo|Democratic Republic of the Congo Angola|Angola and Democratic Republic of the Congo|Democratic Republic of the Congo and Angola|Angola drc|drc Angola|Angola and drc|drc and Angola|Angola congo|congo Angola|Angola and congo|congo and Angola"]},
nope:{"russia ukraine":"About 1,200 miles, just short.","ukraine russia":"About 1,200 miles, just short.","russia and ukraine":"About 1,200 miles, just short.","ukraine and russia":"About 1,200 miles, just short.","brazil colombia":"About 1,100 miles, just short.","colombia brazil":"About 1,100 miles, just short.","brazil and colombia":"About 1,100 miles, just short.","colombia and brazil":"About 1,100 miles, just short.","brazil venezuela":"About 1,300 miles, just short.","venezuela brazil":"About 1,300 miles, just short.","brazil and venezuela":"About 1,300 miles, just short.","venezuela and brazil":"About 1,300 miles, just short.","iran iraq":"About 1,000 miles.","iraq iran":"About 1,000 miles.","iran and iraq":"About 1,000 miles.","iraq and iran":"About 1,000 miles.","norway sweden":"About 1,000 miles.","sweden norway":"About 1,000 miles.","norway and sweden":"About 1,000 miles.","sweden and norway":"About 1,000 miles.","france spain":"About 400 miles.","spain france":"About 400 miles.","france and spain":"About 400 miles.","spain and france":"About 400 miles.","china kazakhstan":"About 1,100 miles, just short.","kazakhstan china":"About 1,100 miles, just short.","china and kazakhstan":"About 1,100 miles, just short.","kazakhstan and china":"About 1,100 miles, just short.","india nepal":"About 1,100 miles, just short.","nepal india":"About 1,100 miles, just short.","india and nepal":"About 1,100 miles, just short.","nepal and india":"About 1,100 miles, just short."}},

{id:"landlocked",since:"2026-12-10",topic:"geography",q:"Name a landlocked country",t:{
 10:["Switzerland","Austria","Bolivia","Mongolia"],
 25:["Paraguay","Hungary","Czech Republic|czechia","Nepal","Afghanistan","Kazakhstan","Ethiopia","Luxembourg"],
 50:["Slovakia","Serbia","Belarus","Uganda","Zambia","Zimbabwe","Botswana","Mali","Niger","Chad","Laos","Bhutan","Uzbekistan","Rwanda","Vatican City|vatican","San Marino","Liechtenstein","Andorra"],
 75:["Armenia","Azerbaijan","Moldova","North Macedonia|macedonia","Kosovo","Kyrgyzstan","Tajikistan","Turkmenistan","Burkina Faso","Burundi","Malawi","Lesotho","Eswatini|swaziland","South Sudan","Central African Republic"]},
nope:{"bosnia":"Has a short coastline at Neum.","bosnia and herzegovina":"Has a short coastline at Neum.","jordan":"Has a coastline on the Gulf of Aqaba.","iraq":"Has a short Persian Gulf coastline.","democratic republic of the congo":"Has a short Atlantic coastline.","drc":"Has a short Atlantic coastline.","slovenia":"Has a short Adriatic coastline.","monaco":"On the Mediterranean.","belgium":"On the North Sea."}},

{id:"ww2op",since:"2026-12-10",topic:"ww2",q:"Name a World War II military operation or offensive (codename or common name)",t:{
 10:["Operation Overlord|overlord|d day|normandy landings","Operation Barbarossa|barbarossa"],
 25:["Battle of the Bulge|ardennes offensive|wacht am rhein","Operation Market Garden|market garden","Operation Torch|torch","Operation Dynamo|dynamo|dunkirk evacuation"],
 50:["Operation Husky|husky|invasion of sicily","Operation Bagration|bagration","Operation Uranus|uranus","Operation Citadel|citadel|kursk","Case Blue|fall blau|blau","Operation Typhoon|typhoon","Operation Cobra|cobra","Operation Dragoon|dragoon|anvil","Operation Avalanche|avalanche|salerno","Operation Shingle|shingle|anzio","Operation Lightfoot|lightfoot|el alamein","Operation Iceberg|iceberg","Operation Detachment|detachment","Operation Watchtower|watchtower","Case Yellow|fall gelb|gelb","Case White|fall weiss|weiss|invasion of poland","Operation Mincemeat|mincemeat","Operation Chastise|chastise|dambusters"],
 75:["Operation Goodwood|goodwood","Operation Plunder|plunder","Operation Varsity|varsity","Operation Crusader|crusader","Operation Compass|compass","Operation Battleaxe|battleaxe","Operation Forager|forager","Operation Cartwheel|cartwheel","Operation Ichi-Go|ichi go|ichigo","Operation U-Go|u go","Operation August Storm|august storm|manchurian strategic offensive","Vistula–Oder Offensive|vistula oder","Operation Spring Awakening|spring awakening|fruhlingserwachen","Operation Nordwind|nordwind","Operation Bodenplatte|bodenplatte","Operation Mars|mars","Operation Little Saturn|little saturn","Operation Fortitude|fortitude","Operation Bodyguard|bodyguard","Operation Tidal Wave|tidal wave|ploiesti raid","Operation Gomorrah|gomorrah","Operation Pedestal|pedestal","Operation Judgement|judgement|taranto raid","Operation Jubilee|jubilee|dieppe raid","Operation Chariot|chariot|st nazaire raid","Operation Galvanic|galvanic","Doolittle Raid|doolittle"],
 100:["Operation Kutuzov|kutuzov","Operation Rumyantsev|rumyantsev","Operation Konrad|konrad","Operation Grenade|grenade","Operation Veritable|veritable","Operation Lumberjack|lumberjack","Operation Undertone|undertone","Operation Diadem|diadem","Operation Olive|olive","Operation Pointblank|pointblank","Big Week|operation argument|argument","Operation Vengeance|vengeance","Operation Flintlock|flintlock","Operation Stalemate|stalemate","Jassy–Kishinev Offensive|jassy kishinev|iasi kishinev","Operation Brevity|brevity","Operation Weserübung|weserubung|invasion of norway","Operation Marita|marita","Operation Mercury|mercury|invasion of crete","Operation Ten-Go|ten go","Operation Catapult|catapult|mers el kebir"]},
nope:{"operation sea lion":"Planned, but never launched.","sea lion":"Planned, but never launched.","operation downfall":"Planned, but cancelled after Japan surrendered.","downfall":"Planned, but cancelled after Japan surrendered.","operation valkyrie":"A plot to kill Hitler, not an offensive.","valkyrie":"A plot to kill Hitler, not an offensive.","manhattan project":"A weapons programme, not a military operation.","tet offensive":"Vietnam War.","operation desert storm":"Gulf War (1991)."}},

{id:"napoleonic",since:"2026-12-10",topic:"modernwars",q:"Name a country or state that fought in the Napoleonic Wars (1803–1815)",t:{
 10:["France","United Kingdom|uk|britain|great britain|england","Russia"],
 25:["Austria","Prussia","Spain","Portugal"],
 50:["Sweden","Ottoman Empire|ottomans|turkey","Kingdom of Naples|naples","Bavaria","Saxony","Duchy of Warsaw|poland","Kingdom of Holland|holland|netherlands|batavian republic","Denmark-Norway|denmark|norway"],
 75:["Württemberg|wurttemberg","Kingdom of Italy|italy","Kingdom of Sicily|sicily","Kingdom of Westphalia|westphalia","Baden","Hesse","Brunswick","Hanover","Sardinia|piedmont","Switzerland|helvetic republic","Confederation of the Rhine"],
 100:["Persia|iran","Montenegro","Papal States","Etruria","Berg","Duchy of Oldenburg|oldenburg","Mecklenburg"]},
nope:{"united states":"Fought Britain in the War of 1812, usually counted separately.","usa":"Fought Britain in the War of 1812, usually counted separately.","germany":"Did not yet exist as one state; name a German state.","belgium":"Part of France at the time.","egypt":"Napoleon's Egyptian campaign (1798) came before these wars.","mexico":"Fighting its own war of independence."}},

{id:"russcivil",since:"2026-12-10",topic:"modernwars",q:"Name a country that sent troops into Russia during its civil war (1917–1922)",t:{
 10:["United Kingdom|uk|britain|great britain|england","United States|usa|us|america","Japan"],
 25:["France","Canada","Czechoslovakia|czech legion","Poland"],
 50:["Italy","Germany","Romania","Australia","Finland","Estonia"],
 75:["Greece","Serbia","China","Latvia","Austria-Hungary|austria","Ottoman Empire|ottomans|turkey"],
 100:["India","Lithuania"]},
nope:{"switzerland":"Stayed out.","sweden":"Stayed out, though some Swedes volunteered.","spain":"Stayed out.","mexico":"Stayed out.","ukraine":"Fought within the former empire, not as an outside country sending troops in."}},

{id:"crusade",since:"2026-12-10",topic:"religion",q:"Name a modern country that sent soldiers on a crusade",t:{
 10:["France","United Kingdom|uk|britain|great britain|england|scotland","Germany"],
 25:["Italy|venice|genoa","Spain","Hungary","Austria"],
 50:["Portugal","Belgium|flanders","Netherlands|holland|frisia","Denmark","Norway","Sweden","Poland"],
 75:["Czech Republic|czechia|bohemia","Croatia","Romania|wallachia","Cyprus"],
 100:["Ireland","Switzerland","Luxembourg"]},
nope:{"lithuania":"A target of the Northern Crusades, not a crusader.","estonia":"A target of the Northern Crusades.","latvia":"A target of the Northern Crusades.","greece":"Byzantium was an ally and later a victim, not a crusader state.","turkey":"Opposed the crusades.","egypt":"Opposed the crusades.","israel":"A destination of the crusades, not a sender.","russia":"Not part of the crusades."}},

{id:"pope",since:"2026-12-10",topic:"religion",q:"Name a pope",t:{
 10:["Saint Peter|peter|st peter","John Paul II|john paul|pope john paul ii","Francis|pope francis"],
 25:["Benedict XVI|benedict","Leo XIV|leo 14","Gregory the Great|gregory i","Urban II","Alexander VI|rodrigo borgia|borgia","Pius XII","John XXIII"],
 50:["Leo the Great|leo i","Innocent III","Gregory VII","Julius II","Leo X","Paul VI","Pius IX","Boniface VIII","Clement VII","Leo XIII","John Paul I","Sixtus IV","Gregory XIII","Pius X"],
 75:["Celestine V","Pius V","Paul III","Urban VIII","Clement V","Gregory XI","Adrian IV|hadrian iv","Pius VII","Benedict XV","Pius XI","Sixtus V","Innocent X","Nicholas V","Callixtus III","Martin V","Sylvester I","Linus","Clement I","Formosus"],
 100:["Hadrian VI|adrian vi","Eugene IV","Innocent XI","Alexander VII","Benedict XIV","Clement XIV","Stephen II","Leo III","Gregory IX","Innocent IV","John XXII","Urban VI","Pius II","Paul IV","Clement VIII","Benedict XIII","Gelasius I","Damasus I","Zachary"]},
nope:{"pope joan":"Legendary.","joan":"Legendary.","martin luther":"A Protestant reformer.","dalai lama":"A Tibetan Buddhist leader.","archbishop of canterbury":"Anglican, not a pope."}},

{id:"zoroaster",since:"2026-12-10",topic:"religion",q:"Name a country where Zoroastrianism has been practiced",t:{
 10:["Iran|persia","India"],
 25:["Afghanistan","Azerbaijan","Iraq","Pakistan"],
 50:["Uzbekistan","Tajikistan","Turkmenistan","Armenia","Georgia"],
 75:["Turkey","China","United Kingdom|uk|britain|great britain|england","United States|usa|us|america","Canada"],
 100:["Kyrgyzstan","Australia","Oman"]},
nope:{"egypt":"Ruled by Persia for a time, but Zoroastrianism never took root.","greece":"Never practiced there.","japan":"Never practiced there.","saudi arabia":"Never practiced there."}},

{id:"script",since:"2026-12-10",topic:"geography",q:"Name a country whose main language isn't written in the Latin alphabet",t:{
 10:["Russia","China","Japan","Greece","Israel","Saudi Arabia"],
 25:["Egypt","India","Iran","South Korea|korea","North Korea","Ukraine","Thailand","Pakistan"],
 50:["Bulgaria","Serbia","Belarus","Armenia","Georgia","Mongolia","Iraq","Syria","Jordan","Lebanon","Morocco","Algeria","Tunisia","Libya","Afghanistan","Bangladesh","Nepal","Sri Lanka","Myanmar|burma","Cambodia","Laos","Taiwan","Ethiopia"],
 75:["North Macedonia|macedonia","Kyrgyzstan","Tajikistan","Yemen","Oman","United Arab Emirates|uae","Qatar","Kuwait","Bahrain","Sudan","Mauritania","Eritrea","Bhutan"],
 100:["Maldives","Palestine"]},
nope:{"vietnam":"Vietnamese uses the Latin alphabet with diacritics.","turkey":"Switched to the Latin alphabet in 1928.","uzbekistan":"Officially switched to the Latin alphabet.","azerbaijan":"Uses the Latin alphabet.","turkmenistan":"Uses the Latin alphabet.","indonesia":"Uses the Latin alphabet.","malaysia":"Uses the Latin alphabet.","kazakhstan":"Officially moving from Cyrillic to Latin.","somalia":"Uses the Latin alphabet."}},

{id:"sunni",since:"2026-12-10",topic:"religion",q:"Name a country where most people are Sunni Muslims",t:{
 10:["Saudi Arabia","Egypt","Turkey","Indonesia","Pakistan"],
 25:["Bangladesh","Afghanistan","Morocco","Algeria","Jordan","Syria"],
 50:["Tunisia","Libya","Uzbekistan","Kazakhstan","Kuwait","Qatar","United Arab Emirates|uae","Sudan","Somalia","Malaysia","Palestine"],
 75:["Kyrgyzstan","Tajikistan","Turkmenistan","Yemen","Mauritania","Mali","Niger","Senegal","Gambia","Guinea","Djibouti","Brunei","Maldives","Albania","Kosovo"],
 100:["Comoros","Sierra Leone","Burkina Faso","Chad","Bosnia and Herzegovina|bosnia"]},
nope:{"iran":"Mostly Shia.","iraq":"Mostly Shia.","azerbaijan":"Mostly Shia.","bahrain":"Mostly Shia.","lebanon":"No single majority sect.","oman":"Mostly Ibadi Muslims.","nigeria":"Roughly half Muslim, half Christian.","ethiopia":"Mostly Christian.","eritrea":"Roughly half Christian, half Muslim.","india":"Mostly Hindu."}},

{id:"iraqwar",since:"2026-12-10",topic:"modernwars",q:"Name a country that sent troops to the US-led coalition in Iraq (2003–2011)",t:{
 10:["United States|usa|us|america","United Kingdom|uk|britain|great britain|england"],
 25:["Australia","Poland","Spain","Italy"],
 50:["Japan","South Korea","Netherlands|holland","Denmark","Ukraine","Georgia","El Salvador"],
 75:["Hungary","Bulgaria","Romania","Czech Republic|czechia","Slovakia","Lithuania","Latvia","Estonia","Norway","Portugal","Thailand","Philippines","New Zealand","Azerbaijan","Albania","Armenia"],
 100:["Bosnia and Herzegovina|bosnia","North Macedonia|macedonia","Moldova","Mongolia","Kazakhstan","Singapore","Tonga","Honduras","Dominican Republic","Nicaragua"]},
nope:{"france":"Opposed the invasion.","germany":"Opposed the invasion.","canada":"Declined to join.","russia":"Opposed the invasion.","turkey":"Refused to let US troops invade from its soil.","belgium":"Opposed the invasion.","mexico":"Declined to join.","china":"Opposed the invasion."}},

{id:"ancscript",since:"2026-12-10",topic:"ancient",q:"Name a writing system used in the ancient world (before 500 CE)",t:{
 10:["Cuneiform","Egyptian hieroglyphs|hieroglyphs|hieroglyphics"],
 25:["Greek alphabet|greek","Latin alphabet|latin","Phoenician alphabet|phoenician"],
 50:["Aramaic","Hebrew|paleo hebrew","Linear B","Linear A","Chinese characters|oracle bone script|seal script","Maya script|mayan glyphs|maya glyphs","Runes|runic|elder futhark","Etruscan"],
 75:["Brahmi","Kharosthi","Old Persian cuneiform|old persian","Ugaritic","Demotic","Hieratic","Coptic","Ogham","Gothic alphabet|gothic","Indus script","Syriac","Meroitic"],
 100:["Proto-Sinaitic|proto sinaitic","Old Italic","Nabataean|nabatean","South Arabian|musnad","Geʽez|geez|ethiopic","Cypriot syllabary","Anatolian hieroglyphs|luwian hieroglyphs","Armenian alphabet|armenian","Georgian alphabet|georgian","Sogdian","Avestan","Zapotec script|zapotec","Pahlavi","Tifinagh|libyco berber","Iberian script|iberian"]},
nope:{"cyrillic":"Created in the 9th century.","arabic":"Took its classic form after 500 CE; its Nabataean ancestor counts.","hangul":"Created in 1443.","braille":"Created in the 1820s.","glagolitic":"Created in the 9th century.","devanagari":"Developed from Brahmi after 500 CE; Brahmi counts."}},

{id:"silkroad",since:"2026-12-10",topic:"asia",q:"Name a modern country along the overland Silk Road",t:{
 10:["China","Iran|persia","Uzbekistan"],
 25:["Turkey","Kazakhstan","Afghanistan","Turkmenistan","Kyrgyzstan","Syria"],
 50:["Tajikistan","Mongolia","Pakistan","India","Iraq"],
 75:["Azerbaijan","Georgia","Armenia","Lebanon"],
 100:["Russia","Jordan"]},
nope:{"italy":"Venice and Genoa traded at its western end, reached by sea.","japan":"Linked by sea, not on the overland route.","korea":"Linked by sea, not on the overland route.","egypt":"Linked by sea routes, not the overland road.","saudi arabia":"On incense routes, not the overland Silk Road.","greece":"Beyond its western end."}},

{id:"apostles",since:"2026-12-10",topic:"religion",q:"Name a modern country where tradition says one of Jesus' twelve apostles died",t:{
 10:["Italy|rome","Israel|jerusalem"],
 25:["Greece","Turkey","India"],
 50:["Armenia","Iran|persia","Ethiopia"],
 75:["Lebanon","Georgia","Palestine"],
 100:["Azerbaijan"]},
nope:{"egypt":"Mark the Evangelist died there, but he was not one of the Twelve.","spain":"James's relics are said to rest at Santiago, but he died in Jerusalem.","united kingdom":"Only late legends place an apostle there.","france":"Not a traditional site of an apostle's death.","russia":"Andrew preached along the Black Sea, but died in Greece."}},

{id:"travellers",since:"2026-12-10",topic:"explorers",q:"Name a modern country visited by the Moroccan explorer Ibn Battuta",t:{
 10:["Mali","Egypt","Saudi Arabia|mecca|medina"],
 25:["Morocco","India","China","Turkey","Syria"],
 50:["Mauritania","Algeria","Tunisia","Libya","Iraq","Iran|persia","Yemen","Oman","Maldives","Sri Lanka","Israel","Palestine","Lebanon","Spain|al andalus|granada"],
 75:["Somalia","Kenya","Tanzania","Jordan","Kazakhstan","Uzbekistan","Afghanistan","Pakistan","Bangladesh","Russia","Ukraine|crimea","Niger"],
 100:["Turkmenistan","Bahrain","Indonesia|sumatra"]},
nope:{"portugal":"He never went there.","italy":"He never went there.","france":"He never went there.","japan":"He never went there.","ghana":"His West African journey stayed north of modern Ghana.","ethiopia":"Ibn Battuta sailed past the Horn, but didn't visit the highlands."}},

{id:"popebirth",since:"2026-12-10",topic:"religion",q:"Name a modern country where a pope was born",t:{
 10:["Italy","Poland|john paul ii","Argentina|pope francis"],
 25:["Germany","United States|usa|us|america|leo xiv"],
 50:["France","Spain","Greece","Israel|bethsaida|galilee"],
 75:["Portugal","Netherlands|holland","Syria"],
 100:["United Kingdom|uk|england|britain|great britain","Turkey","Croatia"]},
nope:{"ireland":"No pope has been born there.","brazil":"No pope has been born there (yet).","mexico":"No pope has been born there.","philippines":"No pope has been born there.","austria":"No pope has been born there.","vatican city":"Popes live there, but none was born there.","vatican":"Popes live there, but none was born there."}},

{id:"chinaocc",since:"2026-12-10",topic:"eastasia",q:"Name a country that occupied or held Chinese territory after 1800 (treaty concessions count)",t:{
 10:["Japan","United Kingdom|uk|britain|great britain|england|hong kong"],
 25:["Portugal|macau|macao","Russia|soviet union|ussr"],
 50:["Germany|qingdao|tsingtao","France"],
 75:["United States|usa|us|america","Italy"],
 100:["Austria-Hungary|austria|hungary","Belgium"]},
nope:{"india":"A border dispute, not an occupation.","vietnam":"China invaded Vietnam in 1979, not the reverse.","korea":"Never held Chinese territory.","mongolia":"Became independent from the Qing; that is not an occupation.","netherlands":"Held Taiwan in the 1600s, before 1800.","spain":"Held northern Taiwan in the 1600s, before 1800.","taiwan":"Its status is disputed; name a foreign power."}},

{id:"germanvol",since:"2026-12-10",topic:"ww2",q:"Name a nationality that served in German volunteer or foreign legion units in World War II",t:{
 10:["Dutch|netherlands|holland","French|france","Norwegian|norway"],
 25:["Belgian|belgium|flemish|walloon","Danish|denmark","Ukrainian|ukraine","Spanish|spain|blue division"],
 50:["Latvian|latvia","Estonian|estonia","Finnish|finland","Russian|russia|cossack|cossacks","Croatian|croatia","Bosnian|bosnia","Italian|italy","Hungarian|hungary"],
 75:["Swedish|sweden","Swiss|switzerland","Albanian|albania","Indian|india|free india legion","British|united kingdom|britain|uk|british free corps","Georgian|georgia","Armenian|armenia","Azerbaijani|azerbaijan","Belarusian|belarus","Serbian|serbia","Lithuanian|lithuania"],
 100:["Turkestani|uzbek|kazakh|turkmen","Volga Tatar|tatar|tatars","Kalmyk|kalmyks","North Caucasian|chechen","Arab|free arab legion","Bulgarian|bulgaria","Romanian|romania"]},
nope:{"american":"No American volunteer unit existed.","polish":"Poles fought against Germany; there was no Polish SS unit.","poland":"Poles fought against Germany; there was no Polish SS unit.","czech":"No Czech volunteer unit existed.","greek":"Greek security battalions served under collaborationist Greek command, not as German volunteer units.","japanese":"An ally, not volunteers."}},

{id:"tanks",since:"2026-12-10",topic:"ww2",q:"Name a tank or armored fighting vehicle that fought in World War II",t:{
 10:["Sherman|m4 sherman|m4","Tiger|tiger i","Panther|panzer v","T-34|t 34|t34"],
 25:["Panzer IV|pz iv|panzerkampfwagen iv","Tiger II|konigstiger|royal tiger","Panzer III|pz iii","Churchill","Pershing|m26","Stuart|m3 light|m5 stuart|honey"],
 50:["KV-1|kv 1","IS-2|is 2|joseph stalin tank","Cromwell","Matilda|matilda ii","Lee|grant|m3 lee|m3 grant|m3 medium","Panzer II|pz ii","Panzer I|pz i","StuG III|stug|sturmgeschutz","Sherman Firefly|firefly","Valentine","Crusader","Chaffee|m24"],
 75:["Jagdpanther","Elefant|ferdinand","Hetzer|jagdpanzer 38t","Jagdtiger","M10 Wolverine|m10","M18 Hellcat|hellcat|m18","M36 Jackson|m36","Panzer 38(t)|38t|lt vz 38","Somua S35|somua","Char B1|b1 bis","Renault R35|r35","KV-2|kv 2","T-26|t 26","BT-7|bt 7","SU-100|su 100","ISU-152|isu 152","SU-76|su 76","Type 97 Chi-Ha|chi ha|type 97","Type 95 Ha-Go|ha go|type 95","M13/40|m13 40|fiat m13","Comet","Achilles|17pdr m10","Churchill Crocodile|crocodile","Tetrarch"],
 100:["Hotchkiss H35|h35|hotchkiss","T-35|t 35","T-60|t 60","T-70|t 70","SU-85|su 85","SU-152|su 152","Turán|turan","Toldi","7TP","TKS tankette|tks","L3/35|l3|carro veloce","Carro Armato P40|p40","Renault FT|ft 17","Nashorn","Marder","Brummbär|brummbar","Sturmtiger","Wespe","Hummel","M7 Priest|priest","Archer","Universal Carrier|bren carrier","Sd.Kfz. 251|sdkfz 251|hanomag","Puma|sdkfz 234","Daimler Armoured Car|daimler","M8 Greyhound|greyhound","Type 89 I-Go|type 89","Type 1 Chi-He|chi he"]},
nope:{"maus":"A prototype that never saw combat.","ratte":"A design that was never built.","centurion":"Arrived just too late to fight.","mark iv":"The British Mark IV was a World War I tank; try the Panzer IV.","whippet":"World War I.","abrams":"Entered service in 1980.","leopard":"Postwar (1965).","t 54":"Postwar.","t 55":"Postwar.","bradley":"Postwar.","patton":"The Patton tanks are postwar; the general is not a tank."}},

{id:"ancbattle",since:"2026-12-10",topic:"ancient",q:"Name a battle of the ancient world (before 500 CE)",t:{
 10:["Thermopylae","Marathon"],
 25:["Cannae","Gaugamela","Salamis","Actium","Zama","Alesia","Kadesh|qadesh"],
 50:["Issus","Granicus","Hydaspes","Plataea","Teutoburg Forest|teutoburg","Carrhae","Pharsalus","Philippi","Trebia","Lake Trasimene|trasimene","Leuctra","Chaeronea","Megiddo","Red Cliffs|chibi","Adrianople","Milvian Bridge","Catalaunian Plains|chalons","Masada|siege of masada","Siege of Jerusalem (70 CE)|jerusalem"],
 75:["Aegospotami","Cynoscephalae","Pydna","Magnesia","Raphia","Ipsus","Sphacteria|pylos","Arginusae","Siege of Syracuse|syracuse","Mylae","Ecnomus","Metaurus","Heraclea","Asculum","Aquae Sextiae","Vercellae","Gergovia","Thapsus","Munda","Mons Graupius","Watling Street","Nineveh","Changping","Gaixia","Kalinga","Artemisium","Mycale","Cunaxa","Mantinea"],
 100:["Aegates Islands|aegates","Ilipa","Beneventum","Bibracte","Forum Gallorum","Ctesiphon","Edessa","Maling","Guiling","Mobei","Opis","Thymbra","Pelusium","Halys|battle of the eclipse","Lade","Himera","Coronea","Sellasia","Nemea","Delium","Argentoratum|strasbourg","Mursa Major|mursa","Frigidus","Pollentia"]},
nope:{"hastings":"Fought in 1066.","troy":"Legendary.","trojan war":"Legendary.","tours":"Fought in 732 CE.","agincourt":"Fought in 1415.","waterloo":"Fought in 1815."}},

{id:"romprov",since:"2026-12-10",topic:"rome",q:"Name a province of the Roman Empire",t:{
 10:["Britannia|britain","Gaul|gallia","Egypt|aegyptus","Judea|judaea"],
 25:["Hispania","Syria","Dacia","Africa|africa proconsularis","Germania|germania inferior|germania superior","Asia","Macedonia","Achaea|achaia"],
 50:["Gallia Narbonensis|narbonensis","Gallia Lugdunensis|lugdunensis","Aquitania|gallia aquitania","Gallia Belgica|belgica","Hispania Tarraconensis|tarraconensis","Baetica","Lusitania","Pannonia","Dalmatia|illyricum","Thracia|thrace","Moesia","Cappadocia","Galatia","Bithynia|bithynia et pontus","Cilicia","Sicilia|sicily","Mesopotamia","Arabia Petraea|arabia","Numidia"],
 75:["Raetia","Noricum","Lycia|lycia et pamphylia","Mauretania|mauretania caesariensis|mauretania tingitana","Sardinia|sardinia et corsica","Corsica","Creta|crete|crete and cyrenaica","Cyrenaica","Cyprus","Epirus","Pontus","Armenia"],
 100:["Assyria","Alpes Maritimae","Alpes Cottiae","Alpes Poeninae","Osroene","Pamphylia","Isauria","Tripolitania","Byzacena","Valeria","Savia","Scythia Minor"]},
nope:{"italia":"Italy was the empire's heartland, not a province (until later reforms).","italy":"Italy was the empire's heartland, not a province (until later reforms).","hibernia":"Ireland was never conquered.","ireland":"Never conquered.","caledonia":"Never held for long.","parthia":"A rival empire.","persia":"A rival empire.","germany":"Name the Roman province (e.g. Germania)."}},

{id:"persking",since:"2026-12-10",topic:"neareast",q:"Name a king of the Persian Empire (Achaemenid or Sasanian)",t:{
 10:["Cyrus the Great|cyrus|cyrus ii","Darius I|darius|darius the great","Xerxes I|xerxes"],
 25:["Darius III","Cambyses II|cambyses","Artaxerxes I|artaxerxes"],
 50:["Shapur I|shapur","Khosrow I|khosrau i|anushirvan|khosrow","Ardashir I|ardashir","Artaxerxes II","Artaxerxes III","Khosrow II|khosrau ii|parviz","Yazdegerd III|yazdegerd","Bahram V|bahram gur"],
 75:["Xerxes II","Darius II","Bardiya|smerdis","Artaxerxes IV|arses","Shapur II","Kavad I|kavad","Hormizd IV","Peroz I|peroz","Narseh","Bahram I","Bahram II","Yazdegerd I","Yazdegerd II"],
 100:["Sogdianus","Artaxerxes V|bessus","Hormizd I","Hormizd II","Bahram III","Shapur III","Bahram IV","Balash","Kavad II","Ardashir II","Ardashir III","Boran|borandukht|purandokht","Azarmidokht","Bahram VI|bahram chobin","Shahrbaraz","Jamasp"]},
nope:{"leonidas":"A Spartan king who fought Persia.","alexander the great":"Conquered Persia, but was Macedonian.","alexander":"Conquered Persia, but was Macedonian.","mithridates":"A Parthian or Pontic king, not Achaemenid or Sasanian.","nebuchadnezzar":"Babylonian.","shah abbas":"Safavid (1500s), not ancient.","reza shah":"20th century."}},

{id:"egygods",since:"2026-12-10",topic:"egypt",q:"Name a god or goddess of ancient Egypt",t:{
 10:["Ra|re|amun ra","Osiris","Isis","Anubis"],
 25:["Horus","Set|seth","Thoth","Bastet|bast","Hathor","Amun|amon"],
 50:["Ptah","Sobek","Nut","Geb","Nephthys","Maat","Sekhmet","Aten","Bes","Taweret","Atum","Khnum"],
 75:["Shu","Tefnut","Khonsu","Mut","Apep|apophis","Neith","Serket|selket","Hapi","Min","Wadjet","Nekhbet","Montu","Khepri","Ammit"],
 100:["Heka","Sopdet","Anuket","Satet","Seshat","Meretseger","Renenutet","Wepwawet","Imhotep","Hu","Sia","Mehet-Weret|mehet weret","Kebechet"]},
nope:{"zeus":"Greek.","odin":"Norse.","baal":"Canaanite.","marduk":"Babylonian.","cleopatra":"A queen, not a goddess.","tutankhamun":"A pharaoh, not a god.","sphinx":"A mythical creature, not a god."}},

{id:"grgods",since:"2026-12-10",topic:"greece",q:"Name a Greek or Roman god or goddess",t:{
 10:["Zeus / Jupiter|Zeus|jupiter|jove","Poseidon / Neptune|Poseidon|neptune","Athena / Minerva|Athena|minerva","Aphrodite / Venus|Aphrodite|venus","Apollo"],
 25:["Hera / Juno|Hera|juno","Hades / Pluto|Hades|pluto|dis pater","Ares / Mars|Ares|mars","Hermes / Mercury|Hermes|mercury","Artemis / Diana|Artemis|diana","Dionysus / Bacchus|Dionysus|bacchus","Demeter / Ceres|Demeter|ceres"],
 50:["Hephaestus / Vulcan|Hephaestus|vulcan","Hestia / Vesta|Hestia|vesta","Persephone / Proserpina|Persephone|proserpina","Eros / Cupid|Eros|cupid|amor","Nike / Victoria|Nike|victoria","Hecate","Pan / Faunus|Pan|faunus","Gaia / Terra|Gaia|terra","Cronus / Kronos|Cronus|kronos|saturn","Helios / Sol|Helios|sol","Janus","Heracles / Hercules|Heracles|hercules"],
 75:["Uranus / Caelus|Uranus|caelus","Rhea / Ops|Rhea|ops","Selene / Luna|Selene|luna","Eos / Aurora|Eos|aurora","Nemesis","Tyche / Fortuna|Tyche|fortuna","Asclepius / Aesculapius|Asclepius|aesculapius","Hypnos / Somnus|Hypnos|somnus","Thanatos / Mors|Thanatos|mors","Morpheus","Iris","Hebe / Juventas|Hebe|juventas","Nyx / Nox|Nyx|nox","Themis","Prometheus","Atlas","Bellona","Flora","Mithras","Triton"],
 100:["Quirinus","Pomona","Mnemosyne","Oceanus","Hyperion","Proteus","Aeolus","Hymen / Hymenaeus|Hymen|hymenaeus","Priapus","Harmonia / Concordia|Harmonia|concordia","Eris / Discordia|Eris|discordia","Nereus","Amphitrite / Salacia|Amphitrite|salacia","Terminus","Lares","Penates","Vertumnus","Cybele / Magna Mater|Cybele|magna mater"]},
nope:{"odin":"Norse.","thor":"Norse.","ra":"Egyptian.","achilles":"A hero, not a god.","medusa":"A gorgon, not a goddess.","perseus":"A hero, not a god.","odysseus":"A hero, not a god."}},

{id:"hellen",since:"2026-12-10",topic:"greece",q:"Name a Hellenistic kingdom that emerged from Alexander's empire",t:{
 10:["Ptolemaic Kingdom|ptolemaic egypt|ptolemies|ptolemaic","Seleucid Empire|seleucid|seleucids"],
 25:["Antigonid Macedonia|antigonid|antigonids|macedon|macedonia"],
 50:["Pergamon|pergamum|attalid|attalids","Greco-Bactrian Kingdom|bactria|greco bactrian"],
 75:["Indo-Greek Kingdom|indo greek","Pontus|kingdom of pontus","Bithynia","Cappadocia","Kingdom of Lysimachus|lysimachus|thrace","Epirus"],
 100:["Commagene","Bosporan Kingdom|bosporan","Achaean League","Aetolian League","Rhodes"]},
nope:{"rome":"Conquered the Hellenistic kingdoms; not one itself.","carthage":"Phoenician, not Hellenistic.","persia":"Conquered by Alexander; the Seleucids took it over.","athens":"A Classical city-state rather than a successor kingdom.","sparta":"A Classical city-state rather than a successor kingdom.","parthia":"An Iranian empire that broke away from the Seleucids."}},

{id:"afrlead",since:"2026-12-10",topic:"africa",q:"Name a leader of an African independence or anti-colonial movement",t:{
 10:["Nelson Mandela|mandela","Kwame Nkrumah|nkrumah","Jomo Kenyatta|kenyatta"],
 25:["Patrice Lumumba|lumumba","Julius Nyerere|nyerere","Gamal Abdel Nasser|nasser","Haile Selassie","Steve Biko|biko","Robert Mugabe|mugabe"],
 50:["Kenneth Kaunda|kaunda","Léopold Senghor|senghor|leopold senghor","Ahmed Ben Bella|ben bella","Habib Bourguiba|bourguiba","Amílcar Cabral|cabral|amilcar cabral","Samora Machel|machel","Agostinho Neto|neto","Sam Nujoma|nujoma","Oliver Tambo|tambo","Walter Sisulu|sisulu","Desmond Tutu|tutu","Menelik II|menelik"],
 75:["Eduardo Mondlane|mondlane","Joshua Nkomo|nkomo","Sékou Touré|sekou toure","Modibo Keïta|modibo keita","Félix Houphouët-Boigny|houphouet boigny","Sylvanus Olympio|olympio","Nnamdi Azikiwe|azikiwe","Obafemi Awolowo|awolowo","Hastings Banda|banda","Milton Obote|obote","Seretse Khama|khama","Mohammed V of Morocco|mohammed v|muhammad v","Frantz Fanon|fanon","Dedan Kimathi|kimathi","Abd el-Krim|abd el krim","Omar Mukhtar|mukhtar","Yaa Asantewaa|asantewaa","Samori Touré|samori toure|samory","Albert Luthuli|luthuli","Jonas Savimbi|savimbi"],
 100:["Ahmadu Bello","Allal al-Fassi|allal al fassi","Messali Hadj","Chris Hani|hani","Ruben Um Nyobè|um nyobe","Barthélemy Boganda|boganda","Holden Roberto","Dawda Jawara|jawara","Milton Margai|margai","Moïse Tshombe|tshombe"]},
nope:{"idi amin":"Seized power after independence.","mobutu":"Seized power after independence.","muammar gaddafi":"Seized power after independence (1969).","gaddafi":"Seized power after independence (1969).","marcus garvey":"A Jamaican-born Pan-Africanist, not an African leader.","martin luther king":"American.","thomas sankara":"Led Burkina Faso after independence."}},

{id:"afrname",since:"2026-12-10",topic:"africa",q:"Name an African country that has changed its name since 1900",t:{
 10:["Ghana|gold coast","Zimbabwe|rhodesia|southern rhodesia","Democratic Republic of the Congo|drc|zaire|belgian congo|congo free state"],
 25:["Ethiopia|abyssinia","Zambia|northern rhodesia","Burkina Faso|upper volta","Eswatini|swaziland","Tanzania|tanganyika|zanzibar"],
 50:["Malawi|nyasaland","Benin|dahomey","Botswana|bechuanaland","Lesotho|basutoland","Namibia|south west africa","Mali|french sudan"],
 75:["Djibouti|french somaliland|afars and issas","Equatorial Guinea|spanish guinea","Guinea-Bissau|portuguese guinea|guinea bissau","Central African Republic|ubangi shari|central african empire","Egypt|united arab republic"],
 100:["Madagascar|malagasy republic","Cabo Verde|cape verde","Ivory Coast|cote divoire|cote d ivoire","Libya|libyan arab jamahiriya","Republic of the Congo|peoples republic of the congo|french congo|middle congo","Cameroon|kamerun|united republic of cameroon"]},
nope:{"nigeria":"Has kept its name.","kenya":"Has kept its name (it was Kenya Colony).","sudan":"Essentially kept its name.","morocco":"Has kept its name.","south africa":"Has kept its name.","uganda":"Has kept its name."}},

{id:"africa1960",since:"2026-12-10",topic:"africa",q:"Name an African country that became independent in 1960",t:{
 10:["Nigeria","Democratic Republic of the Congo|drc|congo kinshasa|belgian congo"],
 25:["Senegal","Madagascar","Cameroon","Somalia"],
 50:["Mali","Ivory Coast|cote divoire|cote d ivoire","Niger","Chad","Togo"],
 75:["Burkina Faso|upper volta","Benin|dahomey","Mauritania","Gabon"],
 100:["Central African Republic","Republic of the Congo|congo brazzaville"]},
nope:{"ghana":"Independent in 1957.","guinea":"Independent in 1958.","kenya":"Independent in 1963.","tanzania":"Independent in 1961.","algeria":"Independent in 1962.","sierra leone":"Independent in 1961.","uganda":"Independent in 1962.","morocco":"Independent in 1956.","tunisia":"Independent in 1956.","sudan":"Independent in 1956.","rwanda":"Independent in 1962.","burundi":"Independent in 1962."}},

{id:"cnjprulers",since:"2026-12-10",topic:"eastasia",q:"Name a ruler of China or Japan (emperor, shogun or samurai warlord)",t:{
 10:["Qin Shi Huang|first emperor|qin shi huangdi","Kublai Khan|kublai","Tokugawa Ieyasu|ieyasu","Oda Nobunaga|nobunaga","Hirohito|showa"],
 25:["Puyi|last emperor|pu yi","Wu Zetian|empress wu","Kangxi|kangxi emperor","Qianlong|qianlong emperor","Toyotomi Hideyoshi|hideyoshi","Emperor Meiji|meiji","Minamoto no Yoritomo|yoritomo"],
 50:["Yongle Emperor|yongle|zhu di","Hongwu Emperor|hongwu|zhu yuanzhang","Emperor Wu of Han|han wudi","Taizong of Tang|tang taizong|li shimin","Liu Bang|emperor gaozu of han","Yongzheng|yongzheng emperor","Guangxu|guangxu emperor","Ashikaga Takauji|takauji","Tokugawa Yoshinobu|yoshinobu","Takeda Shingen|shingen","Uesugi Kenshin|kenshin","Date Masamune|masamune","Saigō Takamori|saigo takamori|saigo","Akihito","Naruhito","Emperor Jimmu|jimmu","Taira no Kiyomori|kiyomori","Minamoto no Yoshitsune|yoshitsune"],
 75:["Xuanzong of Tang|tang xuanzong","Shunzhi|shunzhi emperor","Hong Taiji","Nurhaci","Wang Mang","Emperor Guangwu|guangwu","Cao Pi","Emperor Yang of Sui|yang guang|sui yangdi","Emperor Wen of Sui|yang jian|sui wendi","Zhao Kuangyin|taizu of song","Huizong of Song|song huizong","Wanli Emperor|wanli","Chongzhen Emperor|chongzhen","Xianfeng|xianfeng emperor","Daoguang|daoguang emperor","Tokugawa Iemitsu|iemitsu","Tokugawa Yoshimune|yoshimune","Tokugawa Hidetada|hidetada","Ashikaga Yoshimitsu|yoshimitsu","Hōjō Tokimune|hojo tokimune|tokimune","Akechi Mitsuhide|mitsuhide","Ishida Mitsunari|mitsunari","Emperor Taishō|taisho","Emperor Go-Daigo|go daigo","Emperor Kanmu|kammu|kanmu"],
 100:["Jiaqing|jiaqing emperor","Tongzhi|tongzhi emperor","Jianwen Emperor|jianwen","Xuande Emperor|xuande","Zhengde Emperor|zhengde","Sima Yan|emperor wu of jin","Yuan Shikai","Tokugawa Tsunayoshi|tsunayoshi","Ashikaga Yoshimasa|yoshimasa","Imagawa Yoshimoto|yoshimoto","Mōri Motonari|mori motonari|motonari","Kusunoki Masashige|masashige","Sanada Yukimura|yukimura","Honda Tadakatsu|tadakatsu","Katō Kiyomasa|kato kiyomasa","Emperor Kōmei|komei","Empress Suiko|suiko"]},
nope:{"genghis khan":"Founded the Mongol Empire; his grandson Kublai founded China's Yuan dynasty.","cixi":"A regent, never emperor.","empress dowager cixi":"A regent, never emperor.","mao zedong":"A Communist leader, not an emperor.","mao":"A Communist leader, not an emperor.","chiang kai shek":"A president, not an emperor.","sun yat sen":"A revolutionary and president, not an emperor.","confucius":"A philosopher.","sun tzu":"A general and strategist, not a ruler."}},

{id:"seasia",since:"2026-12-10",topic:"asia",q:"Name a kingdom or empire of Southeast Asia",t:{
 10:["Khmer Empire|khmer|angkor","Siam|kingdom of siam|rattanakosin|chakri"],
 25:["Majapahit","Ayutthaya","Srivijaya","Dai Viet|annam"],
 50:["Champa","Pagan|bagan","Lan Xang","Sukhothai","Funan","Malacca Sultanate|malacca|melaka","Toungoo|taungoo","Konbaung","Nguyen dynasty|nguyen"],
 75:["Mataram","Aceh Sultanate|aceh","Bruneian Empire|brunei","Johor Sultanate|johor","Singhasari","Chenla","Lan Na|lanna","Hanthawaddy","Mrauk U|arakan","Ava","Le dynasty|later le","Ly dynasty|ly","Tran dynasty|tran","Tay Son|tây sơn"],
 100:["Kediri","Sailendra","Lavo","Sulu Sultanate|sulu","Maguindanao","Ternate","Tidore","Gowa|makassar","Demak","Sunda Kingdom|sunda|pajajaran","Banten","Pyu","Dvaravati","Thonburi","Tambralinga"]},
nope:{"ming":"Chinese.","mughal":"South Asian.","japan":"East Asian.","vijayanagara":"South Asian.","chola":"South Asian, though it raided Srivijaya."}},

{id:"asianame",since:"2026-12-10",topic:"asia",q:"Name an Asian country that has changed its name since 1900",t:{
 10:["Thailand|siam","Sri Lanka|ceylon","Iran|persia","Myanmar|burma"],
 25:["Taiwan|formosa","Cambodia|kampuchea|khmer republic","Bangladesh|east pakistan|east bengal","Malaysia|malaya","Indonesia|dutch east indies"],
 50:["Vietnam|annam|tonkin|cochinchina|north vietnam|south vietnam","Turkey|turkiye|ottoman empire","Jordan|transjordan"],
 75:["Saudi Arabia|hejaz and nejd|nejd and hejaz","Oman|muscat and oman","United Arab Emirates|uae|trucial states","East Timor|timor leste|portuguese timor","Mongolia|outer mongolia","Singapore|straits settlements"],
 100:["Kyrgyzstan|kirghizia","Laos|kingdom of laos|lan xang"]},
nope:{"philippines":"Has kept its name since Spanish times.","japan":"Has kept its name.","china":"The state's name changed, but the country is still China.","india":"Has kept its name.","nepal":"Has kept its name.","korea":"Split in two, but each kept the name Korea."}},

{id:"capu",since:"2026-12-10",topic:"geography",q:"Name a national capital city with the letter U in its name",t:{
 10:["Kabul","Buenos Aires","Brussels","Budapest","Bucharest","Seoul"],
 25:["Port-au-Prince|port au prince","Dublin","Kuwait City","Beirut","Kuala Lumpur","Ulaanbaatar|ulan bator","Kathmandu","Abuja","Muscat","Damascus","Tunis","Lusaka"],
 50:["Luanda","Baku","Nassau","Thimphu","Sucre","Yaoundé|yaounde","Prague","Quito","Suva","Bissau","Vilnius","Maputo","Managua","Juba"],
 75:["Ouagadougou","Djibouti","Guatemala City","Tegucigalpa","Jerusalem","Luxembourg","Nouakchott","Port Louis","Chișinău|chisinau","Asunción|asuncion","Ljubljana","Mogadishu","Khartoum","Dushanbe","Abu Dhabi"],
 100:["Bujumbura","Bangui","Yamoussoukro","Roseau","Banjul","Maseru","Vaduz","Majuro","Ngerulmud","Sri Jayawardenepura Kotte","Nuku'alofa|nukualofa","Funafuti"]},
nope:{"london":"No letter U.","paris":"No letter U.","berlin":"No letter U.","madrid":"No letter U.","rome":"No letter U.","washington":"No letter U.","ottawa":"No letter U.","canberra":"No letter U.","beijing":"No letter U.","athens":"No letter U.","lisbon":"No letter U.","oslo":"No letter U.","stockholm":"No letter U.","helsinki":"No letter U.","vienna":"No letter U.","warsaw":"No letter U.","moscow":"No letter U.","tokyo":"No letter U.","nairobi":"No letter U.","havana":"No letter U.","sydney":"Has a U, but isn't a national capital.","auckland":"Has a U, but isn't a national capital.","istanbul":"Has a U, but isn't a national capital.","mumbai":"Has a U, but isn't a national capital.","toronto":"Has a U, but isn't a national capital.","durban":"Has a U, but isn't a national capital.","houston":"Has a U, but isn't a national capital."}},

{id:"colrename",since:"2026-12-10",topic:"independence",q:"Name a former colonial city by its old colonial-era name",t:{
 10:["Bombay (now Mumbai)|Bombay","Saigon (now Ho Chi Minh City)|Saigon","Calcutta (now Kolkata)|Calcutta","Madras (now Chennai)|Madras"],
 25:["Rangoon (now Yangon)|Rangoon","Léopoldville (now Kinshasa)|Léopoldville|leopoldville","Salisbury (now Harare)|Salisbury","Batavia (now Jakarta)|Batavia","Bangalore (now Bengaluru)|Bangalore","Dacca (now Dhaka)|Dacca"],
 50:["Lourenço Marques (now Maputo)|Lourenço Marques|lourenco marques","Poona (now Pune)|Poona","Benares (now Varanasi)|Benares","Cawnpore (now Kanpur)|Cawnpore","Stanleyville (now Kisangani)|Stanleyville","Élisabethville (now Lubumbashi)|Élisabethville|elisabethville","Tananarive (now Antananarivo)|Tananarive","Bathurst (now Banjul)|Bathurst","Fort-Lamy (now N'Djamena)|Fort-Lamy|fort lamy","Allahabad (now Prayagraj)|Allahabad","Mysore (now Mysuru)|Mysore","Keijō (now Seoul)|Keijō|keijo"],
 75:["Usumbura (now Bujumbura)|Usumbura","Santa Isabel (now Malabo)|Santa Isabel","Gaberones (now Gaborone)|Gaberones","Trivandrum (now Thiruvananthapuram)|Trivandrum","Baroda (now Vadodara)|Baroda","Simla (now Shimla)|Simla","Calicut (now Kozhikode)|Calicut","Cochin (now Kochi)|Cochin","Gurgaon (now Gurugram)|Gurgaon","Lyallpur (now Faisalabad)|Lyallpur","Moulmein (now Mawlamyine)|Moulmein","Tourane (now Da Nang)|Tourane","Buitenzorg (now Bogor)|Buitenzorg","Hollandia (now Jayapura)|Hollandia","Jesselton (now Kota Kinabalu)|Jesselton","Kingstown (now Dún Laoghaire)|Kingstown","Queenstown (now Cobh)|Queenstown","Philippeville (now Skikda)|Philippeville","Bône (now Annaba)|Bône|bone","Mogador (now Essaouira)|Mogador","Port-Étienne (now Nouadhibou)|Port-Étienne|port etienne","Fort Victoria (now Masvingo)|Fort Victoria","Umtali (now Mutare)|Umtali","Coquilhatville (now Mbandaka)|Coquilhatville","Luluabourg (now Kananga)|Luluabourg","Nova Lisboa (now Huambo)|Nova Lisboa","Sá da Bandeira (now Lubango)|Sá da Bandeira|sa da bandeira"],
 100:["Jadotville (now Likasi)|Jadotville","Thysville (now Mbanza-Ngungu)|Thysville","Banningville (now Bandundu)|Banningville","Porto Amélia (now Pemba)|Porto Amélia|porto amelia","Vila Cabral (now Lichinga)|Vila Cabral","Orléansville (now Chlef)|Orléansville|orleansville","Fort Jameson (now Chipata)|Fort Jameson","Broken Hill (now Kabwe)|Broken Hill","Gwelo (now Gweru)|Gwelo","Fort Dauphin (now Tôlanaro)|Fort Dauphin","Montgomery (now Sahiwal)|Montgomery","Campbellpur (now Attock)|Campbellpur","Bassein (now Pathein)|Bassein","Akyab (now Sittwe)|Akyab","Maymyo (now Pyin Oo Lwin)|Maymyo","Fort de Kock (now Bukittinggi)|Fort de Kock","Port Swettenham (now Port Klang)|Port Swettenham","Maryborough (now Portlaoise)|Maryborough","Port Herald (now Nsanje)|Port Herald"]},
nope:{"mumbai":"That is today's name; give its colonial-era name instead.","ho chi minh city":"That is today's name; give its colonial-era name instead.","kolkata":"That is today's name; give its colonial-era name instead.","chennai":"That is today's name; give its colonial-era name instead.","yangon":"That is today's name; give its colonial-era name instead.","kinshasa":"That is today's name; give its colonial-era name instead.","harare":"That is today's name; give its colonial-era name instead.","jakarta":"That is today's name; give its colonial-era name instead.","bengaluru":"That is today's name; give its colonial-era name instead.","dhaka":"That is today's name; give its colonial-era name instead.","maputo":"That is today's name; give its colonial-era name instead.","pune":"That is today's name; give its colonial-era name instead.","varanasi":"That is today's name; give its colonial-era name instead.","kanpur":"That is today's name; give its colonial-era name instead.","kisangani":"That is today's name; give its colonial-era name instead.","lubumbashi":"That is today's name; give its colonial-era name instead.","antananarivo":"That is today's name; give its colonial-era name instead.","banjul":"That is today's name; give its colonial-era name instead.","n djamena":"That is today's name; give its colonial-era name instead.","ndjamena":"That is today's name; give its colonial-era name instead.","prayagraj":"That is today's name; give its colonial-era name instead.","mysuru":"That is today's name; give its colonial-era name instead.","seoul":"That is today's name; give its colonial-era name instead.","bujumbura":"That is today's name; give its colonial-era name instead.","malabo":"That is today's name; give its colonial-era name instead.","gaborone":"That is today's name; give its colonial-era name instead.","thiruvananthapuram":"That is today's name; give its colonial-era name instead.","vadodara":"That is today's name; give its colonial-era name instead.","shimla":"That is today's name; give its colonial-era name instead.","kozhikode":"That is today's name; give its colonial-era name instead.","kochi":"That is today's name; give its colonial-era name instead.","gurugram":"That is today's name; give its colonial-era name instead.","faisalabad":"That is today's name; give its colonial-era name instead.","mawlamyine":"That is today's name; give its colonial-era name instead.","da nang":"That is today's name; give its colonial-era name instead.","bogor":"That is today's name; give its colonial-era name instead.","jayapura":"That is today's name; give its colonial-era name instead.","kota kinabalu":"That is today's name; give its colonial-era name instead.","dun laoghaire":"That is today's name; give its colonial-era name instead.","cobh":"That is today's name; give its colonial-era name instead.","skikda":"That is today's name; give its colonial-era name instead.","annaba":"That is today's name; give its colonial-era name instead.","essaouira":"That is today's name; give its colonial-era name instead.","nouadhibou":"That is today's name; give its colonial-era name instead.","masvingo":"That is today's name; give its colonial-era name instead.","mutare":"That is today's name; give its colonial-era name instead.","mbandaka":"That is today's name; give its colonial-era name instead.","kananga":"That is today's name; give its colonial-era name instead.","huambo":"That is today's name; give its colonial-era name instead.","lubango":"That is today's name; give its colonial-era name instead.","likasi":"That is today's name; give its colonial-era name instead.","mbanza ngungu":"That is today's name; give its colonial-era name instead.","bandundu":"That is today's name; give its colonial-era name instead.","pemba":"That is today's name; give its colonial-era name instead.","lichinga":"That is today's name; give its colonial-era name instead.","chlef":"That is today's name; give its colonial-era name instead.","chipata":"That is today's name; give its colonial-era name instead.","kabwe":"That is today's name; give its colonial-era name instead.","gweru":"That is today's name; give its colonial-era name instead.","tolanaro":"That is today's name; give its colonial-era name instead.","sahiwal":"That is today's name; give its colonial-era name instead.","attock":"That is today's name; give its colonial-era name instead.","pathein":"That is today's name; give its colonial-era name instead.","sittwe":"That is today's name; give its colonial-era name instead.","pyin oo lwin":"That is today's name; give its colonial-era name instead.","bukittinggi":"That is today's name; give its colonial-era name instead.","port klang":"That is today's name; give its colonial-era name instead.","portlaoise":"That is today's name; give its colonial-era name instead.","nsanje":"That is today's name; give its colonial-era name instead.","peking":"Renamed, but not a former colonial city.","canton":"Renamed, but not a former colonial city.","constantinople":"Renamed, but not a former colonial city.","leningrad":"Renamed, but not a former colonial city.","stalingrad":"Renamed, but not a former colonial city."}},

{id:"eastrel",since:"2026-12-10",topic:"religion",q:"Name a religion or spiritual tradition that began in East Asia",t:{
 10:["Confucianism","Taoism|daoism","Shinto"],
 25:["Zen Buddhism|zen|chan|chan buddhism","Chinese folk religion"],
 50:["Tibetan Buddhism|vajrayana","Falun Gong|falun dafa","Korean shamanism|muism","Tengrism|mongolian shamanism","Bon|bön","Pure Land Buddhism|pure land"],
 75:["Tenrikyo","Cheondoism|cheondogyo|donghak","Unification Church|moonies","Soka Gakkai","Shugendo|shugendō","Won Buddhism","Nichiren Buddhism|nichiren"],
 100:["Yiguandao|i kuan tao","Jeungsanism","Daesun Jinrihoe","Oomoto","Konkokyo","Seicho-no-Ie|seicho no ie","Ryukyuan religion","Manchu shamanism","Mohism"]},
nope:{"buddhism":"Began in India; try a school that began in East Asia, like Zen.","hinduism":"Began in South Asia.","caodaism":"Began in Vietnam, in Southeast Asia.","cao dai":"Began in Vietnam, in Southeast Asia.","hoa hao":"Began in Vietnam, in Southeast Asia.","zoroastrianism":"Began in Iran.","sikhism":"Began in South Asia.","jainism":"Began in South Asia."}},

{id:"cnprov",since:"2026-12-10",topic:"eastasia",q:"Name a province or provincial-level region of China",t:{
 10:["Guangdong|canton","Sichuan|szechuan|szechwan","Beijing|peking","Shanghai","Tibet|xizang","Hong Kong"],
 25:["Yunnan","Hunan","Xinjiang|sinkiang","Inner Mongolia","Macau|macao","Fujian|fukien"],
 50:["Hubei","Henan","Hebei","Shandong","Jiangsu","Zhejiang","Guangxi","Hainan","Tianjin","Chongqing","Heilongjiang","Liaoning"],
 75:["Shanxi","Shaanxi","Anhui","Jiangxi","Guizhou","Gansu","Qinghai","Jilin","Ningxia"]},
nope:{"taiwan":"Claimed by the PRC as a province, but governed separately.","manchuria":"A historical region, now three provinces.","mongolia":"An independent country; try Inner Mongolia.","canton city":"Name the province (Guangdong).","shenzhen":"A city in Guangdong, not a province.","wuhan":"A city in Hubei, not a province.","nanjing":"A city in Jiangsu, not a province."}},

{id:"endonym",since:"2026-12-10",topic:"geography",q:"Name a country whose own name for itself is clearly different from its English name",t:{
 10:["Germany|deutschland","Japan|nippon|nihon","China|zhongguo"],
 25:["Greece|hellas|ellada|ellas","Finland|suomi","Hungary|magyarorszag","Spain|espana","India|bharat"],
 50:["Albania|shqiperia","Armenia|hayastan","Georgia|sakartvelo","Croatia|hrvatska","Montenegro|crna gora","Egypt|misr|masr","Austria|osterreich","Switzerland|schweiz|suisse|svizzera|helvetia","South Korea|korea|hanguk|daehan minguk","Norway|norge|noreg","Sweden|sverige"],
 75:["North Korea|choson|chosun","Bhutan|druk yul","Estonia|eesti","Lithuania|lietuva","Ireland|eire|éire","Morocco|al maghrib","Jordan|al urdun","Cambodia|kampuchea","Algeria|al jazair","Wales|cymru","Thailand|prathet thai|mueang thai"],
 100:["Maldives|dhivehi raajje","Lebanon|lubnan"]},
nope:{"italy":"Its own name, Italia, is very close to the English.","ivory coast":"Côte d'Ivoire is simply the French for Ivory Coast.","cote divoire":"Côte d'Ivoire is simply the French for Ivory Coast.","france":"Same name in French.","denmark":"Danmark is very close to the English.","netherlands":"Nederland is very close to the English.","poland":"Polska shares the English root.","russia":"Rossiya is very close to the English.","turkey":"Türkiye is very close to the English.","belgium":"België and Belgique are close to the English.","mexico":"Same name in Spanish.","iran":"Same name in Persian."}},

{id:"element",since:"2026-12-10",topic:"geography",q:"Name a country that has a chemical element named after it or a place in it",t:{
 10:["France|francium|gallium|lutetium","Germany|germanium|darmstadtium|hassium","Poland|polonium"],
 25:["United States|usa|us|america|americium|berkelium|californium|livermorium|tennessine","Japan|nihonium","Russia|ruthenium|moscovium|dubnium"],
 50:["Sweden|ytterbium|yttrium|terbium|erbium|holmium","Denmark|hafnium"],
 75:["United Kingdom|uk|britain|great britain|scotland|strontium","Cyprus|copper|cuprum"],
 100:["Greece|magnesium|manganese"]},
nope:{"scandinavia":"A region, not a country (though scandium is named after it).","europe":"A continent, not a country (though europium is named after it).","norway":"Thulium is named after mythical Thule, not Norway itself.","china":"No element is named after China.","italy":"No element is named after Italy.","india":"No element is named after India."}},

{id:"flagstar",since:"2026-12-10",topic:"flags",q:"Name a country with at least one star on its national flag",t:{
 10:["United States|usa|us|america","China","Australia","New Zealand","Brazil","Israel","Vietnam"],
 25:["Turkey","Chile","Cuba","North Korea","Pakistan","Singapore","Malaysia","Philippines","Morocco","Venezuela","Panama","Ghana"],
 50:["Honduras","Syria","Jordan","Somalia","Senegal","Cameroon","Ethiopia","Algeria","Tunisia","Libya","Myanmar|burma","Kosovo","Bosnia and Herzegovina|bosnia","Azerbaijan","Uzbekistan","Papua New Guinea","Liberia","Burkina Faso","Togo","Mauritania","Democratic Republic of the Congo|drc"],
 75:["Turkmenistan","Tajikistan","Samoa","Solomon Islands","Tuvalu","Nauru","Marshall Islands","Micronesia|federated states of micronesia","Grenada","Dominica","Saint Kitts and Nevis|st kitts and nevis","Suriname","Paraguay","Cape Verde|cabo verde","Guinea-Bissau|guinea bissau","São Tomé and Príncipe|sao tome and principe|sao tome","Mozambique","Zimbabwe","Angola","Burundi","Central African Republic","Djibouti","South Sudan","East Timor|timor leste","Equatorial Guinea","Comoros"]},
nope:{"japan":"A sun, not a star.","canada":"A maple leaf, not a star.","uruguay":"A sun, not a star.","argentina":"A sun, not a star.","iraq":"Its stars were removed in 2008.","nepal":"A sun and moon, not a star.","kyrgyzstan":"A sun, not a star.","kazakhstan":"A sun and an eagle, not a star.","egypt":"An eagle, not a star."}},

{id:"unionjack",since:"2026-12-10",topic:"flags",q:"Name a country, state or territory whose flag features the Union Jack",t:{
 10:["Australia","New Zealand","United Kingdom|uk|britain|great britain|england"],
 25:["Fiji","Tuvalu","Hawaii","Bermuda"],
 50:["Cayman Islands|cayman","British Virgin Islands","Falkland Islands|falklands","Cook Islands","Turks and Caicos|turks and caicos islands"],
 75:["Montserrat","Anguilla","Niue","Pitcairn Islands|pitcairn","Saint Helena|st helena","British Indian Ocean Territory","British Columbia","Ontario","Manitoba","New South Wales","Victoria","Queensland"],
 100:["Tasmania","South Australia","Western Australia","South Georgia","British Antarctic Territory"]},
nope:{"canada":"Dropped it in 1965 for the maple leaf.","jamaica":"Its flag has never included it.","ireland":"Never on its flag.","south africa":"Its 1928–94 flag had a small one; today's doesn't.","india":"Never on its national flag.","united states":"Never on its national flag (Hawaii's state flag has one)."}},

{id:"flagweapon",since:"2026-12-10",topic:"flags",q:"Name a country whose flag shows a weapon (state flags count)",t:{
 10:["Mozambique","Saudi Arabia","Kenya"],
 25:["Guatemala","Oman","Eswatini|swaziland","Angola"],
 50:["Sri Lanka","Haiti","Barbados"],
 75:["Bolivia","Iran"],
 100:["Dominican Republic","Venezuela"]},
nope:{"mexico":"An eagle and a snake, but no weapon.","bhutan":"A dragon holding jewels, not weapons.","albania":"An eagle, but no weapon.","lesotho":"A Basotho hat, not a weapon.","malta":"The George Cross is a medal, not a weapon.","united states":"No weapon on the flag."}},

{id:"flaganimal",since:"2026-12-10",topic:"flags",q:"Name a country whose flag shows an animal (state flags count)",t:{
 10:["Mexico","Sri Lanka","Bhutan","Albania"],
 25:["Wales","Montenegro","Kazakhstan","Uganda","Egypt","Zambia","Papua New Guinea"],
 50:["Serbia","Moldova","Dominica","Kiribati","Ecuador","Zimbabwe","Spain","Fiji","Guatemala"],
 75:["Bolivia","Andorra","Peru","Venezuela","Paraguay"]},
nope:{"lebanon":"A cedar tree, not an animal.","canada":"A maple leaf, not an animal.","united states":"No animal on the flag.","china":"Stars, not animals.","turkey":"A crescent and star, not an animal.","new zealand":"Stars, not a kiwi."}},

{id:"russruler",since:"2026-12-10",topic:"monarchs",q:"Name a ruler of Russia (tsar, emperor, empress or grand prince of Moscow)",t:{
 10:["Peter the Great|peter i","Catherine the Great|catherine ii","Ivan the Terrible|ivan iv","Nicholas II"],
 25:["Alexander II","Alexander I","Boris Godunov|godunov","Nicholas I","Ivan III|ivan the great"],
 50:["Alexander III","Elizabeth of Russia|empress elizabeth|elizabeth petrovna","Anna of Russia|empress anna|anna ioannovna","Paul I","Peter III","Catherine I","Michael I|michael romanov|mikhail romanov","Alexis of Russia|tsar alexis|alexei mikhailovich","Alexander Nevsky|nevsky"],
 75:["Feodor I|fyodor i","Peter II","Ivan VI","Ivan V","Feodor III|fyodor iii","Vasily IV|vasily shuisky","False Dmitry I|false dmitry","Vasily III","Dmitry Donskoy|donskoy"],
 100:["Feodor II|fyodor ii","Sophia Alekseyevna|regent sophia|tsarevna sophia","Ivan I Kalita|ivan kalita","Simeon Bekbulatovich","Vasily II","Yuri of Moscow","Daniel of Moscow"]},
nope:{"vladimir lenin":"A Soviet leader, not a monarch.","lenin":"A Soviet leader, not a monarch.","joseph stalin":"A Soviet leader, not a monarch.","stalin":"A Soviet leader, not a monarch.","vladimir putin":"A president, not a monarch.","putin":"A president, not a monarch.","mikhail gorbachev":"A Soviet leader, not a monarch.","rasputin":"A mystic at court, never a ruler.","anastasia":"A grand duchess, never a ruler.","genghis khan":"Mongol, not Russian.","vladimir the great":"Ruled Kievan Rus', before Moscow's grand princes and tsars."}},

{id:"caesar",since:"2026-12-10",topic:"monarchs",q:"Name a country whose monarchs used a title derived from 'Caesar' (e.g. Kaiser or Tsar)",t:{
 10:["Russia|tsar|czar","Germany|kaiser"],
 25:["Austria","Italy|rome|caesar","Bulgaria"],
 50:["Serbia","Turkey|ottoman empire|kayser i rum"],
 75:["Greece|byzantium|byzantine empire|kaisar","India|kaisar i hind"],
 100:["United Kingdom|uk|britain|great britain|england"]},
nope:{"france":"Its emperors used 'Empereur', from the Latin imperator.","japan":"'Tennō' is a Japanese title.","ethiopia":"'Negus' is an Ethiopian title.","iran":"'Shah' is Persian.","persia":"'Shah' is Persian.","china":"'Huangdi' is Chinese.","mexico":"Its emperors used 'Emperador', from the Latin imperator.","brazil":"Its emperors used 'Imperador', from the Latin imperator."}},

{id:"anccoin",since:"2026-12-10",topic:"ancient",q:"Name a currency or coin used in the ancient world (before 500 CE)",t:{
 10:["Denarius|denarii","Drachma"],
 25:["Sestertius|sesterce","Aureus","Shekel","Talent","Solidus"],
 50:["Obol|obolus","Tetradrachm","Stater","Daric","As","Mina","Cowrie shells|cowrie|cowries"],
 75:["Dupondius","Antoninianus","Follis","Siliqua","Siglos","Ban Liang|banliang","Wuzhu|wu zhu","Spade money","Knife money","Karshapana","Deben","Owl|athenian owl"],
 100:["Quadrans","Semis","Aes grave","Aes rude","Victoriatus","Quinarius","Nummus","Tremissis","Hemidrachm","Didrachm","Decadrachm","Lydian stater|electrum stater"]},
nope:{"dinar":"The Islamic gold dinar began in 696 CE.","dirham":"The Islamic dirham began in the late 600s.","florin":"Medieval (1252).","ducat":"Medieval.","doubloon":"Early modern Spanish.","bezant":"A medieval name for the Byzantine gold coin; try solidus.","euro":"Modern.","pound":"Modern (as a coin).","penny":"Medieval English (from about 790).","yen":"Modern."}},

{id:"pyramid",since:"2026-12-10",topic:"egypt",q:"Name a civilization or empire that built pyramids",t:{
 10:["Ancient Egypt|egypt|egyptians","Maya|mayan|mayans","Aztec|aztecs|mexica"],
 25:["Kush|kushite|nubia|nubian|meroe","Teotihuacan","Sumer|sumerians|sumerian"],
 50:["Olmec|olmecs","Toltec|toltecs","Zapotec|zapotecs","Babylon|babylonians|babylonian"],
 75:["Moche","Mississippian|cahokia","Rome|romans|roman empire","Han China|chinese|china","Totonac|totonacs"],
 100:["Elam|elamites|elamite","Norte Chico|caral","Lambayeque|sican|tucume","Goguryeo","Majapahit","Khmer|koh ker","Purépecha|purepecha|tarascan"]},
nope:{"inca":"Built platforms and fortresses rather than pyramids.","greece":"The 'Pyramid of Hellinikon' is disputed and not a true pyramid.","greeks":"The 'Pyramid of Hellinikon' is disputed and not a true pyramid.","atlantis":"Mythical.","aliens":"No.","vikings":"Didn't build pyramids."}},

{id:"neolithic",since:"2026-12-10",topic:"ancient",q:"Name a Neolithic site or structure (about 10,000–2,000 BCE)",t:{
 10:["Stonehenge","Göbekli Tepe|gobekli tepe"],
 25:["Newgrange","Skara Brae","Çatalhöyük|catalhoyuk|catal huyuk","Carnac stones|carnac","Avebury"],
 50:["Silbury Hill","Maeshowe","Ring of Brodgar","Callanish Stones|callanish|calanais","Knowth","Brú na Bóinne|bru na boinne","Ġgantija|ggantija","Hypogeum of Ħal Saflieni|hal saflieni|hypogeum","Tower of Jericho|jericho"],
 75:["Dowth","Stones of Stenness|stenness","Ħaġar Qim|hagar qim","Mnajdra","Tarxien Temples|tarxien","Nabta Playa","Dolmen of Menga|menga|antequera dolmens","Almendres Cromlech|almendres","West Kennet Long Barrow|west kennet","Durrington Walls","Woodhenge","Poulnabrone Dolmen|poulnabrone","Ness of Brodgar","Mehrgarh"],
 100:["Grand Menhir of Locmariaquer|locmariaquer","Gavrinis","Grimes Graves","Barnenez","Hunebeds|dolmens of drenthe","Carrowmore","Knap of Howar","Nevalı Çori|nevali cori","Karahan Tepe","Khirokitia|choirokoitia","Banpo","Liangzhu","Goseck Circle|goseck","Wayland's Smithy|waylands smithy"]},
nope:{"great pyramid":"Built in Egypt's Bronze Age (about 2560 BCE), not by a Neolithic culture.","pyramids of giza":"Built in Egypt's Bronze Age, not by a Neolithic culture.","machu picchu":"Built in the 1400s CE.","easter island":"The moai date from about 1250–1500 CE.","moai":"Made about 1250–1500 CE.","lascaux":"Paleolithic cave art (about 17,000 years ago), older than the Neolithic.","parthenon":"Classical Greek (5th century BCE).","great wall":"Mostly built much later."}},

{id:"vikingraid",since:"2026-12-10",topic:"events",q:"Name a modern country whose lands were raided by the Vikings",t:{
 10:["United Kingdom|uk|britain|great britain|england|scotland|wales","Ireland","France"],
 25:["Spain","Germany","Netherlands|holland"],
 50:["Portugal","Italy","Belgium","Turkey|constantinople"],
 75:["Morocco","Azerbaijan","Iran|persia"],
 100:["Estonia","Latvia","Finland"]},
nope:{"norway":"A Viking homeland.","sweden":"A Viking homeland.","denmark":"A Viking homeland.","iceland":"Settled by Norse people, not raided.","greenland":"Settled by Norse people, not raided.","canada":"Explored and briefly settled (Vinland), not raided.","united states":"No evidence of Viking raids.","russia":"Vikings (Varangians) mostly traded and ruled there rather than raiding.","greece":"Byzantine Greece employed Vikings as guards rather than suffering raids."}},

{id:"ww1land",since:"2026-12-10",topic:"ww1",q:"Name a modern country where a World War I land battle was fought",t:{
 10:["France","Belgium","Turkey|gallipoli"],
 25:["Italy","Poland","Russia","Serbia","Iraq|mesopotamia","Israel"],
 50:["Romania","Greece","North Macedonia|macedonia","Slovenia|isonzo","Ukraine","Egypt","Palestine","Syria","Germany|east prussia","Tanzania"],
 75:["Belarus","Lithuania","Latvia","Albania","Montenegro","Bulgaria","Jordan","Saudi Arabia","Iran|persia","Azerbaijan","Armenia","Kenya","Cameroon","Namibia","China|tsingtao|qingdao"],
 100:["Yemen","Libya","Mozambique","Togo","Zambia","Malawi","Papua New Guinea"]},
nope:{"united kingdom":"Bombed from the air and shelled from the sea, but no land battles.","united states":"No land battles on US soil.","netherlands":"Neutral.","switzerland":"Neutral.","spain":"Neutral.","luxembourg":"Occupied without a fight.","hungary":"No battles on its soil during the war itself.","austria":"Fighting on its border stayed mostly on what is now Italian and Slovenian soil.","japan":"Fought at Tsingtao, in China."}},

{id:"ustreaty",since:"2026-12-10",topic:"uspolitics",q:"Name a treaty or international agreement the United States signed after World War II",t:{
 10:["North Atlantic Treaty|nato","NAFTA|north american free trade agreement","Paris Agreement|paris climate agreement"],
 25:["Nuclear Non-Proliferation Treaty|npt|non proliferation treaty","SALT I|salt","INF Treaty|intermediate range nuclear forces treaty","New START","Treaty of San Francisco|treaty of peace with japan","Kyoto Protocol|kyoto","Camp David Accords|camp david"],
 50:["ANZUS","SEATO|manila pact","Antarctic Treaty","Outer Space Treaty","Partial Test Ban Treaty|limited test ban treaty|test ban treaty","ABM Treaty|anti ballistic missile treaty","START I|start","Panama Canal Treaties|torrijos carter treaties","Paris Peace Accords","USMCA|united states mexico canada agreement","Geneva Conventions|1949 geneva conventions","Dayton Accords|dayton agreement","Abraham Accords","Rio Treaty|inter american treaty of reciprocal assistance","Montreal Protocol"],
 75:["SALT II","START II","Comprehensive Nuclear-Test-Ban Treaty|ctbt|comprehensive test ban treaty","Chemical Weapons Convention","Biological Weapons Convention","US–Japan Security Treaty|treaty of mutual cooperation and security|us japan security treaty","Mutual Defense Treaty with South Korea|us south korea mutual defense treaty","Mutual Defense Treaty with the Philippines|us philippines mutual defense treaty","Austrian State Treaty","Two Plus Four Treaty|treaty on the final settlement with respect to germany","Helsinki Final Act|helsinki accords","GATT|general agreement on tariffs and trade","Oslo Accords","Doha Agreement"],
 100:["Paris Peace Treaties (1947)|paris peace treaties|treaty of paris 1947","CFE Treaty|treaty on conventional armed forces in europe","Open Skies Treaty|open skies","Moscow Treaty|sort|strategic offensive reductions treaty","Seabed Arms Control Treaty|seabed treaty","Threshold Test Ban Treaty","Peaceful Nuclear Explosions Treaty","Marrakesh Agreement|wto agreement","Compact of Free Association","Rome Statute|international criminal court"]},
nope:{"un charter":"Signed in June 1945, before the war ended.","united nations charter":"Signed in June 1945, before the war ended.","bretton woods":"Agreed in 1944, during the war.","jcpoa":"A political agreement, not a signed treaty.","iran nuclear deal":"A political agreement, not a signed treaty.","unclos":"The US never signed it.","law of the sea":"The US never signed it.","ottawa treaty":"The US never signed it.","landmine treaty":"The US never signed it.","warsaw pact":"A Soviet-bloc alliance.","treaty of versailles":"Signed in 1919.","moon agreement":"The US never signed it."}}
];
