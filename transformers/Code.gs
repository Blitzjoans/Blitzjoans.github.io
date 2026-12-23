/**
 * Colección Transformers · página web para marcar la colección
 * ----------------------------------------------------------------
 * Los ID de tus dos hojas van en el archivo Config.gs (así, cuando actualices este
 * archivo, no tienes que volver a pegarlos).
 */

/* ---------------- A partir de aquí no hace falta tocar nada ---------------- */

const NO_SON_LINEAS = ['Resumen', 'Revisar', 'Listas', 'Logos', 'Precios', 'Fuentes de precio', 'Historial de valor', 'Precios de salida'];
// Logos por defecto de cada línea, sacados de TFWiki (los de la pestaña «Logos» de tu colección mandan sobre estos).
const LOGOS = {
  "G1": "https://tfwiki.net/mediawiki/images2/thumb/4/4a/TheTransformers_Logo.jpg/400px-TheTransformers_Logo.jpg",
  "Headmasters": "https://tfwiki.net/mediawiki/images2/thumb/b/b4/Transformers-JG1-The-Headmasters-Logo.png/400px-Transformers-JG1-The-Headmasters-Logo.png",
  "Masterforce": "https://tfwiki.net/mediawiki/images2/thumb/7/70/Transformers-JG1-Masterforce-Logo.png/400px-Transformers-JG1-Masterforce-Logo.png",
  "Victory": "https://tfwiki.net/mediawiki/images2/thumb/3/3e/Transformers-JG1-Victory-Logo.png/400px-Transformers-JG1-Victory-Logo.png",
  "Zone": "https://tfwiki.net/mediawiki/images2/thumb/0/07/Transformers-JG1-Zone-Logo.png/400px-Transformers-JG1-Zone-Logo.png",
  "Operation Combination": "https://tfwiki.net/mediawiki/images2/thumb/7/74/OpCombLogo01.jpg/400px-OpCombLogo01.jpg",
  "G2": "https://tfwiki.net/mediawiki/images2/4/4a/Logo_G2_US_Auto_V1.png",
  "Machine Wars": "https://tfwiki.net/mediawiki/images2/b/b5/MW-logo.png",
  "Choro-Q Robo": "https://tfwiki.net/mediawiki/images2/thumb/3/32/Choro-Q_logo_JP.svg.png/400px-Choro-Q_logo_JP.svg.png",
  "Beast Wars": "https://tfwiki.net/mediawiki/images2/2/25/Logo_Beast_Wars_1996_Hasbro.png",
  "Japanese Beast Wars": "https://tfwiki.net/mediawiki/images2/thumb/4/44/Transformers-Beast-Wars-Jpn-Logo.png/400px-Transformers-Beast-Wars-Jpn-Logo.png",
  "Beast Wars Second": "https://tfwiki.net/mediawiki/images2/thumb/b/bd/TF-Beast-Wars-II-Logo.png/400px-TF-Beast-Wars-II-Logo.png",
  "Beast Wars Neo": "https://tfwiki.net/mediawiki/images2/thumb/0/08/TF-Beast-Wars-Neo-Logo.png/400px-TF-Beast-Wars-Neo-Logo.png",
  "Beast Wars Metals": "https://tfwiki.net/mediawiki/images2/thumb/6/6e/TF-Beast-Wars-Metals-Logo.png/400px-TF-Beast-Wars-Metals-Logo.png",
  "Beast Machines": "https://tfwiki.net/mediawiki/images2/thumb/4/44/BeastMachines_Logo.png/400px-BeastMachines_Logo.png",
  "Animorphs": "https://tfwiki.net/mediawiki/images2/thumb/4/4a/AniLogo.png/400px-AniLogo.png",
  "Beast Wars Returns": "https://tfwiki.net/mediawiki/images2/thumb/2/2e/TF-Beast-Wars-Returns-Logo.png/400px-TF-Beast-Wars-Returns-Logo.png",
  "Beast Wars Telemocha": "https://tfwiki.net/mediawiki/images2/thumb/c/c1/Beast_Wars_Telemocha_logo.png/400px-Beast_Wars_Telemocha_logo.png",
  "Robots in Disguise": "https://tfwiki.net/mediawiki/images2/thumb/8/8e/RIDlogo.png/400px-RIDlogo.png",
  "Car Robots": "https://tfwiki.net/mediawiki/images2/thumb/9/9d/TF-Car-Robots-Logo.png/400px-TF-Car-Robots-Logo.png",
  "Super Collection Figure": "https://tfwiki.net/mediawiki/images2/thumb/6/6b/SCF_logo.jpg/400px-SCF_logo.jpg",
  "Heroes of Cybertron": "https://tfwiki.net/mediawiki/images2/thumb/a/a3/Heroes_of_Cybertron_logo.jpg/400px-Heroes_of_Cybertron_logo.jpg",
  "Armada": "https://tfwiki.net/mediawiki/images2/thumb/1/11/Armada_logo.png/400px-Armada_logo.png",
  "Dinobots (2003)": "https://tfwiki.net/mediawiki/images2/thumb/c/cb/WMDinobotsLogo.jpg/400px-WMDinobotsLogo.jpg",
  "Universe": "https://tfwiki.net/mediawiki/images2/thumb/5/54/Universelogo.png/400px-Universelogo.png",
  "Alternators": "https://tfwiki.net/mediawiki/images2/thumb/d/d4/AlternatorsLogo.jpg/400px-AlternatorsLogo.jpg",
  "Masterpiece": "https://tfwiki.net/mediawiki/images2/thumb/0/04/Masterpiece-toyline-logo.png/400px-Masterpiece-toyline-logo.png",
  "Energon": "https://tfwiki.net/mediawiki/images2/thumb/c/c0/Energonlogo.png/400px-Energonlogo.png",
  "Superlink": "https://tfwiki.net/mediawiki/images2/3/3f/TF-Super-Link-Logo.png",
  "Robot Masters": "https://tfwiki.net/mediawiki/images2/0/0f/Logo2004_robotmasters.jpg",
  "Cybertron": "https://tfwiki.net/mediawiki/images2/thumb/1/1e/Cybertron-Logo.png/400px-Cybertron-Logo.png",
  "Galaxy Force": "https://tfwiki.net/mediawiki/images2/thumb/0/0e/TF-Galaxy-Force-Logo.png/400px-TF-Galaxy-Force-Logo.png",
  "Beast Wars 10th Anniversary": "https://tfwiki.net/mediawiki/images2/2/25/Logo_Beast_Wars_1996_Hasbro.png",
  "Timelines": "https://tfwiki.net/mediawiki/images2/thumb/9/9c/Timelines_Logo.png/400px-Timelines_Logo.png",
  "Titanium": "https://tfwiki.net/mediawiki/images2/thumb/7/7d/TitaniumSeries_Logo.jpg/400px-TitaniumSeries_Logo.jpg",
  "Attacktix": "https://tfwiki.net/mediawiki/images2/thumb/c/c7/Attacktix-Logo.png/400px-Attacktix-Logo.png",
  "Star Wars": "https://tfwiki.net/mediawiki/images2/thumb/f/f0/StarWarsTransformers-Logo.png/400px-StarWarsTransformers-Logo.png",
  "Kiss Players": "https://tfwiki.net/mediawiki/images2/thumb/c/c1/Kissplayers.png/400px-Kissplayers.png",
  "Movie": "https://tfwiki.net/mediawiki/images2/thumb/8/8c/TF2007Logo.png/400px-TF2007Logo.png",
  "Encore": "https://tfwiki.net/mediawiki/images2/2/22/Encore_logo.png",
  "Robot Heroes": "https://tfwiki.net/mediawiki/images2/5/5d/Robotheroeslogo.jpg",
  "Revoltech": "https://tfwiki.net/mediawiki/images2/5/50/Revoltech.png",
  "Henkei": "https://tfwiki.net/mediawiki/images2/6/66/Henkei_toyline_logo.jpg",
  "Animated": "https://tfwiki.net/mediawiki/images2/thumb/2/2a/Transformersanimated_franchise_logo.png/400px-Transformersanimated_franchise_logo.png",
  "Alternity": "https://tfwiki.net/mediawiki/images2/c/c4/Alternity_toyline_logo.jpg",
  "Japanese Animated": "https://tfwiki.net/mediawiki/images2/thumb/0/0c/TransformersAnimatedJPLogo01.jpg/400px-TransformersAnimatedJPLogo01.jpg",
  "Universe 2.0": "https://tfwiki.net/mediawiki/images2/5/56/Universe2008Logo.png",
  "Marvel Crossovers": "https://tfwiki.net/mediawiki/images2/thumb/7/7d/Crossovers_Logo.png/400px-Crossovers_Logo.png",
  "ROTF": "https://tfwiki.net/mediawiki/images2/thumb/e/ef/TransformersROTFlogo.png/400px-TransformersROTFlogo.png",
  "Hunt for the Decepticons": "https://tfwiki.net/mediawiki/images2/thumb/5/5d/HFTD_logo.png/400px-HFTD_logo.png",
  "Generations": "https://tfwiki.net/mediawiki/images2/thumb/8/83/TF-Generations-logo.jpg/400px-TF-Generations-logo.jpg",
  "Power Core Combiners": "https://tfwiki.net/mediawiki/images2/thumb/f/f1/PCCLogo.jpg/400px-PCCLogo.jpg",
  "Dark of the Moon": "https://tfwiki.net/mediawiki/images2/thumb/7/7e/TransformersDOTMLogo-trans.png/400px-TransformersDOTMLogo-trans.png",
  "Prime": "https://tfwiki.net/mediawiki/images2/7/76/Transformersprimelogo.png",
  "United": "https://tfwiki.net/mediawiki/images2/thumb/3/30/TFUnited_logo.jpg/400px-TFUnited_logo.jpg",
  "Chronicle": "https://tfwiki.net/mediawiki/images2/thumb/3/3d/Chronicle_logo.jpg/400px-Chronicle_logo.jpg",
  "Kre-O": "https://tfwiki.net/mediawiki/images2/thumb/e/ed/Kre-O_Transformers_logo.png/400px-Kre-O_Transformers_logo.png",
  "Rescue Bots": "https://tfwiki.net/mediawiki/images2/thumb/f/f4/TransformersRescueBotslogo.png/400px-TransformersRescueBotslogo.png",
  "Bot Shots": "https://tfwiki.net/mediawiki/images2/thumb/d/d1/BotShotslogo.png/400px-BotShotslogo.png",
  "Construct-Bots": "https://tfwiki.net/mediawiki/images2/thumb/a/a9/Construct-Bots_logo.jpg/400px-Construct-Bots_logo.jpg",
  "Go!": "https://tfwiki.net/mediawiki/images2/c/c4/TF-Go-Logo.png",
  "Cloud": "https://tfwiki.net/mediawiki/images2/thumb/b/b7/Cloud_logo.jpg/400px-Cloud_logo.jpg",
  "GT": "https://tfwiki.net/mediawiki/images2/thumb/a/ae/TFGTlogo.jpg/400px-TFGTlogo.jpg",
  "Japanese Generations": "https://tfwiki.net/mediawiki/images2/thumb/8/83/TF-Generations-logo.jpg/400px-TF-Generations-logo.jpg",
  "Platinum Edition": "https://tfwiki.net/mediawiki/images2/thumb/7/7a/Platinum_Edition_logo.png/400px-Platinum_Edition_logo.png",
  "Age of Extinction": "https://tfwiki.net/mediawiki/images2/thumb/0/0b/TransformersAgeOfExtinctionLogoDarkOnLight.png/400px-TransformersAgeOfExtinctionLogoDarkOnLight.png",
  "Hero Mashers": "https://tfwiki.net/mediawiki/images2/thumb/5/59/HeroMashersLogo.png/400px-HeroMashersLogo.png",
  "Angry Birds": "https://tfwiki.net/mediawiki/images2/thumb/f/f2/AngryBirdsTransformersLogo.png/400px-AngryBirdsTransformersLogo.png",
  "Battle Masters": "https://tfwiki.net/mediawiki/images2/thumb/a/a7/BattleMastersLogo.png/400px-BattleMastersLogo.png",
  "Legends (Takara)": "https://tfwiki.net/mediawiki/images2/thumb/a/ac/Transformers_Legends_Takara.JPG/400px-Transformers_Legends_Takara.JPG",
  "Robots in Disguise (2015)": "https://tfwiki.net/mediawiki/images2/thumb/f/f5/Transformers_RID_2015_logo.png/400px-Transformers_RID_2015_logo.png",
  "Q-Transformers": "https://tfwiki.net/mediawiki/images2/thumb/f/f9/Q-TransformersLogo.png/400px-Q-TransformersLogo.png",
  "Unite Warriors": "https://tfwiki.net/mediawiki/images2/thumb/6/60/Unite_Warriors_logo.png/400px-Unite_Warriors_logo.png",
  "Titans Return": "https://tfwiki.net/mediawiki/images2/thumb/5/54/TitansReturnLogo.png/400px-TitansReturnLogo.png",
  "The Last Knight": "https://tfwiki.net/mediawiki/images2/thumb/f/f5/Transformers_The_Last_Knight_Logo.png/400px-Transformers_The_Last_Knight_Logo.png",
  "Movie The Best": "https://tfwiki.net/mediawiki/images2/thumb/9/9f/TF-Movie-The-Best-logo.jpg/400px-TF-Movie-The-Best-logo.jpg",
  "Tribute": "https://tfwiki.net/mediawiki/images2/thumb/a/a4/Transformers_Tribute_logo.jpg/400px-Transformers_Tribute_logo.jpg",
  "Authentics": "https://tfwiki.net/mediawiki/images2/1/18/AuthenticTransformerslogo.jpg",
  "Masterpiece Movie": "https://tfwiki.net/mediawiki/images2/thumb/f/fa/TF-Movie-Masterpiece-Series-Logo.png/400px-TF-Movie-Masterpiece-Series-Logo.png",
  "Power of the Primes": "https://tfwiki.net/mediawiki/images2/thumb/e/e5/Power_of_the_Primes_logo.png/400px-Power_of_the_Primes_logo.png",
  "Studio Series": "https://tfwiki.net/mediawiki/images2/thumb/6/6a/Studio_Series_logo.png/400px-Studio_Series_logo.png",
  "Bumblebee (película)": "https://tfwiki.net/mediawiki/images2/thumb/6/62/Bumblebeelogo.jpg/400px-Bumblebeelogo.jpg",
  "Cyberverse": "https://tfwiki.net/mediawiki/images2/thumb/c/c6/Cyberverse_2018_logo.png/400px-Cyberverse_2018_logo.png",
  "BotBots": "https://tfwiki.net/mediawiki/images2/thumb/a/a6/Transformers_BotBots_Logo.jpg/400px-Transformers_BotBots_Logo.jpg",
  "Gen. Selects (TakaraTomy)": "https://tfwiki.net/mediawiki/images2/6/67/Generations-Selects-Logo.jpg",
  "Golden Lagoon": "https://tfwiki.net/mediawiki/images2/thumb/f/f1/Transformers_Golden_Lagoon_Logo.jpg/400px-Transformers_Golden_Lagoon_Logo.jpg",
  "WFC Siege": "https://tfwiki.net/mediawiki/images2/thumb/d/d1/WFC-Siege-logo.png/400px-WFC-Siege-logo.png",
  "WFC Earthrise": "https://tfwiki.net/mediawiki/images2/thumb/f/fc/WFC-Earthrise-logo.png/400px-WFC-Earthrise-logo.png",
  "R.E.D.": "https://tfwiki.net/mediawiki/images2/thumb/9/96/Robot_Enhanced_Design_Logo.jpg/400px-Robot_Enhanced_Design_Logo.jpg",
  "WFC Kingdom": "https://tfwiki.net/mediawiki/images2/thumb/a/a0/WFC-Trilogy-Kingdom-Logo.png/400px-WFC-Trilogy-Kingdom-Logo.png",
  "Premium Finish": "https://tfwiki.net/mediawiki/images2/c/c4/Premium-Finish-toyline-logo.png",
  "Buzzworthy Bumblebee": "https://tfwiki.net/mediawiki/images2/thumb/7/7a/Buzzworthy_Bumblebee_logo.jpg/400px-Buzzworthy_Bumblebee_logo.jpg",
  "Shattered Glass Collection": "https://tfwiki.net/mediawiki/images2/thumb/e/e0/Transformers_Shattered_Glass_Collection_Logo.png/400px-Transformers_Shattered_Glass_Collection_Logo.png",
  "Legacy": "https://tfwiki.net/mediawiki/images2/thumb/9/90/Legacy_Logo.png/400px-Legacy_Logo.png",
  "LEGO": "https://tfwiki.net/mediawiki/images2/thumb/2/2d/LEGO_logo.jpg/400px-LEGO_logo.jpg",
  "Legacy Evolution": "https://tfwiki.net/mediawiki/images2/thumb/e/ea/Legacy_Evolution_Logo.png/400px-Legacy_Evolution_Logo.png",
  "Legacy United": "https://tfwiki.net/mediawiki/images2/thumb/2/20/Legacy_United_Logo.png/400px-Legacy_United_Logo.png",
  "40th Selection": "https://tfwiki.net/mediawiki/images2/5/53/40th_Selection_logo.jpg",
  "Missing Link": "https://tfwiki.net/mediawiki/images2/thumb/c/cc/Missing_Link_logo.png/400px-Missing_Link_logo.png",
  "Dramatic Capture": "https://tfwiki.net/mediawiki/images2/thumb/b/bd/Title_series_logo_tf_dcs.png/400px-Title_series_logo_tf_dcs.png",
  "EarthSpark": "https://tfwiki.net/mediawiki/images2/thumb/f/f9/Transformers_EarthSpark_logo_transparent.png/400px-Transformers_EarthSpark_logo_transparent.png",
  "Rise of the Beasts (película)": "https://tfwiki.net/mediawiki/images2/thumb/a/a0/ROTBlogo.jpg/400px-ROTBlogo.jpg",
  "Transformers One (película)": "https://tfwiki.net/mediawiki/images2/thumb/7/73/Transformers-One-logo.png/400px-Transformers-One-logo.png",
  "Age of the Primes": "https://tfwiki.net/mediawiki/images2/thumb/0/07/Age_of_the_Primes_logo.jpeg/400px-Age_of_the_Primes_logo.jpeg",
  "Wild King": "https://tfwiki.net/mediawiki/images2/f/ff/Wild_King_Logo.png",
  "New Legends": "https://tfwiki.net/mediawiki/images2/thumb/9/9e/New_Legends_logo.png/400px-New_Legends_logo.png",
  "T-SPARK": "https://tfwiki.net/mediawiki/images2/5/53/T-SPARK_logo.jpeg",
  "Cyberworld": "https://tfwiki.net/mediawiki/images2/thumb/1/1a/Cyberworld_logo.png/400px-Cyberworld_logo.png",
  "Overgear": "https://tfwiki.net/mediawiki/images2/thumb/4/4a/TransformersOvergear-Logo.png/400px-TransformersOvergear-Logo.png",
  "Arms Micron": "https://tfwiki.net/mediawiki/images2/7/7a/Tf2012-armsmicron-logo_%28c%29_TakaraTomy.png",
  "Binaltech": "https://tfwiki.net/mediawiki/images2/thumb/2/2e/Binaltech_Logo_Decepticon.png/400px-Binaltech_Logo_Decepticon.png",
  "Smallest Transformers": "https://tfwiki.net/mediawiki/images2/thumb/d/d8/SmallestTFs_Logo.jpg/400px-SmallestTFs_Logo.jpg",
  "Collaborative": "https://tfwiki.net/mediawiki/images2/thumb/5/5e/Collaborative.jpg/400px-Collaborative.jpg",
  "Reveal the Shield": "https://tfwiki.net/mediawiki/images2/thumb/6/6e/RevealTheShield.jpg/400px-RevealTheShield.jpg",
  "Micromaster Reissues": "https://tfwiki.net/mediawiki/images2/9/95/Micromaster_collection_logo.jpg",
  "Commemorative Series": "https://www.transformerland.com/image/archive/tflogos/200x200/commemorative-series-reissue.png",
  "Transformers Collection": "https://www.transformerland.com/image/archive/tflogos/200x200/the-transformers-collection-reissue.png",
  "Micron Legend": "https://www.transformerland.com/image/archive/tflogos/200x200/micron-densetsu.png",
  "Adventure": "https://www.transformerland.com/image/archive/tflogos/200x200/adventure.png",
  "Universal Studios": "https://static.wikia.nocookie.net/transformers/images/c/c5/TTR_Logo.png/revision/latest/scale-to-width-down/400?cb=20150517195920",
  "Transform Jr.": "https://tfwiki.net/mediawiki/images2/thumb/4/4a/TheTransformers_Logo.jpg/400px-TheTransformers_Logo.jpg",
  "Forms Robo": "https://tfwiki.net/mediawiki/images2/thumb/4/4a/TheTransformers_Logo.jpg/400px-TheTransformers_Logo.jpg",
  "Battle Stars": "https://tfwiki.net/mediawiki/images2/thumb/4/4a/TheTransformers_Logo.jpg/400px-TheTransformers_Logo.jpg",
  "G1 Recolors": "https://tfwiki.net/mediawiki/images2/thumb/4/4a/TheTransformers_Logo.jpg/400px-TheTransformers_Logo.jpg",
  "Vintage G1": "https://tfwiki.net/mediawiki/images2/thumb/4/4a/TheTransformers_Logo.jpg/400px-TheTransformers_Logo.jpg",
  "Retro": "https://tfwiki.net/mediawiki/images2/thumb/4/4a/TheTransformers_Logo.jpg/400px-TheTransformers_Logo.jpg",
  "Q-Robo": "https://tfwiki.net/mediawiki/images2/thumb/c/c5/Transformers_2000s_Logo.png/400px-Transformers_2000s_Logo.png",
  "MyClone": "https://tfwiki.net/mediawiki/images2/thumb/c/c5/Transformers_2000s_Logo.png/400px-Transformers_2000s_Logo.png",
  "Hybrid Style": "https://tfwiki.net/mediawiki/images2/thumb/c/c5/Transformers_2000s_Logo.png/400px-Transformers_2000s_Logo.png",
  "Classics": "https://tfwiki.net/mediawiki/images2/thumb/c/c5/Transformers_2000s_Logo.png/400px-Transformers_2000s_Logo.png",
  "Music Label": "https://tfwiki.net/mediawiki/images2/thumb/c/c5/Transformers_2000s_Logo.png/400px-Transformers_2000s_Logo.png",
  "Micron Booster": "https://www.transformerland.com/image/archive/tflogos/200x200/micron-densetsu.png",
  "Movie Advanced": "https://tfwiki.net/mediawiki/images2/thumb/0/0b/TransformersAgeOfExtinctionLogoDarkOnLight.png/400px-TransformersAgeOfExtinctionLogoDarkOnLight.png",
  "Cyber Series": "https://tfwiki.net/mediawiki/images2/thumb/e/e3/Transformers_2014_logo.png/400px-Transformers_2014_logo.png",
  "Comic Edition": "https://tfwiki.net/mediawiki/images2/thumb/e/e3/Transformers_2014_logo.png/400px-Transformers_2014_logo.png",
  "Generations Timelines": "https://tfwiki.net/mediawiki/images2/thumb/8/83/TF-Generations-logo.jpg/400px-TF-Generations-logo.jpg",
  "D-Style": "https://tfwiki.net/mediawiki/images2/thumb/5/5d/TF-Brand-Japan-Logo.jpg/400px-TF-Brand-Japan-Logo.jpg",
  "Alt-Modes": "https://tfwiki.net/mediawiki/images2/thumb/5/5d/TF-Brand-Japan-Logo.jpg/400px-TF-Brand-Japan-Logo.jpg",
  "Legend Commander Collection": "https://tfwiki.net/mediawiki/images2/thumb/5/5d/TF-Brand-Japan-Logo.jpg/400px-TF-Brand-Japan-Logo.jpg"
};
const CARPETA_COPIAS = 'Copias de seguridad';
const NOMBRE_INDICE = 'indice_plantilla.json';
// Columnas que se pueden cambiar desde la web. El resto (catálogo) solo se copia de la plantilla.
const EDITABLES = ['Tengo', 'Figura completa', 'Le falta (figura)', 'Daños', 'Accesorios', 'Embalaje',
  'Le falta (embalaje)', 'Instrucciones', 'Figura: lugar', 'Figura: caja', 'Embalaje: lugar', 'Embalaje: caja',
  'Precio compra (€)', 'Valor est. (€)', 'Mis notas', 'Foto (URL)', 'KO'];
