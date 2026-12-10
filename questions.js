// Strata question bank. Add new prompts at the END, each with a unique id. Never reorder:
// ids link saved results to prompts, and the daily schedule depends on the order.
// t: answers by points (10 Contemporary, 25 Renaissance, 50 Medieval, 75 Ancient, 100 Pre-History).
// Each answer is "Display name|alias|alias". nope: tempting wrong answers and why they don't count.
// since: "YYYY-MM-DD" (optional). Give new prompts tomorrow's date or later so the cycle in progress is never reshuffled.
// Never delete a prompt: replace it in place instead, or every upcoming day reshuffles.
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
 50:["Fredericksburg","Chancellorsville","Chickamauga","Atlanta","Petersburg","Appomattox|appomattox court house","Chattanooga","Capture of New Orleans|new orleans","Corinth|siege of corinth"],
 75:["Cold Harbor","The Wilderness|wilderness","Spotsylvania|spotsylvania court house","Franklin","Nashville","Mobile Bay","Fort Donelson","Lookout Mountain","Hampton Roads|monitor and merrimack|monitor vs merrimack","Fort Wagner|battery wagner","Yorktown|siege of yorktown 1862","Ball's Bluff|leesburg","Mill Springs|logan's cross roads","Fort Henry","Roanoke Island","Island Number Ten|island no 10|island ten|new madrid","Kernstown","Fort Pulaski","Winchester|third winchester|opequon","Beaver Dam Creek|mechanicsville","Savage's Station","Glendale|frayser's farm","Cedar Mountain","Chantilly|ox hill","Harpers Ferry","South Mountain|boonsboro","Prairie Grove","Chickasaw Bayou","Arkansas Post|fort hindman","Kelly's Ford","Port Gibson","Salem Church","Big Black River Bridge|big black river","Port Hudson|siege of port hudson","Milliken's Bend","Lawrence Massacre|quantrill's raid|lawrence raid","Bristoe Station","Missionary Ridge","Mine Run","Mansfield|sabine cross roads","Pleasant Hill","Yellow Tavern","Resaca","New Market","North Anna","Brice's Crossroads|brice's cross roads","Fort Stevens","Peachtree Creek","Ezra Church","The Crater|crater|battle of the crater","Jonesborough|jonesboro","Fisher's Hill","Allatoona","Westport","Spring Hill","Fort Fisher","Hatcher's Run","Bentonville","Fort Stedman","Five Forks","Sailor's Creek|sayler's creek","Palmito Ranch|palmito hill","Cherbourg|sinking of css alabama|kearsarge and alabama"],
 100:["Stones River|murfreesboro","Pea Ridge|elkhorn tavern","Wilson's Creek|wilsons creek","Glorieta Pass","Seven Pines|fair oaks","Malvern Hill","Perryville","Olustee","Cedar Creek","Brandy Station","Monocacy","Fort Pillow","Gaines' Mill|gaines mill","Kennesaw Mountain","Champion Hill","Valverde","Sewell's Point","Aquia Creek","Philippi","Big Bethel","Boonville","Hoke's Run","Carthage","Rich Mountain","Blackburn's Ford","Kessler's Cross Lanes","Hatteras Inlet|hatteras inlet batteries|hatteras","Dry Wood Creek","Carnifex Ferry","Cheat Mountain","Lexington","Blue Mills Landing","Barbourville","Greenbrier River","Santa Rosa Island","Camp Wildcat","Fredericktown","Springfield","Belmont","Ivy Mountain","Round Mountain","Chusto-Talasah","Camp Allegheny","Rowlett's Station","Dranesville","Chustenahlah","Mount Zion Church","Cockpit Point","Hancock","Roan's Tan Yard","Middle Creek","New Bern","Fort Macon","Forts Jackson and St. Philip|fort jackson|fort st philip","South Mills","Williamsburg","Eltham's Landing","McDowell","Drewry's Bluff","Princeton Court House","Front Royal","Hanover Court House","Tranter's Creek","Memphis","Cross Keys","Port Republic","Secessionville","Saint Charles|st charles","Simmon's Bluff","Oak Grove","Garnett's and Golding's Farm|garnetts farm","Tampa","White Oak Swamp","Cotton Plant|hill's plantation","Baton Rouge","Kirksville","Donaldsonville","Independence","Lone Jack","Rappahannock Station","Thoroughfare Gap","Richmond","Munfordville","Shepherdstown","Iuka","Sabine Pass","Newtonia","Saint John's Bluff|st johns bluff","Galveston","Hatchie Bridge","Old Fort Wayne","Georgia Landing","Clark's Mill","Cane Hill","Hartsville","Kinston","White Hall","Goldsborough Bridge","Jackson","Parker's Cross Roads","Hartville","Dover","Fort McAllister","Thompson's Station","Fort Anderson","Vaught's Hill","Brentwood","Washington, North Carolina","Charleston Harbor","Suffolk|siege of suffolk|fort huger","Fort Bisland","Irish Bend","Vermilion Bayou","Cape Girardeau","Grand Gulf","Snyder's Bluff","Day's Gap","Chalk Bluff","Raymond","Plains Store","Lake Providence","Aldie","Middleburg","LaFourche Crossing","Upperville","Hoover's Gap","Goodrich's Landing","Hanover","Cabin Creek","Helena","Williamsport","Corydon","Kock's Plantation","Grimball's Landing","Honey Springs","Buffington Island","Manassas Gap","Salineville","Devil's Backbone","Bayou Fourche","Davis's Cross Roads","Blountville","Stirling's Plantation","Baxter Springs","Blue Springs","Auburn","Fort Brooke","Buckland Mills","Pine Bluff","Wauhatchie","Collierville","Droop Mountain","Campbell's Station","Ringgold Gap","Fort Sanders","Bean's Station","Mossy Creek","Dandridge","Athens","Fair Garden","Morton's Ford","Middle Boggy Depot","Meridian","Okolona","Dalton","Walkerton","Fort DeRussy","Paducah","Elkin's Ferry","Prairie D'Ane","Blair's Landing","Plymouth","Poison Spring","Monett's Ferry","Marks' Mills","Jenkins' Ferry","Albemarle Sound","Port Walthall Junction","Rocky Face Ridge","Swift Creek","Cloyd's Mountain","Chester Station","Cove Mountain","Proctor's Creek","Mansura","Adairsville","Yellow Bayou","Ware Bottom Church","Wilson's Wharf","New Hope Church","Dallas","Pickett's Mill","Haw's Shop","Totopotomoy Creek","Old Church","Piedmont","Old River Lake","Marietta","Cynthiana","Trevilian Station","Lynchburg","Jerusalem Plank Road","Kolb's Farm","Saint Mary's Church","Staunton River Bridge","Sappony Church","Ream's Station","Tupelo","Cool Spring","Rutherford's Farm","Deep Bottom","Folck's Mill","Utoy Creek","Moorefield","Guard Hill","Globe Tavern|weldon railroad","Lovejoy's Station","Summit Point","Smithfield Crossing","Berryville","Fort Davidson|pilot knob","Chaffin's Farm|new market heights","Peebles' Farm","Saltville","Darbytown Road","Tom's Brook","Glasgow","Little Blue River","Byram's Ford","Marais des Cygnes","Mine Creek","Marmiton River","Decatur","Boydton Plank Road","Johnsonville","Bull's Gap","Griswoldville","Columbia","Buck Head Creek","Honey Hill","Waynesboro","Marion","Rivers' Bridge","Wilmington","Natural Bridge","Wyse Fork","Monroe's Cross Roads","Averasborough|averasboro","Spanish Fort","Lewis's Farm","White Oak Road","Dinwiddie Court House","Selma","Sutherland's Station","Namozine Church","Amelia Springs","Rice's Station","High Bridge","Cumberland Church","Appomattox Station","Fort Blakeley","Gloucester Point","Fairfax Court House","Arlington Mills","Pig Point","Cole Camp","Mathias Point","Corrick's Ford","Scary Creek","Mesilla","Lewinsville","Canada Alamosa","Cockle Creek","Head of Passes","Port Royal","Blackwater Creek","Sacramento","Elizabeth City","Stanwix Station","Peralta","Picacho Pass","Whitney's Lane","Tucson","Lewisburg","Pocotaligo","Good's Farm","Nueces","Compton's Ferry","Britton's Lane","Charleston","Crampton's Gap","Raid on Chambersburg|chambersburg","Island Mound","Unison","Van Buren","Yazoo Pass Expedition|yazoo pass","Portland Harbor","Sporting Hill","Carlisle","Hunterstown","Fairfield","Tebbs Bend","Monterey Pass","Funkstown","Wytheville Raid|wytheville","White Sulphur Springs","Bayou Meto|reed's bridge","Cherokee Station","James City","Brown's Ferry","Bayou Bourbeux","Rogersville","Laredo","Salyersville","Calcasieu Pass","Meadow Bridge","Camden Point","Brown's Mill","Fort Smith","Gainesville","Sulphur Creek Trestle","Marianna","Sedalia","St. Albans Raid|st albans","Ladiga","Morristown","Anthony's Hill","Trent's Reach","Broxton Bridge","Aiken","Fort Myers","Morrisville","West Point","Columbus|girard","Munford","Anderson"]},