// «KO» = Sí si esa copia es una copia no oficial (knock-off). La columna se crea sola la primera vez que marcas una.
const NUMERICAS = ['Precio compra (€)', 'Valor est. (€)'];
// Datos de la ficha que puedes corregir desde la web (solo en tu colección; la plantilla no se toca).
// Nombre, año y código no: son los que enlazan cada fila con la plantilla.
const CORREGIBLES = ['Región', 'Subgrupo', 'Clase', 'Facción', 'Contenido', 'Info'];
const CATALOGO_A_MANO = ['Figura', 'Código', 'Año', 'Región', 'Subgrupo', 'Clase', 'Facción', 'Contenido', 'Info'];

function doGet(e) {
  if (e && e.parameter && e.parameter.pc) return paginaPC_(String(e.parameter.pc)); // lo pide el programa del PC o la app del móvil
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Colección Transformers')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** Ejecútala una vez desde el editor para dar permisos y comprobar que los dos ID están bien. */
function probarConexion() {
  const p = abrir_(PLANTILLA_ID, 'la plantilla');
  const c = abrir_(COLECCION_ID, 'tu colección');
  Logger.log('Plantilla: «%s», %s pestañas', p.getName(), p.getSheets().length);
  Logger.log('Colección: «%s», %s pestañas', c.getName(), c.getSheets().length);
  Logger.log('Carpeta de las copias: %s', carpetaCopias_().getName());
  Logger.log(api_() ? 'Lectura rápida: ACTIVADA (servicio Google Sheets API).'
    : 'Lectura rápida: NO activada. Añade el servicio «Google Sheets API» en Servicios (+) para que cargue más deprisa.');
}

/* ======================= Lectura ======================= */

/**
 * Primera carga. Si la página ya tiene guardado el índice de esta versión de la plantilla
 * (versionCliente), no se vuelve a enviar.
 */
function cargarInicio(versionCliente) {
  comprobarIds_();
  const v = version_();
  const col = leerColeccion_();
  return {
    version: v,
    indice: versionCliente === v ? null : indice_(v),
    coleccion: col.coleccion,
    listas: col.listas,
    logos: col.logos,
    ajustes: ajustes_(),
    rapida: !!api_(),
    urls: {
      coleccion: 'https://docs.google.com/spreadsheets/d/' + COLECCION_ID + '/edit',
      plantilla: 'https://docs.google.com/spreadsheets/d/' + PLANTILLA_ID + '/edit',
      carpeta: carpetaUrl_()
    }
  };
}

/** Filas de la plantilla para una o varias líneas (con enlaces). Se guardan 6 h en la caché de Google. */
function cargarLineas(nombres) {
  comprobarIds_();
  const v = version_();
  const out = {}, faltan = [], dudosas = [];
  const guardadas = cacheGetVarias_((nombres || []).map(n => 'L:' + v + ':' + n));
  (nombres || []).forEach(n => { const s = guardadas['L:' + v + ':' + n]; if (s) out[n] = JSON.parse(s); else dudosas.push(n); });
  if (dudosas.length) {
    const existen = {};
    indice_(v).lineas.forEach(l => { existen[l.n] = true; });
    dudosas.forEach(n => { if (existen[n]) faltan.push(n); else out[n] = { c: [], f: [] }; });
  }
  for (let i = 0; i < faltan.length; i += 15) {
    const lote = faltan.slice(i, i + 15);
    const r = leerVarias_(PLANTILLA_ID, lote, true);
    lote.forEach(n => {
      const t = r[n];
      const comp = t ? compacta_(t.filas, columnasPlantilla_(t.cabecera)) : { c: [], f: [] };
      out[n] = comp;
      cachePut_('L:' + v + ':' + n, JSON.stringify(comp));
    });
  }
  return { version: v, lineas: out };
}

/** Compatibilidad con la versión anterior de la página. */
function cargarLinea(nombre) {
  return { linea: nombre, filas: cargarLineas([nombre]).lineas[nombre] };
}

/** Borra el índice guardado y vuelve a leer la plantilla entera. */
function reconstruirIndice() {
  // Cambia el número de versión: así no vale nada de lo guardado, ni en Google ni en el navegador.
  PropertiesService.getScriptProperties().setProperty('relectura', String(Date.now()));
  CacheService.getScriptCache().remove('version');
  return { ok: true };
}

/* ======================= Escritura ======================= */

/**
 * c = { linea, fila (fila en tu colección, o 0 si es nueva), clave: {figura, anio, codigo},
 *       valores: {columna: valor}, nueva: {plantillaFila, copiaDe, despuesDe} }
 */
function guardar(c) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const ss = abrir_(COLECCION_ID, 'tu colección');
    let sh = ss.getSheetByName(c.linea);
    if (!sh) sh = crearPestana_(ss, c.linea);
    let cab = cabecera_(sh);
    if (c.valores && c.valores['KO'] === 'Sí' && !('KO' in cab.mapa)) cab = columnaNueva_(sh, cab, 'KO');
    const fila = c.fila ? localizar_(sh, cab, c.fila, c.clave) : insertarFila_(sh, cab, c);
    escribir_(sh, cab, fila, c.valores || {});
    SpreadsheetApp.flush();
    // si cambió el estado (embalaje, completa…), el valor estimado puede cambiar; de paso, ya devuelve la pestaña leída
    let filas = null;
    try {
      if (ss.getSheetByName(HOJA_PRECIOS)) filas = recalcularValores_(ss, [{ linea: c.linea, clave: clave_(c.clave.figura, c.clave.anio, c.clave.codigo) }]).pestanas[c.linea];
    } catch (e) { /* el valor se recalculará la próxima vez */ }
    return { linea: c.linea, filas: filas || compactaColeccion_(leerPestana_(sh, false)), fila: fila };
  } finally {
    lock.releaseLock();
  }
}

function quitar(c) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const ss = abrir_(COLECCION_ID, 'tu colección');
    const sh = ss.getSheetByName(c.linea);
    if (!sh) throw new Error('No encuentro la pestaña «' + c.linea + '» en tu colección.');
    const cab = cabecera_(sh);
    const fila = localizar_(sh, cab, c.fila, c.clave);
    if (sh.getLastRow() <= 2) sh.getRange(fila, 1, 1, cab.lista.length).clearContent(); // deja la fila con su formato
    else sh.deleteRow(fila);
    SpreadsheetApp.flush();
    return { linea: c.linea, filas: compactaColeccion_(leerPestana_(sh, false)) };
  } finally {
    lock.releaseLock();
  }
}

/* ======================= Copias de seguridad ======================= */

// Las copias semanales llevan «_auto» en el nombre y solo se guardan las últimas; las que haces a mano no se borran nunca.
const COPIAS_AUTO = 12;

function copiaSeguridad() { return copiaSeguridad_(false); }
function copiaSeguridad_(auto) {
  const url = 'https://docs.google.com/spreadsheets/d/' + COLECCION_ID + '/export?format=xlsx';
  const resp = UrlFetchApp.fetch(url, {
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    muteHttpExceptions: true
  });
  if (resp.getResponseCode() !== 200) throw new Error('Google no ha devuelto el Excel (código ' + resp.getResponseCode() + ').');
  const nombre = 'Coleccion_Transformers_' + Utilities.formatDate(new Date(), zona_(), 'yyyy-MM-dd_HHmm') + (auto ? '_auto' : '') + '.xlsx';
  const f = carpetaCopias_().createFile(resp.getBlob().setName(nombre));
  PropertiesService.getScriptProperties().setProperty('ultimaCopia', new Date().toISOString());
  return { nombre: nombre, url: f.getUrl(), ajustes: ajustes_() };
}

/** Deja las últimas copias semanales y manda las anteriores a la papelera de Drive (se pueden recuperar durante 30 días). */
function limpiarCopias_() {
  const it = carpetaCopias_().getFiles(), autos = [];
  while (it.hasNext()) { const f = it.next(), n = f.getName(); if (/^Coleccion_Transformers_\d{4}-\d{2}-\d{2}_\d{4}_auto\.xlsx$/.test(n)) autos.push([n, f]); }
  autos.sort((a, b) => a[0] < b[0] ? 1 : a[0] > b[0] ? -1 : 0); // la fecha va en el nombre: primero las nuevas
  autos.slice(COPIAS_AUTO).forEach(x => x[1].setTrashed(true));
  return Math.max(autos.length - COPIAS_AUTO, 0);
}

function activarCopiaSemanal() {
  quitarDisparadores_();
  ScriptApp.newTrigger('copiaSemanal').timeBased().everyWeeks(1)
    .onWeekDay(ScriptApp.WeekDay.SUNDAY).atHour(22).create();
  return ajustes_();
}

function desactivarCopiaSemanal() {
  quitarDisparadores_();
  return ajustes_();
}

function copiaSemanal() {
  copiaSeguridad_(true); // si falla, no se llega a borrar ninguna
  try { limpiarCopias_(); } catch (e) { /* se limpiará la semana que viene */ }
  try { archivarImagenes(); } catch (e) { /* lo nuevo se guardará la próxima vez */ }
}

/* ======================= Ayudantes ======================= */

function abrir_(id, nombre) {
  if (!id || /PEGA_AQU/.test(id)) throw new Error('HUECO: falta el ID de ' + nombre + ' al principio de Code.gs.');
  try {
    return SpreadsheetApp.openById(id);
  } catch (e) {
    throw new Error('No puedo abrir ' + nombre + '. Revisa su ID en Code.gs y que sea una hoja de cálculo de Google ' +
      '(Archivo › Guardar como hoja de cálculo de Google), no un .xlsx. Detalle: ' + e.message);
  }
}

function zona_() { return Session.getScriptTimeZone() || 'Europe/Madrid'; }

function limpio_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, zona_(), 'yyyy-MM-dd');
  return v === null || v === undefined ? '' : v;
}

function clave_(fig, anio, cod) {
  return [fig, anio, cod].map(x => String(x === null || x === undefined ? '' : x).trim().toLowerCase()).join('|');
}

function cabecera_(sh) {
  const lista = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 1)).getValues()[0].map(x => String(x).trim());
  const mapa = {};
  lista.forEach((h, i) => { if (h && !(h in mapa)) mapa[h] = i; });
  if (!('Figura' in mapa)) throw new Error('La pestaña «' + sh.getName() + '» no tiene la columna «Figura» en la fila 1.');
  return { lista: lista, mapa: mapa };
}

/** Añade una columna al final de la pestaña (con el mismo formato de cabecera) y devuelve la cabecera nueva. */
function columnaNueva_(sh, cab, nombre) {
  const ultima = Math.max(sh.getLastColumn(), 1);
  if (sh.getMaxColumns() <= ultima) sh.insertColumnAfter(ultima);
  sh.getRange(1, ultima).copyFormatToRange(sh, ultima + 1, ultima + 1, 1, 1);
  sh.getRange(1, ultima + 1).setValue(nombre);
  return cabecera_(sh);
}

function claveFila_(cab, fila) {
  const g = h => (h in cab.mapa ? fila[cab.mapa[h]] : '');
  return clave_(g('Figura'), g('Año'), g('Código'));
}

function urlDe_(rt, formula) {
  if (rt) {
    const u = rt.getLinkUrl() || rt.getRuns().map(r => r.getLinkUrl()).filter(Boolean)[0];
    if (u) return u;
  }
  const m = formula && /HYPERLINK\(\s*"([^"]+)"/i.exec(formula);
  return m ? m[1] : '';
}

function leerPestana_(sh, conEnlaces) {
  const cab = cabecera_(sh);
  const n = sh.getLastRow() - 1;
  if (n < 1) return { cabecera: cab.lista, mapa: cab.mapa, filas: [] };
  const vals = sh.getRange(2, 1, n, cab.lista.length).getValues();
  const ie = cab.mapa['Enlace'];
  let rts = null, fms = null;
  if (conEnlaces && ie !== undefined) {
    const r = sh.getRange(2, ie + 1, n, 1);
    rts = r.getRichTextValues();
    fms = r.getFormulas();
  }
  const filas = [];
  vals.forEach((r, i) => {
    if (String(r[cab.mapa['Figura']]).trim() === '') return;
    const o = { _fila: i + 2 };
    cab.lista.forEach((h, j) => { if (h) o[h] = limpio_(r[j]); });
    if (rts) o._url = urlDe_(rts[i][0], fms[i][0]);
    filas.push(o);
  });
  return { cabecera: cab.lista, mapa: cab.mapa, filas: filas };
}

/** Versión de la plantilla (su fecha de última modificación). Se mira como mucho cada 5 minutos. */
function version_() {
  const c = CacheService.getScriptCache();
  let v = c.get('version');
  if (!v) {
    v = String(DriveApp.getFileById(PLANTILLA_ID).getLastUpdated().getTime());
    const relectura = PropertiesService.getScriptProperties().getProperty('relectura'); // «Volver a leer la plantilla»
    if (relectura) v += '-' + relectura;
    c.put('version', v, 300);
  }
  return v;
}

/** Índice de toda la plantilla para buscar y listar líneas. Va en la caché de Google y,
 *  de respaldo, en indice_plantilla.json en tu carpeta. Solo se rehace cuando cambia la plantilla. */
function indice_(v) {
  const s = cacheGet_('I:' + v);
  if (s) return JSON.parse(s);
  const props = PropertiesService.getScriptProperties();
  const fid = props.getProperty('indiceId');
  let f = null;
  if (fid) {
    try { f = DriveApp.getFileById(fid); if (f.isTrashed()) f = null; } catch (e) { f = null; }
  }
  if (f && props.getProperty('indiceVersion') === v) {
    try {
      const txt = f.getBlob().getDataAsString();
      const idx = JSON.parse(txt);
      cachePut_('I:' + v, txt);
      return idx;
    } catch (e) { /* se rehace abajo */ }
  }
  const idx = construirIndice_();
  const json = JSON.stringify(idx);
  if (f) f.setContent(json);
  else {
    f = carpetaDatos_().createFile(NOMBRE_INDICE, json, 'application/json');
    props.setProperty('indiceId', f.getId());
  }
  props.setProperty('indiceVersion', v);
  cachePut_('I:' + v, json);
  return idx;
}

function construirIndice_() {
  const nombres = nombresPestanas_(PLANTILLA_ID).filter(n => NO_SON_LINEAS.indexOf(n) < 0);
  const lineas = [], filas = [];
  for (let k = 0; k < nombres.length; k += 25) {
    const lote = nombres.slice(k, k + 25);
    const r = leerVarias_(PLANTILLA_ID, lote, false);
    lote.forEach(nombre => {
      const li = lineas.length;
      let min = null;
      const fs = r[nombre] ? r[nombre].filas : [];
      fs.forEach(o => {
        const y = parseInt(o['Año'], 10);
        if (!isNaN(y) && (min === null || y < min)) min = y;
        filas.push([li, o._fila, String(o['Figura']), String(o['Año'] || ''), String(o['Código'] || ''),
          String(o['Región'] || ''), String(o['Clase'] || ''), String(o['Facción'] || '')]);
      });
      lineas.push({ n: nombre, t: fs.length, y: min });
    });
  }
  return { lineas: lineas, filas: filas, fecha: new Date().toISOString() };
}

/* ---------- Lectura rápida (API de Hojas de cálculo, si está activada) ---------- */

function api_() {
  try { return (typeof Sheets !== 'undefined' && Sheets.Spreadsheets && Sheets.Spreadsheets.Values) ? Sheets : null; } catch (e) { return null; }
}

function comprobarIds_() {
  if (!PLANTILLA_ID || /PEGA_AQU/.test(PLANTILLA_ID)) throw new Error('HUECO: falta el ID de la plantilla al principio de Code.gs.');
  if (!COLECCION_ID || /PEGA_AQU/.test(COLECCION_ID)) throw new Error('HUECO: falta el ID de tu colección al principio de Code.gs.');
}