nope:{"bunker hill":"Revolutionary War (1775).","alamo":"Texas Revolution (1836)."}},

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

{id:"henry",q:"Name a queen consort or empress consort from any country",t:{
 10:["Marie Antoinette|antoinette","Anne Boleyn|boleyn","Nefertiti"],
 25:["Catherine of Aragon|katherine of aragon|aragon","Empress Joséphine|josephine|josephine de beauharnais","Eleanor of Aquitaine|aquitaine","Queen Camilla|camilla|camilla parker bowles","Jane Seymour|seymour","Elizabeth Bowes-Lyon|queen mother|elizabeth the queen mother|bowes lyon"],
 50:["Nefertari","Theodora","Livia|livia drusilla","Mumtaz Mahal|mumtaz","Alexandra Feodorovna|alexandra|tsarina alexandra","Empress Elisabeth of Austria|sisi|elisabeth of austria","Catherine de' Medici|catherine de medici","Anne of Cleves|cleves","Catherine Parr|katherine parr|parr","Catherine Howard|katherine howard|howard","Queen Rania|rania","Isabella I of Castile|isabella of castile|isabella","Catherine the Great|catherine ii","Mary of Teck|teck","Charlotte of Mecklenburg-Strelitz|queen charlotte|charlotte","Elizabeth of York","Elizabeth Woodville|woodville","Margaret of Anjou"],
 75:["Marie Louise|marie louise of austria","Agrippina the Younger|agrippina","Messalina","Empress Michiko|michiko","Queen Noor|noor","Queen Letizia|letizia","Queen Máxima|maxima","Farah Pahlavi|farah|farah diba","Empress Eugénie|eugenie","Jezebel","Esther|queen esther","Tiye","Ankhesenamun","Olympias","Roxana|roxane","Poppaea Sabina|poppaea","Empress Myeongseong|queen min|myeongseong","Wu Zetian|empress wu","Nur Jahan","Mariam-uz-Zamani|jodha bai|jodha","Isabella of France|she wolf of france","Eleanor of Castile","Catherine of Valois","Anne Neville","Philippa of Hainault","Matilda of Flanders","Alexandra of Denmark","Catherine of Braganza|braganza","Henrietta Maria","Caroline of Brunswick","Emma of Normandy|emma","Anne of Denmark","Mary of Modena|modena"],
 100:["Empress Masako|masako","Queen Silvia|silvia","Queen Mathilde|mathilde","Soraya Esfandiary|soraya","Empress Shōken|shoken","Queen Kapiolani|kapiolani","Emma of Hawaii","Empress Matilda","Eleanor of Provence","Isabella of Angoulême|isabella of angouleme","Berengaria of Navarre|berengaria","Matilda of Scotland|edith of scotland","Adeliza of Louvain|adeliza","Matilda of Boulogne","Anne of Bohemia","Isabella of Valois","Joan of Navarre","Caroline of Ansbach","Adelaide of Saxe-Meiningen|queen adelaide|adelaide","Edith of Wessex","Margaret of France","Ælfthryth|aelfthryth|elfrida"]},
nope:{"cleopatra":"She ruled Egypt in her own right.","elizabeth i":"A queen regnant, ruling in her own right.","victoria":"A queen regnant, ruling in her own right.","mary i":"A queen regnant, ruling in her own right.","elizabeth ii":"A queen regnant, ruling in her own right.","diana":"Never queen; she and Charles divorced in 1996.","princess diana":"Never queen; she and Charles divorced in 1996.","prince philip":"A prince consort, not a queen.","prince albert":"A prince consort, not a queen.","wallis simpson":"Edward VIII abdicated to marry her; she was never queen.","cixi":"A concubine and later regent, never empress consort.","helen of troy":"Legendary.","queen of sheba":"Legendary, and said to rule in her own right.","kate middleton":"Princess of Wales, not (yet) queen.","mary boleyn":"Henry VIII's mistress, never his wife."}},

{id:"decl",q:"Name a signer of the Declaration of Independence",t:{
 10:["John Hancock|hancock","Benjamin Franklin|franklin|ben franklin","Thomas Jefferson|jefferson"],
 25:["John Adams|adams","Samuel Adams|sam adams"],
 50:["Benjamin Rush|rush","Roger Sherman|sherman","Robert Morris","Richard Henry Lee","Elbridge Gerry|gerry"],
 75:["Charles Carroll|carroll|charles carroll of carrollton","John Witherspoon|witherspoon","Caesar Rodney|rodney","Button Gwinnett|gwinnett","George Wythe|wythe","James Wilson"],
 100:["Stephen Hopkins","Francis Hopkinson|hopkinson","Josiah Bartlett|bartlett","Lyman Hall","Thomas McKean|mckean","Edward Rutledge|rutledge","Thomas Nelson Jr.|thomas nelson","Benjamin Harrison V|benjamin harrison","Carter Braxton|braxton","John Hart","Richard Stockton|stockton","George Read","Arthur Middleton|middleton","William Floyd|floyd","Philip Livingston|livingston","Lewis Morris","Robert Treat Paine|paine","William Ellery|ellery","Oliver Wolcott|wolcott","Samuel Chase","William Paca|paca","George Clymer|clymer","John Morton","James Smith","George Taylor","George Ross","Matthew Thornton|thornton","William Whipple|whipple","Samuel Huntington|huntington","William Williams","Thomas Heyward Jr.|thomas heyward","Thomas Lynch Jr.|thomas lynch","Abraham Clark","Francis Lewis","Thomas Stone","Joseph Hewes|hewes","William Hooper|hooper","John Penn","Francis Lightfoot Lee","George Walton"]},
nope:{"george washington":"Didn't sign: he was commanding the army in New York.","washington":"Didn't sign: he was commanding the army in New York.","alexander hamilton":"Not a signer.","hamilton":"Not a signer.","james madison":"Not a signer.","patrick henry":"Not a signer."}},

{id:"classical",q:"Name an empire of classical antiquity (about 800 BCE to 500 CE)",t:{
 10:["Roman|rome"],
 25:["Persian|persia|achaemenid","Macedonian|alexanders|alexander the great","Han|han dynasty","Carthaginian|carthage"],
 50:["Maurya|mauryan","Qin","Parthian|parthia","Neo-Assyrian|assyrian|assyria","Neo-Babylonian|babylonian|babylon|chaldean","Seleucid","Ptolemaic|ptolemaic egypt","Sasanian|sassanid|sasanid","Byzantine|eastern roman","Gupta","Western Roman"],
 75:["Kushan","Aksumite|aksum|axum","Median|medes|media","Kush|kushite|meroe","Athenian|delian league","Hunnic|huns|attila","Xiongnu","Satavahana","Lydian|lydia","Urartu","Greco-Bactrian|bactrian|bactria","Teotihuacan","Palmyrene|palmyra"],
 100:["Indo-Greek","Indo-Scythian","Pontus|pontic","Armenian|tigranes","Nabataean|nabataea|nabatean","Funan","Shunga","Rouran","Xianbei","Hephthalite|hephthalites|white huns","Gallic","Sabaean|saba"]},
nope:{"mongol":"Founded in 1206.","ottoman":"Founded around 1299.","holy roman":"Founded in 800 (or 962).","carolingian":"Founded in 800.","aztec":"15th century.","inca":"15th century.","akkadian":"Bronze Age; try the Bronze Age prompt.","hittite":"Bronze Age; try the Bronze Age prompt.","egyptian":"Its great empire was in the Bronze Age; the Ptolemaic kingdom counts.","egypt":"Its great empire was in the Bronze Age; the Ptolemaic kingdom counts.","mali":"13th century onward.","tang":"Founded in 618.","umayyad":"Founded in 661.","abbasid":"Founded in 750."}},

{id:"explore",q:"Name a European explorer who reached the Americas before 1600",t:{
 10:["Christopher Columbus|columbus"],
 25:["Amerigo Vespucci|vespucci|amerigo","Leif Erikson|leif ericson|leif eriksson|leif","Ferdinand Magellan|magellan","Hernán Cortés|cortes|cortez","Francisco Pizarro|pizarro","Juan Ponce de León|ponce de leon"],
 50:["John Cabot|cabot|giovanni caboto","Hernando de Soto|de soto","Vasco Núñez de Balboa|balboa","Francisco Vázquez de Coronado|coronado","Jacques Cartier|cartier","Giovanni da Verrazzano|verrazzano|verrazano","Francis Drake|drake","Walter Raleigh|raleigh"],
 75:["Álvar Núñez Cabeza de Vaca|cabeza de vaca","Pedro Álvares Cabral|cabral","Francisco de Orellana|orellana","Sebastian Cabot","Pánfilo de Narváez|narvaez","Pedro de Valdivia|valdivia"],
 100:["Juan Rodríguez Cabrillo|cabrillo","Martin Frobisher|frobisher","Estevanico|esteban|estebanico","Juan de Grijalva|grijalva","Alonso de Ojeda|ojeda","Bjarni Herjólfsson|bjarni","Thorfinn Karlsefni|karlsefni","Vicente Yáñez Pinzón|pinzon","Diego de Almagro|almagro","Gaspar Corte-Real|corte real","Humphrey Gilbert","Tristán de Luna|de luna","Pedro Menéndez de Avilés|menendez","Juan de Oñate|onate"]},
nope:{"henry hudson":"First American voyage was 1609.","hudson":"First American voyage was 1609.","samuel de champlain":"First crossing was 1603.","champlain":"First crossing was 1603.","vasco da gama":"Sailed to India, not the Americas.","marco polo":"Went east to China.","lewis and clark":"1804, and they started in America."}},

{id:"ship",q:"Name a famous ship from before 1906",t:{
 10:["Mayflower","Santa María|santa maria"],
 25:["USS Constitution|old ironsides|constitution","Niña|nina","Pinta","HMS Victory|victory","USS Monitor|monitor"],
 50:["HMS Beagle|beagle","HMS Bounty|bounty","La Amistad|amistad","USS Maine|maine","CSS Virginia|merrimack|merrimac|virginia","Golden Hind|golden hinde","Mary Rose","Cutty Sark","HMS Endeavour|endeavour|endeavor","Mary Celeste"],
 75:["Vasa|wasa","H. L. Hunley|hunley|hl hunley","Battleship Potemkin|potemkin","Victoria|nao victoria","Half Moon|halve maen","Essex|whaleship essex","HMS Erebus|erebus","HMS Terror|terror","Clotilda","SS Great Eastern|great eastern","Queen Anne's Revenge|queen annes revenge","Whydah|whydah gally","CSS Alabama|alabama","HMS Resolution|resolution","Clermont|north river steamboat","SS Great Britain|great britain","Sultana","Mikasa","USS Olympia|olympia","HMS Warrior|warrior","Fram","Batavia"],
 100:["Turtle","HMS Challenger|challenger","USS Kearsarge|kearsarge","SS Savannah|savannah","SS Great Western|great western","Flying Cloud","Thermopylae","Royal George","Bucentaur|bucintoro","HMS Bellerophon|bellerophon","Santísima Trinidad|santisima trinidad","L'Orient|lorient|orient","USS Oregon|oregon","Henry Grace à Dieu|great harry|henry grace a dieu","Revenge","Ark Royal","Aurora","Grace Dieu","USS Housatonic|housatonic","Nemesis"]},
nope:{"titanic":"Launched in 1911.","lusitania":"Launched in 1906, just too late.","hms dreadnought":"Launched in February 1906.","dreadnought":"Launched in February 1906.","bismarck":"World War II.","uss arizona":"Launched in 1915.","arizona":"Launched in 1915.","endurance":"Launched in 1912.","kon tiki":"1947.","black pearl":"Fictional.","pequod":"Fictional.","nautilus":"Fictional (or the 1954 submarine).","argo":"Mythical.","noahs ark":"Biblical.","ark":"Biblical."}},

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

{id:"axisship",q:"Name a warship that served in World War I or II, on any side",t:{
 10:["Bismarck","USS Arizona|arizona"],
 25:["Yamato","USS Missouri|missouri|mighty mo","Tirpitz","USS Enterprise|enterprise|big e","HMS Hood|hood"],
 50:["Admiral Graf Spee|graf spee","Musashi","Scharnhorst","Prinz Eugen","Akagi","USS Indianapolis|indianapolis","HMS Dreadnought|dreadnought","SMS Emden|emden","USS Yorktown|yorktown","USS Lexington|lexington","HMS Prince of Wales|prince of wales","HMS Ark Royal|ark royal","USS Iowa|iowa","HMS Repulse|repulse"],
 75:["Gneisenau","Kaga","Hiryu","Soryu","Shokaku","Zuikaku","Nagato","Shinano","Admiral Scheer|scheer","Admiral Hipper|hipper","Roma","U-47|u 47","U-505|u 505","Kongo","Blücher|blucher","USS Hornet|hornet","USS Johnston|johnston","USS Franklin|franklin","USS Wasp|wasp","USS Saratoga|saratoga","USS Houston|houston","USS Juneau|juneau","USS Laffey|laffey","HMS Warspite|warspite","HMS Rodney|rodney","HMS King George V|king george v","HMS Glorious|glorious","HMS Royal Oak|royal oak","HMS Belfast|belfast","HMS Invincible|invincible","HMS Queen Mary|queen mary","SMS Goeben|goeben|yavuz","SMS Seydlitz|seydlitz","U-20|u 20","PT-109|pt 109","USS Nevada|nevada","USS Texas|texas"],
 100:["Lützow|lutzow|deutschland","Vittorio Veneto","Littorio","Mutsu","Fuso","Yamashiro","Haruna","Kirishima","Hiei","Mikuma","Mogami","Atago","Takao","Chokai","Zara","Pola","Fiume","Giulio Cesare","Conte di Cavour","Shoho","Taiho","Chitose","Chiyoda","Zuiho","Ise","Hyuga","Haguro","Myoko","Ashigara","Nachi","Kumano","Suzuya","Tone","Chikuma","Yukikaze","Unryu","Junyo","Hiyo","Ryujo","Karlsruhe","Königsberg|konigsberg","Köln|koln","Nürnberg|nurnberg","Leipzig","Schleswig-Holstein|schleswig holstein","SMS Dresden|dresden","U-9|u 9","Aurora","Richelieu","Jean Bart","Dunkerque","Bretagne","USS West Virginia|west virginia","USS Oklahoma|oklahoma","USS Bunker Hill|bunker hill","HMAS Sydney|sydney","Marat","Kirov","ORP Orzeł|orzel","ORP Błyskawica|blyskawica","HMS Exeter|exeter","HMS Ajax|ajax","HMS Achilles|achilles","USS Hoel|hoel","USS Samuel B. Roberts|samuel b roberts","USS Reuben James|reuben james"]},
nope:{"titanic":"A liner that sank in 1912.","lusitania":"An ocean liner, not a warship.","wilhelm gustloff":"A transport ship, not a warship.","edmund fitzgerald":"A freighter that sank in 1975.","uss constitution":"Launched in 1797; no wartime service in either world war.","hms victory":"Launched in 1765; a museum ship by the world wars."}},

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