function q_(n) { return "'" + String(n).replace(/'/g, "''") + "'"; }

function nombresPestanas_(id) {
  const A = api_();
  if (A) {
    try {
      return A.Spreadsheets.get(id, { fields: 'sheets(properties(title))' }).sheets.map(s => s.properties.title);
    } catch (e) {
      throw new Error('No puedo abrir la hoja con ID ' + id + '. Revisa el ID y que sea una hoja de cálculo de Google, no un .xlsx. Detalle: ' + e.message);
    }
  }
  return abrir_(id, id === PLANTILLA_ID ? 'la plantilla' : 'tu colección').getSheets().map(s => s.getName());
}

/** Lee varias pestañas de golpe. Devuelve {nombre: {cabecera, mapa, filas}}. */
function leerVarias_(id, nombres, conEnlaces) {
  const out = {};
  if (!nombres.length) return out;
  const A = api_();
  if (!A) {
    const ss = abrir_(id, id === PLANTILLA_ID ? 'la plantilla' : 'tu colección');
    nombres.forEach(n => {
      const sh = ss.getSheetByName(n);
      if (!sh) return;
      const t = leerPestana_(sh, conEnlaces);
      t.mapa = {}; t.cabecera.forEach((h, i) => { if (h && !(h in t.mapa)) t.mapa[h] = i; });
      out[n] = t;
    });
    return out;
  }
  const r = A.Spreadsheets.Values.batchGet(id, {
    ranges: nombres.map(q_), valueRenderOption: 'UNFORMATTED_VALUE', dateTimeRenderOption: 'FORMATTED_STRING'
  });
  (r.valueRanges || []).forEach((vr, i) => {
    const t = filasDeValores_(vr.values);
    if (t) out[nombres[i]] = t;
  });
  if (conEnlaces) {
    const rangos = [];
    nombres.forEach(n => {
      const t = out[n];
      if (t && 'Enlace' in t.mapa) { const L = letra_(t.mapa['Enlace'] + 1); rangos.push(q_(n) + '!' + L + '1:' + L); }
    });
    if (rangos.length) {
      const g = A.Spreadsheets.get(id, {
        ranges: rangos,
        fields: 'sheets(properties(title),data(rowData(values(hyperlink,textFormatRuns(format(link(uri)))))))'
      });
      (g.sheets || []).forEach(s => {
        const t = out[s.properties.title];
        if (!t) return;
        const rd = (s.data && s.data[0] && s.data[0].rowData) || [];
        t.filas.forEach(o => {
          const c = rd[o._fila - 1] && rd[o._fila - 1].values && rd[o._fila - 1].values[0];
          let u = '';
          if (c) {
            if (c.hyperlink) u = c.hyperlink;
            else {
              const run = (c.textFormatRuns || []).filter(x => x.format && x.format.link && x.format.link.uri)[0];
              if (run) u = run.format.link.uri;
            }
          }
          o._url = u;
        });
      });
    }
  }
  return out;
}

function filasDeValores_(values) {
  if (!values || !values.length) return null;
  const cabecera = values[0].map(x => String(x).trim());
  const mapa = {};
  cabecera.forEach((h, i) => { if (h && !(h in mapa)) mapa[h] = i; });
  if (!('Figura' in mapa)) return null;
  const filas = [];
  for (let i = 1; i < values.length; i++) {
    const r = values[i];
    const fig = r[mapa['Figura']];
    if (fig === undefined || fig === null || String(fig).trim() === '') continue;
    const o = { _fila: i + 1 };
    cabecera.forEach((h, j) => { if (h) o[h] = (r[j] === undefined || r[j] === null) ? '' : r[j]; });
    filas.push(o);
  }
  return { cabecera: cabecera, mapa: mapa, filas: filas };
}

function leerColeccion_() {
  const nombres = nombresPestanas_(COLECCION_ID);
  const lineas = nombres.filter(n => NO_SON_LINEAS.indexOf(n) < 0);
  const coleccion = {}, A = api_();
  let r = {}, vListas = null, vLogos = null;
  if (A) { // todo de una vez: las líneas, «Listas» y «Logos»
    const extra = ['Listas', 'Logos'].filter(n => nombres.indexOf(n) >= 0), todas = lineas.concat(extra);
    const vr = todas.length ? (A.Spreadsheets.Values.batchGet(COLECCION_ID, {
      ranges: todas.map(q_), valueRenderOption: 'UNFORMATTED_VALUE', dateTimeRenderOption: 'FORMATTED_STRING' }).valueRanges || []) : [];
    todas.forEach((n, i) => {
      const v = (vr[i] && vr[i].values) || [];
      if (n === 'Listas') vListas = v; else if (n === 'Logos') vLogos = v;
      else { const t = filasDeValores_(v); if (t) r[n] = t; }
    });
  } else {
    r = leerVarias_(COLECCION_ID, lineas, false);
    const ss = abrir_(COLECCION_ID, 'tu colección'), sL = ss.getSheetByName('Logos');
    vLogos = sL ? sL.getDataRange().getValues() : null;
    const sT = ss.getSheetByName('Listas');
    vListas = sT && sT.getLastRow() >= 2 ? sT.getRange(1, 1, sT.getLastRow(), sT.getLastColumn()).getValues() : null;
  }
  lineas.forEach(n => { if (r[n]) coleccion[n] = compactaColeccion_(r[n]); });
  return { coleccion: coleccion, listas: listasDe_(vListas), logos: logosDe_(vLogos) };
}
function listasDe_(v) {
  const listas = {};
  ((v && v[0]) || []).forEach((h, c) => {
    h = String(h).trim();
    if (h) listas[h] = v.slice(1).map(row => String(row[c] === undefined ? '' : row[c]).trim()).filter(Boolean);
  });
  return listas;
}
function logosDe_(v) {
  const logos = Object.assign({}, LOGOS);
  (v || []).slice(1).forEach(row => {
    const n = String(row[0] === undefined ? '' : row[0]).trim(), u = String(row[1] === undefined ? '' : row[1]).trim();
    if (n) { if (u) logos[n] = u; else delete logos[n]; }
  });
  return logos;
}

/** Guarda (o quita, si url está vacía) el logo de una línea en la pestaña «Logos» de tu colección. */
function guardarLogo(linea, url) {
  comprobarIds_();
  url = String(url || '').trim();
  if (url && !/^https?:\/\//i.test(url)) throw new Error('El logo tiene que ser una dirección que empiece por https://');
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const ss = abrir_(COLECCION_ID, 'tu colección');
    let sh = ss.getSheetByName('Logos');
    if (!sh) {
      sh = ss.insertSheet('Logos', ss.getNumSheets());
      sh.getRange(1, 1, 1, 2).setValues([['Línea', 'Logo (URL)']]).setFontWeight('bold');
      sh.setColumnWidth(1, 220); sh.setColumnWidth(2, 520); sh.setFrozenRows(1);
    }
    const n = sh.getLastRow();
    const nombres = n > 1 ? sh.getRange(2, 1, n - 1, 1).getValues().map(x => String(x[0]).trim()) : [];
    const i = nombres.indexOf(linea);
    if (i >= 0) sh.getRange(i + 2, 2).setValue(url);
    else sh.appendRow([linea, url]);
    SpreadsheetApp.flush();
    return logosDe_(sh.getDataRange().getValues());
  } finally {
    lock.releaseLock();
  }
}

/* ---------- Formato compacto para enviar a la página ---------- */

function compacta_(filas, cols) {
  const out = { c: cols, f: filas.map(o => [o._fila].concat(cols.map(h => (o[h] === undefined || o[h] === null) ? '' : o[h]))) };
  if (filas.some(o => o._url)) out.u = filas.map(o => o._url || '');
  return out;
}

function compactaColeccion_(t) {
  return compacta_(t.filas, t.cabecera.filter(h => h && h !== 'Enlace'));
}

function columnasPlantilla_(cab) {
  return cab.filter(h => h && h !== 'Enlace' && (EDITABLES.indexOf(h) < 0 || h === 'Foto (URL)'));
}

/* ---------- Caché de Google (troceada, cada trozo < 100 KB) ---------- */

function cachePut_(k, s, ttl) {
  const N = 45000, n = Math.ceil(s.length / N), o = {};
  for (let i = 0; i < n; i++) o[k + '#' + i] = s.substr(i * N, N);
  o[k] = String(n);
  try { CacheService.getScriptCache().putAll(o, ttl || 21600); } catch (e) { /* si no cabe, se lee de la hoja */ }
}

function cacheGet_(k) { return cacheGetVarias_([k])[k] || null; }
/** Varias a la vez con dos consultas en total (antes eran dos por línea). Devuelve {clave: texto}. */
function cacheGetVarias_(ks) {
  const out = {}; if (!ks.length) return out;
  const c = CacheService.getScriptCache(), nums = c.getAll(ks), trozos = [];
  ks.forEach(k => { for (let i = 0; i < Number(nums[k] || 0); i++) trozos.push(k + '#' + i); });
  const g = trozos.length ? c.getAll(trozos) : {};
  ks.forEach(k => {
    const n = Number(nums[k] || 0); if (!n) return;
    let s = '';
    for (let i = 0; i < n; i++) { const t = g[k + '#' + i]; if (t === undefined || t === null) return; s += t; }
    out[k] = s;
  });
  return out;
}

function carpetaUrl_() {
  const props = PropertiesService.getScriptProperties(), u = props.getProperty('carpetaUrl');
  if (u) return u;
  try { const x = carpetaColeccion_().getUrl(); props.setProperty('carpetaUrl', x); return x; } catch (e) { return ''; }
}

function carpetaColeccion_() {
  const it = DriveApp.getFileById(COLECCION_ID).getParents();
  return it.hasNext() ? it.next() : DriveApp.getRootFolder();
}

function carpetaCopias_() { return subcarpeta_(CARPETA_COPIAS); }

/* ---------- Orden de la carpeta de Drive ---------- */
// Junto a tu colección solo quedan tus hojas; lo que genera la web va a subcarpetas.
const CARPETA_DATOS = 'Datos de la web';       // índices y cachés internas (no hace falta tocarlas)
const CARPETA_EXPORT = 'Exportaciones';        // archivos «figuras para valorar», «figuras sin foto»…
function subcarpeta_(nombre) {
  const padre = carpetaColeccion_(), it = padre.getFoldersByName(nombre);
  return it.hasNext() ? it.next() : padre.createFolder(nombre);
}
function carpetaDatos_() { return subcarpeta_(CARPETA_DATOS); }
function carpetaExport_() { return subcarpeta_(CARPETA_EXPORT); }

function reglasOrdenDrive_() { return [
  [/^(indice_plantilla|integrantes|estado_precios_mercado)\.json$|^fotos_unicron.*\.json$/i, CARPETA_DATOS],
  [/^figuras_(para_valorar|sin_foto)_.*\.json$/i, CARPETA_EXPORT],
  [/^Coleccion_Transformers_\d{4}-\d{2}-\d{2}.*\.xlsx$/i, CARPETA_COPIAS],
  [/^archivo_imagenes\.json$/i, CARPETA_ARCHIVO]
]; }

/** Botón «Ordenar la carpeta»: mueve a su subcarpeta los archivos sueltos que ha generado la web.
 *  No toca tus hojas ni nada que no reconozca (lo lista para que lo veas). */
function ordenarCarpetaDrive() {
  const padre = carpetaColeccion_(), movidos = [], quedan = [], reglas = reglasOrdenDrive_();
  const it = padre.getFiles();
  while (it.hasNext()) {
    const f = it.next(), n = f.getName();
    if (f.getId() === COLECCION_ID || f.getId() === PLANTILLA_ID) continue;
    const regla = reglas.find(r => r[0].test(n));
    if (!regla) { quedan.push(n); continue; }
    f.moveTo(subcarpeta_(regla[1]));
    movidos.push(n + ' → ' + regla[1]);
  }
  Logger.log('Movidos: %s', movidos.join('\n'));
  return { movidos: movidos, quedan: quedan, carpeta: padre.getUrl() };
}


function ajustes_() {
  const props = PropertiesService.getScriptProperties(), trig = ScriptApp.getProjectTriggers();
  let ultimoArchivo = null;
  try { ultimoArchivo = JSON.parse(props.getProperty('ultimoArchivo') || 'null'); } catch (e) { /* nada */ }
  return {
    semanal: trig.some(t => t.getHandlerFunction() === 'copiaSemanal'),
    ultimaCopia: props.getProperty('ultimaCopia') || '',
    archivoAuto: trig.some(t => t.getHandlerFunction() === 'archivarImagenes'),
    archivando: Date.now() - Number(props.getProperty('archivando') || 0) < 7 * 60 * 1000,
    ultimoArchivo: ultimoArchivo
  };
}

function estadoAjustes() { return ajustes_(); }

/** Desde Ajustes → Fotos: copia en Drive las fotos que falten, sola cada 10 minutos hasta terminar. */
function activarFotosDrive() {
  activarArchivoAutomatico();
  return ajustes_();
}
/** Vuelve a dar por pendientes las fotos que se dieron por perdidas y pone en marcha el guardado. */
function reintentarFotosPerdidas() {
  const props = PropertiesService.getScriptProperties();
  if (Date.now() - Number(props.getProperty('archivando') || 0) < 7 * 60 * 1000) throw new Error('hay una pasada en marcha ahora mismo. Prueba dentro de unos minutos.');
  props.setProperty('archivando', String(Date.now())); // que no empiece una pasada mientras se cambia la lista
  let n = 0;
  try {
    const est = leerArchivo_();
    Object.keys(est.img).forEach(u => { if (est.img[u] === '') { delete est.img[u]; n++; } });
    est.fallos = {};
    if (n) { guardarArchivo_(est); CacheService.getScriptCache().remove('archivo'); }
  } finally { props.deleteProperty('archivando'); }
  if (n) activarArchivoAutomatico();
  return { ajustes: ajustes_(), enlaces: n };
}
function desactivarFotosDrive() {
  desactivarArchivoAutomatico();
  return ajustes_();
}

function quitarDisparadores_() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'copiaSemanal')
    .forEach(t => ScriptApp.deleteTrigger(t));
}

/** Encuentra la fila aunque se haya movido (si editaste la hoja con la página abierta).
 *  Si hay varias copias de la figura, clave.copia (1, 2…) dice cuál es: así no se cambia otra por error. */
function localizar_(sh, cab, fila, clave) {
  const f = localizarEn_(clavesDe_(sh, cab), fila, clave);
  if (!f) throw new Error('No encuentro «' + clave.figura + '» en la pestaña «' + sh.getName() + '». Recarga la página.');
  return f;
}
/** Lo mismo con las claves ya leídas (la posición 0 es la fila 2). Devuelve 0 si no está. */
function localizarEn_(claves, fila, clave) {
  const k = clave_(clave.figura, clave.anio, clave.codigo), iguales = [];
  claves.forEach((x, i) => { if (x === k) iguales.push(i + 2); });
  if (iguales.length > 1 && clave.copia && iguales[clave.copia - 1]) return iguales[clave.copia - 1];
  return iguales.indexOf(fila) >= 0 ? fila : (iguales[0] || 0);
}
/** Todas las claves de una pestaña, para buscar muchas filas leyendo la hoja una sola vez. */
function clavesDe_(sh, cab) {
  const n = sh.getLastRow() - 1;
  return n >= 1 ? sh.getRange(2, 1, n, cab.lista.length).getValues().map(r => claveFila_(cab, r)) : [];
}

function escribir_(sh, cab, fila, valores) {
  const nc = cab.lista.length;
  const actual = sh.getRange(fila, 1, 1, nc).getValues()[0];
  const cambiadas = [];
  Object.keys(valores).forEach(h => {
    if ((EDITABLES.indexOf(h) < 0 && CORREGIBLES.indexOf(h) < 0) || !(h in cab.mapa)) return;
    let v = valores[h];
    if (v === null || v === undefined) v = '';
    if (NUMERICAS.indexOf(h) >= 0 && v !== '') {
      const num = numero_(v);
      if (num === '') throw new Error('«' + h + '» tiene que ser un número.');
      v = num;
    } else if (typeof v === 'string') {
      v = v.trim();
      if (/^\d+$/.test(v) && /caja/i.test(h)) v = Number(v);
      // «3-4» o «1/2» se volverían una fecha, y «=…» o «+…» una fórmula: esas celdas se guardan como texto.
      else if (/^[=+]|^\d{1,4}[-\/.]\d{1,2}([-\/.]\d{1,4})?$/.test(v)) sh.getRange(fila, cab.mapa[h] + 1).setNumberFormat('@');
    }
    actual[cab.mapa[h]] = v;
    cambiadas.push(cab.mapa[h]);
  });
  // Escribe por tramos seguidos para no pisar el enlace del catálogo.
  cambiadas.sort((a, b) => a - b);
  let i = 0;
  while (i < cambiadas.length) {
    let j = i;
    while (j + 1 < cambiadas.length && cambiadas[j + 1] === cambiadas[j] + 1) j++;
    const desde = cambiadas[i], hasta = cambiadas[j];
    sh.getRange(fila, desde + 1, 1, hasta - desde + 1).setValues([actual.slice(desde, hasta + 1)]);
    i = j + 1;
  }
}

function insertarFila_(sh, cab, c) {
  const nueva = c.nueva || {};
  const nc = cab.lista.length;
  let datos = null, rt = null;
  const k = clave_(c.clave.figura, c.clave.anio, c.clave.codigo);

  if (nueva.manual) {
    // Figura que no está en la plantilla: solo los datos de catálogo que has escrito.
    datos = {};
    CATALOGO_A_MANO.forEach(h => { if (nueva.manual[h] !== undefined) datos[h] = String(nueva.manual[h]).trim(); });
    if (!datos['Figura']) throw new Error('Falta el nombre de la figura.');
    datos['Fuente'] = 'Añadida a mano.';
  } else if (nueva.copiaDe) {
    const f = localizar_(sh, cab, nueva.copiaDe, Object.assign({}, c.clave, { copia: nueva.copia || 0 }));
    const v = sh.getRange(f, 1, 1, nc).getValues()[0];
    datos = {};
    cab.lista.forEach((h, j) => { if (h) datos[h] = v[j]; });
    if ('Enlace' in cab.mapa) rt = sh.getRange(f, cab.mapa['Enlace'] + 1).getRichTextValue();
  } else {
    const tpl = abrir_(PLANTILLA_ID, 'la plantilla').getSheetByName(c.linea);
    if (!tpl) throw new Error('La plantilla no tiene la línea «' + c.linea + '».');
    const tcab = cabecera_(tpl);
    const tn = tcab.lista.length;
    let tf = nueva.plantillaFila;
    if (!(tf >= 2 && tf <= tpl.getLastRow() && claveFila_(tcab, tpl.getRange(tf, 1, 1, tn).getValues()[0]) === k)) {
      tf = 0;
      const n = tpl.getLastRow() - 1;
      const vals = n >= 1 ? tpl.getRange(2, 1, n, tn).getValues() : [];
      for (let i = 0; i < vals.length; i++) if (claveFila_(tcab, vals[i]) === k) { tf = i + 2; break; }
      if (!tf) throw new Error('No encuentro «' + c.clave.figura + '» en la plantilla.');
    }
    const v = tpl.getRange(tf, 1, 1, tn).getValues()[0];
    datos = {};
    tcab.lista.forEach((h, j) => { if (h) datos[h] = v[j]; });
    if ('Enlace' in tcab.mapa) rt = tpl.getRange(tf, tcab.mapa['Enlace'] + 1).getRichTextValue();
  }

  // Dónde va la fila nueva: justo después de la que le precede en la plantilla.
  let fila;
  const ultima = sh.getLastRow();
  if (ultima < 2) {
    fila = 2;
    if (sh.getMaxRows() < 2) sh.insertRowAfter(1);
  } else {
    const despues = Math.min(Math.max(Number(nueva.despuesDe) || 1, 1), ultima);
    sh.insertRowAfter(despues);
    fila = despues + 1;
    const modelo = fila === 2 ? 3 : despues; // una fila de datos de la que copiar el formato
    sh.getRange(modelo, 1, 1, nc).copyFormatToRange(sh, 1, nc, fila, fila);
  }

  const fuera = EDITABLES.concat(['Enlace']);
  const filaVals = cab.lista.map(h => (h && fuera.indexOf(h) < 0 && datos[h] !== undefined) ? datos[h] : '');
  sh.getRange(fila, 1, 1, nc).setValues([filaVals]);
  if ('Enlace' in cab.mapa && rt && rt.getText()) sh.getRange(fila, cab.mapa['Enlace'] + 1).setRichTextValue(rt);
  if ('Foto (URL)' in datos && !(c.valores && c.valores['Foto (URL)'])) {
    c.valores = c.valores || {};
    c.valores['Foto (URL)'] = aHttps_(datos['Foto (URL)']);
  }
  return fila;
}

/** Crea en tu colección la pestaña de una línea nueva, copiando el formato de otra y en su sitio cronológico. */
function crearPestana_(ss, nombre) {
  const orden = indice_(version_()).lineas.map(l => l.n);
  const modelo = ss.getSheets().filter(s => NO_SON_LINEAS.indexOf(s.getName()) < 0)[0];
  if (!modelo) throw new Error('Tu colección no tiene ninguna pestaña de línea que sirva de modelo.');
  const sh = modelo.copyTo(ss).setName(nombre);
  const ultima = sh.getLastRow();
  if (ultima > 2) sh.deleteRows(3, ultima - 2);
  if (ultima >= 2) sh.getRange(2, 1, 1, sh.getLastColumn()).clearContent();

  const pos = orden.indexOf(nombre);
  const siguiente = ss.getSheets().filter(s => {
    const n = s.getName();
    if (n === nombre || n === 'Resumen') return false;
    if (NO_SON_LINEAS.indexOf(n) >= 0) return true;
    const p = orden.indexOf(n);
    return pos >= 0 && p > pos;
  })[0];
  ss.setActiveSheet(sh);
  ss.moveActiveSheet(siguiente ? siguiente.getIndex() : ss.getNumSheets());
  anadirAlResumen_(ss, nombre, orden, cabecera_(sh));
  return sh;
}

function letra_(n) {
  let s = '';
  while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
  return s;
}

function anadirAlResumen_(ss, nombre, orden, cab) {
  const rs = ss.getSheetByName('Resumen');
  if (!rs || rs.getLastRow() < 2) return;
  const colA = rs.getRange(1, 1, rs.getLastRow(), 1).getValues().map(r => String(r[0]).trim());
  const iCab = colA.indexOf('Línea') + 1, iTot = colA.indexOf('Total') + 1;
  if (iCab < 1 || iTot < 1) return;
  const pos = orden.indexOf(nombre);
  let destino = iTot;
  // Una línea propia (que no está en la plantilla) va al final, justo antes del total.
  if (pos >= 0) for (let r = iCab + 1; r < iTot; r++) {
    const o = orden.indexOf(colA[r - 1]);
    if (o < 0 || o > pos) { destino = r; break; }
  }
  rs.insertRowBefore(destino);
  const total = iTot + 1;
  const modelo = destino > iCab + 1 ? destino - 1 : destino + 1;
  if (modelo !== total) rs.getRange(modelo, 1, 1, 11).copyFormatToRange(rs, 1, 11, destino, destino);

  rs.getRange(destino, 1).setValue(nombre);
  rs.getRange(destino, 2, 1, 10).setFormulas([formulasResumen_(nombre, destino, cab, lugaresResumen_(rs, iCab))]);
  const p1 = iCab + 1, p2 = total - 1;
  const fTot = [];
  for (let c = 2; c <= 11; c++) {
    const l = letra_(c);
    fTot.push(l === 'D' ? '=IF(B' + total + '=0,0,C' + total + '/B' + total + ')' : '=SUM(' + l + p1 + ':' + l + p2 + ')');
  }
  rs.getRange(total, 2, 1, 10).setFormulas([fTot]);
}

/* ======================= Fotos de Unicron ======================= */

/**
 * Rellena «Foto (URL)» en las filas que enlazan a una ficha de Unicron y no tienen foto.
 * Primero tu colección y después la plantilla (así las figuras que añadas luego ya traen foto).
 * Ejecútala desde el editor (desplegable de funciones › rellenarFotos › Ejecutar).
 * Para antes del límite de 6 minutos de Google: si en el registro pone «Faltan…», vuelve a ejecutarla.
 * Lo que ya ha mirado se apunta en fotos_unicron.json (en tu carpeta) para no repetirlo.
 */