{id:"africaexp",q:"Name an explorer of Africa before 1900",t:{
 10:["David Livingstone|livingstone","Henry Morton Stanley|stanley"],
 25:["Mungo Park","Richard Francis Burton|richard burton|burton","John Hanning Speke|speke"],
 50:["Vasco da Gama|da gama","Bartolomeu Dias|dias|diaz|bartholomew diaz","Ibn Battuta|battuta","Samuel Baker","James Bruce","Pierre Savorgnan de Brazza|de brazza|brazza","Mary Kingsley|kingsley","Heinrich Barth|barth","René Caillié|caillie","Hanno the Navigator|hanno"],
 75:["Florence Baker","Verney Lovett Cameron|cameron","Hugh Clapperton|clapperton","Richard Lander|lander","Alexander Gordon Laing|laing","James Augustus Grant|james grant","Joseph Thomson","Gustav Nachtigal|nachtigal","Georg Schweinfurth|schweinfurth","Diogo Cão|diogo cao","Leo Africanus|africanus","Samuel Teleki|teleki","Alexandrine Tinné|tinne","Gerhard Rohlfs|rohlfs","Paul Du Chaillu|du chaillu","Pedro Páez|pedro paez","Zheng He"],
 100:["Dixon Denham|denham","Walter Oudney|oudney","John Kirk","Hermenegildo Capelo|capelo","Roberto Ivens|ivens","Alexandre de Serpa Pinto|serpa pinto","Johann Ludwig Krapf|krapf","Johannes Rebmann|rebmann","Emin Pasha","Gil Eanes|eanes","Nuno Tristão|nuno tristao","Alvise Cadamosto|cadamosto","Jerónimo Lobo|jeronimo lobo","Francisco de Lacerda|lacerda","Wilhelm Junker|junker","Oskar Lenz","Eduard Vogel","Hermann von Wissmann|wissmann","Pêro da Covilhã|pero da covilha|covilha"]},
nope:{"christopher columbus":"Sailed west to the Americas.","columbus":"Sailed west to the Americas.","marco polo":"Travelled overland to Asia.","henry the navigator":"Sponsored African voyages, but never sailed them himself.","roald amundsen":"A polar explorer.","cecil rhodes":"A colonial businessman and politician, not an explorer.","ernest hemingway":"A writer on safari, in the 20th century."}},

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
nope:{"napoleon":"Emperor of the French, not Holy Roman Emperor.","augustus":"A Roman emperor, centuries earlier.","constantine":"A Roman emperor, centuries earlier.","kaiser wilhelm":"German Emperor, after the Holy Roman Empire ended in 1806.","wilhelm ii":"German Emperor, after the Holy Roman Empire ended in 1806."}},

{id:"romanext",since:"2026-12-10",q:"Name a modern country that was at least partly in the Roman Empire at its height (117 CE)",t:{
 10:["Italy"],
 25:["France","Spain","Greece","Egypt","Turkey","United Kingdom|uk|britain|great britain|england|wales"],
 50:["Portugal","Israel","Tunisia","Germany","Syria","Lebanon","Libya","Morocco","Algeria","Croatia","Belgium","Switzerland","Austria","Cyprus","Jordan"],
 75:["Romania","Bulgaria","Serbia","Albania","Netherlands|holland","Luxembourg","Hungary","Slovenia","Bosnia and Herzegovina|bosnia","Montenegro","North Macedonia|macedonia","Malta","Monaco","Vatican City|vatican","San Marino","Armenia","Iraq","Kosovo","Palestine"],
 100:["Andorra","Liechtenstein","Saudi Arabia"]},
nope:{"ireland":"Never conquered by Rome.","scotland":"Rome only briefly held the south; try the United Kingdom.","denmark":"Beyond the frontier.","sweden":"Beyond the frontier.","poland":"Beyond the frontier.","russia":"Beyond the frontier.","iran":"Home of Rome's rival, Parthia.","india":"A trading partner, never ruled by Rome.","czech republic":"Beyond the Danube frontier."}},

{id:"ussr",since:"2026-12-10",q:"Name a country that was once a republic of the Soviet Union",t:{
 10:["Russia","Ukraine"],
 25:["Belarus","Kazakhstan","Georgia","Lithuania"],
 50:["Latvia","Estonia","Armenia","Azerbaijan","Uzbekistan"],
 75:["Moldova","Kyrgyzstan|kyrgyz republic","Tajikistan","Turkmenistan"]},
nope:{"poland":"A Warsaw Pact ally, never a Soviet republic.","east germany":"A Warsaw Pact ally, never a Soviet republic.","hungary":"A Warsaw Pact ally, never a Soviet republic.","czechoslovakia":"A Warsaw Pact ally, never a Soviet republic.","bulgaria":"A Warsaw Pact ally, never a Soviet republic.","romania":"A Warsaw Pact ally, never a Soviet republic.","mongolia":"A Soviet satellite, never a Soviet republic.","finland":"Independent from Russia in 1917.","yugoslavia":"Communist, but independent of Moscow.","cuba":"An ally, never a Soviet republic."}},

{id:"nato49",since:"2026-12-10",q:"Name a founding member of NATO (1949)",t:{
 10:["United States|usa|us|america","United Kingdom|uk|britain|great britain|england"],
 25:["France","Canada","Italy"],
 50:["Netherlands|holland","Belgium","Norway","Denmark"],
 75:["Luxembourg","Portugal","Iceland"]},
nope:{"germany":"West Germany joined in 1955.","west germany":"Joined in 1955.","greece":"Joined in 1952.","turkey":"Joined in 1952.","spain":"Joined in 1982.","poland":"Joined in 1999.","ireland":"Neutral; never a member.","sweden":"Joined in 2024.","finland":"Joined in 2023.","australia":"Never a member."}},

{id:"colonies",since:"2026-12-10",q:"Name one of the Thirteen Colonies",t:{
 10:["Virginia","Massachusetts|massachusetts bay|plymouth","New York"],
 25:["Pennsylvania","Georgia","New Jersey","Connecticut","Maryland"],
 50:["North Carolina","South Carolina","Rhode Island|providence plantations"],
 75:["Delaware","New Hampshire"]},
nope:{"maine":"Part of Massachusetts until 1820.","vermont":"Not one of the thirteen; it became a state in 1791.","florida":"Spanish, then a separate British colony.","quebec":"A British province that stayed loyal.","nova scotia":"A British colony that stayed loyal.","ohio":"Western territory, not a colony.","carolina":"Split into North and South Carolina in 1712."}},