function rellenarFotos() {
  comprobarIds_();
  const inicio = Date.now(), LIMITE = 5 * 60 * 1000;
  const cache = leerCacheFotos_();
  const esDeUnicron = f => /^https?:\/\/(?:www\.)?unicron\.(?:us|com)\//i.test(String(f || ''));
  const A = api_();
  let nuevas = 0, consultas = 0, pendientes = 0, cortado = false;
  for (const [id, nombreLibro] of [[COLECCION_ID, 'tu colección'], [PLANTILLA_ID, 'la plantilla']]) {
    // 1. Lee de golpe el enlace y la foto de todas las pestañas.
    const nombres = nombresPestanas_(id).filter(n => NO_SON_LINEAS.indexOf(n) < 0);
    const todas = {};
    for (let k = 0; k < nombres.length; k += 25) Object.assign(todas, leerVarias_(id, nombres.slice(k, k + 25), true));
    // 2. Qué filas no tienen foto y enlazan a una ficha de Unicron.
    const falta = [];
    nombres.forEach(n => {
      const t = todas[n];
      if (!t || !('Foto (URL)' in t.mapa)) return;
      t.filas.forEach(o => {
        const f = String(o['Foto (URL)'] || '').trim();
        if (!esFichaUnicron_(o._url)) return;
        // vacía, o puesta antes desde Unicron (se revisa por si era la de otra figura)
        if (!f) falta.push([n, o._fila, o._url, '']);
        else if (esDeUnicron(f) && (!(o._url in cache) || aHttps_(f) !== aHttps_(cache[o._url] || ''))) falta.push([n, o._fila, o._url, f]);
      });
    });
    // 3. Consulta solo las fichas que aún no se han mirado nunca (10 a la vez).
    const porMirar = [...new Set(falta.map(x => x[2]).filter(u => !(u in cache)))];
    let i = 0;
    while (i < porMirar.length) {
      if (Date.now() - inicio > LIMITE) { cortado = true; break; }
      const lote = porMirar.slice(i, i + 10);
      i += 10;
      const resp = descargar_(lote, true);
      consultas += lote.length;
      resp.forEach((r, j) => { if (r) cache[lote[j]] = r.getResponseCode() === 200 ? fotoDeUnicron_(r.getContentText(), lote[j]) : ''; });
      if (consultas % 100 === 0) guardarCacheFotos_(cache);
      Utilities.sleep(250); // sin agobiar a la web
    }
    pendientes += porMirar.length - Math.min(i, porMirar.length);
    guardarCacheFotos_(cache);
    // 4. Escribe solo las celdas que ganan foto.
    // Pone la buena; si la ficha no tiene foto propia, quita la que se había puesto de otra figura.
    const cambios = falta.filter(x => (x[2] in cache) && aHttps_(cache[x[2]] || '') !== aHttps_(x[3])).map(([n, f, u]) => [n, f, aHttps_(cache[u] || '')]);
    if (cambios.length) {
      if (A) {
        for (let k = 0; k < cambios.length; k += 500) {
          A.Spreadsheets.Values.batchUpdate({
            valueInputOption: 'RAW',
            data: cambios.slice(k, k + 500).map(([n, f, v]) => ({ range: q_(n) + '!' + letra_(todas[n].mapa['Foto (URL)'] + 1) + f, values: [[v]] }))
          }, id);
        }
      } else {
        const ss = abrir_(id, nombreLibro);
        cambios.forEach(([n, f, v]) => ss.getSheetByName(n).getRange(f, todas[n].mapa['Foto (URL)'] + 1).setValue(v));
      }
      nuevas += cambios.length;
    }
    if (cortado) break;
  }
  CacheService.getScriptCache().remove('version');
  if (cortado || pendientes) Logger.log('Pasada terminada: %s fotos puestas, %s fichas consultadas. Faltan fichas por mirar: vuelve a ejecutar rellenarFotos.', nuevas, consultas);
  else Logger.log('Terminado. Fotos puestas en esta pasada: %s (fichas consultadas: %s).', nuevas, consultas);
  return !(cortado || pendientes);
}

/** Repite rellenarFotos cada 10 minutos hasta terminar (y luego se para sola). */
function activarFotosUnicronAutomatico() {
  desactivarFotosUnicronAutomatico();
  ScriptApp.newTrigger('rellenarFotosAuto_').timeBased().everyMinutes(10).create();
  Logger.log('Activado: revisará las fotos de Unicron cada 10 minutos y se parará sola al terminar.');
  rellenarFotosAuto_();
}

function desactivarFotosUnicronAutomatico() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'rellenarFotosAuto_').forEach(t => ScriptApp.deleteTrigger(t));
}

function rellenarFotosAuto_() {
  const props = PropertiesService.getScriptProperties();
  if (Date.now() - Number(props.getProperty('fotosUnicronEnMarcha') || 0) < 7 * 60 * 1000) return;
  props.setProperty('fotosUnicronEnMarcha', String(Date.now()));
  try { if (rellenarFotos()) desactivarFotosUnicronAutomatico(); }
  finally { props.deleteProperty('fotosUnicronEnMarcha'); }
}

function esFichaUnicron_(u) {
  return /^https?:\/\/www2\.unicron\.com\/\d{4}-transformers\/.+\/\d+[^\/]*$/i.test(String(u || ''));
}

// La foto de la figura es la que lleva alt="box_pic". Más abajo, en «You may also be interested in…», salen
// otras figuras al azar con fotos de la misma carpeta: esas no valen (de ahí salía, por ejemplo, Cheetor en Convoy).
function fotoDeUnicron_(html, base) {
  html = String(html || '');
  const corte = html.search(/also_interested|be intrest?ed in/i);
  if (corte > 0) html = html.slice(0, corte);
  const m = /<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*\balt=["']box_pic["']/i.exec(html) || /<img\b[^>]*\balt=["']box_pic["'][^>]*\bsrc=["']([^"']+)["']/i.exec(html);
  if (!m) return '';
  let u = m[1].replace(/&amp;/g, '&').trim();
  if (/^\/\//.test(u)) u = 'https:' + u;
  else if (/^\//.test(u)) u = base.replace(/^(https?:\/\/[^\/]+).*$/, '$1') + u;
  else if (!/^https?:/i.test(u)) u = base.replace(/[^\/]*$/, '') + u;
  return aHttps_(u);
}

/** Las fotos de Unicron cargan por https aunque su web las enlace con http. */
function aHttps_(u) {
  return String(u || '').replace(/^http:\/\/((?:www\.)?unicron\.(?:us|com)\/)/i, 'https://$1');
}

function leerCacheFotos_() {
  const id = PropertiesService.getScriptProperties().getProperty('fotosId2');
  if (id) {
    try { const f = DriveApp.getFileById(id); if (!f.isTrashed()) return JSON.parse(f.getBlob().getDataAsString()); } catch (e) { /* se crea de nuevo */ }
  }
  return {};
}

function guardarCacheFotos_(cache) {
  const props = PropertiesService.getScriptProperties();
  const json = JSON.stringify(cache);
  const id = props.getProperty('fotosId2');
  if (id) {
    try { const f = DriveApp.getFileById(id); if (!f.isTrashed()) { f.setContent(json); return; } } catch (e) { /* se crea de nuevo */ }
  }
  const f = carpetaDatos_().createFile('fotos_unicron_v2.json', json, 'application/json');
  props.setProperty('fotosId2', f.getId());
}

/** Plan B para fotos servidas solo por http (la página es https y el navegador puede bloquearlas):
 *  las descarga Google y se las pasa a la página. Se guardan 6 horas en caché. */
function fotoDatos(url) {
  url = String(url || '');
  if (!/^http:\/\//i.test(url)) return '';
  const cache = CacheService.getScriptCache();
  const k = 'f' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, url));
  const hit = cache.get(k);
  if (hit) return hit;
  const r = descargar_([url], false)[0];
  if (!r || r.getResponseCode() !== 200) return '';
  const b = r.getBlob(), tipo = b.getContentType() || '';
  if (!/^image\//i.test(tipo)) return '';
  const datos = 'data:' + tipo + ';base64,' + Utilities.base64Encode(b.getBytes());
  if (datos.length < 100000) cache.put(k, datos, 21600);
  return datos;
}

/** Fórmulas de una fila del Resumen. «En tu lista» no cuenta las descartadas. */
/** Los dos sitios que cuenta el Resumen, leídos de sus propias cabeceras («Figuras en …»). */
function lugaresResumen_(rs, iCab) { return rs.getRange(iCab, 7, 1, 2).getValues()[0].map(x => String(x).replace(/^\s*Figuras en\s+/i, '').trim().replace(/"/g, '')); }

function formulasResumen_(nombre, r, cab, lugares) {
  const L = h => letra_((cab.mapa[h] || 0) + 1);
  const q = "'" + nombre.replace(/'/g, "''") + "'!";
  const A = q + L('Tengo') + '2:' + L('Tengo') + '3000';
  const B = q + L('Figura') + '2:' + L('Figura') + '3000';
  const Q = q + L('Figura: lugar') + '2:' + L('Figura: lugar') + '3000';
  const U = q + L('Precio compra (€)') + '2:' + L('Precio compra (€)') + '3000';
  const V = q + L('Valor est. (€)') + '2:' + L('Valor est. (€)') + '3000';
  return ['=COUNTA(' + B + ')-COUNTIF(' + A + ',"Descartada")', '=COUNTIF(' + A + ',"Sí")', '=IF(B' + r + '=0,0,C' + r + '/B' + r + ')',
    '=COUNTIF(' + A + ',"Wishlist")', '=COUNTIF(' + A + ',"Pedida")',
    '=COUNTIFS(' + A + ',"Sí",' + Q + ',"' + lugares[0] + '")', '=COUNTIFS(' + A + ',"Sí",' + Q + ',"' + lugares[1] + '")',
    '=SUMIF(' + A + ',"Sí",' + U + ')', '=SUMIF(' + A + ',"Sí",' + V + ')', '=J' + r + '-I' + r];
}

/* ======================= Puesta al día (ejecutar una vez) ======================= */

/**
 * Ejecútala una vez desde el editor tras actualizar el código:
 *  1. Pasa a https las fotos de Unicron ya apuntadas (en tu colección y en la plantilla).
 *  2. Añade «Descartada» a la lista de «Tengo», con su desplegable y la fila en gris.
 *  3. Rehace las fórmulas del Resumen para que las descartadas no cuenten.
 */
function actualizarColeccion() {
  comprobarIds_();
  const col = abrir_(COLECCION_ID, 'tu colección'), pla = abrir_(PLANTILLA_ID, 'la plantilla');
  let fotos = 0;
  [col, pla].forEach(ss => ss.getSheets().forEach(sh => {
    if (NO_SON_LINEAS.indexOf(sh.getName()) >= 0) return;
    const cab = cabecera_(sh), iF = cab.mapa['Foto (URL)'], n = sh.getLastRow() - 1;
    if (iF === undefined || n < 1) return;
    const rango = sh.getRange(2, iF + 1, n, 1), v = rango.getValues();
    let cambio = false;
    v.forEach(x => { const u = aHttps_(x[0]); if (u !== String(x[0] || '')) { x[0] = u; cambio = true; fotos++; } });
    if (cambio) rango.setValues(v);
  }));
  const cache = leerCacheFotos_();
  Object.keys(cache).forEach(k => { cache[k] = aHttps_(cache[k]); });
  if (Object.keys(cache).length) guardarCacheFotos_(cache);

  const li = col.getSheetByName('Listas');
  if (li) {
    const n = Math.max(li.getLastRow() - 1, 1);
    const vals = li.getRange(2, 1, n, 1).getValues().map(x => String(x[0]).trim());
    if (vals.indexOf('Descartada') < 0) li.getRange(vals.filter(Boolean).length + 2, 1).setValue('Descartada');
  }
  col.getSheets().forEach(sh => {
    if (NO_SON_LINEAS.indexOf(sh.getName()) >= 0) return;
    const cab = cabecera_(sh), iT = cab.mapa['Tengo'];
    if (iT === undefined) return;
    const filas = Math.max(sh.getMaxRows() - 1, 1);
    if (li) sh.getRange(2, iT + 1, filas, 1).setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInRange(li.getRange('A2:A12'), true).setAllowInvalid(false).build());
    const reglas = sh.getConditionalFormatRules();
    const ya = reglas.some(rg => { const b = rg.getBooleanCondition(); return b && b.getCriteriaValues().join(' ').indexOf('Descartada') >= 0; });
    if (!ya) {
      const L = letra_(iT + 1);
      reglas.push(SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$' + L + '2="Descartada"')
        .setBackground('#EEEEEE').setFontColor('#8A8F98').setRanges([sh.getRange(2, 1, filas, cab.lista.length)]).build());
      sh.setConditionalFormatRules(reglas);
    }
  });

  const rs = col.getSheetByName('Resumen');
  let filasResumen = 0;
  if (rs) {
    const colA = rs.getRange(1, 1, rs.getLastRow(), 1).getValues().map(x => String(x[0]).trim());
    const iCab = colA.indexOf('Línea') + 1, iTot = colA.indexOf('Total') + 1;
    for (let r = iCab + 1; iCab > 0 && r < iTot; r++) {
      const sh = col.getSheetByName(colA[r - 1]);
      if (!sh) continue;
      rs.getRange(r, 2, 1, 10).setFormulas([formulasResumen_(colA[r - 1], r, cabecera_(sh), lugaresResumen_(rs, iCab))]);
      filasResumen++;
    }
  }
  CacheService.getScriptCache().remove('version');
  Logger.log('Fotos pasadas a https: %s. «Descartada» añadida. Filas del Resumen rehechas: %s.', fotos, filasResumen);
}

/* ======================= Archivo de imágenes en Drive ======================= */
/*
 * Guarda en tu Drive una copia de los logos y de las fotos de cada figura, para no depender de TFU,
 * Unicron o TFWiki. La página sigue usando las webs (es más rápido) y solo tira de la copia si fallan.
 *
 *   Carpeta «Archivo de imágenes», junto a tu colección:
 *     Logos/<línea>.png
 *     Fotos/<línea>/<figura>.jpg          (miniaturas: primera pasada)
 *     Fotos grandes/<línea>/<figura>.jpg  (fotos grandes de TFU: segunda pasada)
 *
 * archivarImagenes(): ejecútala a mano (cada pasada dura unos 5 minutos) o deja que siga sola
 * con activarArchivoAutomatico(); se desactiva sola al terminar. Lo ya guardado no se repite.
 * La copia semanal también la lanza, para ir guardando lo nuevo.
 */
const CARPETA_ARCHIVO = 'Archivo de imágenes';
const NOMBRE_ARCHIVO_JSON = 'archivo_imagenes.json';

function archivarImagenes() {
  comprobarIds_();
  const props = PropertiesService.getScriptProperties();
  const enMarcha = Number(props.getProperty('archivando') || 0);
  if (Date.now() - enMarcha < 7 * 60 * 1000) { Logger.log('Ya hay una pasada en marcha; espera unos minutos.'); return false; }
  props.setProperty('archivando', String(Date.now()));
  try {
    const inicio = Date.now(), LIMITE = 5 * 60 * 1000;
    const est = leerArchivo_();
    repararArchivoRepetidas_(est);
    const tareas = tareasArchivo_();
    const pendiente = t => !t.cands.some(c => est.img[c]) && t.cands.some(c => !(c in est.img));
    const cola = tareas.filter(pendiente);
    const total = cola.length;
    let nuevas = 0, ultimoGuardado = Date.now(), i = 0;
    est.fallos = est.fallos || {};
    try {
      while (i < cola.length && Date.now() - inicio < LIMITE) {
        const lote = cola.slice(i, i + 8);
        i += 8;
        const urls = lote.map(t => t.cands.filter(c => !(c in est.img))[0]);
        const resp = descargar_(urls, false);
        resp.forEach((r, j) => {
          const t = lote[j], u = urls[j];
          const cod = r ? r.getResponseCode() : 0;
          if (!r || cod === 403 || cod === 429 || cod >= 500) {
            // fallo de red, o la web está caída o saturada: se reintenta en otra pasada; a la tercera se da por perdida
            est.fallos[u] = (est.fallos[u] || 0) + 1;
            if (est.fallos[u] >= 3) { est.img[u] = ''; if (pendiente(t)) cola.push(t); }
            return;
          }
          const blob = cod === 200 ? r.getBlob() : null;
          if (blob && /^image\//i.test(blob.getContentType() || '') && blob.getBytes().length > 200) {
            const carpeta = carpetaRuta_(est, t.carpeta), nombre = nombreArchivo_(t.nombre, u);
            const ya = carpeta.getFilesByName(nombre); // por si una pasada anterior se cortó antes de apuntarlo
            est.img[u] = ya.hasNext() ? ya.next().getId() : carpeta.createFile(blob.setName(nombre)).getId();
            nuevas++;
          } else {
            est.img[u] = '';
            if (pendiente(t)) cola.push(t); // probará la siguiente foto posible
          }
        });
        if (Date.now() - ultimoGuardado > 20000) { guardarArchivo_(est); ultimoGuardado = Date.now(); }
        Utilities.sleep(300);
      }
    } finally {
      guardarArchivo_(est); // aunque algo falle, lo guardado queda apuntado
    }
    CacheService.getScriptCache().remove('archivo');
    const quedan = tareas.filter(pendiente).length;
    const guardadas = Object.keys(est.img).filter(k => est.img[k]).length;
    const perdidas = tareas.filter(t => t.cands.length && t.cands.every(c => est.img[c] === '')).length;
    props.setProperty('ultimoArchivo', JSON.stringify({ fecha: new Date().toISOString(), nuevas: nuevas, quedan: quedan, guardadas: guardadas, perdidas: perdidas }));
    if (quedan) {
      Logger.log('Pasada terminada: %s imágenes nuevas. Faltan %s (de %s pendientes al empezar). Vuelve a ejecutarla.', nuevas, quedan, total);
    } else {
      Logger.log('Terminado: %s imágenes nuevas. En total hay %s guardadas en «%s».', nuevas, guardadas, CARPETA_ARCHIVO);
      desactivarArchivoAutomatico();
    }
    return !quedan;
  } finally {
    props.deleteProperty('archivando');
  }
}

/** Sigue guardando sola cada 10 minutos hasta terminar (Google permite 90 min al día de ejecuciones automáticas). */
function activarArchivoAutomatico() {
  desactivarArchivoAutomatico();
  ScriptApp.newTrigger('archivarImagenes').timeBased().everyMinutes(10).create();
  Logger.log('Activado: seguirá cada 10 minutos y se parará sola al terminar.');
}

function desactivarArchivoAutomatico() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'archivarImagenes').forEach(t => ScriptApp.deleteTrigger(t));
}

/** Para la página: devuelve, para cada lista de fotos posibles, la copia guardada (como datos) o ''. */
function imagenesArchivadas(listas) {
  const mapa = mapaArchivo_();
  const cache = CacheService.getScriptCache();
  return (listas || []).slice(0, 12).map(cands => {
    const u = (cands || []).map(aHttps_).filter(x => mapa[x])[0] || (cands || []).filter(x => mapa[x])[0];
    if (!u) return '';
    const id = mapa[u], k = 'D:' + id;
    const hit = cache.get(k);
    if (hit) return hit;
    try {
      const b = DriveApp.getFileById(id).getBlob();
      const d = 'data:' + (b.getContentType() || 'image/jpeg') + ';base64,' + Utilities.base64Encode(b.getBytes());
      if (d.length < 100000) cache.put(k, d, 21600);
      return d;
    } catch (e) { return ''; }
  });
}

/** Qué hay que guardar: logos, miniaturas (tu colección primero) y después fotos grandes. */
function tareasArchivo_() {
  const tareas = [], vistas = {};
  const add = (cands, carpeta, nombre) => {
    cands = cands.filter(Boolean);
    if (!cands.length) return;
    const k = cands.join(' ');
    if (vistas[k]) return;
    vistas[k] = true;
    tareas.push({ cands: cands, carpeta: carpeta, nombre: nombre });
  };
  const sLogos = abrir_(COLECCION_ID, 'tu colección').getSheetByName('Logos'), logos = logosDe_(sLogos ? sLogos.getDataRange().getValues() : null);
  Object.keys(logos).forEach(n => add([aHttps_(logos[n])], 'Logos', n));

  const filas = [];
  [[COLECCION_ID, true], [PLANTILLA_ID, false]].forEach(([id]) => {
    const nombres = nombresPestanas_(id).filter(n => NO_SON_LINEAS.indexOf(n) < 0);
    for (let k = 0; k < nombres.length; k += 25) {
      const lote = nombres.slice(k, k + 25);
      const r = leerVarias_(id, lote, true);
      lote.forEach(n => { if (r[n]) r[n].filas.forEach(o => filas.push([n, o])); });
    }
  });
  const tfu = o => {
    const m = /^https?:\/\/(?:www\.)?tfu\.info\/(.+\/)[^\/]+\.html?$/i.exec(String(o._url || ''));
    return m ? 'https://www.tfu.info/' + m[1] : '';
  };
  filas.forEach(([n, o]) => {
    const f = aHttps_(o['Foto (URL)']), d = tfu(o);
    add(f ? [f] : (d ? [d + 'botthumb.jpg', d + 'altthumb.jpg', d + 'facepic.jpg'] : []), 'Fotos/' + n, nombreFigura_(o));
  });
  const integ = leerJsonProp_('integId');
  Object.keys(integ).forEach(u => (integ[u].m || []).forEach(m => {
    if (m.d) add([m.d + 'botthumb.jpg', m.d + 'altthumb.jpg'], 'Fotos/' + (integ[u].l || 'Integrantes'), m.n);
  }));
  filas.forEach(([n, o]) => {
    const d = tfu(o);
    if (d) add([d + 'robotmode.jpg'], 'Fotos grandes/' + n, nombreFigura_(o));
  });
  Object.keys(integ).forEach(u => (integ[u].m || []).forEach(m => {
    if (m.d) add([m.d + 'robotmode.jpg'], 'Fotos grandes/' + (integ[u].l || 'Integrantes'), m.n);
  }));
  return tareas;
}

function leerArchivo_() {
  const id = PropertiesService.getScriptProperties().getProperty('archivoId');
  if (id) {
    try {
      const f = DriveApp.getFileById(id);
      if (!f.isTrashed()) { const e = JSON.parse(f.getBlob().getDataAsString()); e.img = e.img || {}; e.carpetas = e.carpetas || {}; return e; }
    } catch (e) { /* se empieza de nuevo */ }
  }
  return { img: {}, carpetas: {} };
}

function guardarArchivo_(est) {
  const props = PropertiesService.getScriptProperties();
  const json = JSON.stringify(est);
  const id = props.getProperty('archivoId');
  if (id) {
    try { const f = DriveApp.getFileById(id); if (!f.isTrashed()) { f.setContent(json); return; } } catch (e) { /* se crea de nuevo */ }
  }
  const f = carpetaRuta_(est, '').createFile(NOMBRE_ARCHIVO_JSON, json, 'application/json');
  props.setProperty('archivoId', f.getId());
}

function mapaArchivo_() {
  const s = cacheGet_('archivo');
  if (s) return JSON.parse(s);
  const mapa = {};
  const img = leerArchivo_().img;
  Object.keys(img).forEach(k => { if (img[k]) mapa[k] = img[k]; });
  cachePut_('archivo', JSON.stringify(mapa));
  return mapa;
}

/** Carpeta dentro de «Archivo de imágenes» (la crea si no existe). */
function carpetaRuta_(est, ruta) {
  const k = '/' + ruta;
  if (est.carpetas[k]) {
    try { const f = DriveApp.getFolderById(est.carpetas[k]); if (!f.isTrashed()) return f; } catch (e) { /* se busca de nuevo */ }
  }
  let carpeta;
  if (!ruta) {
    const padre = carpetaColeccion_(), it = padre.getFoldersByName(CARPETA_ARCHIVO);
    carpeta = it.hasNext() ? it.next() : padre.createFolder(CARPETA_ARCHIVO);
  } else {
    const partes = ruta.split('/');
    const nombre = partes.pop().replace(/[\\\/:*?"<>|]/g, '-');
    const padre = carpetaRuta_(est, partes.join('/'));
    const it = padre.getFoldersByName(nombre);
    carpeta = it.hasNext() ? it.next() : padre.createFolder(nombre);
  }
  est.carpetas[k] = carpeta.getId();
  return carpeta;
}

// El nombre lleva una huella de la dirección: dos figuras que se llamen igual (hay muchos «Convoy») no comparten archivo.
function nombreArchivo_(nombre, url) {
  const ext = (/\.(jpe?g|png|gif|webp)(?:$|\?)/i.exec(url) || [, 'jpg'])[1].toLowerCase();
  const huella = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, String(url)).slice(0, 4).map(b => ((b + 256) % 256).toString(16).padStart(2, '0')).join('');
  return String(nombre || 'imagen').replace(/[\\\/:*?"<>|]/g, '-').trim().slice(0, 110) + ' ' + huella + '.' + ext;
}

function nombreFigura_(o) {
  return [o['Figura'], o['Código'], o['Año']].map(x => String(x || '').trim()).filter(Boolean).join(' ');
}

/**
 * Arregla el archivo de imágenes: antes, dos figuras con el mismo nombre en una línea acababan con la misma foto
 * (se reutilizaba el archivo «Convoy.jpg», por ejemplo). Quita esas fotos compartidas para que se vuelvan a bajar
 * cada una con su nombre, y manda a la papelera de Drive los archivos repetidos. Se hace solo una vez.
 */
function repararArchivoRepetidas_(est) {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty('archivoReparado')) return 0;
  const porArchivo = {};
  Object.keys(est.img).forEach(u => { const id = est.img[u]; if (id) (porArchivo[id] = porArchivo[id] || []).push(u); });
  let quitadas = 0;
  Object.keys(porArchivo).forEach(id => {
    const us = porArchivo[id];
    if (us.length < 2) return;
    us.forEach(u => { delete est.img[u]; if (est.fallos) delete est.fallos[u]; quitadas++; });
    try { DriveApp.getFileById(id).setTrashed(true); } catch (e) { /* ya no estaba */ }
  });
  guardarArchivo_(est);
  props.setProperty('archivoReparado', String(Date.now()));
  CacheService.getScriptCache().remove('archivo');
  Logger.log('Archivo de imágenes revisado: %s fotos que compartían archivo con otra figura se volverán a bajar.', quitadas);
  return quitadas;
}

/* ======================= Descartar y recuperar por lotes ======================= */

/**
 * c = { linea, nuevas: [{plantillaFila, clave}], cambiar: [{fila, clave}] }
 *  - nuevas: figuras que no estaban en tu colección → se añaden al final de la pestaña como «Descartada».
 *  - cambiar: filas que ya estaban (con «No» o «Wishlist») → su «Tengo» pasa a «Descartada».
 * Nunca toca las que tienes o has pedido.
 */
function descartarLote(c) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const ss = abrir_(COLECCION_ID, 'tu colección');
    let sh = ss.getSheetByName(c.linea);
    if (!sh) sh = crearPestana_(ss, c.linea);
    const cab = cabecera_(sh), nc = cab.lista.length, iT = cab.mapa['Tengo'];

    // 1. Cambiar las que ya estaban.
    const claves = clavesDe_(sh, cab), tengo = claves.length ? sh.getRange(2, iT + 1, claves.length, 1).getValues() : [], celdas = [];
    (c.cambiar || []).forEach(x => {
      const f = localizarEn_(claves, x.fila, x.clave); if (!f) return;
      const t = String(tengo[f - 2][0]).trim(), celda = letra_(iT + 1) + f;
      if (t !== 'Sí' && t !== 'Pedida' && celdas.indexOf(celda) < 0) celdas.push(celda);
    });
    if (celdas.length) sh.getRangeList(celdas).setValue('Descartada');

    // 2. Añadir las nuevas al final, de golpe, copiando su ficha de la plantilla.
    // (si alguna ya está en la pestaña, por ejemplo añadida desde otro dispositivo, no se repite)
    const estan = {}; claves.forEach(k => { estan[k] = true; });
    const nuevas = (c.nuevas || []).filter(x => !estan[clave_(x.clave.figura, x.clave.anio, x.clave.codigo)]);
    if (nuevas.length) {
      const tpl = abrir_(PLANTILLA_ID, 'la plantilla').getSheetByName(c.linea);
      if (!tpl) throw new Error('La plantilla no tiene la línea «' + c.linea + '».');
      const tcab = cabecera_(tpl), tn = tcab.lista.length, tUlt = tpl.getLastRow();
      const tvals = tUlt > 1 ? tpl.getRange(2, 1, tUlt - 1, tn).getValues() : [];
      const trts = (tUlt > 1 && 'Enlace' in tcab.mapa) ? tpl.getRange(2, tcab.mapa['Enlace'] + 1, tUlt - 1, 1).getRichTextValues() : [];
      const porClave = {};
      tvals.forEach((r, i) => { const k = claveFila_(tcab, r); if (!(k in porClave)) porClave[k] = i; });
      const fuera = EDITABLES.concat(['Enlace']);
      const filas = [], enlaces = [];
      nuevas.forEach(x => {
        const k = clave_(x.clave.figura, x.clave.anio, x.clave.codigo);
        let i = x.plantillaFila - 2;
        if (!(i >= 0 && i < tvals.length && claveFila_(tcab, tvals[i]) === k)) i = porClave[k];
        if (i === undefined) return;
        const datos = {};
        tcab.lista.forEach((h, j) => { if (h) datos[h] = tvals[i][j]; });
        filas.push(cab.lista.map(h => h === 'Tengo' ? 'Descartada'
          : h === 'Foto (URL)' ? aHttps_(datos[h] || '')
          : (h && fuera.indexOf(h) < 0 && datos[h] !== undefined) ? datos[h] : ''));
        enlaces.push(trts[i] ? trts[i][0] : null);
      });
      if (filas.length) {
        let desde = sh.getLastRow() + 1;
        if (desde === 2 && sh.getMaxRows() < 2) sh.insertRowAfter(1);
        if (sh.getMaxRows() < desde + filas.length - 1) sh.insertRowsAfter(sh.getMaxRows(), desde + filas.length - 1 - sh.getMaxRows());
        if (desde > 2) sh.getRange(desde - 1, 1, 1, nc).copyFormatToRange(sh, 1, nc, desde, desde + filas.length - 1);
        sh.getRange(desde, 1, filas.length, nc).setValues(filas);
        if ('Enlace' in cab.mapa) {
          const col = cab.mapa['Enlace'] + 1;
          const rts = enlaces.map(rt => [rt && rt.getText() ? rt : SpreadsheetApp.newRichTextValue().setText('').build()]);
          sh.getRange(desde, col, rts.length, 1).setRichTextValues(rts);
        }
      }
    }
    SpreadsheetApp.flush();
    return { linea: c.linea, filas: compactaColeccion_(leerPestana_(sh, false)) };
  } finally {
    lock.releaseLock();
  }
}

/** c = { linea, filas: [{fila, clave}] } → quita esas filas si están como «Descartada». */
function recuperarLote(c) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const ss = abrir_(COLECCION_ID, 'tu colección');
    const sh = ss.getSheetByName(c.linea);
    if (!sh) throw new Error('No encuentro la pestaña «' + c.linea + '» en tu colección.');
    const cab = cabecera_(sh), iT = cab.mapa['Tengo'];
    const filas = [], claves = clavesDe_(sh, cab), tengo = claves.length ? sh.getRange(2, iT + 1, claves.length, 1).getValues() : [];
    (c.filas || []).forEach(x => {
      const f = localizarEn_(claves, x.fila, x.clave);
      if (f && String(tengo[f - 2][0]).trim() === 'Descartada' && filas.indexOf(f) < 0) filas.push(f);
    });
    filas.sort((a, b) => b - a);
    // De abajo arriba y por tramos seguidos, para que no se muevan las filas pendientes.
    let i = 0;
    while (i < filas.length) {
      let j = i;
      while (j + 1 < filas.length && filas[j + 1] === filas[j] - 1) j++;
      const desde = filas[j], cuantas = j - i + 1;
      if (sh.getLastRow() - 1 <= cuantas) {
        // no se pueden borrar todas las filas de datos: la primera se vacía (conserva el formato)
        if (cuantas > 1) sh.deleteRows(desde + 1, cuantas - 1);
        sh.getRange(desde, 1, 1, cab.lista.length).clearContent();
      } else sh.deleteRows(desde, cuantas);
      i = j + 1;
    }
    SpreadsheetApp.flush();
    return { linea: c.linea, filas: compactaColeccion_(leerPestana_(sh, false)) };
  } finally {
    lock.releaseLock();
  }
}

/* ======================= Integrantes de packs (fotos de cada figura) ======================= */
/*
 * Los packs (equipos de Mini-Cons, gift sets, sets de varias figuras) enlazan a la ficha de TFU
 * del primer integrante. Esta parte busca en TFU la ficha de cada uno de los demás, a partir de
 * los nombres de «Contenido» (Incluye: A, B y C), y lo apunta en integrantes.json para no repetirlo.
 */
const NOMBRE_INTEG_JSON = 'integrantes.json';

/** p = [{url, contenido, linea}] → { url: {l, m: [{n, d}]} }  (d = carpeta de TFU del integrante, o '') */
function integrantes(pets, limiteMs) {
  const inicio = Date.now(), LIMITE = limiteMs || 4 * 60 * 1000;
  const est = leerJsonProp_('integId');
  const out = {}, nuevos = [];
  (pets || []).slice(0, 60).forEach(p => {
    if (p.url in est) { out[p.url] = est[p.url]; return; }
    const d0 = /^https?:\/\/(?:www\.)?tfu\.info\/(\d{4})\/([^\/]+)\/([^\/]+)\/[^\/]+\.html?$/i.exec(String(p.url || ''));
    let ms = miembros_(p.contenido);
    // Super-Con / figura con su Mini-Con: «Incluye al Mini-Con X» → [la figura, X]
    if (ms.length === 1 && /Incluye al? (?:Mini-Con|Micron|Minicon)/i.test(String(p.contenido || '')))
      ms = [String(p.figura || '').split(/\s+con\s+/i)[0].replace(/\([^)]*\)/g, '').trim() || 'Principal', ms[0]];
    if (!d0 || ms.length < 2) { est[p.url] = out[p.url] = { l: p.linea, m: [] }; return; }
    const anio = d0[1], fac0 = d0[2], carpeta0 = d0[3];
    const dir0 = 'https://www.tfu.info/' + anio + '/' + fac0 + '/' + carpeta0 + '/';
    // prefijo de la carpeta (IYCrush → «IY», GenCosmos → «Gen»), sacado del integrante que coincide
    let prefijo = '', i0 = -1;
    ms.forEach((m, i) => {
      const cm = camel_(m);
      if (i0 < 0 && cm && carpeta0.toLowerCase().endsWith(cm.toLowerCase())) { i0 = i; prefijo = carpeta0.slice(0, carpeta0.length - cm.length); }
    });
    if (i0 < 0) i0 = 0; // el enlace es la ficha del primero
    const facs = [fac0].concat(['Autobot', 'Decepticon', 'Mini-Con', 'Micron', 'Maximal', 'Predacon', 'Cybertron', 'Destron'].filter(f => f !== fac0));
    nuevos.push({ p: p, ms: ms.map((m, i) => ({ n: m, d: i === i0 ? dir0 : '', cm: camel_(m) })), anio: anio, facs: facs, prefijo: prefijo });
  });
  // Ronda 1: misma carpeta de facción; ronda 2: las demás facciones del mismo año.
  [[0, 1], [1, 9]].forEach(([desde, hasta]) => {
    const pruebas = [];
    nuevos.forEach(x => x.ms.forEach(m => {
      if (m.d || !m.cm) return;
      x.facs.slice(desde, hasta).forEach(f => {
        [x.prefijo + m.cm, m.cm].filter((v, k, a) => v && a.indexOf(v) === k).forEach(c => {
          pruebas.push({ m: m, dir: 'https://www.tfu.info/' + x.anio + '/' + f + '/' + c + '/' });
        });
      });
    }));
    for (let k = 0; k < pruebas.length && Date.now() - inicio < LIMITE; k += 30) {
      const lote = pruebas.slice(k, k + 30).filter(t => !t.m.d);
      if (!lote.length) continue;
      const resp = descargar_(lote.map(t => t.dir + 'botthumb.jpg'), false, true);
      resp.forEach((r, j) => {
        const t = lote[j];
        if (r && !t.m.d && r.getResponseCode() === 200 && /^image\//i.test(r.getBlob().getContentType() || '')) t.m.d = t.dir;
      });
      Utilities.sleep(200);
    }
  });
  if (Date.now() - inicio <= LIMITE) {
    nuevos.forEach(x => { est[x.p.url] = out[x.p.url] = { l: x.p.linea, m: x.ms.map(m => ({ n: m.n, d: m.d })) }; });
  } else {
    // sin tiempo: se devuelve lo encontrado, pero no se apunta, para reintentarlo
    nuevos.forEach(x => { out[x.p.url] = { l: x.p.linea, m: x.ms.map(m => ({ n: m.n, d: m.d })) }; });
  }
  if (nuevos.length) guardarJsonProp_('integId', NOMBRE_INTEG_JSON, est);
  return out;
}

/** «Incluye: A, B y C.» / «Pack de 3 Mini-Cons: A, B, C.» / «Incluye al Mini-Con X.» → [A, B, C] */
function miembros_(contenido) {
  const s = String(contenido || '');
  let m = /Incluye\s*:\s*(.+?)(?:\.\s|\.$|$)/i.exec(s) || /:\s*(.+?)(?:\.\s|\.$|$)/.exec(s);
  let lista = m ? m[1] : '';
  const socio = /Incluye al? (?:Mini-Con|Micron|Minicon)\s+([^.,;]+)/i.exec(s);
  if (!lista && socio) lista = socio[1];
  const out = lista.split(/\s*,\s*|\s+y\s+/).map(x => x.trim()).filter(x => x && x.length < 60);
  // Super-Con con su Mini-Con: el principal no sale en «Contenido», solo el socio.
  return out;
}

function camel_(nombre) {
  return String(nombre || '').replace(/\([^)]*\)/g, ' ').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .split(/[^A-Za-z0-9]+/).filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join('');
}

function leerJsonProp_(prop) {
  const id = PropertiesService.getScriptProperties().getProperty(prop);
  if (id) {
    try { const f = DriveApp.getFileById(id); if (!f.isTrashed()) return JSON.parse(f.getBlob().getDataAsString()); } catch (e) { /* nuevo */ }
  }
  return {};
}

function guardarJsonProp_(prop, nombre, obj) {
  const props = PropertiesService.getScriptProperties();
  const json = JSON.stringify(obj), id = props.getProperty(prop);
  if (id) {
    try { const f = DriveApp.getFileById(id); if (!f.isTrashed()) { f.setContent(json); return; } } catch (e) { /* se crea */ }
  }
  const f = carpetaDatos_().createFile(nombre, json, 'application/json');
  props.setProperty(prop, f.getId());
}

/**
 * Opcional: busca de una vez los integrantes de todos los packs de la plantilla (la página lo hace
 * sola línea a línea al abrirlas). Útil antes de archivarImagenes, para guardar también sus fotos.
 * Si el registro dice «Faltan…», vuelve a ejecutarla.
 */
function buscarIntegrantes() {
  comprobarIds_();
  const inicio = Date.now();
  const hechos = leerJsonProp_('integId');
  const pets = [];
  const nombres = nombresPestanas_(PLANTILLA_ID).filter(n => NO_SON_LINEAS.indexOf(n) < 0);
  for (let k = 0; k < nombres.length; k += 25) {
    const lote = nombres.slice(k, k + 25), r = leerVarias_(PLANTILLA_ID, lote, true);
    lote.forEach(n => (r[n] ? r[n].filas : []).forEach(o => {
      const u = String(o._url || ''), cont = String(o['Contenido'] || '');
      if (/tfu\.info/i.test(u) && /Incluye|:/.test(cont) && !(u in hechos) && !pets.some(p => p.url === u))
        pets.push({ url: u, contenido: cont, linea: n, figura: o['Figura'] });
    }));
  }
  let i = 0;
  while (i < pets.length && Date.now() - inicio < 4 * 60 * 1000) {
    integrantes(pets.slice(i, i + 30), Math.max(30000, 4.5 * 60 * 1000 - (Date.now() - inicio)));
    i += 30;
  }
  if (i < pets.length) Logger.log('Faltan %s packs por mirar: vuelve a ejecutar buscarIntegrantes.', pets.length - i);
  else Logger.log('Terminado: %s packs mirados.', pets.length);
  return i >= pets.length;
}

/* ======================= Todo en automático ======================= */

/**
 * Ejecútala UNA vez y ya puedes apagar el ordenador. Cada 10 minutos hace una pasada de lo que falte,
 * en este orden, y se desactiva sola al acabar:
 *   1. actualizarColeccion (una vez)   2. rellenarFotos   3. buscarIntegrantes   4. archivarImagenes
 * Google permite 90 minutos al día de ejecuciones automáticas: si no le da tiempo, sigue al día siguiente.
 * Para ver por dónde va: Ejecuciones (a la izquierda del editor), o ejecuta estadoAutomatico.
 */
function todoAutomatico() {
  pararAutomatico();
  ScriptApp.newTrigger('pasoAutomatico').timeBased().everyMinutes(10).create();
  Logger.log('En marcha: la primera pasada empieza en unos minutos. Ya puedes cerrar todo.');
}

function pararAutomatico() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'pasoAutomatico').forEach(t => ScriptApp.deleteTrigger(t));
}

function pasoAutomatico() {
  const props = PropertiesService.getScriptProperties();
  const hecho = k => props.getProperty('auto_' + k) === 'sí';
  const marcar = k => props.setProperty('auto_' + k, 'sí');
  if (!hecho('actualizar')) { actualizarColeccion(); marcar('actualizar'); }
  if (!hecho('fotos')) { if (rellenarFotos()) marcar('fotos'); return; }
  if (!hecho('integrantes')) { if (buscarIntegrantes()) marcar('integrantes'); return; }
  if (archivarImagenes()) {
    pararAutomatico();
    Logger.log('Todo terminado: fotos, integrantes e imágenes guardadas en tu Drive.');
  }
}

/** Dice en el registro por qué paso va el modo automático. */
function estadoAutomatico() {
  const props = PropertiesService.getScriptProperties();
  const activo = ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'pasoAutomatico');
  Logger.log('Automático: %s', activo ? 'en marcha' : 'parado');
  ['actualizar', 'fotos', 'integrantes'].forEach(k => Logger.log('  %s: %s', k, props.getProperty('auto_' + k) === 'sí' ? 'hecho' : 'pendiente'));
  const est = leerArchivo_();
  Logger.log('  imágenes guardadas en Drive: %s', Object.keys(est.img).filter(k => est.img[k]).length);
}

/**
 * Descarga varias direcciones a la vez. Si una falla por la red (por ejemplo «Error DNS»),
 * no tumba las demás: esa posición devuelve null y se reintenta otro día.
 */
function descargar_(urls, comoTexto, sinRedirecciones) {
  const pet = u => ({ url: u, muteHttpExceptions: true, followRedirects: !sinRedirecciones });
  try {
    return UrlFetchApp.fetchAll(urls.map(pet));
  } catch (e) {
    return urls.map(u => {
      try { return UrlFetchApp.fetch(u, { muteHttpExceptions: true, followRedirects: !sinRedirecciones }); } catch (e2) { return null; }
    });
  }
}

/* ======================= Valor de la colección ======================= */
/*
 * Tres pestañas nuevas en tu colección (se crean solas la primera vez):
 *   Precios            → cada precio visto: fuente, estado, precio, moneda, fecha, nº de ventas, enlace.
 *                        Es también el historial: nunca se borra nada al importar, solo se añade.
 *   Fuentes de precio  → para cada figura, su página en Transformerland / ActionFigure411 / búsqueda de eBay…
 *   Historial de valor → una foto al mes del valor de cada línea y de la colección entera.
 *
 * «Valor est. (€)» de cada figura se calcula a partir de «Precios»:
 *   1. Si le has puesto un valor a mano (fuente «Manual»), manda el último que pusiste.
 *   2. Si no, la mediana de las últimas 10 ventas (de los últimos 2 años) en el MISMO estado que la tuya:
 *      Precintado / Abierto (caja o cartón, completa o no) / Completa (suelta) / Incompleta (suelta).
 *   3. Si no hay ventas en tu estado, la mediana de todas (y la página avisa de que es de otro estado).
 * Las monedas se pasan a euros con el cambio del día del Banco Central Europeo.
 */
const HOJA_PRECIOS = 'Precios', HOJA_FUENTES = 'Fuentes de precio', HOJA_HISTORIAL = 'Historial de valor';
const CAB_PRECIOS = ['Línea', 'Figura', 'Año', 'Código', 'Fuente', 'Estado', 'Precio', 'Moneda', 'Fecha', 'Ventas', 'Enlace', 'Nota'];
const CAB_FUENTES = ['Línea', 'Figura', 'Año', 'Código', 'Fuente', 'Enlace', 'Confirmado'];
const CAB_HISTORIAL = ['Fecha', 'Línea', 'Figuras', 'Invertido (€)', 'Valor (€)', 'Diferencia (€)'];
const ESTADOS_PRECIO = ['Precintado', 'Abierto', 'Completa', 'Incompleta'];
const HOJA_SALIDA = 'Precios de salida';
const CAB_SALIDA = ['Línea', 'Figura', 'Año', 'Código', 'Precio', 'Moneda', 'Región', 'Fuente', 'Enlace', 'Nota'];
/* Índices de precios de consumo (media anual) para pasar un precio de salida a dinero de hoy.
   España: INE (IPC general), encadenando la variación media anual; 2025 y 2026 son provisionales.
   EE. UU.: BLS (CPI-U, 1982-84 = 100); 2026 es provisional. */