{id:"frindep",since:"2026-12-10",q:"Name a country that won independence from French rule",t:{
 10:["Algeria","Vietnam"],
 25:["Morocco","Tunisia","Haiti","Senegal","Madagascar","Lebanon","Syria"],
 50:["Mali","Ivory Coast|cote divoire|cote d ivoire","Cameroon","Cambodia","Laos","Chad","Niger","Guinea"],
 75:["Burkina Faso|upper volta","Benin|dahomey","Togo","Mauritania","Gabon","Republic of the Congo|congo brazzaville|congo","Central African Republic|car","Djibouti"],
 100:["Comoros","Vanuatu"]},
nope:{"united states":"Independent from Britain.","canada":"Independent from Britain.","quebec":"Still part of Canada.","louisiana":"Sold by France in 1803, not independent.","democratic republic of the congo":"Independent from Belgium.","drc":"Independent from Belgium.","rwanda":"Independent from Belgium.","burundi":"Independent from Belgium.","new caledonia":"Still a French territory.","french guiana":"Still part of France."}},

{id:"spindep",since:"2026-12-10",q:"Name a country that won independence from Spanish rule",t:{
 10:["Mexico","Cuba"],
 25:["Argentina","Chile","Peru","Colombia","Venezuela","Philippines"],
 50:["Bolivia","Ecuador","Paraguay","Uruguay","Guatemala","Honduras","El Salvador","Nicaragua","Costa Rica","Dominican Republic"],
 75:["Panama","Equatorial Guinea","Netherlands|holland|dutch republic"],
 100:["Portugal","Morocco"]},
nope:{"brazil":"Independent from Portugal.","puerto rico":"Ceded to the US in 1898; still a US territory.","united states":"Independent from Britain.","haiti":"Independent from France.","jamaica":"Independent from Britain.","belize":"Independent from Britain.","guam":"Ceded to the US in 1898."}},

{id:"mongolext",since:"2026-12-10",q:"Name a modern country that was at least partly in the Mongol Empire at its height",t:{
 10:["Mongolia","China"],
 25:["Russia","Iran|persia","Kazakhstan"],
 50:["Iraq","Ukraine","Afghanistan","Uzbekistan"],
 75:["Georgia","Armenia","Azerbaijan","Turkmenistan","Kyrgyzstan","Tajikistan","Turkey"],
 100:["Pakistan","Korea|south korea|north korea","Moldova"]},
nope:{"japan":"Mongol invasions in 1274 and 1281 failed.","vietnam":"Repelled three Mongol invasions.","hungary":"Invaded in 1241, but never held.","poland":"Raided, but never held.","egypt":"The Mamluks defeated the Mongols at Ain Jalut in 1260.","india":"Mongol raids were repelled by the Delhi Sultanate.","indonesia":"A 1293 expedition to Java failed."}},

{id:"ottomanext",since:"2026-12-10",q:"Name a modern country that was at least partly in the Ottoman Empire",t:{
 10:["Turkey"],
 25:["Greece","Egypt","Iraq","Syria"],
 50:["Bulgaria","Serbia","Saudi Arabia","Israel","Lebanon","Jordan","Hungary","Romania","Bosnia and Herzegovina|bosnia","Albania"],
 75:["Libya","Tunisia","Algeria","Cyprus","North Macedonia|macedonia","Montenegro","Kosovo","Croatia","Ukraine","Moldova","Georgia","Armenia","Yemen","Palestine"],
 100:["Kuwait","Qatar","Slovakia","Sudan"]},
nope:{"austria":"Vienna was besieged in 1529 and 1683, but never taken.","morocco":"Never under Ottoman rule.","iran":"A Safavid rival, never Ottoman.","spain":"Never under Ottoman rule.","italy":"Only Otranto, briefly, in 1480–81.","russia":"A frequent enemy, never Ottoman."}},

{id:"austrohung",since:"2026-12-10",q:"Name a modern country that was at least partly in Austria-Hungary",t:{
 10:["Austria","Hungary"],
 25:["Czech Republic|czechia","Slovakia","Croatia"],
 50:["Slovenia","Bosnia and Herzegovina|bosnia","Poland","Ukraine","Romania"],
 75:["Serbia","Italy","Montenegro"]},
nope:{"germany":"A separate empire and its ally.","liechtenstein":"Tied by customs union, but never part of it.","switzerland":"Never part of it.","bulgaria":"An ally, never part of it.","turkey":"An ally (as the Ottoman Empire), never part of it.","yugoslavia":"Formed after the empire broke up."}},

{id:"axiscentral",since:"2026-12-10",q:"Name a country that fought for the Central Powers in WWI or the Axis in WWII",t:{
 10:["Germany","Japan","Italy"],
 25:["Austria-Hungary|austria","Ottoman Empire|ottomans|turkey","Hungary"],
 50:["Bulgaria","Romania"],
 75:["Finland","Thailand|siam","Slovakia","Croatia"],
 100:["Iraq","Manchukuo"]},
nope:{"vichy france":"Collaborated, but never joined the Axis.","spain":"Officially neutral.","switzerland":"Neutral.","sweden":"Neutral.","soviet union":"Allied side (after 1941).","russia":"Allied side in both wars.","greece":"Allied side.","yugoslavia":"Invaded by the Axis in 1941."}},

{id:"louisiana",since:"2026-12-10",q:"Name a U.S. state that was at least partly in the Louisiana Purchase",t:{
 10:["Louisiana"],
 25:["Missouri","Arkansas"],
 50:["Iowa","Oklahoma","Kansas","Nebraska","Minnesota"],
 75:["North Dakota","South Dakota","Montana","Wyoming","Colorado"],
 100:["New Mexico","Texas"]},
nope:{"florida":"Spanish until 1821.","california":"Mexican until 1848.","oregon":"Claimed separately, not part of the Purchase.","mississippi":"Already US territory east of the river.","illinois":"Already US territory east of the river.","idaho":"Part of the Oregon Country, not the Purchase.","utah":"Mexican until 1848."}},

{id:"pacificexp",since:"2026-12-10",q:"Name an explorer of the Pacific or Australia before 1900",t:{
 10:["James Cook|captain cook|cook","Ferdinand Magellan|magellan"],
 25:["Abel Tasman|tasman","William Bligh|bligh","Louis Antoine de Bougainville|bougainville"],
 50:["Matthew Flinders|flinders","Jean-François de La Pérouse|la perouse|laperouse","William Dampier|dampier","Willem Janszoon|janszoon|jansz","Joseph Banks|banks","Dirk Hartog|hartog","Álvaro de Mendaña|mendana","Pedro Fernandes de Queirós|queiros|quiros","Luis Váez de Torres|torres","Jacob Roggeveen|roggeveen"],
 75:["Samuel Wallis|wallis","Philip Carteret|carteret","Jules Dumont d'Urville|dumont d urville|d urville","George Vancouver|vancouver","Charles Sturt|sturt","Burke and Wills|robert o hara burke|burke|wills","Ludwig Leichhardt|leichhardt","John McDouall Stuart|mcdouall stuart","Edward John Eyre|eyre","Antoine Bruni d'Entrecasteaux|d entrecasteaux|entrecasteaux","Otto von Kotzebue|kotzebue","Adam Johann von Krusenstern|krusenstern","Nicolas Baudin|baudin","George Bass","Kupe","Tupaia"],
 100:["Alessandro Malaspina|malaspina","Jacob Le Maire|le maire","Willem Schouten|schouten","John Byron","Pieter Nuyts|nuyts","Willem de Vlamingh|de vlamingh|vlamingh","Ruy López de Villalobos|villalobos","Álvaro de Saavedra|saavedra","Jorge de Menezes|menezes","Gregory Blaxland|blaxland","William Lawson","William Wentworth|wentworth","John Oxley|oxley","Hamilton Hume|hume","William Hovell|hovell","Thomas Mitchell","Ernest Giles|giles","Peter Warburton|warburton","John Forrest","Paweł Strzelecki|strzelecki|pawel strzelecki","Charles Wilkes|wilkes","Juan Fernández|juan fernandez","Louis de Freycinet|freycinet","Louis Isidore Duperrey|duperrey"]},
nope:{"christopher columbus":"Never reached the Pacific.","columbus":"Never reached the Pacific.","vasco da gama":"Sailed to India around Africa.","thor heyerdahl":"His Kon-Tiki voyage was in 1947.","marco polo":"Travelled overland to Asia.","charles darwin":"A naturalist aboard the Beagle, not the expedition's leader.","captain hook":"Fictional."}},