const IPC = {
  ES: (() => {
    const tasas = { 1985: 8.8, 1986: 8.8, 1987: 5.2, 1988: 4.8, 1989: 6.8, 1990: 6.7, 1991: 5.9, 1992: 5.9, 1993: 4.6, 1994: 4.7,
      1995: 4.7, 1996: 3.6, 1997: 2.0, 1998: 1.8, 1999: 2.3, 2000: 3.4, 2001: 3.6, 2002: 3.5, 2003: 3.0, 2004: 3.0, 2005: 3.4,
      2006: 3.5, 2007: 2.8, 2008: 4.1, 2009: -0.3, 2010: 1.8, 2011: 3.2, 2012: 2.4, 2013: 1.4, 2014: -0.2, 2015: -0.5, 2016: -0.2,
      2017: 2.0, 2018: 1.7, 2019: 0.7, 2020: -0.3, 2021: 3.1, 2022: 8.4, 2023: 3.5, 2024: 2.8, 2025: 2.7, 2026: 3.2 };
    const r = { 1984: 100 };
    for (let a = 1985; a <= 2026; a++) r[a] = Math.round(r[a - 1] * (1 + tasas[a] / 100) * 10) / 10;
    return r;
  })(),
  US: { 1984: 103.9, 1985: 107.6, 1986: 109.6, 1987: 113.6, 1988: 118.3, 1989: 124.0, 1990: 130.7, 1991: 136.2, 1992: 140.3,
    1993: 144.5, 1994: 148.2, 1995: 152.4, 1996: 156.9, 1997: 160.5, 1998: 163.0, 1999: 166.6, 2000: 172.2, 2001: 177.1,
    2002: 179.9, 2003: 184.0, 2004: 188.9, 2005: 195.3, 2006: 201.6, 2007: 207.3, 2008: 215.3, 2009: 214.5, 2010: 218.1,
    2011: 224.9, 2012: 229.6, 2013: 233.0, 2014: 236.7, 2015: 237.0, 2016: 240.0, 2017: 245.1, 2018: 251.1, 2019: 255.7,
    2020: 258.8, 2021: 271.0, 2022: 292.7, 2023: 304.7, 2024: 313.7, 2025: 322.0, 2026: 331.0 }
};

/** Lo que necesita la página para la parte de valor. */
function cargarValores() {
  comprobarIds_();
  const ss = abrir_(COLECCION_ID, 'tu colección');
  return {
    // en formato compacto (los nombres de columna una sola vez): menos de la mitad de datos por la red
    precios: tablaCompacta_(ss, HOJA_PRECIOS, CAB_PRECIOS),
    fuentes: tablaCompacta_(ss, HOJA_FUENTES, CAB_FUENTES),
    historial: tablaCompacta_(ss, HOJA_HISTORIAL, CAB_HISTORIAL),
    salida: tablaCompacta_(ss, HOJA_SALIDA, CAB_SALIDA),
    ipc: IPC,
    cambio: tiposCambio_(),
    mensual: ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'fotoValorMensual'),
    categorias: SALIDA_CATEGORIA, sinEstimar: SIN_ESTIMAR,
    mercado: estadoMercado_()
  };
}

/** Añade un precio visto (o un valor a mano: fuente «Manual») y recalcula esa figura. */
function guardarPrecio(p) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const ss = abrir_(COLECCION_ID, 'tu colección');
    const sh = hojaAsegurada_(ss, HOJA_PRECIOS, CAB_PRECIOS);
    const precio = numero_(p.precio);
    if (precio === '' || precio < 0) throw new Error('El precio tiene que ser un número.');
    sh.appendRow([p.linea, p.figura, p.anio, p.codigo, p.fuente || 'Manual', p.estado || '', precio, (p.moneda || 'EUR').toUpperCase(),
      p.fecha || Utilities.formatDate(new Date(), zona_(), 'yyyy-MM-dd'), p.ventas || '', p.enlace || '', p.nota || '']);
    SpreadsheetApp.flush();
    const r = recalcularValores_(ss, [{ linea: p.linea, clave: clave_(p.figura, p.anio, p.codigo) }]);
    return Object.assign(cargarValores(), { coleccion: r.pestanas });
  } finally { lock.releaseLock(); }
}

/** Quita precios: los de una fila concreta (fila) o todos los «Manual» de una figura (soloManual). */
function quitarPrecio(p) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const ss = abrir_(COLECCION_ID, 'tu colección');
    const sh = ss.getSheetByName(HOJA_PRECIOS);
    if (!sh) return cargarValores();
    const k = clave_(p.figura, p.anio, p.codigo);
    const n = sh.getLastRow() - 1;
    const v = n > 0 ? sh.getRange(2, 1, n, CAB_PRECIOS.length).getValues() : [];
    const borrar = [];
    v.forEach((r, i) => {
      const misma = r[0] === p.linea && clave_(r[1], r[2], r[3]) === k;
      if (!misma) return;
      if (p.fila ? i + 2 === p.fila : (p.soloManual && r[4] === 'Manual')) borrar.push(i + 2);
    });
    borrar.sort((a, b) => b - a).forEach(f => sh.deleteRow(f));
    SpreadsheetApp.flush();
    const r = recalcularValores_(ss, [{ linea: p.linea, clave: k }]);
    return Object.assign(cargarValores(), { coleccion: r.pestanas });
  } finally { lock.releaseLock(); }
}

/** Guarda (o cambia) el enlace de una figura en una fuente: Transformerland, ActionFigure411, eBay… */
function guardarFuente(f) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const ss = abrir_(COLECCION_ID, 'tu colección');
    upsertFuentes_(hojaAsegurada_(ss, HOJA_FUENTES, CAB_FUENTES), [f]);
    return cargarValores();
  } finally { lock.releaseLock(); }
}

/**
 * Importa un archivo de precios (el que genere la búsqueda con el navegador, o uno hecho a mano):
 * { fuentes: [{linea, figura, anio, codigo, fuente, enlace, confirmado}],
 *   precios: [{linea, figura, anio, codigo, fuente, estado, precio, moneda, fecha, ventas, enlace, nota}] }
 * No duplica: un precio con la misma fuente, enlace, fecha, estado y precio ya importado se salta.
 */
function importarValores(texto) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    let d;
    try { d = typeof texto === 'string' ? JSON.parse(texto) : texto; } catch (e) { throw new Error('El archivo no es un JSON válido.'); }
    if (d && d.tipo === 'ventas-mercado') { lock.releaseLock(); return importarVentasMercado(d); }
    const ss = abrir_(COLECCION_ID, 'tu colección');
    const nf = upsertFuentes_(hojaAsegurada_(ss, HOJA_FUENTES, CAB_FUENTES), d.fuentes || []);
    const ns = (d.salida || []).length ? upsertSalida_(hojaAsegurada_(ss, HOJA_SALIDA, CAB_SALIDA), d.salida) : 0;
    const sh = hojaAsegurada_(ss, HOJA_PRECIOS, CAB_PRECIOS);
    const n = sh.getLastRow() - 1;
    const ya = {};
    (n > 0 ? sh.getRange(2, 1, n, CAB_PRECIOS.length).getValues() : []).forEach(r => { ya[firmaPrecio_(r)] = true; });
    const nuevas = [];
    (d.precios || []).forEach(p => {
      const precio = numero_(p.precio);
      if (precio === '' || !p.figura) return;
      const fila = [p.linea || '', p.figura, p.anio || '', p.codigo || '', p.fuente || '', estadoValido_(p.estado), precio,
        String(p.moneda || 'USD').toUpperCase(), fechaTexto_(p.fecha), p.ventas || '', p.enlace || '', p.nota || ''];
      const f = firmaPrecio_(fila);
      if (ya[f]) return;
      ya[f] = true;
      nuevas.push(fila);
    });
    if (nuevas.length) sh.getRange(sh.getLastRow() + 1, 1, nuevas.length, CAB_PRECIOS.length).setValues(nuevas);
    SpreadsheetApp.flush();
    const r = recalcularValores_(ss, null);
    return Object.assign(cargarValores(), { coleccion: r.pestanas, resumen: { fuentes: nf, precios: nuevas.length, figuras: r.cambiadas, salida: ns } });
  } finally { lock.releaseLock(); }
}

/** Recalcula «Valor est. (€)» de toda tu colección. También la puedes ejecutar desde el editor. */
function recalcularValores() {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const r = recalcularValores_(abrir_(COLECCION_ID, 'tu colección'), null);
    Logger.log('Valores recalculados: %s figuras cambiadas.', r.cambiadas);
    return Object.assign(cargarValores(), { coleccion: r.pestanas, resumen: { figuras: r.cambiadas } });
  } finally { lock.releaseLock(); }
}

/**
 * Crea un archivo en tu carpeta con tus figuras y sus enlaces conocidos, para buscarles precio
 * (con el navegador, o a mano). Devuelve la dirección del archivo.
 */
function exportarParaValorar() {
  const ss = abrir_(COLECCION_ID, 'tu colección');
  const fuentes = leerTabla_(ss, HOJA_FUENTES, CAB_FUENTES);
  const porClave = {};
  fuentes.forEach(f => { const k = f['Línea'] + '|' + clave_(f['Figura'], f['Año'], f['Código']); (porClave[k] = porClave[k] || []).push({ fuente: f['Fuente'], enlace: f['Enlace'], confirmado: f['Confirmado'] }); });
  const figuras = [];
  nombresPestanas_(COLECCION_ID).filter(n => NO_SON_LINEAS.indexOf(n) < 0).forEach(n => {
    const sh = ss.getSheetByName(n);
    if (!sh) return;
    leerPestana_(sh, true).filas.forEach(o => {
      if (o['Tengo'] !== 'Sí' && o['Tengo'] !== 'Pedida' && o['Tengo'] !== 'Wishlist') return;
      figuras.push({
        linea: n, figura: o['Figura'], anio: o['Año'], codigo: o['Código'], region: o['Región'], clase: o['Clase'], faccion: o['Facción'],
        tengo: o['Tengo'], estado: estadoDeFila_(o), ko: esKO_(o), ficha: o._url || '',
        fuentes: porClave[n + '|' + clave_(o['Figura'], o['Año'], o['Código'])] || []
      });
    });
  });
  const nombre = 'figuras_para_valorar_' + Utilities.formatDate(new Date(), zona_(), 'yyyy-MM-dd') + '.json';
  const f = carpetaExport_().createFile(nombre, JSON.stringify({ creado: new Date().toISOString(), figuras: figuras }, null, 1), 'application/json');
  return { nombre: nombre, url: f.getUrl(), figuras: figuras.length };
}

/** Foto del valor de cada línea y de la colección (lo que tienes). Se ejecuta sola el día 1 si la activas. */
function fotoValorMensual() {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try { return fotoValor_(); } finally { lock.releaseLock(); }
}
function fotoValor_() {
  const ss = abrir_(COLECCION_ID, 'tu colección');
  const sh = hojaAsegurada_(ss, HOJA_HISTORIAL, CAB_HISTORIAL);
  const hoy = Utilities.formatDate(new Date(), zona_(), 'yyyy-MM-dd');
  const filas = [];
  let tN = 0, tI = 0, tV = 0;
  const sal = mapaSalida_(leerTabla_(ss, HOJA_SALIDA, CAB_SALIDA)), tasas = tiposCambio_().tasas;
  nombresPestanas_(COLECCION_ID).filter(n => NO_SON_LINEAS.indexOf(n) < 0).forEach(n => {
    const s = ss.getSheetByName(n);
    if (!s) return;
    let c = 0, inv = 0, val = 0;
    leerPestana_(s, false).filas.forEach(o => {
      if (o['Tengo'] !== 'Sí') return;
      c++; inv += invertidoFila_(o, n, sal, tasas); val += Number(o['Valor est. (€)']) || 0;
    });
    if (!c) return;
    filas.push([hoy, n, c, redondea_(inv), redondea_(val), redondea_(val - inv)]);
    tN += c; tI += inv; tV += val;
  });
  filas.push([hoy, 'TOTAL', tN, redondea_(tI), redondea_(tV), redondea_(tV - tI)]);
  // Si ya había una foto de hoy, se cambia por esta (dos el mismo día estropeaban la gráfica).
  const n0 = sh.getLastRow() - 1, fechas = n0 > 0 ? sh.getRange(2, 1, n0, 1).getValues() : [];
  for (let i = fechas.length - 1; i >= 0; i--) if (fechaTexto_(fechas[i][0]) === hoy) sh.deleteRow(i + 2);
  sh.getRange(sh.getLastRow() + 1, 1, filas.length, CAB_HISTORIAL.length).setValues(filas);
  Logger.log('Foto del valor guardada: %s € en %s figuras.', redondea_(tV), tN);
  return cargarValores();
}

function activarFotoMensual() {
  desactivarFotoMensual();
  ScriptApp.newTrigger('fotoValorMensual').timeBased().onMonthDay(1).atHour(6).create();
  return cargarValores();
}

function desactivarFotoMensual() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'fotoValorMensual').forEach(t => ScriptApp.deleteTrigger(t));
  return cargarValores();
}

/* ---------- Precio de salida ---------- */

/** Guarda (o cambia) el precio de salida de una figura: {linea, figura, anio, codigo, precio, moneda, region, fuente, enlace, nota}. Sin precio, lo quita. */
function guardarSalida(p) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const ss = abrir_(COLECCION_ID, 'tu colección');
    const sh = hojaAsegurada_(ss, HOJA_SALIDA, CAB_SALIDA);
    if (numero_(p.precio) === '') {
      const n = sh.getLastRow() - 1, k = p.linea + '|' + clave_(p.figura, p.anio, p.codigo);
      const v = n > 0 ? sh.getRange(2, 1, n, 4).getValues() : [];
      for (let i = v.length - 1; i >= 0; i--) if (v[i][0] + '|' + clave_(v[i][1], v[i][2], v[i][3]) === k) sh.deleteRow(i + 2);
    } else upsertSalida_(sh, [Object.assign({ fuente: 'Manual' }, p)]);
    return cargarValores();
  } finally { lock.releaseLock(); }
}

function upsertSalida_(sh, lista) {
  const n = sh.getLastRow() - 1;
  const v = n > 0 ? sh.getRange(2, 1, n, CAB_SALIDA.length).getValues() : [];
  const idx = {};
  v.forEach((r, i) => { idx[r[0] + '|' + clave_(r[1], r[2], r[3])] = i + 2; });
  let cambios = 0;
  const nuevas = [];
  lista.forEach(p => {
    const precio = numero_(p.precio);
    if (precio === '' || !p.figura) return;
    const fila = [p.linea || '', p.figura, p.anio || '', p.codigo || '', precio, String(p.moneda || 'USD').toUpperCase(), p.region || '',
      p.fuente || '', p.enlace || '', p.nota || ''];
    const k = fila[0] + '|' + clave_(fila[1], fila[2], fila[3]);
    // Un precio puesto a mano no lo pisa una importación.
    if (idx[k] > 0 && String(v[idx[k] - 2][7]) === 'Manual' && fila[7] !== 'Manual') return;
    if (idx[k] > 0) sh.getRange(idx[k], 1, 1, CAB_SALIDA.length).setValues([fila]);
    else if (idx[k] === -1) nuevas[nuevas.findIndex(x => x[0] + '|' + clave_(x[1], x[2], x[3]) === k)] = fila;
    else { nuevas.push(fila); idx[k] = -1; }
    cambios++;
  });
  if (nuevas.length) sh.getRange(sh.getLastRow() + 1, 1, nuevas.length, CAB_SALIDA.length).setValues(nuevas);
  return cambios;
}

function mapaSalida_(lista) {
  const m = {};
  lista.forEach(o => { m[o['Línea'] + '|' + clave_(o['Figura'], o['Año'], o['Código'])] = o; });
  return m;
}

/** Lo invertido en una figura (€): lo que pagaste o, si no lo pusiste, su precio de salida al cambio de hoy. */
function invertidoFila_(o, linea, sal, tasas) {
  const pagado = numero_(o['Precio compra (€)']);
  if (pagado !== '') return pagado;
  if (esKO_(o)) return 0; // de una KO no se sabe lo que costó si no lo apuntas: el precio oficial no vale
  const s = sal[linea + '|' + clave_(o['Figura'], o['Año'], o['Código'])];
  if (s) return aEuros_(Number(s['Precio']) || 0, s['Moneda'], tasas);
  const est = salidaEstimada_(linea, o['Clase'], o['Año']);
  return est ? aEuros_(est.precio, est.moneda, tasas) : 0;
}

function aEuros_(x, moneda, tasas) {
  moneda = String(moneda || 'EUR').toUpperCase();
  if (moneda === 'EUR') return x;
  if (moneda === 'ESP') return x / 166.386;
  const t = tasas[moneda];
  return t ? x / t : 0;
}

/* ---------- Precio de salida estimado por categoría ---------- */
/*
 * Cuando una figura no tiene precio de salida propio (pestaña «Precios de salida»), se usa el precio
 * habitual de su categoría en EE. UU. ese año. Es una estimación y la web lo dice así.
 * Cada fila: [línea ('*' = cualquiera de Hasbro), categoría, desde, hasta, precio en USD].
 * Las líneas japonesas o sin categorías de Hasbro no se estiman.
 */
const SALIDA_CATEGORIA = [
  ['Beast Machines', 'basic', 1999, 2001, 6.99], ['Robots in Disguise', 'spychanger', 2001, 2003, 4.99],
  ['Robots in Disguise', 'deluxe', 2001, 2003, 9.99], ['Robots in Disguise', 'super', 2001, 2003, 29.99],
  ['Armada', 'mini-con', 2002, 2004, 6.99], ['Armada', 'super-con', 2002, 2004, 9.99], ['Armada', 'max-con', 2002, 2004, 19.99],
  ['Armada', 'giga-con', 2002, 2004, 24.99], ['Armada', 'super base', 2002, 2004, 39.99], ['Energon', 'scout', 2003, 2005, 6.99],
  ['Energon', 'deluxe', 2003, 2005, 9.99], ['Cybertron', 'leader', 2005, 2006, 39.99], ['Alternators', 'alternator', 2003, 2008, 19.99],
  ['Robots in Disguise (2015)', 'legends', 2015, 2018, 7.99], ['WFC Siege', 'micromaster', 2019, 2021, 9.99],
  ['WFC Earthrise', 'micromaster', 2019, 2021, 9.99], ['Power of the Primes', 'prime master', 2017, 2018, 9.99],
  ['Titans Return', 'titan master', 2016, 2017, 9.99],
  ['*', 'basic', 1993, 1999, 4.99], ['*', 'basic', 2000, 2003, 5.99], ['*', 'basic', 2004, 2012, 6.99],
  ['*', 'spychanger', 2004, 2007, 4.99],
  ['*', 'legends', 2007, 2009, 5.99], ['*', 'legends', 2010, 2013, 6.99], ['*', 'legends', 2014, 2015, 7.99], ['*', 'legends', 2016, 2019, 9.99],
  ['*', 'scout', 2004, 2012, 6.99], ['*', 'scout', 2013, 2015, 7.99],
  ['*', 'core', 2019, 2021, 9.99], ['*', 'core', 2022, 2030, 11.99],
  ['*', 'activators', 2008, 2011, 6.99],
  ['*', 'deluxe', 1993, 2006, 9.99], ['*', 'deluxe', 2007, 2009, 10.99], ['*', 'deluxe', 2010, 2012, 12.99], ['*', 'deluxe', 2013, 2016, 14.99],
  ['*', 'deluxe', 2017, 2017, 16.99], ['*', 'deluxe', 2018, 2020, 19.99], ['*', 'deluxe', 2021, 2021, 21.99], ['*', 'deluxe', 2022, 2025, 24.99],
  ['*', 'deluxe', 2026, 2030, 27.99],
  ['*', 'warrior', 2015, 2020, 14.99], ['*', 'warrior', 2021, 2030, 16.99],
  ['*', 'commander', 2011, 2014, 14.99],
  ['*', 'battle master', 2019, 2021, 7.99], ['*', 'battle master', 2022, 2030, 9.99],
  ['*', 'mega', 1996, 2003, 19.99], ['*', 'mega', 2004, 2006, 24.99],
  ['*', 'voyager', 1997, 2009, 19.99], ['*', 'voyager', 2010, 2012, 22.99], ['*', 'voyager', 2013, 2016, 24.99], ['*', 'voyager', 2017, 2021, 29.99],
  ['*', 'voyager', 2022, 2030, 34.99],
  ['*', 'ultra', 1996, 2010, 29.99],
  ['*', 'leader', 2005, 2009, 39.99], ['*', 'leader', 2010, 2012, 44.99], ['*', 'leader', 2013, 2021, 49.99], ['*', 'leader', 2022, 2025, 54.99],
  ['*', 'leader', 2026, 2030, 59.99],
  ['*', 'commander class', 2021, 2025, 89.99], ['*', 'commander class', 2026, 2030, 99.99]
];
const SIN_ESTIMAR = ['Arms Micron', 'Construct-Bots', 'Titanium', 'R.E.D.', 'Bot Shots', 'Kre-O', 'Masterpiece'];

/** {precio, moneda, region, fuente, nota} o null. Lo usan el servidor (lo invertido) y la página. */
function salidaEstimada_(linea, clase, anio) {
  const c = String(clase || '').trim().toLowerCase(), a = parseInt(String(anio || '').slice(0, 4), 10);
  if (!c || isNaN(a) || SIN_ESTIMAR.indexOf(linea) >= 0) return null;
  const f = SALIDA_CATEGORIA.find(r => r[0] === linea && r[1] === c && a >= r[2] && a <= r[3]) ||
            SALIDA_CATEGORIA.find(r => r[0] === '*' && r[1] === c && a >= r[2] && a <= r[3]);
  if (!f) return null;
  return { precio: f[4], moneda: 'USD', region: 'EE. UU.', fuente: 'Estimado por categoría',
    nota: 'Precio habitual de un ' + clase + ' en EE. UU. en ' + a + '; no es el precio exacto de esta figura' };
}

/* ---------- Precios de mercado con el marcador ---------- */
/*
 * Transformerland y ActionFigure411 no dejan entrar a los servidores de Google (responden 403),
 * así que las páginas las lee tu navegador: en Ajustes se prepara un marcador con los enlaces de
 * las figuras que tienes o has pedido; lo pulsas estando en cada web, lee sus páginas de precios
 * despacio y trae las ventas aquí (importarVentasMercado), que quita las repetidas y recalcula.
 */