{id:"renemp",since:"2026-12-10",q:"Name an empire that existed during the 14th to 17th centuries",t:{
 10:["Ottoman|ottomans","Spanish|spain"],
 25:["Mughal|mughals","Ming|ming dynasty","Aztec|aztecs|mexica","Inca|incas|incan","Portuguese|portugal","Holy Roman"],
 50:["Safavid|persian|persia","Mali","Songhai","Russian|tsardom of russia|muscovy|russia","Dutch|dutch republic|netherlands","British|english|england","French|france","Qing|manchu","Timurid","Byzantine|eastern roman","Yuan"],
 75:["Golden Horde","Swedish|sweden","Vijayanagara","Kingdom of Benin|benin","Ethiopian|ethiopia|abyssinia","Polish-Lithuanian Commonwealth|polish lithuanian|commonwealth","Delhi Sultanate|delhi","Mamluk|mamluks","Majapahit","Khmer"],
 100:["Kanem-Bornu|bornu","Ayutthaya|siam","Denmark-Norway|danish|denmark norway","Mutapa|monomotapa","Oyo","Ajuran","Crimean Khanate|crimean","Kazan Khanate|kazan","Chagatai Khanate|chagatai","Ilkhanate","Bahmani Sultanate|bahmani","Aq Qoyunlu","Qara Qoyunlu|kara koyunlu","Aceh Sultanate|aceh","Malacca Sultanate|malacca","Bruneian Empire|brunei","Ternate","Toungoo|taungoo","Mataram","Adal","Kalmar Union"]},
nope:{"roman":"The Western Empire fell in 476; try the Byzantine Empire.","mongol":"The united Mongol Empire had split apart by about 1300; try the Golden Horde or the Yuan.","german":"The German Empire began in 1871.","japanese":"The Empire of Japan began in 1868.","austrian":"The Austrian Empire began in 1804; try the Holy Roman Empire.","austro hungarian":"Formed in 1867.","napoleonic":"Began in 1804.","achaemenid":"Ended in 330 BCE.","carolingian":"Broke apart in the 9th century.","zulu":"Rose in the 19th century."}},

{id:"colonial",since:"2026-12-10",q:"Name a country that built an overseas colonial empire",t:{
 10:["United Kingdom|uk|britain|great britain|england","France","Spain"],
 25:["Portugal","Netherlands|holland|dutch","Belgium"],
 50:["Germany","Italy","Japan","Denmark|denmark norway","United States|usa|us|america","Russia|russian america"],
 75:["Sweden","Oman|omani empire"],
 100:["Austria|austria hungary"]},
nope:{"china":"Expanded over land, but held no overseas colonies.","switzerland":"Never had colonies.","canada":"A former colony itself.","australia":"A former colony itself.","india":"A former colony itself.","ottoman":"A land empire rather than an overseas colonial one.","mongolia":"A land empire, not an overseas one."}},

{id:"warindep",since:"2026-12-10",q:"Name a country that fought a war of independence since 1700",t:{
 10:["United States|usa|us|america"],
 25:["Mexico","Haiti","Algeria","Vietnam","Ireland","Greece","Israel"],
 50:["Argentina","Chile","Peru","Colombia","Venezuela","Bolivia","Ecuador","Cuba","Indonesia","Bangladesh","Croatia","Brazil","Turkey","Philippines"],
 75:["Angola","Mozambique","Guinea-Bissau|guinea bissau","Eritrea","Slovenia","Bosnia and Herzegovina|bosnia","Estonia","Latvia","Lithuania","Serbia","Belgium","Zimbabwe","Namibia","South Sudan","East Timor|timor leste","Kosovo","Uruguay","Dominican Republic","Romania","Cyprus"]},
nope:{"india":"Won independence mainly through a non-violent movement.","canada":"Gained independence gradually and peacefully.","australia":"Gained independence gradually and peacefully.","new zealand":"Gained independence gradually and peacefully.","scotland":"Its wars of independence were in the 1300s, and it remains in the UK.","netherlands":"Its Eighty Years' War ended in 1648.","switzerland":"Independent long before 1700.","texas":"Won independence from Mexico in 1836, but joined the US in 1845.","confederacy":"Lost the war, so never became an independent country.","ukraine":"Its 1917–21 war for independence failed; it became independent peacefully in 1991."}},

{id:"breakaway",since:"2026-12-10",q:"Name a country that broke away from a larger country (not a colonial empire) since 1900",t:{
 10:["Ukraine","Czech Republic|czechia","Slovakia","Croatia"],
 25:["Slovenia","Bosnia and Herzegovina|bosnia","Bangladesh","Estonia","Latvia","Lithuania","Belarus","South Sudan","Montenegro","Kosovo"],
 50:["Kazakhstan","Georgia","Armenia","Azerbaijan","Moldova","Uzbekistan","Kyrgyzstan","Tajikistan","Turkmenistan","North Macedonia|macedonia","Eritrea","Panama","Singapore","Finland","Norway"],
 75:["Ireland","Iceland","East Timor|timor leste","Mongolia","Austria","Hungary","Poland","Serbia","Albania"],
 100:["Syria","Senegal","Gambia"]},
nope:{"russia":"The core of the USSR and its main successor, not a breakaway.","india":"Independence from a colonial empire.","pakistan":"Independence from a colonial empire.","algeria":"Independence from a colonial empire.","scotland":"Still part of the UK.","catalonia":"Still part of Spain.","quebec":"Still part of Canada.","taiwan":"Its status is disputed.","germany":"Reunified in 1990 rather than splitting off.","yemen":"Formed by a merger in 1990."}},

{id:"korea",since:"2026-12-10",q:"Name a country that sent combat forces to the Korean War",t:{
 10:["United States|usa|us|america","South Korea","North Korea","China"],
 25:["United Kingdom|uk|britain|great britain|england","Canada","Australia","Turkey"],
 50:["France","Philippines","Thailand","New Zealand","Greece"],
 75:["Ethiopia","Colombia","Belgium","South Africa","Netherlands|holland","Soviet Union|ussr|russia"],
 100:["Luxembourg"]},
nope:{"japan":"Served mainly as a base, not a combatant.","india":"Sent a medical unit, not combat forces.","sweden":"Sent a field hospital, not combat forces.","denmark":"Sent a hospital ship, not combat forces.","norway":"Sent a mobile surgical hospital, not combat forces.","italy":"Sent a hospital, not combat forces.","west germany":"Sent a hospital only after the fighting.","vietnam":"Not involved."}},

{id:"vietnam",since:"2026-12-10",q:"Name a country that took part in the Vietnam War",t:{
 10:["United States|usa|us|america","North Vietnam|vietnam","South Vietnam"],
 25:["Australia","South Korea","Laos","Cambodia"],
 50:["New Zealand","Thailand","China","Philippines"],
 75:["Soviet Union|ussr|russia"],
 100:["North Korea","Taiwan|republic of china"]},
nope:{"france":"Fought the earlier First Indochina War (1946–54).","canada":"Officially neutral, though many Canadians volunteered.","united kingdom":"Stayed out of the war.","japan":"Not a combatant.","india":"Chaired the truce commission; not a combatant.","korea":"North and South Korea both took part; name one."}},

{id:"native",since:"2026-12-10",q:"Name a Native American nation of what is now the U.S. or Canada",t:{
 10:["Cherokee","Navajo|dine","Sioux|lakota|dakota|nakota","Apache"],
 25:["Comanche","Iroquois|haudenosaunee","Cheyenne","Seminole","Shawnee","Mohawk","Hopi","Creek|muscogee"],
 50:["Pueblo","Choctaw","Chickasaw","Blackfoot|blackfeet","Crow","Nez Perce","Ojibwe|chippewa|ojibwa|anishinaabe","Arapaho","Pawnee","Wampanoag","Powhatan","Seneca","Oneida","Mohican|mahican","Cree","Inuit","Shoshone","Ute"],
 75:["Lenape|delaware","Aleut|unangan","Kiowa","Osage","Paiute","Zuni","Algonquin","Huron|wyandot|wendat","Miami","Potawatomi","Sauk|sac","Narragansett","Pequot","Onondaga","Cayuga","Tuscarora"],
 100:["Menominee","Ho-Chunk|winnebago","Meskwaki|fox","Kickapoo","Massachusett","Abenaki","Mi'kmaq|mikmaq|micmac","Penobscot","Passamaquoddy","Catawba","Yamasee","Natchez","Caddo","Wichita","Tonkawa","Karankawa","Tohono O'odham|papago","Akimel O'odham|pima","Yaqui","Mojave|mohave","Havasupai","Hualapai","Yavapai","Modoc","Klamath","Yurok","Hupa","Pomo","Miwok","Chumash","Tongva","Ohlone","Washoe","Bannock","Salish|flathead","Kootenai","Coeur d'Alene","Spokane","Yakama","Umatilla","Chinook","Makah","Tlingit","Haida","Tsimshian","Kwakwaka'wakw|kwakiutl","Nuu-chah-nulth|nootka","Mandan","Hidatsa","Arikara","Assiniboine","Omaha","Ponca","Otoe|oto","Missouria","Ioway","Quapaw","Timucua","Calusa","Apalachee","Lumbee","Shinnecock","Montaukett|montauk"]},
nope:{"aztec":"Mesoamerican, in what is now Mexico.","maya":"Mesoamerican, in Mexico and Central America.","mayan":"Mesoamerican, in Mexico and Central America.","inca":"South American.","olmec":"Mesoamerican.","toltec":"Mesoamerican.","taino":"Caribbean."}},

{id:"islamic",since:"2026-12-10",q:"Name a modern country with land once ruled by a Muslim empire or caliphate",t:{
 10:["Saudi Arabia","Turkey","Iran|persia","Iraq","Egypt","Spain"],
 25:["Syria","Morocco","Pakistan","India","Afghanistan","Algeria","Tunisia","Israel","Jordan","Portugal"],
 50:["Libya","Lebanon","Yemen","Bangladesh","Uzbekistan","Greece","Bulgaria","Bosnia and Herzegovina|bosnia","Albania","Hungary","Italy|sicily","Cyprus","Oman","Kuwait","Palestine","Turkmenistan","Tajikistan","Azerbaijan","Serbia"],
 75:["France","Malta","Armenia","Georgia","North Macedonia|macedonia","Kosovo","Montenegro","Croatia","Romania","Ukraine","Sudan","Mali","Niger","Nigeria","Mauritania","Kazakhstan","Kyrgyzstan","United Arab Emirates|uae","Qatar","Bahrain"],
 100:["Brunei","Malaysia","Chad","Tanzania|zanzibar","Kenya","Somalia","Russia","Slovakia","Moldova"]},
nope:{"china":"Never under a Muslim empire.","japan":"Never under a Muslim empire.","united kingdom":"Never under a Muslim empire.","england":"Never under a Muslim empire.","germany":"Never under a Muslim empire.","austria":"Vienna held out in 1529 and 1683.","poland":"Never under a Muslim empire."}},

{id:"chinaemp",since:"2026-12-10",q:"Name a modern country with land once ruled by a Chinese imperial dynasty",t:{
 10:["China"],
 25:["Taiwan","Mongolia","Vietnam"],
 50:["Korea|north korea|south korea","Russia"],
 75:["Kazakhstan","Kyrgyzstan","Tajikistan","Myanmar|burma"],
 100:["Uzbekistan","Afghanistan"]},
nope:{"japan":"Never ruled by China; the Yuan invasions failed.","india":"Never ruled by China.","nepal":"Sent tribute to the Qing, but was never ruled.","thailand":"A tributary, never ruled.","laos":"A tributary, never ruled.","hong kong":"Part of China today, not a separate country.","macau":"Part of China today, not a separate country.","tibet":"Part of China today, not a separate country."}},

{id:"romancity",since:"2026-12-10",q:"Name a city of the Roman Empire (ancient or modern name)",t:{
 10:["Rome","Pompeii","Constantinople|byzantium|istanbul","London|londinium"],
 25:["Alexandria","Carthage","Paris|lutetia","Athens","Jerusalem|aelia capitolina","Antioch","Herculaneum","Ostia","Milan|mediolanum","Naples|neapolis","Ravenna"],
 50:["Ephesus","Corinth","Thessaloniki|thessalonica","Trier|augusta treverorum","Cologne|colonia agrippina|koln","Vienna|vindobona","Budapest|aquincum","Lyon|lugdunum","Marseille|massilia","Barcelona|barcino","York|eboracum","Bath|aquae sulis","Leptis Magna","Damascus","Caesarea|caesarea maritima","Palmyra","Verona","Florence|florentia","Turin|augusta taurinorum","Bologna|bononia","Mérida|merida|emerita augusta","Córdoba|cordoba|corduba","Seville|hispalis","Cádiz|cadiz|gades","Lisbon|olisipo","Nîmes|nimes|nemausus","Arles|arelate","Colchester|camulodunum","Tarragona|tarraco","Split|spalatum","Syracuse","Petra"],
 75:["Chester|deva","Gloucester|glevum","Lincoln|lindum","St Albans|verulamium","Narbonne|narbo","Bordeaux|burdigala","Toulouse|tolosa","Mainz|mogontiacum","Strasbourg|argentoratum","Belgrade|singidunum","Sofia|serdica","Beirut|berytus","Tyre","Sidon","Baalbek|heliopolis","Pergamon|pergamum","Izmir|smyrna","Ankara|ancyra","Tarsus","Palermo|panormus","Genoa|genua","Pisa|pisae","Rimini|ariminum","Padua|patavium","Aquileia","Capua","Brindisi|brundisium"],
 100:["Timgad|thamugadi","Volubilis","Sabratha","Jerash|gerasa","Ljubljana|emona","Xanten","Regensburg|castra regina","Augsburg|augusta vindelicorum","Bonn|bonna","Geneva|genava","Aosta|augusta praetoria","Trieste|tergeste","Brescia|brixia","Como|comum","Tivoli|tibur","Messina","Pula|pola","Salona","Nicaea|iznik","Nicomedia|izmit","Tangier|tingis","Dura-Europos|dura europos","Apamea","Cyrene","Utica","Hippo Regius|hippo","Silchester|calleva atrebatum","Exeter|isca dumnoniorum","Caerleon|isca augusta"]},
nope:{"venice":"Founded after the Western Empire fell.","moscow":"Never Roman.","berlin":"Never Roman.","madrid":"Founded in the 9th century.","baghdad":"Founded in 762.","cairo":"Founded in 969.","edinburgh":"Beyond the frontier.","dublin":"Never Roman.","amsterdam":"A medieval town.","troy":"A Bronze Age city long before Rome."}},