const MERCADO_FUENTES = {
  Transformerland: { re: /^https:\/\/(www\.)?transformerland\.com\/price\//i, nota: a => 'Precio de venta en la tienda de Transformerland' + (/^TFL-/.test(a) ? ' (TFL ID ' + a.slice(4) + ')' : '') },
  ActionFigure411: { re: /^https:\/\/(www\.)?actionfigure411\.com\/transformers\/.+\.php/i, nota: () => 'Venta en eBay recogida por ActionFigure411; estado deducido del título del anuncio' }
};

/** Figuras que tienes o has pedido: clave → datos. */
function figurasMias_(ss) {
  const mias = {};
  nombresPestanas_(COLECCION_ID).filter(n => NO_SON_LINEAS.indexOf(n) < 0).forEach(n => {
    const sh = ss.getSheetByName(n);
    if (!sh) return;
    leerPestana_(sh, false).filas.forEach(o => {
      // las KO no: su precio no es el de la original que listan Transformerland y ActionFigure411
      if ((o['Tengo'] === 'Sí' || o['Tengo'] === 'Pedida') && !esKO_(o)) mias[n + '|' + clave_(o['Figura'], o['Año'], o['Código'])] = { l: n, f: o['Figura'], a: o['Año'], c: o['Código'] };
    });
  });
  return mias;
}

function colaMercado_(ss, mias) {
  mias = mias || figurasMias_(ss);
  const vistos = {};
  return leerTabla_(ss, HOJA_FUENTES, CAB_FUENTES).filter(f => {
    const fu = MERCADO_FUENTES[f['Fuente']], u = String(f['Enlace'] || '').trim(), k = u + '|' + f['Línea'] + '|' + f['Figura'];
    if (!fu || !fu.re.test(u) || f['Confirmado'] === 'No') return false;
    if (!mias[f['Línea'] + '|' + clave_(f['Figura'], f['Año'], f['Código'])] || vistos[k]) return false;
    vistos[k] = true;
    return true;
  }).map(f => ({ l: f['Línea'], f: f['Figura'], a: f['Año'], c: f['Código'], fu: f['Fuente'], u: String(f['Enlace']).trim() }));
}

/** Lo que necesita el marcador: la dirección de esta web, los enlaces y desde qué fecha hay ventas nuevas. */
function datosMarcador() {
  limpiarMercadoAntiguo_();
  const ss = abrir_(COLECCION_ID, 'tu colección'), mias = figurasMias_(ss), cola = colaMercado_(ss, mias);
  const ult = {};
  leerTabla_(ss, HOJA_PRECIOS, CAB_PRECIOS).forEach(p => {
    const k = p['Línea'] + '|' + clave_(p['Figura'], p['Año'], p['Código']) + '|' + p['Fuente'], f = fechaTexto_(p['Fecha']);
    if (!ult[k] || f > ult[k]) ult[k] = f;
  });
  cola.forEach(x => { const d = ult[x.l + '|' + clave_(x.f, x.a, x.c) + '|' + x.fu]; if (d) x.d = d; });
  const conEnlace = {};
  cola.forEach(x => { conEnlace[x.l + '|' + clave_(x.f, x.a, x.c)] = true; });
  return {
    app: ScriptApp.getService().getUrl(), cola: cola,
    limite: Utilities.formatDate(new Date(Date.now() - 730 * 864e5), zona_(), 'yyyy-MM-dd'),
    creado: Utilities.formatDate(new Date(), zona_(), 'yyyy-MM-dd HH:mm'),
    figuras: Object.keys(conEnlace).length, sinEnlace: Object.keys(mias).filter(k => !conEnlace[k]).length
  };
}

/** Recibe lo que ha leído el marcador ({tipo:'ventas-mercado', grupos:[{l,f,a,c,fu,u,v:[[fecha,precio,estado,ancla]]}]}). */
function importarVentasMercado(texto) {
  let d;
  try { d = typeof texto === 'string' ? JSON.parse(texto) : texto; } catch (e) { throw new Error('Los datos del marcador no se entienden (¿se cortaron al copiarlos?).'); }
  if (!d || d.tipo !== 'ventas-mercado' || !Array.isArray(d.grupos)) throw new Error('Esto no viene del marcador de precios.');
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const ss = abrir_(COLECCION_ID, 'tu colección'), sh = hojaAsegurada_(ss, HOJA_PRECIOS, CAB_PRECIOS);
    const ya = {};
    leerTabla_(ss, HOJA_PRECIOS, CAB_PRECIOS).forEach(p => { ya[firmaVenta_(p['Línea'], p['Figura'], p['Año'], p['Código'], p['Fuente'], p['Fecha'], p['Precio'])] = true; });
    const limite = Utilities.formatDate(new Date(Date.now() - 730 * 864e5), zona_(), 'yyyy-MM-dd');
    const nuevas = [], tocadas = {}, fuentes = {};
    let repetidas = 0;
    d.grupos.forEach(g => {
      const fu = MERCADO_FUENTES[g.fu];
      if (!fu || !g.l || !g.f || !fu.re.test(String(g.u || ''))) return;
      const base = String(g.u).split('#')[0];
      fuentes[g.fu] = true;
      (g.v || []).forEach(v => {
        const fecha = String(v[0] || ''), precio = Number(v[1]), estado = ESTADOS_PRECIO.indexOf(v[2]) >= 0 ? v[2] : '', ancla = String(v[3] || fecha).slice(0, 40);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) || fecha < limite || !(precio > 0 && precio < 1e6)) return;
        const k = firmaVenta_(g.l, g.f, g.a, g.c, g.fu, fecha, precio);
        if (ya[k]) { repetidas++; return; }
        ya[k] = true;
        nuevas.push([g.l, g.f, g.a || '', g.c || '', g.fu, estado, precio, 'USD', fecha, 1, base + '#' + ancla, fu.nota(ancla)]);
        tocadas[g.l + '|' + clave_(g.f, g.a, g.c)] = { linea: g.l, clave: clave_(g.f, g.a, g.c) };
      });
    });
    if (nuevas.length) sh.getRange(sh.getLastRow() + 1, 1, nuevas.length, CAB_PRECIOS.length).setValues(nuevas);
    SpreadsheetApp.flush();
    const r = Object.keys(tocadas).length ? recalcularValores_(ss, Object.values(tocadas)) : { pestanas: null, cambiadas: 0 };
    const resumen = { nuevas: nuevas.length, figuras: Object.keys(tocadas).length, repetidas: repetidas, cambiadas: r.cambiadas || 0,
      fuentes: Object.keys(fuentes), fecha: Utilities.formatDate(new Date(), zona_(), 'yyyy-MM-dd HH:mm') };
    PropertiesService.getScriptProperties().setProperty('ultimoMercado', JSON.stringify(resumen));
    const out = Object.assign(cargarValores(), { resumen: resumen });
    if (r.pestanas) out.coleccion = r.pestanas;
    return out;
  } finally { lock.releaseLock(); }
}

/** Lo que la página enseña en Ajustes: la última vez que se trajeron ventas. */
function estadoMercado_() {
  try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('ultimoMercado') || 'null'); } catch (e) { return null; }
}

/** Quita lo que dejó la versión que leía las webs desde Google (activadores y su archivo de estado). */
function limpiarMercadoAntiguo_() {
  ['actualizarPreciosAuto_', 'iniciarPreciosMensual_'].forEach(pararTrigger_);
  const props = PropertiesService.getScriptProperties(), id = props.getProperty('mercadoId');
  if (id) { try { DriveApp.getFileById(id).setTrashed(true); } catch (e) { /* ya no estaba */ } props.deleteProperty('mercadoId'); }
}

function pararTrigger_(fn) { ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === fn).forEach(t => ScriptApp.deleteTrigger(t)); }
function firmaVenta_(l, f, a, c, fu, fecha, precio) { return [l, clave_(f, a, c), fu, fechaTexto_(fecha), Number(numero_(precio)).toFixed(2)].join('|'); }

/* ---------- Fotos de otras webs ---------- */

/**
 * Crea en tu carpeta un archivo con las figuras que no tienen foto (en la plantilla y en tu colección),
 * para buscarlas en otras webs. Cuenta como «sin foto» la que no tiene «Foto (URL)», ni ficha de TFU,
 * o cuyas fotos no se pudieron descargar al archivarlas.
 */
function exportarSinFoto() {
  const est = leerArchivo_(), img = (est && est.img) || {};
  const tfu = o => { const m = /^https?:\/\/(?:www\.)?tfu\.info\/(.+\/)[^\/]+\.html?$/i.exec(String(o._url || '')); return m ? 'https://www.tfu.info/' + m[1] : ''; };
  const vistos = {}, figuras = [];
  [[COLECCION_ID, true], [PLANTILLA_ID, false]].forEach(([id, mia]) => {
    const nombres = nombresPestanas_(id).filter(n => NO_SON_LINEAS.indexOf(n) < 0);
    for (let k = 0; k < nombres.length; k += 25) {
      const lote = nombres.slice(k, k + 25), r = leerVarias_(id, lote, true);
      lote.forEach(n => (r[n] ? r[n].filas : []).forEach(o => {
        if (!o['Figura']) return;
        const key = n + '|' + clave_(o['Figura'], o['Año'], o['Código']);
        if (vistos[key]) { if (mia && o['Tengo']) vistos[key].tengo = o['Tengo']; return; }
        const f = aHttps_(o['Foto (URL)']), d = tfu(o);
        const cands = f ? [f] : (d ? [d + 'botthumb.jpg', d + 'altthumb.jpg', d + 'facepic.jpg'] : []);
        if (cands.some(c => img[c])) return;
        if (cands.length && cands.some(c => !(c in img)) && !f) return; // aún sin probar: no cuenta como perdida
        const x = { linea: n, figura: o['Figura'], anio: o['Año'], codigo: o['Código'], clase: o['Clase'], faccion: o['Facción'], ficha: o._url || '', foto: f || '', tengo: mia ? (o['Tengo'] || '') : '' };
        vistos[key] = x; figuras.push(x);
      }));
    }
  });
  const nombre = 'figuras_sin_foto_' + Utilities.formatDate(new Date(), zona_(), 'yyyy-MM-dd') + '.json';
  const file = carpetaExport_().createFile(nombre, JSON.stringify({ creado: new Date().toISOString(), figuras: figuras }, null, 1), 'application/json');
  Logger.log('%s figuras sin foto. Archivo: %s', figuras.length, file.getUrl());
  return { nombre: nombre, url: file.getUrl(), figuras: figuras.length };
}

/**
 * Pone fotos que faltan: { fotos: [{linea, figura, anio, codigo, foto, fuente}] }.
 * Solo rellena «Foto (URL)» vacía (o una foto que no se pudo descargar), en la plantilla y en tu colección.
 */
function importarFotos(texto) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    let d;
    try { d = typeof texto === 'string' ? JSON.parse(texto) : texto; } catch (e) { throw new Error('El archivo no es un JSON válido.'); }
    const est = leerArchivo_(), img = (est && est.img) || {};
    const porLinea = {}, porFicha = {};
    (d.fotos || []).forEach(f => {
      if (!f.figura) return;
      const k = clave_(f.figura, f.anio, f.codigo);
      if (/^https:\/\//.test(String(f.foto || ''))) (porLinea[f.linea] = porLinea[f.linea] || {})[k] = f.foto;
      if (/^https:\/\//.test(String(f.ficha || ''))) (porFicha[f.linea] = porFicha[f.linea] || {})[k] = f.ficha;
    });
    let puestas = 0, fichas = 0;
    const vistas = {}, yaTenia = {}, puestasK = {};
    [COLECCION_ID, PLANTILLA_ID].forEach(id => {
      const ss = SpreadsheetApp.openById(id);
      Object.keys(porLinea).forEach(n => {
        const sh = ss.getSheetByName(n);
        if (!sh) return;
        const t = leerPestana_(sh, false);
        if (!('Foto (URL)' in t.mapa)) return;
        const col = t.mapa['Foto (URL)'] + 1, ultima = sh.getLastRow();
        if (ultima < 2) return;
        const rango = sh.getRange(2, col, ultima - 1, 1), v = rango.getValues();
        let aqui = 0;
        t.filas.forEach(o => {
          const k = clave_(o['Figura'], o['Año'], o['Código']), nueva = porLinea[n][k];
          if (!nueva) return;
          vistas[n + '|' + k] = true;
          const vieja = aHttps_(o['Foto (URL)']);
          if (vieja === nueva) { yaTenia[n + '|' + k] = true; return; }
          if (vieja && img[vieja] !== '') { yaTenia[n + '|' + k] = true; return; } // ya tiene una foto que funciona (o aún no se ha probado)
          v[o._fila - 2][0] = nueva;
          puestasK[n + '|' + k] = true;
          aqui++;
        });
        if (aqui) { rango.setValues(v); puestas += aqui; }
      });
      Object.keys(porFicha).forEach(n => { const sh = ss.getSheetByName(n); if (sh) fichas += ponerFichas_(sh, porFicha[n]); });
    });
    SpreadsheetApp.flush();
    CacheService.getScriptCache().remove('version');
    const total = Object.keys(porLinea).reduce((a, n) => a + Object.keys(porLinea[n]).length, 0);
    return { puestas: Object.keys(puestasK).length, fichas: fichas, yaTenian: Object.keys(yaTenia).filter(k => !puestasK[k]).length,
      noEncontradas: total - Object.keys(vistas).length };
  } finally { lock.releaseLock(); }
}

/**
 * Cambia el enlace de «Enlace» por la ficha concreta del personaje (p. ej. TFWiki «Personaje#Sección»), solo si la
 * celda está vacía o apunta a una página general (la misma página para tres o más figuras de la pestaña, o un listado).
 */
function ponerFichas_(sh, nuevas) {
  const t = leerPestana_(sh, true);
  if (!('Enlace' in t.mapa)) return 0;
  const col = t.mapa['Enlace'] + 1, veces = {};
  t.filas.forEach(o => { if (o._url) veces[o._url] = (veces[o._url] || 0) + 1; });
  const general = u => !u || veces[u] >= 3 || /toylist|checklist|listings|price-guide|visual-guide|\/wiki\/transformers\/[^\/]+\/?$|_\(toyline\)|_\(franchise\)/i.test(u);
  let n = 0;
  t.filas.forEach(o => {
    const f = nuevas[clave_(o['Figura'], o['Año'], o['Código'])];
    if (!f || f === o._url || !general(o._url)) return;
    const c = sh.getRange(o._fila, col), txt = String(c.getDisplayValue() || '').trim() || 'Ficha';
    c.setRichTextValue(SpreadsheetApp.newRichTextValue().setText(txt).setLinkUrl(f).build());
    n++;
  });
  return n;
}

/* ---------- Cálculo ---------- */

/** Estado de tu figura, en los términos de los precios. */
function estadoDeFila_(o) {
  const e = String(o['Embalaje'] || '');
  if (/^Precintad/i.test(e)) return 'Precintado';
  if (/^(Completo|Incompleto)/i.test(e)) return 'Abierto';
  return String(o['Figura completa'] || '') === 'No' ? 'Incompleta' : 'Completa';
}

/**
 * Recalcula «Valor est. (€)». objetivos = null (toda la colección) o [{linea, clave}].
 * La primera vez, los valores que ya tuvieras puestos a mano pasan a «Precios» como «Manual», para no perderlos.
 */
function recalcularValores_(ss, objetivos) {
  const shP = hojaAsegurada_(ss, HOJA_PRECIOS, CAB_PRECIOS);
  const props = PropertiesService.getScriptProperties();
  const migrar = props.getProperty('valoresMigrados') !== 'sí';
  const lineas = objetivos && !migrar ? [] : nombresPestanas_(COLECCION_ID).filter(n => NO_SON_LINEAS.indexOf(n) < 0);
  const quiero = objetivos ? objetivos.map(o => o.linea).filter((n, i, a) => a.indexOf(n) === i && NO_SON_LINEAS.indexOf(n) < 0) : lineas;
  const queridas = {}; (objetivos || []).forEach(o => { queridas[o.linea + '|' + o.clave] = true; });
  const hojas = {};
  quiero.forEach(n => { const s = ss.getSheetByName(n); if (s) hojas[n] = { sh: s, t: leerPestana_(s, false) }; });

  if (migrar) {
    const hoy = Utilities.formatDate(new Date(), zona_(), 'yyyy-MM-dd'), filas = [];
    const todas = objetivos ? lineas : quiero;
    todas.forEach(n => {
      const t = hojas[n] ? hojas[n].t : (ss.getSheetByName(n) ? leerPestana_(ss.getSheetByName(n), false) : null);
      if (!t) return;
      t.filas.forEach(o => {
        const v = numero_(o['Valor est. (€)']);
        if (v !== '' && v > 0) filas.push([n, o['Figura'], o['Año'], o['Código'], 'Manual', estadoDeFila_(o), v, 'EUR', hoy, '', '', 'Valor que ya tenías puesto']);
      });
    });
    if (filas.length) shP.getRange(shP.getLastRow() + 1, 1, filas.length, CAB_PRECIOS.length).setValues(filas);
    props.setProperty('valoresMigrados', 'sí');
    SpreadsheetApp.flush();
  }

  const precios = leerTabla_(ss, HOJA_PRECIOS, CAB_PRECIOS);
  const cambio = tiposCambio_();
  const porClave = {};
  precios.forEach(p => { const k = p['Línea'] + '|' + clave_(p['Figura'], p['Año'], p['Código']); (porClave[k] = porClave[k] || []).push(p); });

  let cambiadas = 0;
  const pestanas = {};
  Object.keys(hojas).forEach(n => {
    const { sh, t } = hojas[n];
    if (!('Valor est. (€)' in t.mapa)) return;
    const col = t.mapa['Valor est. (€)'] + 1;
    t.filas.forEach(o => {
      const k = clave_(o['Figura'], o['Año'], o['Código']);
      if (objetivos && !queridas[n + '|' + k]) return;
      const v = esKO_(o) ? valorKO_(porClave[n + '|' + k] || [], o, cambio) : valorDe_(porClave[n + '|' + k] || [], estadoDeFila_(o), cambio).valor;
      const actual = numero_(o['Valor est. (€)']);
      if (v === '' && actual === '') return;
      if (v !== '' && actual !== '' && Math.abs(v - actual) < 0.005) return;
      sh.getRange(o._fila, col).setValue(v);
      o['Valor est. (€)'] = v;
      cambiadas++;
    });
    pestanas[n] = compactaColeccion_(t);
  });
  SpreadsheetApp.flush();
  return { cambiadas: cambiadas, pestanas: pestanas };
}

/** Valor en euros a partir de una lista de precios (filas de «Precios»). */
function esKO_(o) { return String(o['KO'] || '').trim().toLowerCase() === 'sí' || String(o['KO'] || '').trim().toLowerCase() === 'si'; }
/** Una KO no vale lo que la original: cuenta el valor fijado a mano y, si no hay, lo que pagaste. Sin ninguno, sin valorar. */
function valorKO_(lista, o, cambio) {
  const manual = lista.filter(p => p['Fuente'] === 'Manual').sort((a, b) => String(b['Fecha']).localeCompare(String(a['Fecha'])))[0];
  if (manual) { const r = cambio.tasas[String(manual['Moneda'] || 'EUR').toUpperCase()], x = numero_(manual['Precio']); if (x !== '' && r) return redondea_(x / r); }
  const pc = numero_(o['Precio compra (€)']);
  return pc === '' ? '' : redondea_(pc);
}
function valorDe_(lista, estado, cambio) {
  const eur = p => { const r = cambio.tasas[String(p['Moneda'] || 'EUR').toUpperCase()]; const x = numero_(p['Precio']); return x === '' || !r ? '' : x / r; };
  const manual = lista.filter(p => p['Fuente'] === 'Manual').sort((a, b) => String(b['Fecha']).localeCompare(String(a['Fecha'])))[0];
  if (manual) return { valor: redondea_(eur(manual)), modo: 'manual' };
  const limite = Utilities.formatDate(new Date(Date.now() - 730 * 864e5), zona_(), 'yyyy-MM-dd');
  const recientes = lista.filter(p => p['Fuente'] !== 'Manual' && String(p['Fecha']) >= limite && eur(p) !== '');
  const mediana = arr => {
    const xs = arr.sort((a, b) => String(b['Fecha']).localeCompare(String(a['Fecha']))).slice(0, 10).map(eur).sort((a, b) => a - b);
    if (!xs.length) return '';
    const m = Math.floor(xs.length / 2);
    return redondea_(xs.length % 2 ? xs[m] : (xs[m - 1] + xs[m]) / 2);
  };
  const mismo = recientes.filter(p => p['Estado'] === estado);
  if (mismo.length) return { valor: mediana(mismo), modo: 'mismo' };
  if (recientes.length) return { valor: mediana(recientes), modo: 'otro' };
  return { valor: '', modo: '' };
}