{id:"phoenicia",since:"2026-12-10",q:"Name a modern country with land once controlled by the Phoenicians or Carthage",t:{
 10:["Lebanon","Tunisia"],
 25:["Spain","Italy|sicily|sardinia","Cyprus"],
 50:["Syria","Libya","Algeria","Malta","Morocco"],
 75:["Israel","Portugal"]},
nope:{"greece":"Traded with the Phoenicians, but was never theirs.","egypt":"A trading partner, never controlled by them.","united kingdom":"The Cornish tin trade is legend, not Phoenician control.","france":"Massalia was a rival Greek colony.","turkey":"Mostly Greek and Anatolian, not Phoenician.","iraq":"Mesopotamian, not Phoenician."}},

{id:"venice",since:"2026-12-10",q:"Name a modern country with land once ruled by Venice or Genoa",t:{
 10:["Italy","Croatia"],
 25:["Greece","Cyprus"],
 50:["Slovenia","Montenegro","France|corsica","Turkey"],
 75:["Albania","Ukraine|crimea","Monaco"],
 100:["Lebanon","Tunisia"]},
nope:{"spain":"A trading partner, never ruled by either republic.","egypt":"A trading partner, never ruled.","bosnia and herzegovina":"Inland, beyond Venetian Dalmatia.","austria":"Took over Venice in 1797, not the other way round.","malta":"Ruled by the Knights of St John, not Venice or Genoa."}},

{id:"sweden",since:"2026-12-10",q:"Name a modern country with land once ruled by the Swedish Empire (1611–1721)",t:{
 10:["Sweden","Finland"],
 25:["Estonia","Latvia|livonia","Germany|swedish pomerania"],
 50:["Russia|ingria","Poland","Norway"],
 75:["United States|usa|us|america|new sweden|delaware"],
 100:["Ghana|swedish gold coast"]},
nope:{"denmark":"A great rival: Sweden took Scania from it, but held no land still Danish today.","lithuania":"Occupied in wartime, but not ruled.","ukraine":"Charles XII campaigned there in 1708–09 but held no land.","iceland":"Danish, never Swedish.","st barthelemy":"Swedish from 1784, after the empire's era (and not a country)."}},

{id:"alexander",since:"2026-12-10",q:"Name a modern country with land conquered or crossed by Alexander the Great",t:{
 10:["Greece","Egypt","North Macedonia|macedonia"],
 25:["Turkey","Iran|persia","Iraq","Afghanistan"],
 50:["Syria","Lebanon","Israel","Pakistan","Bulgaria","Uzbekistan"],
 75:["India","Albania","Tajikistan","Turkmenistan","Jordan","Palestine","Cyprus"],
 100:["Libya","Serbia","Romania"]},
nope:{"italy":"Alexander never went west; his uncle campaigned there.","rome":"Alexander never went west.","china":"His conquests stopped in Central Asia.","saudi arabia":"He planned an Arabian campaign, but died first.","nepal":"Beyond his furthest advance.","ethiopia":"Never reached."}},

{id:"axis2",since:"2026-12-10",q:"Name a country on the Axis side in World War II",t:{
 10:["Germany","Italy","Japan"],
 25:["Hungary","Romania","Bulgaria"],
 50:["Finland","Thailand|siam","Croatia","Slovakia"],
 75:["Iraq","Manchukuo","Albania","Burma|myanmar","Philippines"],
 100:["Serbia|nedic","Wang Jingwei regime|reorganized national government"]},
nope:{"spain":"Officially neutral.","vichy france":"Collaborated, but never joined the Axis.","switzerland":"Neutral.","sweden":"Neutral.","soviet union":"Allied with Germany in 1939–41, but never Axis.","argentina":"Neutral until 1945.","austria":"Annexed by Germany in 1938.","china":"Fought Japan; only a puppet regime sided with the Axis."}},

{id:"waragainstde",since:"2026-12-10",q:"Name a country that was at war with Germany in World War II",t:{
 10:["United Kingdom|uk|britain|great britain|england","France","United States|usa|us|america","Soviet Union|ussr|russia"],
 25:["Canada","Poland","Australia","New Zealand","Netherlands|holland","Belgium","Norway","Greece","Yugoslavia","South Africa"],
 50:["Brazil","China","India","Mexico","Luxembourg","Italy","Romania","Bulgaria"],
 75:["Czechoslovakia","Finland","Ethiopia","Iraq","Iran","Turkey","Egypt","Cuba","Philippines","Argentina","Chile","Peru","Colombia","Venezuela","Uruguay","Ecuador","Paraguay","Bolivia","Saudi Arabia","Syria","Lebanon","Liberia"],
 100:["Hungary","Nepal","Panama","Costa Rica","Dominican Republic","Nicaragua","Haiti","Honduras","Guatemala","El Salvador"]},
nope:{"japan":"Germany's ally.","denmark":"Occupied in 1940, but never formally at war.","sweden":"Neutral.","switzerland":"Neutral.","spain":"Neutral.","portugal":"Neutral.","ireland":"Neutral.","mongolia":"Declared war on Japan only."}},

{id:"warsaw",since:"2026-12-10",q:"Name a member of the Warsaw Pact or Comecon",t:{
 10:["Soviet Union|ussr|russia","Poland","East Germany|gdr|german democratic republic"],
 25:["Czechoslovakia|czech republic|czechia|slovakia","Hungary","Romania","Bulgaria"],
 50:["Cuba","Albania"],
 75:["Mongolia","Vietnam"]},
nope:{"germany":"East Germany was a member; West Germany was in NATO.","yugoslavia":"Only an associate of Comecon.","china":"An ally for a time, but never a member.","north korea":"An observer, never a member.","finland":"Had a cooperation agreement only.","austria":"Neutral.","ukraine":"Part of the Soviet Union, not a member in its own right."}},

{id:"space",since:"2026-12-10",q:"Name a country that has put a satellite into orbit on its own rocket",t:{
 10:["United States|usa|us|america","Russia|soviet union|ussr"],
 25:["China","France","Japan","India"],
 50:["United Kingdom|uk|britain|great britain|england","Israel","Iran","North Korea"],
 75:["South Korea"],
 100:["New Zealand","Ukraine"]},
nope:{"germany":"Contributes through ESA, but has never launched its own.","brazil":"Its VLS launches failed.","canada":"Its satellites have flown on foreign rockets.","italy":"Its early San Marco satellites flew on US Scout rockets.","australia":"WRESAT (1967) flew on a US-supplied rocket.","kazakhstan":"Hosts Baikonur, but the rockets are Russian.","european union":"Not a country; ESA is an agency."}},

{id:"nuclear",since:"2026-12-10",q:"Name a country that has had nuclear weapons of its own (now or in the past)",t:{
 10:["United States|usa|us|america","Russia|soviet union|ussr"],
 25:["United Kingdom|uk|britain|great britain|england","France","China","North Korea"],
 50:["India","Pakistan","Israel"],
 75:["South Africa","Ukraine","Kazakhstan","Belarus"]},
nope:{"iran":"Has enriched uranium, but is not known to have built a weapon.","germany":"Hosts US weapons under NATO sharing, but has none of its own.","italy":"Hosts US weapons under NATO sharing.","turkey":"Hosts US weapons under NATO sharing.","belgium":"Hosts US weapons under NATO sharing.","netherlands":"Hosts US weapons under NATO sharing.","libya":"Abandoned its program in 2003.","iraq":"Its program was dismantled before it built a weapon.","japan":"Never built one.","sweden":"Researched them, but never built one."}}
];