/** Euros por unidad de cada moneda, según el BCE (caché de 12 h; si falla, el último conocido). */
function tiposCambio_() {
  const cache = CacheService.getScriptCache(), props = PropertiesService.getScriptProperties();
  const c = cache.get('cambio');
  if (c) return JSON.parse(c);
  let res = null;
  const r = descargar_(['https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml'], true)[0];
  if (r && r.getResponseCode() === 200) {
    const xml = r.getContentText(), tasas = { EUR: 1 };
    const re = /currency=['"]([A-Z]{3})['"]\s+rate=['"]([\d.]+)['"]/g;
    let m;
    while ((m = re.exec(xml))) tasas[m[1]] = Number(m[2]);
    const fecha = (/time=['"]([\d-]+)['"]/.exec(xml) || [])[1] || '';
    if (tasas.USD) res = { tasas: tasas, fecha: fecha, fuente: 'BCE' };
  }
  if (!res) res = JSON.parse(props.getProperty('cambio') || 'null') || { tasas: { EUR: 1, USD: 1.08, GBP: 0.85, JPY: 160 }, fecha: '', fuente: 'aproximado' };
  else props.setProperty('cambio', JSON.stringify(res));
  cache.put('cambio', JSON.stringify(res), 43200);
  return res;
}

/* ---------- Ayudantes ---------- */

function hojaAsegurada_(ss, nombre, cab) {
  let sh = ss.getSheetByName(nombre);
  if (!sh) {
    sh = ss.insertSheet(nombre, ss.getNumSheets());
    sh.getRange(1, 1, 1, cab.length).setValues([cab]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function leerTabla_(ss, nombre, cab) {
  const sh = ss.getSheetByName(nombre);
  if (!sh || sh.getLastRow() < 2) return [];
  const v = sh.getRange(1, 1, sh.getLastRow(), Math.max(sh.getLastColumn(), cab.length)).getValues();
  const h = v[0].map(x => String(x).trim());
  return v.slice(1).map((r, i) => {
    const o = { _fila: i + 2 };
    h.forEach((k, j) => { if (k) o[k] = limpio_(r[j]); });
    return o;
  }).filter(o => Object.keys(o).some(k => k !== '_fila' && o[k] !== ''));
}

function tablaCompacta_(ss, nombre, cab) { return compacta_(leerTabla_(ss, nombre, cab), cab); }

function upsertFuentes_(sh, lista) {
  if (!lista.length) return 0;
  const n = sh.getLastRow() - 1;
  const v = n > 0 ? sh.getRange(2, 1, n, CAB_FUENTES.length).getValues() : [];
  const idx = {};
  v.forEach((r, i) => { idx[r[0] + '|' + clave_(r[1], r[2], r[3]) + '|' + r[4]] = i + 2; });
  let cambios = 0;
  const nuevas = [];
  lista.forEach(f => {
    if (!f.figura || !f.fuente) return;
    const fila = [f.linea || '', f.figura, f.anio || '', f.codigo || '', f.fuente, f.enlace || '', f.confirmado === undefined ? '' : (f.confirmado === true ? 'Sí' : f.confirmado === false ? 'No' : f.confirmado)];
    const k = fila[0] + '|' + clave_(fila[1], fila[2], fila[3]) + '|' + fila[4];
    if (idx[k]) { sh.getRange(idx[k], 1, 1, CAB_FUENTES.length).setValues([fila]); cambios++; }
    else { nuevas.push(fila); idx[k] = -1; cambios++; }
  });
  if (nuevas.length) sh.getRange(sh.getLastRow() + 1, 1, nuevas.length, CAB_FUENTES.length).setValues(nuevas);
  return cambios;
}

function firmaPrecio_(r) { return [r[0], clave_(r[1], r[2], r[3]), r[4], r[5], numero_(r[6]), String(r[7]).toUpperCase(), fechaTexto_(r[8]), r[10]].join('|'); }
function estadoValido_(e) { e = String(e || '').trim(); return ESTADOS_PRECIO.indexOf(e) >= 0 ? e : ''; }
function numero_(x) {
  if (x === '' || x === null || x === undefined) return '';
  const n = typeof x === 'number' ? x : Number(String(x).replace(/[€$£¥\s]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'));
  return isNaN(n) ? '' : n;
}
function redondea_(x) { return x === '' ? '' : Math.round(x * 100) / 100; }
function fechaTexto_(f) {
  if (f instanceof Date) return Utilities.formatDate(f, zona_(), 'yyyy-MM-dd');
  const s = String(f || '').trim();
  return /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(0, 10) : (s || Utilities.formatDate(new Date(), zona_(), 'yyyy-MM-dd'));
}

/* ======================= Programa del PC ======================= */
/*
 * El programa del PC no entra en tu Drive por su cuenta: abre en tu navegador, con tu sesión de Google, una página mínima
 * de esta misma web (…/exec?pc=8417) y le pide a ella que lea o guarde. Por eso la web sigue siendo solo para ti
 * («Quién tiene acceso: Solo yo»), no hay ninguna clave y, sin tu sesión abierta, no se puede hacer nada.
 *   - Esa página solo escucha a http://localhost:8417-8421, es decir, a programas abiertos en tu propio equipo.
 *   - Solo sabe hacer lo que hay en ACCIONES_PC: tus dos hojas y las fotos de «Archivo de imágenes». Nada más de tu Drive.
 */
const VERSION_PC = 4, PUERTOS_PC = [8417, 8418, 8419, 8420, 8421];
const CLAVES_PC = { // qué columnas identifican cada fila en las pestañas que no son líneas
  'Precios': CAB_PRECIOS, 'Fuentes de precio': ['Línea', 'Figura', 'Año', 'Código', 'Fuente'], 'Historial de valor': ['Fecha', 'Línea'],
  'Precios de salida': ['Línea', 'Figura', 'Año', 'Código'], 'Logos': ['Línea']
};

/** quien: el puerto del programa del PC, o «movil» para la app del móvil (su dirección se pone en Config.gs: const APP_MOVIL = 'https://…'). */
function paginaPC_(quien) {
  const app = typeof APP_MOVIL === 'undefined' ? '' : String(APP_MOVIL).replace(/\/+$/, '');
  const origen = quien === 'movil' ? (/^https?:\/\/[\w.-]+(:\d+)?$/.test(app) ? app : '') : PUERTOS_PC.indexOf(Number(quien)) >= 0 ? 'http://localhost:' + Number(quien) : '', sirve = !!origen;
  const html = '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"></head><body style="font:16px/1.5 system-ui,sans-serif;max-width:420px;margin:12vh auto;padding:0 20px"><h1 style="font-size:20px">Colección Transformers</h1><p id="t">' +
    (sirve ? 'Conectando con el programa…' : 'Esta dirección solo la usa el programa del PC.') + '</p>' + (sirve ? '<script>(' + String(clientePC_).replace(/<\//g, '<\\/') + ')("' + origen + '",' + VERSION_PC + ')</script>' : '') + '</body></html>';
  const h = HtmlService.createHtmlOutput(html).setTitle('Conexión con el programa');
  return sirve ? h.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL) : h;
}
/** Corre en el navegador, dentro de esa página: pasa los encargos del programa a puentePC y devuelve la respuesta. */
function clientePC_(origen, version) {
  var con = null, n = 0;
  function di(w, m) { try { if (w) w.postMessage(m, origen); } catch (e) { /* no es el programa */ } }
  function arriba() { try { return window.top.opener; } catch (e) { return null; } }
  function pon(t) { document.getElementById('t').textContent = t; }
  function hola() { if (con) return; di(window.top, { ctf: 'hola', v: version }); di(arriba(), { ctf: 'hola', v: version }); if (++n === 12) pon('Ya tienes la sesión abierta. Cierra esta ventana y vuelve al programa.'); if (n < 60) setTimeout(hola, 500); }
  window.addEventListener('message', function (ev) {
    var d = ev.data; if (ev.origin !== origen || !d || (d.ctf !== 'vale' && d.ctf !== 'pide')) return; // solo el programa de este equipo
    if (!con) pon('Conectado. Deja esta ventana abierta mientras usas el programa; puedes minimizarla.');
    con = ev.source; if (d.ctf !== 'pide') return; var quien = ev.source;
    google.script.run.withSuccessHandler(function (t) { di(quien, { ctf: 'da', id: d.id, t: t }); }).withFailureHandler(function (e) { di(quien, { ctf: 'da', id: d.id, e: String((e && e.message) || e) }); }).puentePC(d.t);
  });
  hola();
}

/** Lo único que puede pedir el programa. Recibe y devuelve texto JSON. */
function puentePC(texto) {
  let r;
  try {
    const d = JSON.parse(texto);
    r = Object.prototype.hasOwnProperty.call(ACCIONES_PC, d.accion) ? ACCIONES_PC[d.accion](d) : { error: 'No conozco la acción «' + d.accion + '».' };
  } catch (e) { r = { error: String((e && e.message) || e) }; }
  return JSON.stringify(r);
}
const ACCIONES_PC = {
  hola: () => { comprobarIds_(); return { ok: true, version: VERSION_PC, coleccion: abrir_(COLECCION_ID, 'tu colección').getName(), plantilla: abrir_(PLANTILLA_ID, 'la plantilla').getName() }; },
  estado: () => {
    const props = PropertiesService.getScriptProperties(), t = id => { try { return id ? DriveApp.getFileById(id).getLastUpdated().getTime() : 0; } catch (e) { return 0; } };
    return { ok: true, version: VERSION_PC, C: t(COLECCION_ID), P: t(PLANTILLA_ID), fotos: t(props.getProperty('archivoId')), integ: t(props.getProperty('integId')) };
  },
  excel: d => {
    const id = d.cual === 'P' ? PLANTILLA_ID : COLECCION_ID, sello = DriveApp.getFileById(id).getLastUpdated().getTime();
    return { ok: true, sello: sello, b64: Utilities.base64Encode(excelPC_(id).getBytes()) };
  },
  aplicar: d => {
    const lock = LockService.getScriptLock(); lock.waitLock(60000); // el mismo turno que usa la web: nunca escriben a la vez
    try { const r = aplicarPC_(d.cual === 'P' ? abrir_(PLANTILLA_ID, 'la plantilla') : abrir_(COLECCION_ID, 'tu colección'), d.ops || []); SpreadsheetApp.flush(); return { ok: true, res: r }; } finally { lock.releaseLock(); }
  },
  copia: () => {
    const n = 'Coleccion_Transformers_' + Utilities.formatDate(new Date(), zona_(), 'yyyy-MM-dd_HHmm') + '_antes_del_PC.xlsx';
    carpetaCopias_().createFile(excelPC_(COLECCION_ID).setName(n)); return { ok: true, nombre: n };
  },
  datos: () => ({ ok: true, integrantes: leerJsonProp_('integId'), fotos: leerArchivo_() }),
  // Lo que el móvil no puede pedir por su cuenta a otras webs
  cambio: () => ({ ok: true, cambio: tiposCambio_() }),
  integrantes: d => ({ ok: true, r: integrantes(d.pets || [], 60000) }),
  foto: d => ({ ok: true, r: fotoDatos(d.url) }),
  // Nombre y tamaño de las fotos guardadas (hasta donde dé tiempo). Solo mira las carpetas de «Archivo de imágenes».
  listar: d => {
    const t0 = Date.now(), out = [], hechas = [], est = leerArchivo_(), mias = {};
    Object.keys(est.carpetas).forEach(k => { mias[est.carpetas[k]] = true; });
    for (const id of (d.carpetas || [])) {
      if (Date.now() - t0 > 100000) break;
      if (mias[id]) try { const it = DriveApp.getFolderById(id).getFiles(); while (it.hasNext()) { const f = it.next(); out.push([f.getId(), f.getName(), f.getSize(), id]); } } catch (e) { /* carpeta borrada */ }
      hechas.push(id);
    }
    return { ok: true, archivos: out, hechas: hechas };
  },
  // Las fotos en sí. Solo las que están apuntadas en el archivo de imágenes: con otro ID no devuelve nada.
  // Con «ancho», para verlas: Google las da reducidas y todas a la vez. Sin él, para guardarlas: el archivo tal cual.
  fotos: d => {
    const t0 = Date.now(), out = [], mapa = mapaArchivo_(), mias = {}, ancho = Math.min(2000, Math.round(Number(d.ancho) || 0)); let tam = 0;
    Object.keys(mapa).forEach(u => { mias[mapa[u]] = true; });
    const ya = ancho >= 50 ? fotosReducidas_((d.ids || []).filter(id => mias[id]).slice(0, 40), ancho) : {};
    for (const id of (d.ids || [])) {
      if (Date.now() - t0 > 100000 || tam > 6e6) break;
      if (!mias[id]) { out.push([id, '']); continue; }
      if (ya[id]) { tam += ya[id].length; out.push([id, ya[id]]); continue; }
      try { const b = Utilities.base64Encode(DriveApp.getFileById(id).getBlob().getBytes()); tam += b.length; out.push([id, b]); } catch (e) { out.push([id, '']); }
    }
    return { ok: true, fotos: out };
  }
};

/** Pide a Drive varias fotos a la vez y ya reducidas. Las que no salgan así se abren luego una a una, como siempre. */
function fotosReducidas_(ids, ancho) {
  const out = {}, cache = CacheService.getScriptCache(), cab = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() };
  [['mini', 40, id => 'https://drive.google.com/thumbnail?id=' + id + '&sz=w' + ancho], ['entera', 8, id => 'https://www.googleapis.com/drive/v3/files/' + id + '?alt=media']].forEach(via => {
    const faltan = ids.filter(id => !out[id]).slice(0, via[1]);
    if (!faltan.length || cache.get('sin-' + via[0])) return;
    let bien = 0;
    try {
      UrlFetchApp.fetchAll(faltan.map(id => ({ url: via[2](id), headers: cab, muteHttpExceptions: true }))).forEach((r, i) => {
        if (r.getResponseCode() !== 200) return;
        const b = r.getBlob(); if (!/^image\//i.test(b.getContentType() || '')) return;
        out[faltan[i]] = Utilities.base64Encode(b.getBytes()); bien++;
      });
    } catch (e) { /* se abren una a una */ }
    if (!bien && faltan.length > 2) cache.put('sin-' + via[0], '1', 3600); // por aquí no hay manera: no se insiste en una hora
  });
  return out;
}

function excelPC_(id) {
  for (let i = 0; ; i++) {
    const r = UrlFetchApp.fetch('https://docs.google.com/spreadsheets/d/' + id + '/export?format=xlsx', { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, muteHttpExceptions: true });
    if (r.getResponseCode() === 200) return r.getBlob();
    if (i >= 2) throw new Error('Google no ha devuelto el Excel (código ' + r.getResponseCode() + ').');
    Utilities.sleep(2000 * (i + 1));
  }
}
function nvPC_(x, z) {
  if (x === null || x === undefined) return '';
  if (typeof x === 'number') return String(Number(x.toPrecision(12)));
  if (x instanceof Date) return Utilities.formatDate(x, z, 'yyyy-MM-dd');
  return String(x).trim();
}
/** Textos que Google convertiría en otra cosa (3-4 en una fecha, 01 en 1, =… en una fórmula): se guardan como texto. */
function comoTextoPC_(col, x) { return typeof x === 'string' && col !== 'Fecha' && /^[=+\-'\d.,]/.test(x) && String(Number(x)) !== x; }

/**
 * Cada cambio dice qué había antes: si en la hoja hay otra cosa (porque lo cambiaste desde el móvil), no se toca y se
 * devuelve «choque»; el programa vuelve a leer la hoja y lo junta. Así nunca se pisa nada a ciegas.
 */
function aplicarPC_(ss, ops) {
  const res = ops.map(() => 'ok'), porHoja = {}, z = ss.getSpreadsheetTimeZone ? ss.getSpreadsheetTimeZone() : Session.getScriptTimeZone();
  ops.forEach((o, i) => { (porHoja[o.h] = porHoja[o.h] || []).push([o, i]); });
  Object.keys(porHoja).forEach(nombre => {
    const lista = porHoja[nombre], tabla = CLAVES_PC[nombre], linea = !tabla;
    if (linea && NO_SON_LINEAS.indexOf(nombre) >= 0) { lista.forEach(x => { res[x[1]] = 'choque'; }); return; }
    let sh = ss.getSheetByName(nombre);
    const crear = lista.filter(x => x[0].t === 'hoja')[0];
    if (!sh && crear) {
      if (linea) sh = crearPestana_(ss, nombre);
      else { const cab = crear[0].cab; sh = ss.insertSheet(nombre, ss.getNumSheets()); sh.getRange(1, 1, 1, cab.length).setValues([cab]).setFontWeight('bold'); sh.setFrozenRows(1); }
    }
    if (!sh) { lista.forEach(x => { res[x[1]] = 'choque'; }); return; }
    // columnas que faltan
    let v = sh.getDataRange().getValues(), cab = v[0].map(x => nvPC_(x, z));
    const cols = []; lista.forEach(x => { const o = x[0]; (o.t === 'col' ? [o.c] : o.t === 'celda' ? Object.keys(o.c) : o.t === 'alta' ? Object.keys(o.fila) : []).forEach(c => { if (c !== '_url' && cab.indexOf(c) < 0 && cols.indexOf(c) < 0) cols.push(c); }); });
    cols.forEach(c => {
      const u = Math.max(sh.getLastColumn(), 1); if (sh.getMaxColumns() <= u) sh.insertColumnAfter(u);
      sh.getRange(1, u).copyFormatToRange(sh, u + 1, u + 1, 1, 1); sh.getRange(1, u + 1).setValue(c);
    });
    if (cols.length) { v = sh.getDataRange().getValues(); cab = v[0].map(x => nvPC_(x, z)); }
    const m = {}; cab.forEach((c, i) => { if (c && !(c in m)) m[c] = i; });
    const nc = cab.length, kc = tabla || ['Figura', 'Año', 'Código'], ie = linea && 'Enlace' in m ? m['Enlace'] : -1;
    const clave = r => kc.map(c => (c in m ? nvPC_(r[m[c]], z) : '').toLowerCase()).join('|'), vacia = r => (linea ? nvPC_(r[m['Figura']], z) === '' : !r.some(x => nvPC_(x, z) !== ''));
    const pos = {}; v.forEach((r, i) => { if (i && !vacia(r)) { const k = clave(r); (pos[k] = pos[k] || []).push(i); } }); // i = fila de la hoja - 1
    const busca = o => { const g = pos[o.k] || []; return g.length === o.de ? (g[o.n - 1] || 0) : 0; };
    const escribe = (fila, c, x) => { const rg = sh.getRange(fila, m[c] + 1); if (comoTextoPC_(c, x)) rg.setNumberFormat('@'); rg.setValue(x); };
    const rico = (u, t) => SpreadsheetApp.newRichTextValue().setText(t || 'Ficha').setLinkUrl(u).build();

    const quitar = [];
    lista.forEach(x => {
      const o = x[0], i = x[1];
      if (o.t === 'celda') {
        const f = busca(o); if (!f) { res[i] = 'choque'; return; }
        Object.keys(o.c).forEach(c => {
          const antes = o.c[c][0], ahora = o.c[c][1];
          if (c === '_url') {
            if (ie < 0) return; const cel = sh.getRange(f + 1, ie + 1), rt = cel.getRichTextValue(), hay = (rt && rt.getLinkUrl()) || '';
            if (hay === ahora) return; if (hay !== antes) { res[i] = 'choque'; return; }
            if (ahora) cel.setRichTextValue(rico(ahora, (rt && rt.getText()) || 'Ficha')); else cel.clearContent(); return;
          }
          const hay = nvPC_(v[f][m[c]], z); if (hay === nvPC_(ahora, z)) return; if (hay !== nvPC_(antes, z)) { res[i] = 'choque'; return; }
          escribe(f + 1, c, ahora); v[f][m[c]] = ahora;
        });
      } else if (o.t === 'baja') {
        const g = pos[o.k] || []; if (g.length === o.de - 1) return; // ya no estaba
        const f = busca(o); if (!f) { res[i] = 'choque'; return; }
        const otra = cab.some((c, j) => c && c !== 'Enlace' && c !== 'Valor est. (€)' && nvPC_(v[f][j], z) !== nvPC_(o.antes[c], z)) ; if (otra && !tabla) { res[i] = 'choque'; return; }
        quitar.push([f, o.k]);
      }
    });
    quitar.sort((a, b) => b[0] - a[0]).forEach(x => {
      const f = x[0];
      if (sh.getLastRow() <= 2) { sh.getRange(f + 1, 1, 1, nc).clearContent(); v[f] = v[f].map(() => ''); pos[x[1]] = pos[x[1]].filter(p => p !== f); return; }
      sh.deleteRow(f + 1); v.splice(f, 1);
      Object.keys(pos).forEach(k => { pos[k] = pos[k].filter(p => !(p === f && k === x[1])).map(p => (p > f ? p - 1 : p)); });
    });

    // altas: primero se calcula dónde va cada una y luego se escriben por tramos seguidos
    let ult = v.length - 1; while (ult > 0 && !v[ult].some(x => nvPC_(x, z) !== '')) ult--;
    const tramos = []; let total = ult;
    lista.forEach(x => {
      const o = x[0], i = x[1]; if (o.t !== 'alta') return;
      const ya = pos[o.k] || []; if (ya.length !== o.de) { res[i] = 'choque'; return; }
      const t = o.tras && pos[o.tras.k], donde = o.tras ? (t && t.length ? t[Math.min(o.tras.n, t.length) - 1] : total) : 0, p = Math.min(donde, total) + 1;
      if (p <= total) Object.keys(pos).forEach(k => { pos[k] = pos[k].map(q => (q >= p ? q + 1 : q)); });
      const u = tramos[tramos.length - 1];
      if (u && p === u.p + u.f.length) u.f.push(o.fila); else tramos.push({ p: p, f: [o.fila], fin: p > total });
      total++; (pos[o.k] = pos[o.k] || []).push(p); pos[o.k].sort((a, b) => a - b);
    });
    let hay = ult; // filas con datos ahora mismo (sin contar la cabecera)
    tramos.forEach(t => {
      const f = t.p + 1, n = t.f.length;
      if (t.p <= hay) sh.insertRowsAfter(t.p, n);
      else if (sh.getMaxRows() < f + n - 1) sh.insertRowsAfter(sh.getMaxRows(), f + n - 1 - sh.getMaxRows());
      if (hay > 0) { const mod = t.p > 1 ? t.p : f + n; if (mod <= hay + n + 1) sh.getRange(mod, 1, 1, nc).copyFormatToRange(sh, 1, nc, f, f + n - 1); }
      t.f.forEach((o, j) => { cab.forEach((c, q) => { if (c && c in o && comoTextoPC_(c, o[c])) sh.getRange(f + j, q + 1).setNumberFormat('@'); }); });
      sh.getRange(f, 1, n, nc).setValues(t.f.map(o => cab.map((c, q) => (c && q !== ie && c in o && m[c] === q ? o[c] : ''))));
      if (ie >= 0) t.f.forEach((o, j) => { if (o._url) sh.getRange(f + j, ie + 1).setRichTextValue(rico(o._url, String(o['Enlace'] || 'Ficha'))); else if (o['Enlace']) sh.getRange(f + j, ie + 1).setValue(o['Enlace']); });
      hay += n;
    });
  });
  return res;
}
