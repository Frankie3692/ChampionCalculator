/* pulls up the gen 3 dex */
async function loadTheDex() {

  /*We must get the pokemon from the hoenn dex in order to populate our pokemonList */
  const response = await fetch(
    "https://pokeapi.co/api/v2/pokedex/hoenn"
  );

  /* passing the json data to js 
  JSON data is like javascript data but it is text instead of code*/
  const data = await response.json();

  /*Also filters out Dexoys */
  pokemonList = data.pokemon_entries.map(
    entry => entry.pokemon_species.name
  ).filter(name => name !== "deoxys");

  /*Here we can add other pokemon to the drop down
  pokemonList.push("deoxys");
  pokemonList.push("deoxys-normal");
  pokemonList.push("deoxys-attack");
  pokemonList.push("deoxys-defense"); */
  pokemonList.push("deoxys-speed");

  /*This function can also remove pokemon from the list
  
  const removeList = [
    "deoxys-attack",
    "deoxys-defense"
  ];
  
  pokemonList = pokemonList.filter(
    name => !removeList.includes(name)
  );
  
  which we might need to use since some deoxys forms might not be avaliable
   */

  /* This is a for loop that will loop each box on the page, It will put the gen 3 dex into the dropdown menu */
  for (let i = 1; i <= TEAM_SIZE; i++) {
    populateDropdown(pokemonList, i);

    /* This gets the saved pokemon in the local staorage*/
    const saved = localStorage.getItem(
      `selectedPokemon${i}_${Gen}`
    );

    /* if the saved pokemon is on the list then all is well and out pokemonSelect Value will be the saved pokemon*/
    if (saved && pokemonList.includes(saved)) {
      document.getElementById(
        `pokemonSelect${i}`
      ).value = saved;

      /* Since we just got the saved pokemons name, now we load its contents */
      loadPokemon(saved, i);

      /* Once we get the pokemon we can hide the image of the pokeball and show the pokemon sprite by setting it to block*/
      document.getElementById(
        `pokeball${i}`
      ).style.display = "none";


      document.getElementById(
        `sprite${i}`
      ).style.display = "block";
    } else {
      clearPokemon(i);
    }
  }
}

const Gen = "Emerald_3"


const sydneyIndex = 0;
const phoebeIndex = 1;
const glaciaIndex = 2;
const drakeIndex = 3;
const walliceIndex = 4;

//let nuzlock_Mode = true;
let nuzlock_Mode = false;

  let peantly = 1;



function nuzlockSwitch() {
    nuzlock_Mode = document.getElementById("nuzlockMode").checked;

    document.getElementById("nuzlock-message").classList.toggle("show");

    console.log(nuzlock_Mode);
    clearCalcs ();
}

/*    Jason will Put the ratings here              */
const overallRatings = {
  treecko: 3,
  grovyle: 5,
  sceptile: 7,
  torchic: 3,
  combusken: 4,
  blaziken: 7,
  mudkip: 2,
  marshtomp: 5,
  swampert: 8,
  poochyena: 3,
  mightyena: 5,
  zigzagoon: 8,
  linoone: 10,
  wurmple: 1,
  silcoon: 1,
  beautifly: 2,
  cascoon: 1,
  dustox: 3,
  lotad: 2,
  lombre: 4,
  ludicolo: 8,
  seedot: 2,
  nuzleaf: 4,
  shiftry: 7,
  taillow: 3,
  swellow: 8,
  wingull: 3,
  pelipper: 5,
  ralts: 1,
  kirlia: 2,
  gardevoir: 6,
  surskit: 1,
  masquerain: 3,
  shroomish: 5,
  breloom: 8,
  slakoth: 3,
  vigoroth: 5,
  slaking: 8,
  abra: 2,
  kadabra: 4,
  alakazam: 6,
  nincada: 2,
  ninjask: 7,
  shedinja: 9,
  whismur: 2,
  loudred: 4,
  exploud: 6,
  makuhita: 3,
  hariyama: 7,
  goldeen: 2,
  seaking: 4,
  magikarp: 0,
  gyarados: 9,
  azurill: 2,
  marill: 3,
  azumarill: 5,
  geodude: 3,
  graveler: 4,
  golem: 4,
  nosepass: 3,
  skitty: 2,
  delcatty: 3,
  zubat: 3,
  golbat: 4,
  crobat: 4,
  tentacool: 6,
  tentacruel: 7,
  sableye: 3,
  mawile: 4,
  aron: 4,
  lairon: 5,
  aggron: 6,
  machop: 2,
  machoke: 4,
  machamp: 5,
  meditite: 4,
  medicham: 8,
  electrike: 3,
  manectric: 8,
  plusle: 8,
  minun: 8,
  magnemite: 3,
  magneton: 6,
  voltorb: 6,
  electrode: 7,
  volbeat: 5,
  illumise: 8,
  oddish: 3,
  gloom: 4,
  vileplume: 6,
  bellossom: 6,
  doduo: 3,
  dodrio: 5,
  roselia: 3,
  gulpin: 3,
  swalot: 6,
  carvanha: 3,
  sharpedo: 7,
  wailmer: 3,
  wailord: 7,
  numel: 2,
  camerupt: 4,
  slugma: 2,
  magcargo: 3,
  torkoal: 4,
  grimer: 3,
  muk: 5,
  koffing: 3,
  weezing: 5,
  spoink: 3,
  grumpig: 6,
  sandshrew: 2,
  sandslash: 3,
  spinda: 3,
  skarmory: 6,
  trapinch: 2,
  vibrava: 4,
  flygon: 6,
  cacnea: 3,
  cacturne: 6,
  swablu: 2,
  altaria: 4,
  zangoose: 6,
  seviper: 3,
  lunatone: 4,
  solrock: 4,
  barboach: 3,
  whiscash: 6,
  corphish: 2,
  crawdaunt: 5,
  baltoy: 3,
  claydol: 5,
  lileep: 2,
  cradily: 3,
  anorith: 2,
  armaldo: 4,
  igglybuff: 2,
  jigglypuff: 2,
  wigglytuff: 4,
  feebas: 1,
  milotic: 8,
  castform: 5,
  staryu: 6,
  starmie: 9,
  kecleon: 5,
  shuppet: 3,
  banette: 5,
  duskull: 4,
  dusclops: 5,
  tropius: 5,
  chimecho: 4,
  absol: 5,
  vulpix: 2,
  ninetales: 5,
  pichu: 4,
  pikachu: 5,
  raichu: 8,
  psyduck: 3,
  golduck: 7,
  wynaut: 3,
  wobbuffet: 5,
  natu: 2,
  xatu: 4,
  girafarig: 6,
  phanpy: 2,
  donphan: 2,
  pinsir: 5,
  heracross: 10,
  rhyhorn: 3,
  rhydon: 5,
  snorunt: 4,
  glalie: 6,
  spheal: 4,
  sealeo: 5,
  walrein: 9,
  clamperl: 4,
  huntail: 5,
  gorebyss: 9,
  relicanth: 4,
  corsola: 2,
  chinchou: 4,
  lanturn: 7,
  luvdisc: 2,
  horsea: 3,
  seadra: 5,
  kingdra: 7,
  bagon: 2,
  shelgon: 3,
  salamence: 7,
  beldum: 1,
  metang: 6,
  metagross: 8,
  regirock: 6,
  regice: 8,
  registeel: 9,
  latias: 8,
  latios: 8,
  kyogre: 11,
  groudon: 10,
  rayquaza: 9,
  jirachi: 8,
  'deoxys-speed': 8
};




const elite4RatingsHoenn = {
 '' : [null,null,null,null,null],
 ' ' : [null,null,null,null,null],
 'abra' : [3,2,3,2,2],
 'absol' : [6,7,4,3,3],
 'aggron' : [8,6,6,5,3],
 'alakazam' : [6,3,6,6,5],
 'altaria' : [6,4,3,5,3],
 'anorith' : [6,3,2,2,1],
 'armaldo' : [7,6,5,3,1],
 'aron' : [5,5,4,3,1],
 'azumarill' : [6,5,6,5,4],
 'azurill' : [2,4,2,2,1],
 'bagon' : [4,2,2,3,2],
 'baltoy' : [5,2,2,4,1],
 'banette' : [6,5,4,5,3],
 'barboach' : [3,2,2,4,2],
 'beautifly' : [6,3,2,2,2],
 'beldum' : [2,1,1,1,1],
 'bellossom' : [6,5,4,3,6],
 'blaziken' : [10,8,9,3,3],
 'breloom' : [9,7,7,5,8],
 'cacnea' : [4,5,2,3,3],
 'cacturne' : [7,7,3,5,5],
 'camerupt' : [6,5,6,4,1],
 'carvanha' : [5,4,2,3,2],
 'cascoon' : [2,2,2,2,1],
 'castform' : [5,7,4,5,3],
 'chimecho' : [5,3,5,5,4],
 'chinchou' : [5,3,5,5,4],
 'clamperl' : [6,3,4,6,3],
 'claydol' : [6,4,4,6,4],
 'combusken' : [6,5,4,2,1],
 'corphish' : [3,2,3,3,2],
 'corsola' : [5,2,2,2,2],
 'cradily' : [5,3,3,3,3],
 'crawdaunt' : [9,8,5,5,3],
 'crobat' : [6,7,3,4,4],
 'delcatty' : [3,4,2,2,3],
 'deoxys-speed' : [7,7,8,9,8],
 'dodrio' : [6,6,2,4,5],
 'doduo' : [4,4,2,2,3],
 'donphan' : [4,3,4,3,2],
 'dusclops' : [6,5,5,5,4],
 'duskull' : [5,3,2,4,4],
 'dustox' : [6,3,3,2,2],
 'electrike' : [4,2,3,3,3],
 'electrode' : [6,5,6,4,8],
 'exploud' : [8,8,6,6,4],
 'feebas' : [1,1,2,3,1],
 'flygon' : [7,7,4,7,6],
 'gardevoir' : [5,4,6,7,6],
 'geodude' : [4,3,2,3,1],
 'girafarig' : [5,8,7,6,5],
 'glalie' : [6,4,5,6,5],
 'gloom' : [5,4,3,3,4],
 'golbat' : [6,5,2,2,4],
 'goldeen' : [2,2,2,3,3],
 'golduck' : [7,6,8,7,5],
 'golem' : [6,5,2,5,1],
 'gorebyss' : [7,7,8,9,8],
 'graveler' : [5,4,2,5,1],
 'grimer' : [4,2,3,2,3],
 'groudon' : [11,11,11,9,7],
 'grovyle' : [6,4,5,3,6],
 'grumpig' : [6,4,8,6,6],
 'gulpin' : [3,2,2,4,3],
 'gyarados' : [10,9,8,8,8],
 'hariyama' : [9,4,8,5,5],
 'heracross' : [11,2,11,7,9],
 'horsea' : [4,2,2,4,2],
 'huntail' : [6,5,3,6,4],
 'igglypuff' : [2,4,2,2,1],
 'illumise' : [8,8,8,8,6],
 'jigglypuff' : [3,4,3,2,2],
 'jirachi' : [8,8,8,8,7],
 'kadabra' : [5,3,4,5,3],
 'kecleon' : [5,7,4,5,5],
 'kingdra' : [7,7,7,8,6],
 'kirlia' : [4,2,3,3,2],
 'koffing' : [4,2,3,2,3],
 'kyogre' : [11,11,11,11,10],
 'lairon' : [6,6,5,4,2],
 'lanturn' : [6,5,7,7,6],
 'latias' : [6,7,8,8,8],
 'latios' : [6,7,8,8,8],
 'lileep' : [3,2,2,2,2],
 'linoone' : [10,10,11,10,10],
 'lombre' : [5,3,4,4,5],
 'lotad' : [5,2,3,3,3],
 'loudred' : [6,5,4,4,4],
 'ludicolo' : [7,7,8,7,8],
 'lunatone' : [5,3,5,5,2],
 'luvdisc' : [3,2,2,3,2],
 'machamp' : [9,4,6,5,5],
 'machoke' : [8,3,4,3,3],
 'machop' : [5,2,2,2,2],
 'magcargo' : [5,5,5,2,1],
 'magikarp' : [1,1,1,1,1],
 'magnemite' : [5,5,4,4,2],
 'magneton' : [7,6,6,5,5],
 'makuhita' : [6,2,4,2,2],
 'manectric' : [6,5,6,5,9],
 'marill' : [4,3,5,3,2],
 'marshtomp' : [5,6,4,6,3],
 'masquerain' : [4,4,3,3,3],
 'mawile' : [5,6,3,4,3],
 'meditite' : [6,4,6,3,4],
 'medicham' : [9,7,9,4,6],
 'metagross' : [8,8,8,6,7],
 'metang' : [6,7,6,4,5],
 'mightyena' : [6,7,3,4,3],
 'milotic' : [8,8,9,9,7],
 'minun' : [7,8,8,8,8],
 'mudkip' : [3,3,2,3,3],
 'muk' : [6,3,5,4,5],
 'natu' : [5,2,2,2,2],
 'nincada' : [4,2,2,2,1],
 'ninetales' : [6,5,7,2,1],
 'ninjask' : [6,6,7,5,6],
 'nosepass' : [5,4,4,4,1],
 'numel' : [3,2,3,3,1],
 'nuzleaf' : [5,5,3,2,4],
 'oddish' : [3,3,2,2,3],
 'pelipper' : [6,5,4,6,4],
 'phanpy' : [3,2,2,3,1],
 'pichu' : [4,2,3,2,5],
 'pikachu' : [6,5,6,2,5],
 'pinsir' : [7,2,6,4,4],
 'plusle' : [7,8,8,8,8],
 'poochyena' : [4,4,2,2,2],
 'psyduck' : [5,3,3,5,2],
 'raichu' : [6,6,6,4,8],
 'ralts' : [2,2,2,2,2],
 'rayquaza' : [10,9,6,8,7],
 'regice' : [7,6,8,9,6],
 'regirock' : [7,6,4,8,3],
 'registeel' : [9,8,8,9,8],
 'relicanth' : [5,5,6,5,2],
 'rhydon' : [6,5,2,5,1],
 'rhyhorn' : [4,2,2,3,1],
 'roselia' : [6,4,3,3,3],
 'sableye' : [5,5,2,3,3],
 'salamence' : [9,7,5,7,6],
 'sandshrew' : [2,2,2,2,1],
 'sandslash' : [5,5,2,3,1],
 'sceptile' : [8,6,9,4,7],
 'seadra' : [5,3,6,6,4],
 'seaking' : [5,4,4,6,5],
 'sealeo' : [5,4,5,6,5],
 'seedot' : [4,3,2,2,3],
 'seviper' : [5,3,3,3,2],
 'sharpedo' : [6,9,4,8,4],
 'shedinja' : [7,2,8,8,8],
 'shelgon' : [5,3,2,4,3],
 'shiftry' : [8,8,4,5,6],
 'shroomish' : [6,6,4,4,5],
 'shuppet' : [5,3,2,2,3],
 'silcoon' : [2,2,2,2,1],
 'skarmory' : [8,8,6,6,4],
 'skitty' : [2,4,2,2,1],
 'slaking' : [8,9,8,8,8],
 'slakoth' : [5,5,2,2,2],
 'slugma' : [3,2,2,2,1],
 'snorunt' : [5,2,3,4,3],
 'solrock' : [5,3,5,5,2],
 'spheal' : [4,2,3,4,3],
 'spinda' : [4,4,3,2,2],
 'spoink' : [5,2,4,2,3],
 'starmie' : [6,3,9,10,8],
 'staryu' : [6,3,6,6,5],
 'surskit' : [2,2,2,2,2],
 'swablu' : [4,3,2,2,2],
 'swalot' : [6,4,5,6,6],
 'swampert' : [8,8,8,8,6],
 'swellow' : [10,6,9,5,5],
 'taillow' : [8,4,2,3,2],
 'tentacool' : [5,2,5,7,6],
 'tentacruel' : [7,5,8,7,7],
 'torchic' : [4,3,4,2,1],
 'torkoal' : [6,5,6,3,1],
 'trapinch' : [3,3,2,2,1],
 'treecko' : [4,2,2,2,5],
 'tropius' : [5,5,3,3,5],
 'vibrava' : [5,4,2,4,3],
 'vigoroth' : [6,7,6,5,4],
 'vileplume' : [6,5,4,4,6],
 'volbeat' : [8,5,8,3,3],
 'voltorb' : [4,2,5,2,7],
 'vulpix' : [4,2,5,2,1],
 'wailmer' : [3,2,3,4,3],
 'wailord' : [5,6,6,7,7],
 'walrein' : [8,8,8,9,8],
 'weezing' : [6,4,5,5,4],
 'whiscash' : [7,5,6,6,5],
 'whismur' : [2,4,2,3,1],
 'wigglytuff' : [4,7,4,4,3],
 'wingull' : [4,2,2,3,2],
 'wobbuffet' : [1,1,6,5,6],
 'wurmple' : [2,2,2,2,1],
 'wynaut' : [1,1,4,3,4],
 'xatu' : [6,4,3,4,3],
 'zangoose' : [7,8,6,6,5],
 'zigzagoon' : [7,10,9,6,4],
 'zubat' : [5,3,2,2,3]




};


//convert from non text to text
const boxTips = {
'treecko': ' Treecko learns Giga Drain at level 46. Treeco is decent against Crawdaunt and Whiscash. Treecko can be used to finish off weakened foes like Sealeo if you can get it in safely, especially with a Miracle Seed.' ,
'grovyle': ' Grovyle learns Leaf Blade by level up, but only gets Giga Drain if you delay Treecko\’s evolution until level 46. Grovyle can 1v1 Sidney\’s Crawdaunt and can kill both of Glacia\’s Sealeos in a row if you abuse it\'s Overgrow ability and a Miracle Seed. This also works nice against Wallace\’s Whiscash.' ,
'sceptile': 'Sceptile learns Leaf Blade in it\'s pre-evolved form. If you damage it into Overgrow BEFORE you enter the Elite Four, Sceptile can demolish Sidney, and kills 3 Pokemon on Glacia in a row, including her strongest pokemon, Walrein. It can be a very last ditch effort against Drake\’s Kingdra if you really need it, but is good on Wallace for the Whiscash and doing big damage with a Leaf Blade to something like Milotic before it goes down.' ,
'torchic': 'Torchic can usually only take a hit or 2, but it doesn\'t do a whole lot in return. Overall your best bet is using Flamethrower, which you can learn by leveling up on Torchic not it\'s evolved forms. While Torchic is limited, it can kill some pokemon with Flamethrower, such as Glalie and Cacturne.' ,
'combusken': ' Combusken learns bulk up like it\'s evolution, but it\'s harder to set it up and it needs more bulk ups to be a threat. However it can do decent damage to Sidney and Glacia' ,
'blaziken': 'Unlike Ruby and Sapphire, Blaziken is not good against the Champion Wallace. However by equipping the Charcoal and using the TM Brick Break and Bulk Up, Blaziken can deal massive damage to the Elite 4 potentially full sweeping Sidney and Glacia with help from the White Herb, as well as doing massive damage to Phoebe, especially with the Earthquake TM giving it a physical move to use when it\'s attack is raised from bulk up. The Black Belt can also be used to raise Blazikens damage output.' ,
'mudkip': ' Mudkip can\'t accomplish much, however it can usually 1v1 a weaker threat on a team or just land a decent hit before it dies' ,
'marshtomp': 'Marshtomp has good enough bulk and moves to mess up a good number of weaker threats and if you give it an Ice Beam ™ it actually can do some damage to one or two of Drakes pokemon that are 4 times weak to Ice. Berries, the Shell Bell or a Never Melt Ice can help with this, not to mention Soft Sand to boost damage of Earthquake or the speed lowering Mud Shot',
'swampert': 'Swampert has a great stat spread and typing for this Elite Four, it takes a lot of hits and dishes them out without really anything to stop it, it won\'t get you a victory on it\'s own usually but laying massive Earthquakes and Surfs on Sidney, Phoebe and Glacia or Ice Beams from a ™ on the dragons Drake will throw at at you will always net good results. It doesn\'t have a ton of use on the champion but it can kill Tentacruel if you can get it in without taking too much damage from Hydro Pump. Swampert is very versatile with strategies, Sitrus Berry, Mystic Water, Soft Sand, Never Melt Ice, Shell Bell, or even a Chesto Berry with a Rest ™ can improve it\'s survivability. Swampert also resists a variety of moves like Electric, Fire and Rock Type Moves which a few different pokemon have giving Swampert some ways to switch in safely or open up switches for other pokemon' ,
'poochyena': 'Having Howl is key to make Poochyena\’s attack usable. Seems like it might be decent on earlier members but it just doesn\'t much' ,
'Mightyena': ' Mightyena isn\'t great but it does have a very valuable ability, Intimidate, which lowers the attack of opposing pokemon on switch in, plus it can Crunch on the Ghost Type pokemon' ,
'zigzagoon': 'Zigzagoon is a weak looking pokemon but it can do some serious work on the Elite Four, with Belly Drum and Shadow Ball it sweeps Phoebe, and with Belly Drum and Return it sweeps 4 of Glacia\’s pokemon. It can go for a risky sweep on Sidney, it\'s too slow and frail to deal with the massive attacks of Wallace and Drake but it still can get a little bit of value with a wide movepool the potential to go for a high risk Belly Drum if an opponent is statused, however this should really be used almost exclusively on fights where it sweeps' ,
'linoone': 'Surprised to see a 10 here. Don\’t be Linoone is one of the best pokemon you can use. It\’s high speed combined with Belly Drum and Return can sweep entire teams. Combine that with the Shadow Ball TM to beat Phoebe, and it really can\’t be stopped. Remember these fights start out often with a non damaging move, giving you a free opportunity to set up a Belly Drum. Just use a White Herb in case Drakes Shelgon drops your speed and maybe have a back up in case your sweep on Sidney gets stopped with Sand Attack and this pokemon should take care of the rest. There is even a crazy strategy with Sunny day, Protect, Belly Drum and Return to force Wallace\’s Wailord to use Rain Dance, set up Belly Drum then use protect to waste turns of rain and just sweep through Wallace\’s entire team. With Belly Drum, this pokemon essentially solos the entire Elite Four. (If you are not using Belly Drum, this Pokemon is as good as Dodrio or Vigoroth so replace Linoone with one of them for a more accurate rating)' ,
'wurmple': 'Seriously, Wurple has 2 evolutions and you choose to not evolve it?' ,
'silcoon': ' Pros: Better looking than Cascoon. Cons: Slower than everything in the Elite Four and can\'t take multiple hits, essentially a wasted team slot ' ,
'beautifly': ' Beautifly doesn\'t accomplish much of anything. It can potentially beat Sidney\’s Shiftry with 4x super effective silver wind but even that is risky cause it takes a decent chunk from it\'s attack and can get hindered by Swaggers, Double Team or being forced to use it\'s weaker moves with torment, so even it\'s best match up in the whole Elite Four can be very shaky, it can potentially switch in on Whiscash Earthquake or Hyper Beam recharge and use Giga Drain to sometimes 2 shot with Miracle Seed, but again that\’s risky and stretching a lot. ',
'cascoon': 'Pros: Better looking than Silcoon. Cons: Slower than everything in the Elite Four and can\'t take multiple hits, essentially a wasted team slot ' ,
'dustox': ' Dustox, more like Dustsux. This pokemon sucks, can\'t even do that good on Sidney since it doesn\'t have good stats in anything, however that is it\'s best performance and it can do a little toxic stalling on Glacia\’s lead but this is not really worth bringing' ,
'lotad': 'Lotad is too weak to accomplish really anything here, even on Wallace\’s Whiscash it doesn\'t even consistently do 75% with max special attack Giga Drain and a Miracle Seed not to mention is dies to Hyper Beam after taking any attack ' ,
'lombre': 'Lombre doesn\'t accomplish much but it at least can be a really scuffed answer to Whiscash, Crawdaunt and Sealeo ' ,
'Ludicolo': ' Ludicolo is great, throw a Miracle Seed for later fights and Mystic Water for earlier fights onto this and it can check essentially any 2 or so pokemon on Sidney and Phoebe can beat the Sealeos and potentially even the Walrein, which is one of the Elite Fours scariest pokemon. It gets Ice Beam for Drake and then is possibly the best answer in the whole game to Wallace\’s Whiscash, then can put work in against another one of the scariest pokemon in the Elite Four, Wallace\’s Milotic. This is a great Elite Four pick that you should always consider ' ,
'seedot': 'If you choose to use this for some reason, you will need the Giga Drain TM. Set up Growth for extra power. If you\’re not doing a Nuzlock, Explosion is your friend. Growth into Explosion can be used to kill a pokemon. Past that, you should only use this to actually fight the Water Types like Sidney\’s Crawdaunt and Wallace\’s Wishcash. It has very low stats so it wont actually accomplish too much with this but it has the potential to at least do something ' ,
'nuzleaf': ' Nuzleaf is one of those famously terrible mid stage pokemon but honestly it can do a little bit here with Set up moves, Dark Moves, and Giga Drain',
'Shiftry': ' Shiftry in most contexts is terrible, however it can do a good amount of work on Phoebe if you get lucky and can set up Growths you can actually take out a pretty big chunk of her team. Additionally, Fake out plus Miracle Seed Giga Drain can kill the Whiscash on Wallace\’s team. Not to mention it\'s a good pokemon just based on stats for Sidney if you have a move that isn\'t resisted by his whole team on you, like Giga Drain' ,
'taillow': ' if you give Taillow a White Herb he chain kills 4 pokemon on Sidney with Facade if you burn or poison him before entering the Elite 4, other than that, this pokemon is essentially useless as it has no bulk and does not deal enough damage'   ,
'swellow': 'Swellow with a White Herb Sweeps Sidney if you burn or poison it before entering the Elite Four and teach it Facade as well as chain kills everything on Glacia aside from Walrein. There are a few other advantages to Swellow, it can be used against Phoebe as a pretty safe answer to the Banette that doesn\'t have Thunderbolt and it can be a last ditch effort against Wallace\’s Ludicolo but be careful as it does a ton of damage with Hydro Pump ' ,
'wingull': ' Wingull f*cking sucks, it has puny Ice Beams and doesn\'t even have a good immunity for almost anything in the Elite Four like many other Flying Types do ',
'pelipper': ' Pelipper is pretty useless in theory but it\'s not the worst thing in the world, it does have decent enough stats to be used on Sidney and Phoebe and maybe fire a couple Ice Beams on Drake but it misses the KO in a lot of scenarios you wish it wouldn\’t, not the worst overall but not the best at all' ,
'ralts': 'My brother (the person writing most of these sections) once tried to beat the game using only a Ralts. It did not go well for him. It ended the Elite Four at level 98, so suffice to say being at normal levels (55) would not be very successful for this sack of donkey turds' ,
'kirlia': 'A frail, weak and slow Psychic type in an Elite Four with a Dark and Ghost specialist with no good coverage for those types in Generation 3. It\'s best bet is firing off a meager Thunderbolt or Psychic on a slower threat or something it can just barely survive a hit from before it dies' ,
'gardevoir': 'Gardevoir is very underwhelming. Aside from using Calm Mind on Glacia to take many kills, it\'s hard to get this pokemon to do much due to it\'s poor bulk and lack of super effective stab on this Elite Fours threats. You can make it work if you really want to, but there are much better options for the Elite Four ' ,
'surskit': ' Surskit accomplishes basically nothing, it\'s as close to useless as something gets without actually being useless' ,
'masquerain': ' Masquerain would be as useless as Surskit, if not for it\'s ability, Intimidate which will lower the attack of any pokemon upon switch in, other than that, this pokemon accomplishes nothing' ,
'shroomish': 'Shroomish actually has the exact same special bulk as it\'s evolution, with the same HP and special defense stat, Shroomish is overall not great especially not on Drake and Glacia but it CAN do something on every fight, simply firing off a Spore or Leech Seed can be more valuable than several pokemon are on their own. Lets not over state the usefulness of this pokemon, it\'s still slow and has worse physical bulk than it\'s evolution, as well as it\'s bulk is still not great on the special side so it can\'t take a ton of hits, not to mention it\'s damage leaves a lot to be desired, so it won\'t carry you in any fight, but it can contribute in all of them if used smartly' ,
'breloom': 'Breloom is one of Generation 3\’s most famously and consistently good pokemon across all games, however for the Elite Four it\'s skills almost entirely come from moves you learn as Shroomish, Spore and Leech Seed plus good speed relative to all the lead pokemon on all the fights in the Elite Four make this a great pokemon to send out first on every fight. It can nearly sweep Sidney on it\'s own and actually can fully sweep with some luck. The Giga Drain ™ means it can be a good pokemon to Wallace\’s Whiscash however it is one of the worse fully evolved Grass Types at this because it\'s Special Attack is not that good, but it still can get the job done. It needs the Brick Break ™ to reach it\'s max potential, and if Leech Seed misses it can leave you in a poor spot. Plus despite it\'s massive damage output, it\'s not like it sweeps Glacia and can get obliterated by her Ice Moves, but it can finish off a threat after it\'s been weakened and on top of that, Brick Break can break the screens her Glalie can set up which can be crucial, assuming you can get it in safely' ,
'slakoth': ' Slakoth is just too bad stat wise to make up for it\'s awful ability. It\’s movepool is great, it\'s a pivot for Phoebe and can even launch a Shadow Ball if you use the ™ on this… but it just doesn\'t do much outside of that and has to constantly waste turns or switch out and it doesn\'t have the bulk or utility to make that worth it' ,
'vigoroth': ' Vigoroth can put in work believe it or not with Return and Shadow Ball on the early members, it even learns the Ice Beam ™ for Drake, but as the Elite Four progresses, the less impact it will have, it\'s simply not strong or bulky enough, but it isn\'t bad and for the first 2 members is genuinely a good bring. ' ,
'slaking': 'Slaking is a very powerful pokemon if you take advantage of switching. Slaking is much better when you have a teammate to switch into. Slaking crushes Phoebe if you can teach it Shadow Ball with the TM. It\’s returns can mess up Sidney and Glacia. Despite this pokemons massive attack stat, it\'s best trait is it\'s bulk and versatility. Slaking has a massive HP stat, great bulk especially on the physical side and is faster than almost every pokemon in the Elite Four. These traits combined with Slack off, Yawn, Encore, Counter, Earthquake, Shadow Ball and even Ice Beam for Drake work together to make this pokemon one of the most versatile. It\'s a shame you can\'t fit all these moves at once on it. It can use any item, Berries, Silk Scarf, Soft Sand, Shell Bell, so much power and the ability to switch on the defense make this pokemon fantastic. Lastly there is a strategy where you keep Slaking at 1 HP through the entire Elite Four, don\'t use it at all until the champion, then use Flail into sacrificing your 5 other pokemon so you don\'t loaf around to sweep Wallace\'s whole team. Maybe you don\'t want to do that, and if you don\'t, that\'s fine. Even without attacking, Slaking contributes phenomenally on every fight and with Encore and then switching to another team member (since you have to switch anyways to avoid Truant), and can even set other pokemon up to destroy much of the Elite Four. ' ,
'abra': 'Abra is too frail and not strong enough to get anything accomplished, your best bet is to fire off a Thunder Wave or finish a weakened and slower threat off ' ,
'kadabra': 'Kadabra is not great but at least it can stand up to Sidney\'s Shiftry in theory and can revenge kill ' ,
'alakazam': 'Alakazam is pretty disappointing, sure it\'s strong, but not strong enough, and it is as frail as a piece of paper. The saving grace here is the fact Alakazam is faster than everything in the Elite Four, so it is good at revenge killing. A fun use with it is if you have a plus speed nature Alakazam with a decent speed IV of 8 or higher at level 55, you can out speed Wallace\’s Gyarados and do 70 percent with Shock Wave. That’s a good strength as well as having a super effective Psychic against Tentacruel, but it just takes so much damage so finding these positions is difficult and it doesn\’t even one shot these pokemon. ' ,
'nincada': ' Nincada is absolutely terrible, it\'s almost an accomplishment. You would think this pokemon can at least do something against Sidney with Bug Type stab…but with 20 base power leech life or pre buffed fury cutter, this is not really going to get anything done especially since it\'s slower than everything, and that\'s it\'s best showing. You would be best off firing off a Toxic since the poison will probably accomplish more than Nincada will.' ,
'Ninjask':  ' Ninjask is an unfortunate pokemon. Ninjasks main role is that of a Baton Pass pokemon, Swords Dance and it\'s Speed boost ability, in theory this is really broken and would trivialize the Elite Four, but it doesn\'t and here is why, Ninjask is a very difficult pokemon to switch in, it\'s physical defense is actually lower than Nincada\'s so not only is is hard to switch in but then you would have to set up your stats and safely pass to another pokemon. However you can avoid Ninjask having to switch in by just having it lead a fight, here is where this pokemon falls apart. On Sidney Mightyena lowers attack as the battle starts, even ignoring this, it\'s likely to use Sand Attack to lower your accuracy and make your sweep inconsistent or just out right end it, on Pheobe her Dusclops always goes for Protect on turn 1 if it doesn\'t see a kill, but it can curse after that which spoils a sweep due to it killing every pokemon in 4 turns. Glacia, you might think is good against her. Sealeo always sets up hail if that weather is not up, so that\’s a perfect opportunity to set up a Swords Dance, then Protect for an extra boost and pass, right? WRONG!!! For whatever reason, the AI wont set up hail on SPECIFICALLY pokemon with the speed boost ability, so it will go for an Ice move and shred the brittle bug. Drake\'s Shelgon usually goes for Protect but if an opponent is faster or it sees a kill, it can go for a 4x super effective Rock Tomb, Wallace is much the same story with a giant Blizzard or Water Spout will destroy Ninjask. There just isn\'t really good opportunity to set up a Swords Dance and then safely carry out a sweep, Ninjask is still a good pokemon because you can simply protect on turn one against many pokemon, then Baton Pass without setting up a Swords Dance which can still enable Ice Beam users against Drake, and Fighting Types on Sidney and Glacia (just make sure you have a White Herb on Sidney in case of Sand Attack) and even if you get cursed on the switch in against Phoebe you can still kill a couple pokemons before you have to switch. So it\'s still good, that\'s why it\'s rating is not low. But don\’t have a lot of expectations of insane sweeps going down with this pokemon. ' ,
'shedinja': 'You might think this pokemon beats Glacia effortlessly, but don\'t forget about hail, that will kill Sheninja immediately. There is a list of pokemon Sheninja can completely block without risk. Here are those pokemon in each fight. For Sidney, it\'s just Crawdaunt, as all other pokemon have  super effective moves, Leech Seeds or Swagger. On Phoebe it\'s literally nobody. On Glacia it\'s only the Walrein, but that\'s her scariest pokemon by far. For Drake it\'s his demonic Kingdra, and lastly on the champion, it\'s Wailord, Whiscash and Gyarados. This might not seem like much but remember you can also pivot with other pokemon to full stall. For example on Wallace\’s Milotic, you can switch between Shedninja and a Steel Type, since it will only ever use Toxic on Shedninja, and fully stall out the milotic, same applies with Tentacruel. So strategizing on where you can also use Shedninja to dance around pokemon strategically is equally as valuable as knowing where you just sit on foes. '   ,
'whismur': 'Whismur is a pokemon you catch near the beginning of the game, the stats of a pokemon like that are not suited for the Elite Four, even though it has a wide movepool. It is a Normal Type with Shadow Ball which means you can fire one off for decent damage on Phoebe, however many other Normal Types do this better. ' ,
'loudred': 'Loudred is a lot less bulky than it seems. A Normal Type with Shadow Ball will always be good for Phoebe and howl for set up makes it better, you can actually get a decent chunk of kills with this ' ,
'exploud': 'Exploud learns Howl, Rest, Shadow Ball, Brick Break and return. Some combination of these will mess up Sidney and Phoebe big time, however past that this pokemon doesn\'t accomplish alot in the later fights however Brick Break, and even potentially an Ice Beam ™ can make this pokemon not useless as the Elite Four progresses.  ' ,
'makuhita': ' Makuhita has pathetic bulk even when taking into account it\'s decent HP stat. Even with Thick Fat it can\'t stand up to repeated blows on Glacia and burning or poisoning it before the Elite Four if it has the Guts ability makes it\'s already poor bulk even worse. Sidney is it\'s best showing but even there multiple pokemon on his team have super effective coverage or cripple it with Leech Seed. Even Mightyena can be a problem due to being faster and Intimidating the low ranked wrestler. Against Glacia it may be able to take a kill but again it\'s not consistent at all. ' ,
'hariyama': 'Hariyama is one of Hoenn\'s most iconic pokemon for a playthrough, and it definitely continues it\'s usefulness for the Elite 4. The obvious use is Sidney, resisting Dark Type Moves and hitting back for super effective Fighting stab, it has Vital Throw to even ignore potential accuracy drops against the lead Mightyena. It can use a variety of items too, Persim Berry for status, Shell Bell to gain back damage it would take or even Chesto Berry if you decide to use your rest ™ on it. It\'s next best use is Glacia, doing massive damage to all of her pokemon and if you have Thick Fat on your Hariyama, it essentially resists her Ice Moves, allowing you to take more hits overall, even if you have Guts a burned Hariyama does massive damage and the burn can allow you to not worry about potentially getting frozen. On paper it doesn\’t do that well against Drake\’s team, but Hariyama has the ability to pivot on Salamence coverage moves especially if it has Thick Fat and then confirm Dragon Claw allowing you to pivot around it much easier. It also can be a last ditch effort against Drake\’s Kingdra because it can ignore accuracy drops with Vital Throw and since Hariyama has good bulk, Kingdra has a higher chance to click multiple Dragon Dances or Smokescreens making it easier to get your attacks off with little resistance, and even if you do get hit and paralyzed, if you have Guts it can power your attack up. This is risky but Kingdra is one of the hardest pokemon to answer in the whole Elite Four so even having a shaky answer is good. Unfortunately Hariyama\’s usefulness kinda falls off after that. It simply doesn\'t do enough damage against Wallace\’s team and it\'s good bulk isn\'t good enough to stand up to powerful stab Surfs, Leech Seed, the 2 pokemon that resist Fighting Moves, and powerful Hyper Beams. It\'s uselessness on Phoebe also holds it back since it lacks coverage and Normal and Fighting Type attacks are useless against her. Overall this is a good, but not a great bring to the Elite Four.' ,
'goldeen': ' No surprises here that Goldeen is awful in the Elite Four, not even an Ice and Water resistance can save it from it\'s horrible stats and movepool are as shallow as a puddle.This counters nothing, even it\'s Ice Beams don\'t do enough to bulky pokemon like Altaria or Salamence. ' ,
'seaking': ' The legendary seazus meme is not very accurate in this Elite Four. Seaking is not strong enough to accomplish a lot. It might be decent enough to stat check a couple threats on the first 2 members but it does not accomplish this better than many other pokemon, you may be able to accomplish a little something with an Ice Beam on Drake but it\'s still too slow and not strong enough to get something done that another Water Type could do easily. If you must use Seaking, the Return ™ plus the Silk Scarf or an HP restoring item like Shell Bell or sitrus Berry would be your best bet on Glacia and Wallace due to Seaking\’s resistance to their stabs and their lack of resistance to Normal Type Moves. ' ,
'magikarp': ' If you come into the Elite Four with 1 HP on your Magikarp and critical hit Flail, you can do a little above half to some of Sidney\'s team and do a little over a quarter to Glacia\’s Walrein!' ,
'Gyarados': ' Gyarados is widely considered one of the best pokemon for a playthrough. That absolutely holds up here. While it doesn\'t give you a guaranteed win on any fight, it proves useful on every single fight. Gyarados can learn both the return and Earthquake TMs as well as Dragon Dance by level up. Giving it great moves to use after it sets up a few dances. Not only that but Gyarados can learn the Taunt ™ from the Trick house which can make some risky sweeps like on Sidney a lot more consistent. Even if you decide not to use Dragon Dance, it\'s powerful attacks, fantastic bulk and ability to lower the physical attack of every single pokemon makes it useful. It\'s coverage is even fantastic on the special side with both Ice Beam and Thunderbolt. These traits make it useful on both Glacia\’s Water Types and Drake\’s pokemon lacking Rock coverage. Not only that but Thunderbolt means it can be good for Wallace\’s Gyarados, one of the scariest pokemon of the whole Elite Four and a decent answer for Tentacruel, which can be a tough pokemon to answer. In summary, Gyarados can at least 1v1 just about any pokemon due to it\'s typing, ability to nerf physical attackers and strong and versatile moves combined with coverage, this can do ANYTHING you want. ' ,
'azurill': 'Azuril is living breathing proof that any Normal Type is usable against Phoebe to pivot around her Ghost Type attacks. Besides torturing yourself there is no reason to use Azuril ' ,
'marill': ' Marill fails to do everything it tries. It\'s stats are far too low to get anything accomplished besides potentially frauding a 1v1 against one of Drake\’s 4x weak dragons with Ice Beam, and pivoting on Ice Moves with Thick Fat' ,
'azumarill': ' Azumarill can function as a pivot on resisted moves and might be able to 1v1 something on Drake\’s team with Ice Beam. With Huge Power you MIGHT be able to accomplish something on Glacia and Sidney with the Brick Break ™, however there are far better Water Types. ' ,
'geodude': ' Geodude is about as useful against super powered creatures as you would expect a rock to be. This accomplishes absolutely nothing against Wallace or Glacia. It is slower than everything and dies to super effective special moves. Dark is a special type in Generation 3 so even on Sidney his pokemon do big damage, with the exception of Absol who you might do well against due to Geodudes decent defense and resistance to all of Absol\’s moves, so throw a Berry on this and you\'ll probably 1v1 it. Phoebe\'s pokemon are strong enough to still do enough damage even through rock man\'s defense stat since Geodude has low HP. Even Phoebe\’s Ghost Types (which is physical) have special coverage like Ice Beam and Faint Attack which does a good chunk despite. Drake\'s pokemon are strong, very strong in fact. All his pokemon have special moves which not only do lots of damage but can cripple geodude or any pokemon switching in with a Paralysis. Not only that but in this fight you have to rely on it\'s worse and inaccurate Rock Type attacks. Even more than it\'s pathetic special bulk, Geodude\'s biggest problem is it\'s speed, it always has to take 2 hits upon switching in which exaggerates it\'s poor special bulk, making this pokemon get nothing done for most of the Elite Four aside from pivoting on resisted physical hits' ,
'graveler': ' Graveler is unfortunately not a great pokemon for this Elite Four. Wallace and Glacia run this thing over, it has inaccurate moves, and is too slow to get anything accomplished in later fights. It\'s high defense means it can actually switch in on Rock Type attacks which there are decent amount of on the Elite Four and it can 1v1 Sidney\'s Absol before it sets up Swords Dance' ,
'golem': ' Golem doesn\’t gain much use upon evolution, it\'s stat boosts just make it more consistent than Graveler at answering things like Sidney\’s Absol and a better pivot for foes like the Dusclops with Rock Slide or Drake\’s Salamence. It can probably be a decent answer for Phoebe\'s Saybleye too ' ,
'nosepass': ' Nosepass is essentially, completely useless, however it does learn Thunder Wave and can do really well against Sidney\'s Absol. If you can find an opportunity to take a hit on Phoebe, Glacia or Drake you can paralyze something and that is valuable enough to give this higher than the worst ratings. ' ,
'skitty': ' Good for petting, not for battles ' ,
'delcatty': 'This pokemon is better suited in contests than in battle. Despite being a Normal Type Delcatty isn\'t even good against Phoebe, although if you do use this pokemon it is more effective against Phoebe than the other members. If you want a challenge, Azuril is a worse Normal Type, but sadly not by much' ,
'zubat': ' The cave master just loses to anything outside it\'s home environment, very very useless outside of Sidney\’s Cacturne' ,
'golbat': 'You\'re just intentionally cruel for not evolving this. ' ,
'crobat': ' Some might think Crobat is a great pokemon, however Crobat is pretty bad all things considered. Even with the best moves this thing can learn it can\'t accomplish much. Sludge Bomb or Aerial Ace doesn\'t hit much super effectively aside from Sidney\’s Cacturne and Shiftry (watch for Psychic attacks) and it can hit Wallace\’s Ludicolo super effectively and it can\'t even ignore accuracy checks with Aerial Ace, but be weary of Hydro Pump doing massive amounts of damage making it still an inconsistent match up. Other than that it can learn Shadow Ball for Phoebe ' ,
'tentacool': 'Tentacool is actually surprisingly good. It has some pretty unique traits, it\'s a learner of Sludge Bomb, Giga Drain, resists Ice Moves, can learn Ice Beam itself, has good special defense for a pre evolved pokemon and has 2 great abilities, Clear Body makes it immune to Rock Tomb speed drops and more importantly Liquid Ooze makes it damage Wallace\’s Ludicolo with it\'s own moves, Ludicolo can be a tricky pokemon to answer when accounting for everything else in this Elite Four. Tentacool despite it\'s small stature has something to do against every Elite Four member aside from really Phoebe, it\'s low stats overall make it not great for any one role besides beating Ludicolo but that does give it a valuable use. If you\'re doing a Little Cup run, you should definitely strongly consider Tentacool. '  ,
'Tentacruel': 'Tentacruel is great, with something to do for every member. For Sidney, it can take Dark Moves and stat check just about any pokemon on the team aside from Absol and can fire off Surfs or Sludge Bombs for Cacturne and Shiftry although be wary of Psychic attacks. Even Absol you might be fine against, but low physical bulk makes it hard to switch in safely. It\'s unlikely to sweep but can down any one threat and sometimes more. Phoebe is it\'s worst showing as Ghost is a physical type and some pokemon on her team have Electric and Ground coverage, however Tentacruel is so bulky you can even get away with 1v1ing something and even taking a Thunderbolt due to it\'s special bulk. Glacia is a decent showing for Tentacruel with Giga Drain and both an Ice and Water resistance. Be weary of self destruction and body slams flying around. Drake is another good showing for the jellyfish with Ice Beam from a ™, it has Clear Body to avoid Rock Tomb speed drops because of this, it\'s possibly the best receiver of a speed boost from a pokemon with Baton Pass, but even without that, it\'s fast and 3 of Drakes pokemon have a 4x Ice weakness so Tentacruel can shine here. Against Wallace, Giga Drain can come in handy against a few threats although it does not 1 hit KO Whiscash but it\'s main use is as a solid counter to Ludicolo, which is one of the harder pokemon to answer, especially if rain is still up from the Wailord. Worst of all is Ludicolo\’s ability to raise it\'s evasion with Double Team. While Tentacruel can\'t get past the evasion boosts, it resists Hydro Pump, is very specially bulky so it can take some Giga Drains, if it has the ability liquid ooze it even damages Ludicolo from it\'s own Giga Drain and Leech Seed, giving it many opportunities to hit it with Sludge Bombs, however this is weaker without liquid ooze. It is also great to poison Milotic and slam it with Giga Drains. Tentacruel is overall a really useful pokemon that pairs well with other pokemon and can do serious damage on it\'s own. ',
'sableye': ' Sableye can wall many threats throughout the game, Brawly, Norman, and Tate and Liza, this is due to it\'s typing with 3 immunities. However in the Elite Four these immunities don\'t work for it and instead create a combination with almost no resistances and it\'s low stats make it almost useless, i say almost because since it is a Dark Type, it can wall Sidney\’s Shiftry and can pivot a bit on Absol or Crawdaunt\’s Normal Moves' ,
'mawile': ' You would think, considering you get mawile in Victory Road it would be worth using in the Elite Four, and while it\'s not the worst, it leaves a lot to be desired. It resists the main type of all 4 members meaning it can pivot in for Intimidates and wall Sidney\'s Absol, but it\'s gonna carry you at all, due to its low stats. Mawile should be used as a pivot for other pokemon rather than an attacker.' ,
'aron': ' Aron is not great, once you get past Phoebe this things usefulness, outside of some pivots, falls off, however it\'s high physical bulk and resistances give it a niche against Phoebe for taking her Shadow Balls and against Sidney for walling his Absol. You can also feel safe using this against Glaie and it\’s Explosions ' ,
'lairon': 'Lairon is a Pokemon that can kinda play ball, but it\'s limited bulk and movepool makes it hard to use. It is good to use on Sidney, to attack and for some pivots on Phoebe, Glacia and Drake\'s Rock and Dragon Type Moves. ' ,
'aggron': 'Aggron has a great typing for the Elite Four on paper, resisting the first 4 members\' stab types, however in practice it doesn\'t work out as well as you would hope. Aggron lacks powerful stab moves making it very limited. It can run through Sidney with Brick Break but that not only means using your only ™. Aggron\'s low speed, weakness to Water, low special defense and reliance on physical moves (which also means being prone to Intimidate) means you can get whittled down and/or you have to invest more resources. Weak and inaccurate stabs mean that Aggron isn\'t the best at making progress in this fight, however it can get the job done with it\’s many resistances. However it mostly serves as a fantastic pivot. Fighting Glacia is tricky, on one hand Aggron resists Ice, Dark and 4x resists Normal as well as it being a Brick Break user to break the screens one of her Glalies can set up. However Aggron\’s low special defense, low speed and lack of healing, once again lead it to getting chipped down, however Shell Bell can work to mitigate it\'s weaknesses. Unfortunately also it can\'t answer Walrein because it has Surf and it\'s very bulky. Drake offers Aggron another opportunity to pivot multiple times, taking Rock, Normal and some Dragon Moves. Wallace is a demon of a champion and his amazing stabs and great coverage moves as well as great bulk and typings on his whole team making it so even if Aggron does get an attack off, it won\'t be doing much. Overall Aggron offers some great value but it\'s speed and low special bulk hinder it from being a top tier pokemon.' ,
'machop': ' Machop is too slow and frail to make it\'s super effective moves count. Even on Glacia and Sidney you would be better off just having a pokemon that could hit multiple times for solid neutral damage ' ,
'machoke': 'Machoke is pretty bad for the most part. However it can sweep Sidney. It\'s inconsistent, but it can be done, and even if you don\'t get the sweep due to crits, low damage rolls, Swagger, flinches or whatever, you can take down a few pokemon before the sweep ends, so it\'s not bad. ' ,
'machamp': ' Machamp has a decently consistent sweep against Sidney, it\'s not guaranteed but you can put in serious work, it can bulk up and attempt to take a few kills against Glacia. It can pivot on Rock Slides in other fights too. In Ruby and Sapphire, Machamp is a great answer for Stevens Cradily, however with Wallace as the champion, Machamp gets drowned under the competition ' ,
'meditite': ' Meditite is not in Emerald, however if you did have it, it could do some work with Brick Break and Shadow Ball and pure power finishing off weakened foes, not the best by any means but probably a decent chunk better than a lot of other pre evolutions' ,
'medicham': ' If Medicham was in Emerald it would be fantastic, probably full sweeping Sidney with Brick Break, could mess up Glacia hard with it\'s massive Brick Breaks as well, especially since you get a free bulk up off against Glacia\'s first Sealeo. It learns Shadow Ball for Phoebe and while that would be scary due to super effective moves, it still would do massive amounts of damage and could probably on it\'s own take out 2 or 3 pokemon if you weave it in carefully enough. (I explained to my brother that Medicham isn\’t in Emerald but he told me to include it anyways) ' ,
'electrike': ' Electric Types are great for this Elite Four, having a Water Type champion and an easy way to chain kills on Wallace with many of them, as well as Glacia having half her team be Water Types. However if you have ever used Electrike in a playthrough before you evolve it, you know switching it in against early or mid game threats is hard enough, now imagine trying to switch it into stab Surfs, Giga Drains, Sludge Bombs, and Ice Beams from the game\’s most powerful foes, while it\'s also slower than everything. It\'s not gonna end well' ,
'manectric': ' Manectric is not an outstanding pokemon but it does have a couple extremely valuable niches that shoot it\'s ratings up. It is one of the best pokemon for Wallace as it kills the lead Wailord and then baits in Gyarados for a double kill, then Whiscash will always come in baiting an Earthquake for an easy switch to a Grass or Flying Type. An important note is keeping Bite and throwing Black Glasses on your Manectric can be vital for this to work, if you hit Wailord with Bite after Thunderbolt to finish it off, it will most likely heal with a Full Restore. If you do that, then it\'s impossible for Wallace to switch to Whiscash mid turn, but if you hit it with Thunderbolt again and it doesn\'t die, then Wallace can switch to Whiscash early and ruin your strategy however, DO NOT start the battle with Bite because then Wailord\'s Water Spout will still do massive damage, Thunderbolt first, then Bite, then Thunderbolt again. Manectric can also be a shaky but still decent answer to Walrein which is a hard pokemon to answer, however you can also use it for the Sealeos as well as a decent stat check for some of Sidney\’s pokemon and Phoebe\’s Banettes and her Saybleye MAYBE, but it can learn Shock Wave to get past Double Teams. Those other uses are good, but the chain kill on Wallace is why it\'s rated so highly. A one trick pony. But a very effective trick ' ,
'plusle': ' Plusle is a really interesting pokemon as it gets Encore, Baton Pass, Agility and Thunderbolt. This gives it a large amount of versatility. Encore to lock pokemon into useless moves, Agility to boost it\'s speed then Baton Pass that to pokemon that can wreak havoc in all sorts of ways. This pokemon\'s rating is high for how it enables tons of sweeps, Ice Beamers on Drake, slower Fighting Types on Sidney, encoring then passing speed to a slower bulk up to another teammate, allowing it to set up and rip Glacia apart. Then Thunderbolt itself can allow it to potentially chain kill Wailord and Gyarados on Wallace or just Encore it on a Rain Dance turn, although here it\'s a little riskier than other fights. '  ,
'minun': 'Minun is also (see Plusle) a really interesting pokemon as it gets Encore, Baton Pass, Agility and Thunderbolt. This gives it a large amount of versatility. Encore to lock pokemon into useless moves, Agility to boost it\'s speed then Baton Pass that to pokemon that can wreak havoc in all sorts of ways. This pokemon\'s rating is high for how it enables tons of sweeps, Ice Beamers on Drake, slower Fighting Types on Sidney, encoring then passing speed to a slower bulk up mon allowing it to set up and rip Glacia apart. Then Thunderbolt itself can allow it to potentially chain kill Wailord and Gyarados on Wallace or just Encore it on a Rain Dance turn, although here it\'s a little riskier than other fights. Although this is essentially interchangeable with Plusle, I would probably say Minun is slightly better due to it\'s higher defenses but the difference is so minimal. ' ,
'magnemite': 'Magnemite is a Steel Type which gives it value on Sidney and it\'s Electric typing would give it value on Wallace but it\'s poor special bulk and speed make it get obliterated by everything.' ,
'magneton': 'Most Electric Types are pretty good for this Elite Four, and Magneton is too, however this is more based on it\'s Steel Typing, giving it great resistances to every member\'s stab types. Although it\'s Electric Type does allow it to be a shaky last ditch answer to Glacia\’s Walrein, but it doesn\'t actually do much on Wallace due to it\'s speed and special bulk, this can\'t even chain kill Wailord and Gyarados on Wallace due to being slower and dying immediately to Earthquake.' ,
'voltorb': 'Voltorb is pretty useless for most of the Elite Four. However if you chip Wallace\’s Wailord enough to kill it with Voltorbs Thunderbolt, it can then chain kill Gyarados because Wallace will think he can kill it with Earthquake. You then can use self destruct later in the fight, potentially killing 3 pokemon. ' ,
'electrode': ' Electrode is an Electric Type, which is great for Glacia and this pokemon can chain kill Wailord and Gyarados on Wallace which then will bait Whiscash in for a kill with Earthquake in, this gives you a MASSIVE tempo lead on the champion since you can then easily switch in a Grass or Flying Type to counter Whiscash or use a pokemon to set up on it, this enables a lot of pokemon to do good work on the champion fight. Simply Thunderbolt turn 1 against Wailord, use secret power on the heal turn, this makes it so Wallace can\'t switch after it heals, or set up rain and nail it with Thunder, then kill Wailord and bait poor Gyarados in to kill it. Not only that but after this Electrode also has Explosion, allowing you to break through one of Wallace\’s bulky walls like Milotic or Tentacruel before going down. As an added bonus this can be used to stat check a few threats on Sidney\'s team like the lead Mightyena or his Absol as well as probably a Banette or 2 on Phoebe if you get lucky, plus a Shock Wave ™ for ignoring Double Teams. This thing can pull it\'s weight.' ,
'volbeat': ' Volbeat on it\'s own has two fantastic uses, the first is pre damaging this pokemon into Swarm range to sweep Sidney with White Herb and then healing up to full and using a Thunderbolt team with Tail Glow to sweep Glacia. That\'s good enough on it\'s own but this pokemon can also be cheeky with Recovers meaning it may be able to find set up opportunities even in worse fights for it overall.' ,
'illumise': ' Illumise has a high rating not due to anything it does itself but it has a high rating due to how well it compliments other pokemon, every pokemon appreciates physical attackers being neutered by charm, being healed by wish, or having a pokemon locked into a useless move with Encore like a Sealeo being stuck hailing, a Shelgon being stuck protecting forever or Wailord being stuck in Rain Dance, these positions allow any pokemon with a set up move to boost it\'s stats and sweep. Dragon Dance pokemon, Calm Mind pokemon, even it\'s partner Volbeat can use openings it creates to Tail Glow up. I\'ve even seen illumise create openings with flatter and Encore for pokemon like Grumpig or Golduck to use psych up and sweep entire Elite Four members. This pokemon is not easy to use, but if you use your imagination, Illumise can do so much' ,
'oddish': 'Oddish doesn\'t even resist Ground, so it can\'t do much to Wallace\’s Whiscash and just gets obliterated by all the Ice Moves. Maybe you can use this as a shaky check to Wallace\’s Ludicolo AT BEST and fraud something with Sleep Power. This thing sucks  ' ,
'gloom': ' Gloom doesn\'t even resist Ground, so it can\'t do much to Wallace\’s Whiscash and just gets obliterated by all the Ice Moves. Maybe you can use this as a shaky check to Wallace\’s Ludicolo AT BEST and fraud something with sleep power, this thing while not the Absolute worst, is not gonna get much done' ,
'vileplume': ' Vileplume isn\'t really useful but it can sunny day and then Solar Beam on Glacia and Wallace for a couple kills as well as counter Sidney\’s Crawdaunt, but it doesn\'t resist Ground so it\'s usefulness outside of this is essentially nothing. It can also be good against Wallace\’s Ludicolo due to it\'s typing.' ,
'bellossom': ' Bellossom isn\'t a great pokemon for the Elite Four but it is a solid answer for Wallace\’s Whiscash as well as it can use Sunny day and Solar Beam on Wallace if you wanna go that way. It can do a little damage on Sidney with a Giga Drain or Magical Leaf, to ignore accuracy checks which can help against Phoebe\'s Sableye too.' ,
'doduo': 'Doduo is not very useful, you can maybe use it to beat Sidney\’s Cacturne if you switch in on a resisted hit or slow Baton Pass or something like that to get it in while taking minimal damage.' ,
'dodrio': 'dodrio serves as a great stat check for Sidney and can use rage to do a little chip, take an attack and run freely. It serves as a decent pivot on Phoebe\'s too and can actually do some damage unlike other Normal Types and even many Flying Types because it\'s main attack is Drill Peck. This is far from a consistent pokemon but it\'s a surprisingly useful pokemon on the first 2 Elite Four members. ' ,
'roselia': 'Roselia is not in Emerald but if it was, it is pretty bad but it can be a decent answer for Sidney\’s Crawdaunt and a shaky answer for Wallace\’s Ludicolo as well as maybe Whiscash although it must be weary of Whiscashe\’s massive attack as you don\'t resist Ground and take a ton from both Earthquake and Hyper Beam plus if Whiscash gets an Amnesia off it can be hard to kill especially once it starts healing with Full Restores because Whiscash will likely not go down in 1 hit' ,
'gulpin': 'Gulpin gets obliterated by the powerful fully evolved pokemon here. Maybe a Cacturne answer or a really really bad Ludicolo answer but other than that, this thing is useless. ' ,
'swalot': 'Swalot is interesting as it sucks but it\'s probably the worst fully evolved pokemon that is actually kinda worth bringing, it\'s bulky enough with Sludge Bomb to stat check some threats on Sidney and hard counter Cacturn, it has Ice Beam for Drake as the most scuffed user of Ice Beam you\'ll ever see, as well as the most scuffed user of Encore you\'ll ever see. It kinda functions as a Ludicolo answer on Wallace. This is slow with overall bad stats but it\'s usable.' ,
'carvanha': ' carvanha is a little fish in a huge pond. It can leverage it\'s Dark Typing a little bit against Phoebe but it\'s too frail to do much with it. ' ,
'sharpedo': 'Sharpedo is absolutely amazing for 2 fights. It can full sweep Phoebe, or at least chain kill 4 of her pokemon, the Saybleye can cause some problems but it\'s usually fine. Then if you teach it Ice Beam for Drake and give it a Never Melt Ice, it can kill everyone but Kingdra. It will have to switch out when Kingdra comes out but it can come back in on Flygon non Earthquake and kill with a well placed Ice Beam and can then chain into Salamence. It\'s not very useful in other fights but that\'s a huge use case. ' ,
'wailmer': 'Wailmer has high HP stat, Ice Beam, and a resistance to both Water and Ice. It can\'t really do much with these tools but it has them.' ,
'Wailord': 'Wailord is a sleeper pick, it\'s not the best pokemon out there, but like many big bulky pokemon, it serves as a stat check to some pokemon on Sidney and Phoebe, can leverage it\'s massive HP and ability to learn rest and help stall Walrien and Wallace\’s Milotic. It\'s Ice Beams can help out against Drake. This is a nice supporting pokemon to add to your team.' ,
'numel': 'If you think a slow and weak Fire and Ground type is getting anywhere in this Elite Four, you\'re sorely mistaken, not to mention how frail Numel actually is especially on the special side. ' ,
'camerupt': 'I think it goes without saying that camerupt gets obliterated by Wallace. It\'s Ground typing which is usually an advantage is a disadvantage against Glacia although Magma Armor is nice to not get frozen. Against Drake this pokemon does nothing special as the only pokemon on his team not immune to Ground are shelgon and Kingdra. Shelgon is pretty easy to beat with any team and Kingdra will turn this camel to sand. Against Phoebe and Sidney it\'s decent, but not really good' ,
'slugma': ' slugma balls ' ,
'magcargo': 'If you\'re using this pokemon I have to assume you are playing a trashlock (even in my trashlock he was bad), in that case, this is a great pokemon. If this is a normal game of emerald . . . then may god have mercy on you. At least this thing is kind of good against Sidney and Glacia\’s Glalies. Not the Water Types of her team though since this piece of junk dies in one hit. Look, maybe in Ruby and Sapphire this thing can help against Steven, but certainly not here.' ,
'torkoal': 'Torkoal is not as valuable as one would hope. It\'s special defense is absolutely pitiful, it\'s flame gets extinguished by everything past Glacia\’s Sealeos and Glalies, it\'s average at best for the earlier members as it\'s not getting consistent one hit KOs on neutral targets, and it\'s slower so it has to take multiple hits. '  ,
'grimer': 'This is not yet a muk so it\'s special defense is still low. That being said it\'s a Sludge Bomb user than can be used against the Grass Types but it\'s a shaky answer ' ,
'muk': ' Muk has great special defense and a resistance to Grass which makes it a solid Ludicolo answer as well as a decent enough check for other special attackers throughout the Elite Four but it doesn\'t do anything exceptionally well. ' ,
'koffing': ' Koffing has a wide movepool and an immunity to Earthquake, however it\'s too weak to get anything done outside of Sidney and maybe exploding on something later in the Elite Four' ,
'weezing': ' weezing is possibly the most almost something pokemon there is, Weezing resists Grass, and Poison, is immune to Ground, has stab Sludge Bomb and a great coverage move in Thunderbolt plus high defense to check Wallace\’s Gyarados in theory, it can blow up and even Destiny Bond if the situation allows for it. Not only that but it has the niche move Haze which can be good for canceling out stat boost, like Kingdra\’s Double Team. All these traits combine with it\'s low special, middling speed and offensive stats to make a pokemon that is not useful but not totally useless either. '   ,
'spoink': ' Spoink is too weak or frail to really do anything, it\'s coverage moves don\'t contribute enough to make up for it\'s weak stats in this Elite Four. Spoink needs too much support to be good' ,
'grumpig': ' Grumpig is surprisingly good with some support. It\'s not great for the first 2 members, but being able to set up Calm Minds and start firing off Psychics or Shock Waves makes it quite powerful, the problem is it is not always allowed to do that. It\'s not a perfect sweeper cause it\'s slow but against Glacia this can be a legitimate threat to her whole team, especially considering it has Thick Fat for her Ice Moves. On Drake, with some support from Encore, it can set up and kill some pokemon, it wont be able to full sweep but it can play. Same can be said for Wallace even though it\'s risky.' ,
'sandshrew':  ' Sandshrew has a useless typing, too low stats and too many bad weaknesses to be relevant in this Elite Four ' ,
'sandslash': ' Sandslash is a weak Ground Type with low special defence. Not a great combination for an Elite Four team, maybe you can get a kill on Sidney with this maybe on Phoebe but probably not even that much. The fact that Ghost is the only physical type in the Elite Four makes Sandslash\’s good physical defence not relevant. '  ,
'spinda': ' Spinda is a Normal Type with Shadow Ball, which gives it some bare minimum usage against Phoebe but other than that it\'s useless, probably the worst Normal Type with this trait too.' ,
'skarmory': ' Skarmory is a competitive pokemon staple because of it\'s ability to use hazards, and wall physical attackers as well as phase them out with whirlwinds, as well as Skarmory\'s massive amount of resistances. However these traits don\'t do much in this Elite Four. It resists the typings of multiple Elite Four members, but since it\'s special bulk is low it ends up taking more damage than you would like. This still makes it good for Sidney and Phoebe, for it can use hazards and resist many hits especially Phoebe, as well as being decent enough to take a hit or 2 on Drake but in that fight it doesn\'t do much. Suffice to say Skarm doesn\'t do much on Wallace but it can get a spike off. Overall spikes do offer some value for chip damage but in this Elite Four, it\'s overall value is way lower than you would expect. ' ,
'trapinch': 'Trapinch is a slow pokemon weak to both Ice and Water…Yeah it\'s not gonna be a good day for you if you bring this to the Elite Four. This has 0 good utility, it\'s attack is high but it doesn\’t do enough and that is even assuming you don\’t just die before you get a chance to do anything because this thing has literally base 10 speed making it the slowest pokemon in the Hoenn dex ' ,
'vibrava': ' Vibrava has lower attack than it\'s pre evolution, luckily for vibrava unlike it\'s pre evolution it has a real speed stat so it can outspeed the weaker pokemon throughout the Elite Four and fire some… underwhelming faint attacks on Phoebe. ' ,
'flygon': ' Flygon is niche, but what it does is extremely valuable, it stat checks much of Sidney\’s team, can use Dark Type Moves or just stab Earthquake for some of Phoebe\'s team, and most importantly, resists both Water and Poison Type Moves, meaning you can switch in on Wallace\’s Tentacruel (be weary of making sure ot wont use Blizzard), which has a minus speed nature, so with that plus the 10% speed boost you get from getting Wattson\’s badge, you should always out speed and kill with a well placed Earthquake, especially with Soft Sand.' ,
'cacnea': ' Cacena is pretty useless as it\'s too weak to get anything accomplished before it\'s poor bulk and speed let it down. Grass Types in general are not good but this is one of the worst ones' ,
'Cacturne': 'Cacturne is really slow and not that bulky so it doesn\'t even succeed as a Whiscash answer, but Cacturne has a niche as a Phoebe answer as Leech Seed, faint attack and needle arm for extra PP can stall out her pokemon while barely being able to touch the cactus with the Thunderbolts or Psychics being used as coverage. Only needing to worry about Dusclops #2\’s Ice Beam. ' ,
'swablu': 'Altaria barely accomplishes anything in this Elite Four, so you would be hard pressed to find a use for Swablu, aside using it\'s Normal Typing for pivoting which you would probably still be better off just bringing a real pokemon.' ,
'altaria': ' Altaria sucks despite it\'s typing and special defense being fantastic, it\'s weak to stab and coverage Ice Beams alike as well as Drakes stab Dragon Moves as well as not having the fire power to hit back. It does nothing specially distinguished on Sidney or Phoebe besides like stat checking one pokemon or killing Cacturne, which doesn\'t matter when many other pokemon do that and provide real value.' ,
'zangoose': 'Zangoose is not in Emerald but if it was it would actually be a really solid pokemon for the Elite Four. Stab Return actually does slightly more than super effective Brick Break, zangoose gets Swords Dance and Shadow Ball. These traits would work together to allow it to tear through massive sections of Phoebe, Sidney, and Glacia\’s teams, if not fully sweeping. It would not do as much against Drake or Wallace but it could still kill a pokemon and do solid enough ' ,
'seviper': 'Seviper is absolutely useless, unironically Arbok would be better if you could get it in this game. Pathetic pokemon (this description was written by a certified Zangoose Fan)' ,
'lunatone': 'Lunatone is not in Emerald, but if it was you wouldn\'t notice cause it isn\'t good. It\'s weak to everything, it hates constant Ghost, Dark and Water Moves being thrown at it. It does essentially nothing past walling Sidney\’s Absol, tanking an Explosion, and killing Sealeo #1, and MAYBE Altaria on Drake, but these traits are not enough. It can lose to Glalie because it\'s stab is inaccurate or not strong enough coming off it\'s weak offenses. Unfortunately it just dies to everything and can\'t even consistently set up Calm Minds. '  ,
'solrock': 'Solrock is a less specially bulky version of Lunatone who already struggles to deal with the special attacks thrown at every corner and it\'s marginally better offense does not make up for that fact. Essentially useless outside of Absol, Shiftry and maybe you can kill Sealeo 1. Solrock is a less specially bulky version of Lunatone who doesn\'t deal enough damage in return to make up for that weakness, and Lunatone already has enough problems, even Calm Mind can\'t save this due to it\'s low base special stats. Flamethrower is neat coverage in theory but it doesn\’t do enough damage with it. Past Sidney\'s Absol and Shiftry this thing is not really worth using' ,
'barboach': 'Barboach has trouble keeping up with mid game trainers before evolving, let alone the most powerful attacks Emerald has to offer. The base stats are just too low and even though it\'s typing is great. The reason that typing is great is due to not having any weaknesses besides Grass, and because of the powerful stab moves pokemon with this typing get, it\'s low stats keep it from utilizing it\'s typing to the fullest ' ,
'Whiscash': 'Whiscash is the dollar store version of Swampert, however that\'s still Swampert adjacent, so it is pretty good all things considered. It does take a lot more damage and dishes out less, this means it can\'t check things just based on stats alone, but it still can 1v1 most things on most teams, especially with Surf and Earthquake for stabs, then Ice Beam for coverage against Drake. Like I said it can\'t switch around as much and check as much as it\'s most obvious comparisons but it is a fine addition to your team' ,
'corphish': ' You are not getting anything relevant done with Corphish. I cant even think of a joke here' ,
'crawdaunt': 'You can mess up Phoebe big time with Crawdaunt but other than that it doesn\'t do enough to be a great pokemon for this Elite Four. Crawdaunt has helpful resistances, but not the bulk to back it up.' ,
'baltoy': 'Ground and Psychic is an absolutely atrocious typing for this Elite Four, Baltoy is weak to a move on nearly every single pokemons moveset, with very few exceptions. It\'s stats suck so even a cheeky Explosion is not worth using this pokeslop on your team. ' ,
'claydol': ' Claydol is pretty bad for an Elite Four team however it does have a very valuable niche in safely checking Drake\’s Flygon with Ice Beam and being decent enough for Sidney’s Absol, so it can fill some gaps if you need it to, overall, not great on it\'s own. ' ,
'lileep': 'This pokemons moveset is so small, not to mention Rock eliminates a Grass Type\’s only good defensive trait for this Elite Four, resistance to Water Type Moves. This has no use.  ' ,
'cradily': 'Cradily\’s typing is really bad and it\'s stats and movepool offer essentially nothing. Maybe a shaky Absol check at best but this is a very bad pokemon. That being said it\'s sprite is really cool. ' ,
'anorith': 'Anorith is so bad with no traits worth mentioning, it\'s stats are too low and movepool is filled with inaccurate moves that do not hit hard enough. ' ,
'armaldo': ' Armaldo is pretty bad on it\'s own, so it\'s rating will remain low. Not doing really anything of value… However if you pass defense boosts to it with a Baton Pass pokemon it can wall almost anything due to Battle Armor blocking critical hits, but on it\'s own, not great. ' ,
'igglybuff': 'What are you even doing? ' ,
'jigglypuff': 'Rest doesn\'t kill with one hit in this game. Go back to Melee ' ,
'wigglytuff': 'GUILDMASTER!!!!!  In all seriousness the Guildmaster is only good against Phoebe. It has a wide movepool of offensive special attacks and support moves, but it\'s all pretty mid. Wigglytuff should be used for targeting a specific pokemon, but there may be better options.' ,
'feebas': ' Bro it\'s Feebas. ' ,
'milotic': ' Milotic is one of the best Elite Four pokemon, Ice Beam for Drake, an Ice resistance and massive PP on Recover in Generation 3 for Glacia. Great stats and a great stab move in Surf for almost all of Sidney and Phoebe. Milotic resists most of Wallace\’s team too. There are two things that push Milotic over the edge, first it is one of the best pokemon to use your Toxic ™ on, second is it\'s ability Marvel Scale meaning that it\'s defense is doubled if it is ever statused. This means you can have a weak wild pokemon burn or poison Milotic before entering the Elite Four if you think you might need extra help against physical attackers. Then you can heal the status condition away at any point in between battles in the Elite Four if you need to. Equip a Shell Bell and this boosts Milotic\’s survivability even if burned/poisoned. You can use some of the PP-Ups to make this thing even harder to ever take down with more Recovers. However even without Marvel Scale or extra Recovers, Milotic accomplishes plenty on every single fight. This is one of the best pokemon for Drakes Dragon Types, Glacias Walrein, Phoebes Sableye, and Wallace\’s own Milotic ' ,
'castform': ' Castform is not bad for the whole game, a little bit underrated honestly, but aside from it\'s Normal typing being great for switching into Phoebes Ghost Moves, this doesn\'t have much to do aside from maybe firing off a really slow Ice Beam on Drake, even then Castform\’s stats are so bad that it\'s impact is limited. ' ,
'staryu': 'There\'s no "u" in team. But there is a me, go evolve this into Starmie. Past that, this pokemon isn\'t that bad. Staryu can play decently against Drake Glacia and Sidney. Staryu even takes less damage from Sidney\'s Dark attacks than Starmie.' ,
'starmie': ' Starmie is absolutely goated on all the Elite 4 members except Phoebe, it can take on the pokemon on Sidney\'s team without Dark Moves, which is 3 of them, Shiftry, Crawdaunt and Absol. For Glacia it can beat her 2 Sealeos and Walrein, since it can heal itself with Recover and use a Thunderbolt ™ to hit with super effective damage. A Cheri Berry can be good on her to avoid a body slam Paralysis but even that can be avoided without an item if Starmie has the ability Natural Cure. On Drake, Starmie is one of the best pokemon for his team because of how the enemy switch in AI works, Starmie will kill Shelgon with Ice Beam then since both Salamence and Flygon have super effective moves they will be baited in next for chain kills. Even though other pokemon have super effective moves on his team, since Altaria has the same type as the pokemon just killed, it will then be baited in for a fourth chain kill. It can sometimes 1v1 Kingdra but it can be shaky. For items on the Drake fight you should use a Twisted Spoon for Kingdra, or a Never Melt Ice if the kills are inconsistent on the other pokemon. Then on Wallace Starmie is great, Thunderbolt can have it take a kill on Wailord, Gyarados, it can stand up to the terrifying Milotic. Psychic means it can 1v1 Tentacruel, it can shakily take Whiscash too. All in all Starmie is a pretty great pick considering it can beat some of the hardest pokemon on this Elite 4.  ' ,
'kecleon': 'Keckleon is a really strange pokemon, yet it\'s actually not too bad. It has a really high special defense stat and has access to coverage for nearly every member here, im not taking Substitute into account for most of these rankings because it just warps the game too much and really would just make broken pokemon more broken, plus it\'s one time use in Emerald as you only get 1 Substitute ™.  But in Kecleon\’s case it\'s a little different, he actually learns Sub by level up allowing him to sit on many threats, Phoebe\’s team specifically especially since it has an immunity and and can take her coverage options, plus can learn Shadow Ball for her Ghost Types. Kecleon has Shock Wave, which is even a decent option to hit the Water Types you will fight. It\'s far from the best pokemon out there but it is a decent chunk better than one might initially infer, you can even leverage it\’s Color Change ability to bait different moves from the AI or take another incoming hit you might not have been able to. While this might not be the monster it is in Mystery Dungeon, Kecleon can still be useful '  ,
'shuppet': 'Shuppet is a Ghost Type which provides immunity to Normal moves, that\'s all this is good for. Maybe fire off a Curse at some point and let this thing die. ' ,
'banette': 'Banette unfortunately is really bad for a fully evolved pokemon. In theory it\'s not so bad since it\'s a Ghost Type with high physical attack and Ghost is a physical type in Generation 3, but the Shadow Balls don\'t hit hard enough, the coverage is non existent or special types, this combined with it\'s fragility and low speed make it essentially useless besides maybe taking a revenge kill on Phoebe. If your Banette has a good speed stat you can try pivoting on Normal Type attacks and maybe using Curse or Shadow Ball on a tough to break pokemon before going down.  '    ,
'duskull': 'Duskull is really bad for the most part, there are a few moves it can pivot in on virtue of being a Ghost Type pokemon, but it doesn\’t really do anything generally good. However what it can do really well is switch in on Wallace\’s Whiscash either using Hyper Beam or Earthquake and then use Curse and die to chip it down, this is something that Dusclops can not do since it doesn\’t have Levitate. You can also switch in on Glalie if you think it\’s going to use Explosion, I mean worst case scenario it doesn\'t and Duskull dies.' ,
'Dusclops': 'Dusclops actually kind of has a less defined niche than duskull since it does not have Levitate to switch in on Whiscash and Curse it. However it more than makes up for this with better stats and movepool overall allowing it to check more of the weaker pokemon on enemy teams, stab Shadow Ball, coverage with Earthquake and some real underwhelming Ice Beams combined with better bulk for Cursing a variety of opponents, as well as a Normal immunity for pivots.  ' ,
'tropius': ' Tropius is not great by any means, it\'s an okay at best Whiscash answer due to stab Grass Moves but it\'s slow as a snail and weak so it doesn\’t always one hit especially after Amnesia and a few healing items, but it is still solid enough especially if you manage to set up a Sunny Day. It\'s also a valid Ludicolo answer due to it\'s resistances. Ironically it might be better against Wallace than against any of the other weaker members. ' ,
'chimecho': 'Chimecho is a rare encounter but it is also awful. It just dies to most things against Sidney and Phoebe, you can maybe leverage Shock Wave against Crawdaunt but man just use an actual Electric Type. It can attempt to set up some Calm Minds against Glacia, but it is not going to sweep due to not having high enough bulk and speed. Other than that it can fraud out a 1v1 one of Drakes weaker pokemon, and MAYBE the Tentacruel on Wallace, but it is still inconsistent due to it\'s low speed and Tentacruel\’s massive damage. Overall this just doesn\’t really accomplish anything in an efficient manner. ' ,
'Absol': ' Absol benefits from the Shadow Ball ™, that with Swords Dance it can mess up Phoebe\'s entire team. Outside of Phoebe it is too frail to do anything or doesn\'t have the moves to kill anything else besides 1v1 Sidney\'s Shiftry and maybe Cacturn too with Aerial Ace. ' ,
'vulpix': ' Could you really not find a fire stone? This pokemon learns Flamethrower and safeguard by level 33, after that, evolve it into Ninetails. Vulpix can finish off weakened Glalies, as well as beating Sidney\’s Cacturne at certain levels.' ,
'ninetales': 'Get the Charcoal to boost Ninetails Fire Moves, you can get Flamethrower and Safeguard from Vulpix before evolving, which is a valuable niche. Outside of Glacias Glalies, Ninetails can do solid damage to Sidney\’s Cacturne, Shiftry, and Phoebe\’s Banettes' ,
'pichu': ' Pichu deals absolutely no damage, even super effective hits don\'t do much. Even a max IV Pichu with a modest nature misses the guarenteed 1 shot with thunder at level 57 against Wallace\’s Gyarados. That\'s not to mention pichu is slower and dies in one hit, so yeah this is not getting anything done on it\'s best day.' ,
'pikachu': 'Pikachu can do more damage if you have the patience to get a Light Ball, however it\'s still only boosting Pikachus stats, and those stats, are not good, which means that this pokemon is still dead weight, but it\'s dead weight that hits harder, it needs great IVs to kill Wailord in one hit and does not even outspeed Gyarados regardless of IVs, at best this pokemon does nothing that other Electric Types can\'t do just strictly better, and at worst this pokemon does absolutely nothing, however that potential is still better than many pokemon can say.' ,
'raichu': 'Raichu chain kills Wailord and Gyarados on Wallace which then baits in Whiscash for an Earthquake, this is a huge tempo advantage for the player and is worth considering on your team just for that, but it\'s utility outside of this is the most limited of the pokemon that can pull this off, it can stat check the Sealeos on Glacia, and Crawdaunt on Sidney but outside of that this pokemon is very very limited, but it\'s okay because of its utility on Wallace. You would rather have a pokemon that isn\’t very useful against the first 3 members of the Elite 4 than have a pokemon that does bad against Wallace.' ,
'psyduck': 'Psyduck is a low stat Water Type. This does not even do anything on Drake with Ice Beam that other Water Types don\'t do better.  '  ,
'golduck': 'Golduck seems like it would be bad, it\'s kind of the poster child of generic Water Type. However Golduck has some traits that make it kind of underrated, one is since you can use PokeBlocks in the Saffari Zone to guarantee good natures, you can guarantee a plus speed nature on your Golduck, this plus an Ice Beam ™ allows this unassuming duck to wreak havoc on Drake. It\'s Ice resistance and ability to copy boosts with Psych Up can unironically make it a really consistent Glacia answer since you can use GOD DAMN SWAGGER and copy the attack boosts, then simply use strength, it sounds like a joke, but it does work. It\'s resistance profile and decent enough stats with stab Surf makes it an overall solid pokemon for the Elite Four'    ,
'wynaut': 'Unfortunately wynaut is not too good in this Elite Four, and that\’s for one simple reason, Dark Moves are special in gen 3 and Ghost moves are physical, that means that mirror coat is completely useless against Sidney and counter is completely useless against Phoebe, it can maybe put some work in on Glacia but even her move choice can be inconsistent. The same applies to Drake and Wallace but on these fights, wynaut just gets way too overwhelmed.  ' ,
'wobbuffet': 'Wobbuffet has potential to kill just about any pokemon later in the Elite 4 after Phoebe. Notably, Wallace\’s Whiscash, stuff on Drake\’s team, and Glacias Walrein. So it has some powerful stuff it can answer, it\'s just inconsistent since you have to take into account that Wobbuffet has to switch in safely, and it can be hard to do that consistently due to the fact Wobbuffet has to take 2 attacks due to the nature of it being a punching bag that reflects attacks back at the opponent. One bad crit or wrong prediction can make Wobbuffet killing 2 pokemon turn into it being a sitting duck to die. This combined with the fact that Wobbuffet suffers from the lack of Physical Special split since Mirror Coat doesn\'t hit Dark Types and Counter doesn\'t hit Ghost Types and those types are special and physically respectfully making The Wobb useless against the first 2 members. ' ,
'natu': 'Natu\’s only strength is using Future Sight and seeing that in all the infinite ∞ timelines, there isn\’t a single one where you should use Natu over a different pokemon. ' ,
'xatu': ' ' ,
'girafarig': ' ' ,
'phanpy': 'Ground types are one of pokemon\'s best types overall, but not for this Elite Four and Phanpy is one of the Absolute most useless Ground Types for the Elite Four ' ,
'donphan': 'Donphan drowns and deflates like the tire it\'s based on, With all the water and ice attacks that threaten it in this Elite Four, your best bet is on Sidney and Phoebe where it can just out stat a couple of pokemon and hit back with stab Earthquakes, it falls into obscurity after this though.' ,
'pinsir': ' Pinsir has some cool tech, Bulk Up or Swords Dance plus a Brick Break ™ makes it decent enough for Sidney and Glacia, it doesn\'t really do a lot but it can at least contribute something.' ,
'heracross': ' Heracross is absolutely amazing at it\'s max potential, however it is probably the pokemon that requires the most knowledge of any pokemon here. If you enter the Elite Four at level 55 (which is the standard level cap for hardcore nuzlocking in this Elite Four, and is the level of Wallace\’s weakest pokemon), and bring Herracross as close to leveling up as possible, and you bring it into the Elite Four at 1 HP you can do the following strategy and wipe most of the Elite Four out with Heracross. Lead on Sidney and use reversal 5 times to wipe Sidney\'s team to bits, keep in on the backline for Phoebe but put an EXP share on it, and use your other pokemon to beat her, you then can sweep Glacia with reversal once again, with no risk. Then on Drake you chain kill shelgon and Flygon which then baits altaria, you then should use endure to get yourself back to 1 HP since if you have done everything right you should have leveled up and be outside of max reversal damage range, fight the other 3 pokemon on Drake with the rest of your team and move onto Wallace. Unfortunately Wallace is a little dependant on Herracross\’s IVs but as long as you have a Heracross with a speed stat of 109 or higher and 152 attack or more, you can then reversal to kill everything up to Gyarados EXCEPT for Tentacruel which you can use Soft Sand and Earthquake for to kill in 1 hit with those stats, all you need after that is a way to kill Gyarados and then if you just let the pokemon that kills Gyarados die against Milotic without statusing it, Heracross kills Milotic, this strategy is very risky and a little luck dependant, however if you use this strategy you can kill 17/26 pokemon in the Elite Four. You can help guarantee these stats by using PokeBlocks to ensure your Heracross has better stats when you catch it. Even without this specific examples, using stab Brick Break, coverage Earthquake, and Endure to get low when you see an opportunity to use reversal can still do lots of damage to this Elite Four.',
'rhyhorn': ' Rhyhorn gets eroded by the powerful Water, Grass, and Ice Moves present here and as a pre evolution, it\'s bulk is too low to even deal with Phoebe\’s Ghost Types as a pivot. ' ,
'rhydon': 'Because of the way Generation 3 works, all of the Elite 4 types (except Ghost) are special types not physical. As a result Rhydon can\'t take the special attacking moves like Crunch and Dragon Claw as well as it could if they were physical moves. Rhydon has decent stats but it is at a disadvantage for all 5 battles, especially the Water Type champion. ' ,
'snorunt': 'If you were doing a Nuzlocke, I am so sorry you missed out on Spheal catching this thing. ' ,
'glalie': 'Ash had a Glalie on his team. Unlike Ash you can use this to beat Drake (Also helps against Sidney\'s Shiftry) ' ,
'spheal': ' Spheal is at the top of the list when it comes to cute little guys but low on the list when it comes to battle viability. It does have Ice Moves and Encore, so you can probably make something minimal work if you want to bring this to the Elite Four, but overall this should be relegated to be a plushie' ,
'sealeo': ' Sealeo is budget walrein without Walreins massive bulk and great offenses. Stab Ice Beam and Surf will always be good as well as Encore and Rest, by level up allowing you to save your ™ for something else on your team or be able to replace Rest in the middle of the Elite Four and re teach it for later fights. However it\'s just not enough, it can 1v1 some threats on stats and powerful moves and leverage Encore, but it\'s limited being a pre-evolved pokemon. ' ,
'walrein': 'In this writer\'s humbling opinion Walrein is the best non legendary pokemon in Emerald who doesn\'t need to use any set up strategies. It is simply a big-stated pokemon who fires off powerful stab moves and can Encore pokemon into useless moves. On Sidney this thing can out stat just about anything and can beat multiple pokemon just on the basis of stab Surf and Ice Beam. It can even potentially Encore Crawdaunt into a Water move on switch it making it do pitiful damage. It only has to watch out for Absol\’s Rock Slide, however, Walrein can even take some and win the 1v1. Throw a Chesto Berry onto him and you can Rest (which he learns by leveling up by the way) off any damage. Pheobe is probably Walreins worst fight here, however he still greatly contributes. A personal favorite strategy of mine is to lead with another pokemon, switch into Walrein as Phoebe\’s Dusclops Protects, then use Encore to lock it into Protect, kill it with a pokemon that will bait Dusclops #2 to come in. If you can, use an Electric Type and a Grass Type for pivoting for this maneuver. Send in the Electric Type, then pivot to a pokemon that can take a Ground move and will use an Ice move instead (like a Grass Type), then swap back to Walrein and lock it into Ice Beam with Encore, which will do no damage to Walrein thanks to it\'s effective 8x Ice resistance (Thick Fat is an ability Walrein has that reduces Ice and Fire attacks). It\'s huge stats and ability to Rest make it a great answer for her Sableye as well. This does well with many items, a Chesto Berry for a free heal off Rest, a Leppa Berry due to the Grudges and Pressure pokemon, Shell Bell can be decent as well as damage boosting items. On Glacia, Walrein once again shines, it is slower than a decent chunk of her team but you can still Encore the Sealeos and if you have a Walrein with a really good speed stat, you can outspeed Glacias Walrein and 1v1 it with Toxic and spamming Encore on an Ice Beam or Surf. The Glalies can be tricky but even those are doable as long as you\'re weary of Explosion and Light Screens. On this fight specifically, but also later in the Elite Four, Walrein is possibly the best user of the Toxic TM which is crucial for stalling out the bulky pokemon on Glacia\'s team. Next up would be Drake, and I think it goes without saying Walrein is phenomenal here. Shelgon falls to Walrein\’s Ice Beam, which means Drake would send in Salamence next because the AI would see Rock Slide as the best move to use. Salamence who can be scary because of Rock Slide and Walrein\'s low speed, you overall have about a 10% chance to lose to Salamence when considering critical hits and flinches. Luckily, Walrein can actually live 2 non crit Rock Slides with only a decent defense stat. It then can check or straight up counter all the rest of drakes team, including the terrifying Kingdra which it can lock into Dragon Dance and attempt to kill with Ice Beams, it\'s not the most consistent, but Kingdra is one of the hardest pokemon to answer so the fact that it even can do it at all says a lot. Flygon and Altaria don\'t stand much of a chance against the Walrus either. Taking both down with stab Ice Beams and you can leverage Thick Fat on Flamethrowers. Lastly is Wallace, Walrein has the bulk and Rest with tools like Encore to stall out Milotic, Wailord, and Whiscash too, with a well placed switch into an Amnesia or Surf. This fight is why Walrein is probably the best user of the Toxic TM to stall these pokemon, chipping them while being able to spam Encore, pop a Rest or throw an attack out to deal more damage. Walrein can also deal with Tentacruel, one of the hardest pokemon in the whole Elite Four to answer because it can learn Earthquake, still shaky due to Tentacruel being so hard to answer but you can Encore it potentially into toxic if you get lucky. Overall Walrein is a total backbone to the entire Elite Four, being capable of carrying every box to victory. You only really need this pokemon, and a few other to cover certain pokemon Walrein can not answer, like Gyarados, Ludicolo, and the Glalies (Not to mention Walrein is slow so it won\'t really solo most fights). Walrein should carry you to victory provided you can cover some of it\’s weakness\’s. It\'s not perfect, but this pokemon belongs on every single Elite Four team if you can bring it, it just does so much. ' ,
'clamperl': 'Throw this thing back in the ocean where you found it. ' ,
'huntail': ' ' ,
'gorebyss': ' ' ,
'relicanth': 'I forgot this pokemon existed to be honest. Relicanth isn\’t even that bad. It\’s okay against Glacia, and only really bad against Wallace. I mean…you\'re never going to catch this. But if you do, it\'s not the worst pick for the elite 4, and is a solid pokemon against Glacia due to resisting Ice Moves and Explosion.  ' ,
'corsola': ' You would think a Rock Type that can learn Ice Beam could be good against Ice and Dragon Elite Four members, but no, this is at the bottom of the rankings much like it\'s found at the bottom of the sea. Corsola\’s stats are too low to accomplish anything. ' ,
'chinchou': ' Chinchou had good traits,  an Electric type that resists Water and Ice. However it\’s stats are so utterly useless that it can take advantage of these traits very well. That being said it can be used against Glacia\’s Sealeos to decent effect as well as some of Drake\’s pokemon that are 4x weak to ice, since it does learn Ice Beam.  ' ,
'lanturn': 'Lantern is an Electric type that resists Water and Ice. Needless to say this does well against the Water Type champion. However, where Lantern is best is against Drake and Glacia, where it can hit some of their strongest pokemon for super effective damage. Thanks to learning Ice Beam, this pokemon can hit Salamence for big damage, although don\'t try this against the Flygon as you will most likely be slower and die quicker.  ' ,
'luvdisc': 'Sadly this isn\'t the worst pokemon you could bring with you, but it is close. Decently high speed, as well as Ice Beam make this pokemon … able to do something, but not really. ' ,
'horsea': 'Not even Ice Beams on Drake can enable you to do much with Horsea. Basically useless. ' ,
'seadra': 'Seadra is decent enough with Ice Beam for Drake and Dragon Dance plus a Return ™ can enable a lot of damage being done under the right circumstances, specifically on Glacia as Sealeo is a great opportunity for set up, but you won\'t be able to full sweep with it.' ,
'kingdra': ' Kingra, like many Water Types that learn Ice Beam, is very good in this Elite 4. What sets Kingdra apart from other Water Types is its Dragon Typing, making it x4 resistant to Water, and not weak to Ice or Grass. This makes it pretty good at walling certain threats to not take damage. Additionally Kingdra gets Dragon Dance. This combined with its great resistances and solid defence mean you can sneak a Dragon Dance or 2 off and start sweeping with Return. Ironically despite being weak to Dragon, Kingdra does best against Drake where it can sweep Drake\’s team and 1v1 the opposing Kingdra, Drake\’s Kingra being one of the hardest pokemon to beat on the Elite 4. ' ,
'bagon': 'Bagon is a pokemon with horrible stats that\'s weak to both Dragon and Ice. This means that the last 3 fights in this Elite Four destroy it. Even Sidney and Phoebe give Bagon trouble, although not as much.  '  ,
'shelgon': ' Shelgon is slow and weak, does not practically do anything outside of using Flamethrower, and stat checking some stuff on Sidney.' ,
'salamence': ' Salamence is not as good as you think. Aside from being able to stat check pokemon, it is only really great at fighting Sidney and Drake. That being said, Drake\’s Kingdra is one of the scary pokemon to beat for this Elite Four, Salamence being able to wall it, and ignore its accuracy with Aerial Ace is very useful. However, against Phoebe, Dusclopse has Ice Beam, and obviously all of Glacia\’s pokemon can as well. While Salamence can fight the Ludicolo on Wallace\’s team effortlessly, it can not say the same about the other members of the team, most of which pack coverage moves. Salamence has its own coverage moves, like Brick Break and Aerial Ace, but it isn\’t enough to tear through entire teams. All in all while Sally looks like a beast, against this Elite Four it is quite average, with some stand out niches.  ' ,
'beldum': ' TAKE this pokemon DOWN from your team. ' ,
'metang': 'Metang is in theory pretty good because of it\'s typing and decent stats for a mid stage but it\'s movepool is just way too limited. This can wall stuff like Sidney\'s Absol and Glacia\’s pokemon that don\'t have strong stab special moves, such as her Sealeo and Glalie. Metang can learn Shadow Ball to break through a couple Ghosts, and Brick Break for Sidney. Plus it\'s typing makes it a pivot on Drake, and potentially one or 2 on Wallace. So this is definitely decent but not really great. Unlike other middle stage evolutions, this one actually has use.' ,
'metagross': ' ' ,
'regirock': 'Regirock might be a legendary but it has one of the worst typings for the Elite Four, it\'s good enough to stat check weaker threats on Sidney, Phoebe and Drake, but it doesn\’t accomplish enough to be worth using over like average good pokemon. It does have a really strong Explosion though. ' ,
'regice': 'Regice in theory is really good, and it\'s stab Ice Beams do mess up Drake badly, as well as it\'s good special bulk combined with coverage Thunderbolt to mess up Glacia and some of Wallace too. However it\'s performance isn\'t really as crazy as you would think for a legendary, still really good but not going to carry you through the whole Elite Four.' ,
'registeel': ' ' ,
'latias': ' As you can see, this pokemon is better looking than Latios. You might expect this pokemon\’s status as a legendary to carry it, and while it is better than most non legendaries you can bring, Having weakness\’s to Dark, Ghost, Ice, and Dragon, means this pokemon isn\’t able to switch in freely against most pokemon in the Elite 4. That being said, Latias has amazing coverage and hits hard and fast. Definitely cool, plus this pokemon got to kiss Ash Ketchum, so bonus points there. ' ,
'latios': 'As you can see, this pokemon is better looking than Latias. You might expect this pokemon\’s status as a legendary to carry it, and while it is better than most non legendaries you can bring, having weakness\’s to Dark, Ghost, Ice, and Dragon, means this pokemon isn\’t able to switch in freely against most pokemon in the Elite 4. That being said, Latios has amazing coverage and hits hard and fast. Definitely cool, plus (unlike Latias) this pokemon never kissed Ash Ketchum, which would be weird. So bonus points there. ' ,
'kyogre': 'This pokemon can defeat all members of the Elite 4 single handedly with Surf, Ice Beam and Thunder. It can even set up Calm Minds if you find the opportunity. If you bring Kyorgre to the Elite 4 you will win if you choose to. ' ,
'groudon': 'This pokemon can defeat all the members of the Elite 4, but struggles to defeat Wallace, however just setting the sun to weaken Water Moves or forcing Wailord into a Rain Dance can be good. Without certain moves Drake\’s Flygon can also wall Groundon. ' ,
'rayquaza': 'If this pokemon is level 70 then good for you, you win. However if you somehow obtained a level 55 Rayquaza, then you probably also still win just be careful around Glacia. Rayquaza is obviously extremely good, it is just isn\’t singly handedly defeating entire teams. But it is strong enough to sweep large segments.  ' ,
'jirachi': 'Jirachi has an absolutely cracked typing with fantastic stats, base 100 across the board. Jirachi can dish out Psychic, Electric, Ghost and Steel Type moves, which is a great attack combination for this Elite Four. It can Wish and boost it\'s defenses with Cosmic Power, as well as only weaknesses in this Elite Four are Earthquakes and Flamethrowers. It can boost and sweep fights, as well making it versatile and able to fit whatever your team needs. It\'s worst showing is probably Drake but even here it pivots like a champ and can land nice hits across the fight. ' ,
'deoxys-speed': 'Deoxys would be a weird pokemon to rate because it has many different forms but Normal, Defense, and Attack forms of Deoxys just straight up do not exist in emerald so you are forced into Speed form, which is not a bad thing because as the name implies you are faster than everything. However this is a rare case of a pokemon actually being worse for earlier members, although deoxys is not without it\'s merrit in these fights, due to it\'s wide movepool, Brick Break, Shadow Ball, Taunt, or Calm Mind for set up, it can still mess some stuff up. For Glacia with these moves plus Thunderbolt turns it into a really good threat and it has decent bulk unlike it\'s paper thin Normal or Attack forms. It learns Ice Beam for Drake, it has stab Psychic for Tentacruel, it has Thunderbolt for coverage, and it can even do weird Sunny Day Solar Beam stuff. This is not surprisingly really good.  '
};









/*
const usageTips = {
'treecko': 'Treecko is good against Sydney\’s Crawdaunt and Wallace\’s Wishcash. In addition Treeco can outspeed Glacia\’s Sealeos but cant take hits from them. ' ,
'grovyle': 'Grovyle can 1v1 Sidney\’s Crawdaunt and can kill both of Glacia\’s Sealeos in a row if you abuse its overgrow ability and a Miracle Seed as it comes up nice against Wallace\’s Whiscash.' ,
'sceptile': 'You should predamage Sceptile into Overgrow before entering the Elite 4. If you do this Sceptile can demolish Sidney, and kills 3 Pokemon on Glacia in a row, including her strongest pokemon, Walrein, it can be a very last ditch effort against Drake\’s Kingdra if you really need it, but is good on Wallace for the Whiscash and doing big damage with a Leaf Blade to something like Milotic before it goes down. ' ,
'torchic': ' ' ,
'combusken': ' ' ,
'blaziken': 'By having Blaziken enter damaged you can activate its blaze ability. However, this is less helpful than investing on Blaziken\’s other typing, the fighting type, with the black belt and Brick Break you can demolish Sydney and Glacia. ' ,
'mudkip': ' ' ,
'marshtomp': ' ' ,
'swampert': ' ' ,
'poochyena': 'Poochyena is a dark type which means it is immune to Sydney\’s Shifty, because of this you can set up Howls against it ' ,
'mightyena': ' ' ,
'zigzagoon': ' ' ,
'linoone': 'Linoone with Belly Drum can destroy entire teams, not much to say. If you are not using belly drum Linoone can still break through Phoebe with Shadow ball ' ,
'wurmple': ' ' ,
'silcoon': ' ' ,
'beautifly': ' ' ,
'cascoon': ' ' ,
'dustox': ' ' ,
'lotad': ' ' ,
'lombre': ' ' ,
'ludicolo': ' ' ,
'seedot': 'Growth into Explosion can be used to kill a pokemon. Past that, you should only use this to actually fight the water types like Sydney\’s Crawdaunt and Wallice\’s Wishcash' ,
'nuzleaf': ' ' ,
'shiftry': ' ' ,
'taillow': ' ' ,
'swellow': ' ' ,
'wingull': ' ' ,
'pelipper': ' ' ,
'ralts': ' ' ,
'kirlia': ' ' ,
'gardevoir': ' ' ,
'surskit': ' ' ,
'masquerain': ' ' ,
'shroomish': ' ' ,
'breloom': ' ' ,
'slakoth': ' ' ,
'vigoroth': ' ' ,
'slaking': ' ' ,
'abra': ' ' ,
'kadabra': ' ' ,
'alakazam': ' ' ,
'nincada': ' ' ,
'ninjask': ' ' ,
'shedinja': ' ' ,
'whismur': ' ' ,
'loudred': ' ' ,
'exploud': ' ' ,
'makuhita': ' ' ,
'hariyama': 'Depending on your Hariyama\’s ability it will be good against different members. Guts generally gives you more power, but thick fat allows Hariyama to fight Glacia, as well as switch into Wallace\’s ice beams' ,
'goldeen': ' ' ,
'seaking': ' ' ,
'magikarp': ' ' ,
'gyarados': ' ' ,
'azurill': ' ' ,
'marill': ' ' ,
'azumarill': ' ' ,
'geodude': ' ' ,
'graveler': ' ' ,
'golem': ' ' ,
'nosepass': ' ' ,
'skitty': ' ' ,
'delcatty': ' ' ,
'zubat': ' ' ,
'golbat': ' ' ,
'crobat': ' ' ,
'tentacool': ' ' ,
'tentacruel': ' ' ,
'sableye': ' ' ,
'mawile': ' ' ,
'aron': ' ' ,
'lairon': ' ' ,
'aggron': ' ' ,
'machop': ' ' ,
'machoke': ' ' ,
'machamp': ' ' ,
'meditite': ' ' ,
'medicham': ' ' ,
'electrike': ' ' ,
'manectric': ' ' ,
'plusle': ' ' ,
'minun': ' ' ,
'magnemite': ' ' ,
'magneton': ' ' ,
'voltorb': ' ' ,
'electrode': ' ' ,
'volbeat': ' ' ,
'illumise': ' ' ,
'oddish': ' ' ,
'gloom': ' ' ,
'vileplume': ' ' ,
'bellossom': ' ' ,
'doduo': ' ' ,
'dodrio': ' ' ,
'roselia': ' ' ,
'gulpin': ' ' ,
'swalot': ' ' ,
'carvanha': ' ' ,
'sharpedo': ' ' ,
'wailmer': ' ' ,
'wailord': ' ' ,
'numel': ' ' ,
'camerupt': ' ' ,
'slugma': ' ' ,
'magcargo': ' ' ,
'torkoal': ' ' ,
'grimer': ' ' ,
'muk': ' ' ,
'koffing': ' ' ,
'weezing': ' ' ,
'spoink': ' ' ,
'grumpig': ' ' ,
'sandshrew': ' ' ,
'sandslash': ' ' ,
'spinda': ' ' ,
'skarmory': ' ' ,
'trapinch': ' ' ,
'vibrava': ' ' ,
'flygon': ' ' ,
'cacnea': ' ' ,
'cacturne': ' ' ,
'swablu': ' ' ,
'altaria': ' ' ,
'zangoose': ' ' ,
'seviper': ' ' ,
'lunatone': ' ' ,
'solrock': ' ' ,
'barboach': ' ' ,
'whiscash': ' ' ,
'corphish': ' ' ,
'crawdaunt': ' ' ,
'baltoy': ' ' ,
'claydol': ' ' ,
'lileep': ' ' ,
'cradily': ' ' ,
'anorith': ' ' ,
'armaldo': ' ' ,
'igglybuff': ' ' ,
'jigglypuff': ' ' ,
'wigglytuff': ' ' ,
'feebas': ' ' ,
'milotic': ' ' ,
'castform': ' ' ,
'staryu': ' ' ,
'starmie': ' ' ,
'kecleon': ' ' ,
'shuppet': ' ' ,
'banette': ' ' ,
'duskull': ' ' ,
'dusclops': ' ' ,
'tropius': ' ' ,
'chimecho': ' ' ,
'absol': ' ' ,
'vulpix': ' Vulpix can finish off weakened Glalies, as well as beating Sydney\’s Cacturne at certain levels. ' ,
'ninetales': 'Outside of Glacias Glalies, Ninetails can do solid damage to Sydney\’s Cacturne and Phoebe\’s Banettes' ,
'pichu': ' ' ,
'pikachu': ' ' ,
'raichu': ' ' ,
'psyduck': ' ' ,
'golduck': ' ' ,
'wynaut': ' ' ,
'wobbuffet': ' ' ,
'natu': ' ' ,
'xatu': ' ' ,
'girafarig': ' ' ,
'phanpy': ' ' ,
'donphan': ' ' ,
'pinsir': ' ' ,
'heracross': ' ' ,
'rhyhorn': ' ' ,
'rhydon': ' ' ,
'snorunt': ' ' ,
'glalie': ' ' ,
'spheal': ' ' ,
'sealeo': ' ' ,
'walrein': ' ' ,
'clamperl': ' ' ,
'huntail': ' ' ,
'gorebyss': ' ' ,
'relicanth': ' ' ,
'corsola': ' ' ,
'chinchou': ' ' ,
'lanturn': ' ' ,
'luvdisc': ' ' ,
'horsea': ' ' ,
'seadra': ' ' ,
'kingdra': ' ' ,
'bagon': ' ' ,
'shelgon': ' ' ,
'salamence': ' ' ,
'beldum': ' ' ,
'metang': ' ' ,
'metagross': ' ' ,
'regirock': ' ' ,
'regice': ' ' ,
'registeel': ' ' ,
'latias': ' ' ,
'latios': ' ' ,
'kyogre': ' ' ,
'groudon': ' ' ,
'rayquaza': ' Enjoy sweeping with Rayquaza ' ,
'jirachi': ' ' ,
'deoxys': ' '
};

*/






/* This is an array we can access this with recommendedTMsMoves.breloom[0] for the TM name and [1] for the location*/
/*
const recommendedTMsMoves = {
  breloom: ["Brick Break", "a public restroom"]
};
*/

// Storing some local  JSON data for Jason (not entirley accurate but I wanted to make that put)
const localPokemonData = {

  mightyena: {
    name: "Mightyena",
    sprite: "images/emerald/mightyena.png",
    types: ["dark"]
  },

  shiftry: {
    name: "Shiftry",
    sprite: "images/emerald/shiftry.png",
    types: ["grass", "dark"]
  },

  cacturne: {
    name: "Cacturne",
    sprite: "images/emerald/cacturne.png",
    types: ["grass", "dark"]
  },

  crawdaunt: {
    name: "Crawdaunt",
    sprite: "images/emerald/crawdaunt.png",
    types: ["water", "dark"]
  },

  absol: {
    name: "Absol",
    sprite: "images/emerald/absol.png",
    types: ["dark"]
  },

 dusclops: {
    name: "Dusclops",
    sprite: "images/emerald/dusclops.png",
    types: ["ghost"]
  },

  banette: {
    name: "Banette",
    sprite: "images/emerald/banette.png",
    types: ["ghost"]
  },

  sableye: {
    name: "Sableye",
    sprite: "images/emerald/sableye.png",
    types: ["dark", "ghost"]
  },


  glalie: {
    name: "Glalie",
    sprite: "images/emerald/glalie.png",
    types: ["ice"]
  },

  sealeo: {
    name: "Sealeo",
    sprite: "images/emerald/sealeo.png",
    types: ["ice", "water"]
  },

  walrein: {
    name: "Walrein",
    sprite: "images/emerald/walrein.png",
    types: ["ice", "water"]
  },


  shelgon: {
    name: "Shelgon",
    sprite: "images/emerald/shelgon.png",
    types: ["dragon"]
  },

  altaria: {
    name: "Altaria",
    sprite: "images/emerald/altaria.png",
    types: ["dragon", "flying"]
  },

  flygon: {
    name: "Flygon",
    sprite: "images/emerald/flygon.png",
    types: ["ground", "dragon"]
  },

  kingdra: {
    name: "Kingdra",
    sprite: "images/emerald/kingdra.png",
    types: ["water", "dragon"]
  },

  salamence: {
    name: "Salamence",
    sprite: "images/emerald/salamence.png",
    types: ["dragon", "flying"]
  },

  wailord: {
    name: "Wailord",
    sprite: "images/emerald/wailord.png",
    types: ["water"]
  },

  tentacruel: {
    name: "Tentacruel",
    sprite: "images/emerald/tentacruel.png",
    types: ["water", "poison"]
  },

  ludicolo: {
    name: "Ludicolo",
    sprite: "images/emerald/ludicolo.png",
    types: ["water", "grass"]
  },

  whiscash: {
    name: "Whiscash",
    sprite: "images/emerald/whiscash.png",
    types: ["water", "ground"]
  },

  gyarados: {
    name: "Gyarados",
    sprite: "images/emerald/gyarados.png",
    types: ["water", "flying"]
  },

  milotic: {
    name: "Milotic",
    sprite: "images/emerald/milotic.png",
    types: ["water"]
  },

  treecko: {
    name: "Treecko",
    sprite: "images/emerald/Treecko.png",
    types: ["grass"]
  },

  
  grovyle: {
    name: "Grovyle",
    sprite: "images/emerald/Grovyle.png",
    types: ["grass"]
  },

  
  sceptile: {
    name: "Sceptile",
    sprite: "images/emerald/Sceptile.png",
    types: ["grass"]
  },

  
  torchic: {
    name: "Torchic",
    sprite: "images/emerald/Torchic.png",
    types: ["fire"]
  },

  
  combusken: {
    name: "Combusken",
    sprite: "images/emerald/Combusken.png",
    types: ["fire", "fighting"]
  },

  
  blaziken: {
    name: "Blaziken",
    sprite: "images/emerald/Blaziken.png",
    types: ["fire", "fighting"]
  },
  /*
  : {
    name: "",
    sprite: "images/emerald/.png",
    types: [""]
  },
*/
};

//The drop down sections for the e4 teams will start off as false, then become true when the arrow is clicked to make them true
let sydneyDropdown = false;
let phoebeDropdown = false;
let glaciaDropdown = false;
let drakeDropdown = false;
let walliceDropdown = false;


/* These 10 functions will load the teams of each E4 member when clicked */
function loadSydneyTeam() {

  loadTeamsPremade("Shiftry");
  loadTeamsPremade("Mightyena");
  loadTeamsPremade("Crawdaunt");
  loadTeamsPremade("Absol");
  loadTeamsPremade("Cacturne");


  
}

function showSydneyTeam() {

    if (!sydneyDropdown) {
        loadSydneyTeam();
        sydneyDropdown = true;
    }

    document
        .querySelector(".sydney-team")
        .classList.toggle("open");
}

function loadPhoebeTeam() {

  loadTeamsPremade("Dusclops", "Dusclops1");
  loadTeamsPremade("Banette", "Banette1");

  loadTeamsPremade("Dusclops", "Dusclops2");
  loadTeamsPremade("Banette", "Banette2");

  loadTeamsPremade("Sableye", "Sableye");

}

function showPhoebeTeam() {

    if (!phoebeDropdown) {
        loadPhoebeTeam();
        phoebeDropdown = true;
    }

    document
        .querySelector(".phoebe-team")
        .classList.toggle("open");
}

function loadGlaciaTeam() {

  loadTeamsPremade("Sealeo", "Sealeo1");
  loadTeamsPremade("Glalie", "Glalie1");

  loadTeamsPremade("Sealeo", "Sealeo2");
  loadTeamsPremade("Glalie", "Glalie2");

  loadTeamsPremade("Walrein");

}



function showGlaciaTeam() {

    if (!glaciaDropdown) {
        loadGlaciaTeam();
        glaciaDropdown = true;
    }

    document
        .querySelector(".glacia-team")
        .classList.toggle("open");
}

function loadDrakeTeam() {

  loadTeamsPremade("Shelgon");
  loadTeamsPremade("Altaria");

  loadTeamsPremade("Kingdra");
  loadTeamsPremade("Flygon");

  loadTeamsPremade("Salamence");

}

function showDrakeTeam (){
if(!drakeDropdown){
loadDrakeTeam();
drakeDropdown = true;

}

document.querySelector(".drake-team").classList.toggle("open");


}

function loadWalliceTeam() {

  loadTeamsPremade("Wailord");
  loadTeamsPremade("Tentacruel");

  loadTeamsPremade("Ludicolo");
  loadTeamsPremade("Whiscash");

  loadTeamsPremade("Gyarados");
  loadTeamsPremade("Milotic");

  
}

function showWalliceTeam (){
if(!walliceDropdown){
loadWalliceTeam();
walliceDropdown = true;

}

document.querySelector(".wallice-team").classList.toggle("open");


}


//When this function is called it will reset the percentages to be blank. Call this when editing a team and obviouslly clearing the team

function clearCalcs (){

      const select = document.querySelector(`.overall-chances`);
      select.textContent = "--";

                      
     const sydneyselect = document.querySelector(`.sydney-chances`);
    sydneyselect.textContent = "--";

      const phoebeselect = document.querySelector(`.phoebe-chances`);
   phoebeselect.textContent = "--";
      
                    
   const glaciaselect = document.querySelector(`.glacia-chances`);
 glaciaselect.textContent = "--";
   
 
                  
                  const drakeselect = document.querySelector(`.drake-chances`);
                  drakeselect.textContent = "--";
             
   
      const walliceselect = document.querySelector(`.wallice-chances`);
      walliceselect.textContent = "--";




}

/* This will calculate the percentage of how good the team is*/
function calculateOdds() {


  //This takes the name of each slot
  let slot1 = document.getElementById(`name1`).textContent;
  let slot2 = document.getElementById(`name2`).textContent;
  let slot3 = document.getElementById(`name3`).textContent;
  let slot4 = document.getElementById(`name4`).textContent;
  let slot5 = document.getElementById(`name5`).textContent;
  let slot6 = document.getElementById(`name6`).textContent;

// create a team array
const team = [slot1.toLowerCase(), slot2.toLowerCase(), slot3.toLowerCase(), slot4.toLowerCase(), slot5.toLowerCase(), slot6.toLowerCase()];
 console.log(team);


  console.log(slot1 + " " + slot2 + " " + slot3 + " " + slot4 + " " + slot5 + " " + slot6);
 
  /* for(let i = 1 ; i<=TEAM_SIZE; i++){
  
  
  } */

  // The peantly for Nuzlock Mode, 1 = 100%
  peantly = 1;


/* This takes the rating of each slot */
  let rating1 = overallRatings[slot1.toLowerCase()];
  let rating2 = overallRatings[slot2.toLowerCase()];
  let rating3 = overallRatings[slot3.toLowerCase()];
  let rating4 = overallRatings[slot4.toLowerCase()];
  let rating5 = overallRatings[slot5.toLowerCase()];
  let rating6 = overallRatings[slot6.toLowerCase()];


  // Check if the rating is present to the name then just set the rating to 0 since 0 is an empty team slot
  if (rating1 === undefined) {
    rating1 = 0;
  }
  if (rating2 === undefined) {
    rating2 = 0;
  }
  if (rating3 === undefined) {
    rating3 = 0;
  }
  if (rating4 === undefined) {
    rating4 = 0;
  }
  if (rating5 === undefined) {
    rating5 = 0;
  }
  if (rating6 === undefined) {
    rating6 = 0;
  }

  console.log(rating1 + " " + rating2 + " " + rating3 + " " + rating4 + " " + rating5 + " " + rating6);


let ratingsSorted = [...team];

  console.log("Before");
   console.log(ratingsSorted);

   //Using the sort function we sort by the rating number of each slot in the array
   ratingsSorted.sort((a,b) => {   return (overallRatings[b] ?? 0) - (overallRatings[a] ?? 0);

})

console.log("After");
console.log(ratingsSorted);


//Count how many missing team slots their are on array indicated by the value of 0
let missingSlots = 0;

     for(let i = 0 ; i< team.length; i++){
     console.log(team[i]);
    if (team[i] == 0){
      missingSlots += 1;
    }
  
  }

  //How many team slots are their
    const divisableSlots = (TEAM_SIZE - missingSlots) ;


//Adjust the number of pokemon required to beat the e4 and champion


let overallChampRating = 0

        
      let overallChampRatingAverage = 0; 

             console.log(overallRatings[ratingsSorted[0]]);

             //if the first slot equals 10 then we only look at the first 3 team slots, since a 10 should be so good that the other 3 slots do not matter
if(overallRatings[ratingsSorted[0]] == 10){

  overallChampRating = (overallRatings[ratingsSorted[0]] ?? 0) + 
  (overallRatings[ratingsSorted[1]] ?? 0)  + (overallRatings[ratingsSorted[2]] ?? 0);

     overallChampRatingAverage = (overallChampRating * 10) / 3;
               console.log(overallChampRatingAverage + "%");


//If the highest slot equals 9 then we look at the first 4 team slots
}else if(overallRatings[ratingsSorted[0]] == 9){

  overallChampRating = (overallRatings[ratingsSorted[0]] ?? 0) + 
  (overallRatings[ratingsSorted[1]] ?? 0)  + (overallRatings[ratingsSorted[2]] ?? 0)  
  + (overallRatings[ratingsSorted[3]] ?? 0);

     overallChampRatingAverage = (overallChampRating * 10) / 4;
               console.log(overallChampRatingAverage + "%");


//If the highest slot equals 8 then we look at the first 5 team slots

}else if(overallRatings[ratingsSorted[0]] == 8){

  overallChampRating = (overallRatings[ratingsSorted[0]] ?? 0) + 
  (overallRatings[ratingsSorted[1]] ?? 0)  + (overallRatings[ratingsSorted[2]] ?? 0)  
  + (overallRatings[ratingsSorted[3]] ?? 0) + (overallRatings[ratingsSorted[4]] ?? 0 );


  
   overallChampRatingAverage = (overallChampRating * 10) / 5;
             console.log(overallChampRatingAverage + "%");

  // if the highest is 7 or lower then just divide to get the average normally by 6
}else{

  overallChampRating = (overallRatings[ratingsSorted[0]] ?? 0) + 
  (overallRatings[ratingsSorted[1]] ?? 0)  + (overallRatings[ratingsSorted[2]] ?? 0)  
  + (overallRatings[ratingsSorted[3]] ?? 0) + (overallRatings[ratingsSorted[4]] ?? 0 )  + (overallRatings[ratingsSorted[5]] ?? 0 );
  
        overallChampRatingAverage = (overallChampRating * 10) / 6;
                  console.log(overallChampRatingAverage + "%");

}
  console.log("overall champ ratings before average " +  overallChampRating);


  



 console.log(" Team " + team);
 console.log(" missing slots" +  missingSlots);

//Overall Caculations


    console.log(" overall champion ratings" +  overallChampRating);
   // const divisableSlots = 5 ;
    //const acctableMissingSlots = 0;
    //Adjust the number of pokemon required to beat the e4 and champion

        console.log("divisable slots " +  divisableSlots);


    //If there are no team members then the chances of winning are 0
    if(divisableSlots == 0){
      overallChampRatingAverage = 0; 
    }


          console.log(overallChampRatingAverage + "%");

/*The following switch statement is supposed to apply a penalty if a team is missing 1 or more team slot.
Depending on how High the strongest member of your team is this is mitagated. Even if your team is strong
not having a member prevents you from switching and pivoting. You would rather having a 
Magikarp then an empty team slot
*/
    switch (missingSlots) {
  case 0:
    console.log("No slots are missing." + overallChampRatingAverage);
    break;

  case 1:
    // if 10 penalty is/was 0.95 all of these can be adjusted. The comments may be different from what is reflected at this point
    if(overallRatings[ratingsSorted[0]] == 10){
          overallChampRatingAverage = overallChampRatingAverage * 1;

    }else if (overallRatings[ratingsSorted[0]] == 9){

          overallChampRatingAverage = overallChampRatingAverage * 1;

    }else if(overallRatings[ratingsSorted[0]] == 8){
      
      
          overallChampRatingAverage = overallChampRatingAverage * 0.95;
      
    }else{
      
      overallChampRatingAverage = overallChampRatingAverage * 0.9;
    }
    console.log("1 slot is missing." + overallChampRatingAverage);
    break;

  case 2:
    // if 10 penalty is none
     if(overallRatings[ratingsSorted[0]] == 10){

          overallChampRatingAverage = overallChampRatingAverage * 1;

     }else if (overallRatings[ratingsSorted[0]] == 9){
          overallChampRatingAverage = overallChampRatingAverage * 1;

     }else if(overallRatings[ratingsSorted[0]] == 8){
      
      
          overallChampRatingAverage = overallChampRatingAverage * 0.9;
      
    }else{
    overallChampRatingAverage = overallChampRatingAverage * 0.8;
     }
    console.log("2 slots are missing." + overallChampRatingAverage);
    break;

  case 3:
    //if highest is/was 10 penalty 0.6
     if(overallRatings[ratingsSorted[0]] == 10){

          overallChampRatingAverage = overallChampRatingAverage * 1;

     }else if (overallRatings[ratingsSorted[0]] == 9){

          overallChampRatingAverage = overallChampRatingAverage * 0.9;

     }else if(overallRatings[ratingsSorted[0]]  == 8){
      
      
          overallChampRatingAverage = overallChampRatingAverage * 0.7;
      
    }else{

    overallChampRatingAverage = overallChampRatingAverage * 0.5;
     }
    console.log("3 slots are missing." + overallChampRatingAverage);
    break;

  case 4:
    //if is 10 highest penalty 0.5
     if(overallRatings[ratingsSorted[0]]  == 10){
          overallChampRatingAverage = overallChampRatingAverage * 0.9;

     }else if (overallRatings[ratingsSorted[0]]  == 9){

          overallChampRatingAverage = overallChampRatingAverage * 0.75;

     }else if(overallRatings[ratingsSorted[0]]  == 8){
      
      
          overallChampRatingAverage = overallChampRatingAverage * 0.55;
      
    }else{
    overallChampRatingAverage = overallChampRatingAverage * 0.35;
     }
    console.log("4 slots are missing." + overallChampRatingAverage);
    break;

  case 5:
    // if is 10 highest penalty 0.35
     if(overallRatings[ratingsSorted[0]] == 10){
      overallChampRatingAverage = overallChampRatingAverage * 0.5;
     }else if ( overallRatings[ratingsSorted[0]] == 9){
      overallChampRatingAverage = overallChampRatingAverage * 0.35;
     }else if(overallRatings[ratingsSorted[0]] == 8){
      
      
          overallChampRatingAverage = overallChampRatingAverage * 0.275;
      
    }else{
    overallChampRatingAverage = overallChampRatingAverage * 0.20;
     }
    console.log("5 slots are missing." + overallChampRatingAverage);
    break;

  case 6:

    overallChampRatingAverage = overallChampRatingAverage * 0;
    console.log("All 6 slots are missing." + overallChampRatingAverage);
    break;
    
    default:
      console.log("Invalid number of missing slots.");
    }

    


    console.log(overallChampRatingAverage + "%");


    /*For a nuzlock only wallaces percentage matters. So for a nuzlock we will just use Wallaces rating as the overall
     rating, as Wallaces rating is also impacted by the previous fights*/

    if(!nuzlock_Mode){

      const select = document.querySelector(`.overall-chances`);
      select.textContent = overallChampRatingAverage.toFixed(2) + "%";
      
    }
      
      
      
      //This is where I assign a message to display after the rating. Will need to move this to account for the new Nuzlock mode
      if(overallChampRatingAverage == 100){

  document.getElementById(`first-half-of-message`).textContent = " Perfect ";
document.getElementById(`letter-grade`).textContent = " A + ";
document.getElementById(`second-half-of-message`).textContent = " No way you lose! ";
}else if(overallChampRatingAverage >= 90){
  
  document.getElementById(`first-half-of-message`).textContent = "Insanely Good Team! ";
  document.getElementById(`letter-grade`).textContent = " A  ";
  document.getElementById(`second-half-of-message`).textContent = "  You are going to have to try hard to mess this up... ";
}else if(overallChampRatingAverage >= 85){
  
  document.getElementById(`first-half-of-message`).textContent = "Awesome! This team is an ";
  document.getElementById(`letter-grade`).textContent = " A - ";
  document.getElementById(`second-half-of-message`).textContent = "";
}else if(overallChampRatingAverage >= 80){
  
  document.getElementById(`first-half-of-message`).textContent = "Great Job this is a ";
  document.getElementById(`letter-grade`).textContent = " B + ";
  document.getElementById(`second-half-of-message`).textContent = " team you have! ";
}else if(overallChampRatingAverage >= 75){
  
  document.getElementById(`first-half-of-message`).textContent = "You got this! ";
  document.getElementById(`letter-grade`).textContent = " B ";
  document.getElementById(`second-half-of-message`).textContent = "";
  
}else if(overallChampRatingAverage >= 70){
  
  document.getElementById(`first-half-of-message`).textContent = "A Good ";
  document.getElementById(`letter-grade`).textContent = " B - ";
  document.getElementById(`second-half-of-message`).textContent = " team you made! ";
}else if(overallChampRatingAverage >= 60){
  
  document.getElementById(`first-half-of-message`).textContent = "This is a ";
  document.getElementById(`letter-grade`).textContent = " C + ";
  document.getElementById(`second-half-of-message`).textContent = " team you made! ";
}else if(overallChampRatingAverage >= 50){
  
  document.getElementById(`first-half-of-message`).textContent = "Pretty meh, this is a";
  document.getElementById(`letter-grade`).textContent = " C - ";
  document.getElementById(`second-half-of-message`).textContent = " team.";
}else if(overallChampRatingAverage >= 40){
  
  document.getElementById(`first-half-of-message`).textContent = "Your in for a rough ride, this is a ";
  document.getElementById(`letter-grade`).textContent = " D + ";
  document.getElementById(`second-half-of-message`).textContent = " team you have here.";
}else if(overallChampRatingAverage >= 30){
  
  document.getElementById(`first-half-of-message`).textContent = "Be careful this is a ";
  document.getElementById(`letter-grade`).textContent = " D - ";
  document.getElementById(`second-half-of-message`).textContent = " team you have. ";
}else if(overallChampRatingAverage >= 20){
  
  document.getElementById(`first-half-of-message`).textContent = "I GIVE THIS TEAM AN";
  document.getElementById(`letter-grade`).textContent = "F ";
  document.getElementById(`second-half-of-message`).textContent = " Please use different pokemon! ";
}else if(overallChampRatingAverage <= 0){
  
  document.getElementById(`first-half-of-message`).textContent = "This is an empty team";
  document.getElementById(`letter-grade`).textContent = "";
  document.getElementById(`second-half-of-message`).textContent = "";

}else if(overallChampRatingAverage < 20 || overallChampRatingAverage > 1){
  
  document.getElementById(`first-half-of-message`).textContent = "This is a garbage ";
  document.getElementById(`letter-grade`).textContent = " Z - ";
  document.getElementById(`second-half-of-message`).textContent = " team you have. ";

}else{
    document.getElementById(`first-half-of-message`).textContent = "Nice Team? I think?";
  document.getElementById(`letter-grade`).textContent = "";
  document.getElementById(`second-half-of-message`).textContent = "";
  console.log("error?");
}





 



  
  //Sydney Section
  
  
  // Same principle as before we are sorting the team based on Sidneys ratings rather than the overall rating
  let sydneySorted = [...team];
  
  console.log("Before");
  console.log(sydneySorted);

  
  sydneySorted.sort((a, b) => {
    return (
      //adding the question mark makes it so if its undefined it will result in 0 you learn something new everyday
      (elite4RatingsHoenn[b]?.[sydneyIndex] ?? 0) -
      (elite4RatingsHoenn[a]?.[sydneyIndex] ?? 0)
    );
  });


  console.log("After");
  console.log(sydneySorted);
  console.log((elite4RatingsHoenn[sydneySorted[0]][sydneyIndex] ?? 0));
  
  console.log((elite4RatingsHoenn[sydneySorted[0]][sydneyIndex]) + " " + sydneySorted[0]);
  
  //reset Sydneys ratings to 0
  let sydneyRating = 0
  let overallSydneyRatingAverage = 0
  
console.log(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] ?? 0);


//We use this to decide what team members should be accounted for
//If the strongest member on your team is a 10 then the rest of your team is irrelevent
//It doesnt matter if you have a torchik or a blank slot for your other 4 team slots, we only look at the first 2 slots
//Apply this logic to 9 and 8 but for more team members


//if the highest member on sydneys team is a 10 then take the second highest team member and divide by 2 for the average.
  if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 10){
sydneyRating = (elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] ?? 0) + 
    (elite4RatingsHoenn[sydneySorted[1]]?.[sydneyIndex] ?? 0);

overallSydneyRatingAverage = (sydneyRating * 10) / 2 ;
    console.log(sydneyRating + " top pokemon is 10");
        console.log(overallSydneyRatingAverage);
  }else if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 9){


    sydneyRating = (elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] ?? 0) + 
    (elite4RatingsHoenn[sydneySorted[1]]?.[sydneyIndex] ?? 0)  + (elite4RatingsHoenn[sydneySorted[2]]?.[sydneyIndex] ?? 0);

    overallSydneyRatingAverage = (sydneyRating * 10) / 3 ;
 console.log(sydneyRating + " top pokemon is 9");
   }else if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 8){


    sydneyRating = (elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] ?? 0) + 
    (elite4RatingsHoenn[sydneySorted[1]]?.[sydneyIndex] ?? 0)  + (elite4RatingsHoenn[sydneySorted[2]]?.[sydneyIndex] ?? 0)  
    + (elite4RatingsHoenn[sydneySorted[3]]?.[sydneyIndex] ?? 0);


        
overallSydneyRatingAverage = (sydneyRating * 10) / 4 ;

    console.log(sydneyRating + " top pokemon is 8");
    
  }else{

   sydneyRating = (elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] ?? 0) + 
    (elite4RatingsHoenn[sydneySorted[1]]?.[sydneyIndex] ?? 0)  + (elite4RatingsHoenn[sydneySorted[2]]?.[sydneyIndex] ?? 0)  
    + (elite4RatingsHoenn[sydneySorted[3]]?.[sydneyIndex] ?? 0) + (elite4RatingsHoenn[sydneySorted[4]]?.[sydneyIndex] ?? 0);

    
overallSydneyRatingAverage = (sydneyRating * 10) / 5;

console.log(sydneyRating + " top pokemon is less than 8");

  }


console.log(sydneyRating);



                
            console.log(overallSydneyRatingAverage);
        

            //This will peanalize you for a missing slot. Even if a slot on your team is weak it can still be used for switching and pivoting
            //Depending on how good your strongest member is you will be peanalized for this
       switch (missingSlots) {
  case 0:
    console.log("No slots are missing. " + overallSydneyRatingAverage);
    break;
    
    case 1:
      // keep same peantlys for sydney and phoebe
      if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 10){
 overallSydneyRatingAverage = overallSydneyRatingAverage * 1;
      }else if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 9){
 overallSydneyRatingAverage = overallSydneyRatingAverage * 1;
      }else if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 8){
 overallSydneyRatingAverage = overallSydneyRatingAverage * 0.98;
      }else{

        overallSydneyRatingAverage = overallSydneyRatingAverage * 0.95;
      }
      console.log("1 slot is missing. " + overallSydneyRatingAverage);
      break;
      
      case 2:

            if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex]== 10){
 overallSydneyRatingAverage = overallSydneyRatingAverage * 1;
      }else if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 9){
 overallSydneyRatingAverage = overallSydneyRatingAverage * 1;
      }else if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 8){
 overallSydneyRatingAverage = overallSydneyRatingAverage * 0.93;
      }else{

        
        overallSydneyRatingAverage = overallSydneyRatingAverage * 0.9;
      }
      console.log("2 slots are missing. " + overallSydneyRatingAverage);
        break;
        
        case 3:
        if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 10){
 overallSydneyRatingAverage = overallSydneyRatingAverage * 1;
      }else if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 9){
 overallSydneyRatingAverage = overallSydneyRatingAverage * 0.95;
      }else if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 8){
 overallSydneyRatingAverage = overallSydneyRatingAverage * 0.88;
      }else{

        
        overallSydneyRatingAverage = overallSydneyRatingAverage * 0.75;
      }
      console.log("3 slots are missing. " + overallSydneyRatingAverage);
          break;
          
          case 4:
        if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 10){
 overallSydneyRatingAverage = overallSydneyRatingAverage * 1;
      }else if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 9){
 overallSydneyRatingAverage = overallSydneyRatingAverage * 0.9;
      }else if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 8){
 overallSydneyRatingAverage = overallSydneyRatingAverage * 0.75;
      }else{

        
        overallSydneyRatingAverage = overallSydneyRatingAverage * 0.5;
      }
            console.log("4 slots are missing. " + overallSydneyRatingAverage);
            break;
            
            case 5:
                      if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 10){
 overallSydneyRatingAverage = overallSydneyRatingAverage * 0.87;
      }else if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 9){
 overallSydneyRatingAverage = overallSydneyRatingAverage * 0.5;
      }else if(elite4RatingsHoenn[sydneySorted[0]]?.[sydneyIndex] == 8){
 overallSydneyRatingAverage = overallSydneyRatingAverage * 0.33;
      }else{

        
        overallSydneyRatingAverage = overallSydneyRatingAverage * 0.25;
      }
              console.log("5 slots are missing. " + overallSydneyRatingAverage);
              break;
              
              case 6:
                overallSydneyRatingAverage = overallSydneyRatingAverage * 0;
                console.log("All 6 slots are missing. " + overallSydneyRatingAverage);
                break;
                
                default:
                  console.log("Invalid number of missing slots.");
                }
                         
                console.log(overallSydneyRatingAverage + "%");
                
     //An 11 out of 10 = 100% auto win. The Critera for an 11 out of 10 is they must have a guarenteed way (or close to) to single handedly defeat an e4 member without dying
                                if(elite4RatingsHoenn[sydneySorted[0]][sydneyIndex] == 11){
                                  overallSydneyRatingAverage = 100;
                                }
                

                //If you do bad against Sydney then add a penalty
                //This should be expanded upon
                 if(nuzlock_Mode){
                  if(overallSydneyRatingAverage <= 60){

                    peantly -= 0.1;
                  }

                }
console.log("penalty " + peantly);




                const sydneyselect = document.querySelector(`.sydney-chances`);
                sydneyselect.textContent = overallSydneyRatingAverage.toFixed(2) + "%";
                
                
                
                
                
                
                //Phoebe Section
                
                
                
                let phoebeSorted = [...team];
                
                console.log("Before");
                console.log(phoebeSorted);
                
                phoebeSorted.sort((a, b) => {
    return (
        (elite4RatingsHoenn[b]?.[phoebeIndex] ?? 0) -
        (elite4RatingsHoenn[a]?.[phoebeIndex] ?? 0)
      );
    });
  console.log("After");
console.log(phoebeSorted);
console.log((elite4RatingsHoenn[phoebeSorted[0]][phoebeIndex] ?? 0));


let phoebeRating = 0
let overallPhoebeRatingAverage = 0

if(elite4RatingsHoenn[phoebeSorted[0]][phoebeIndex] == 10){

    phoebeRating = (elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] ?? 0) + 
    (elite4RatingsHoenn[phoebeSorted[1]]?.[phoebeIndex] ?? 0);

    overallPhoebeRatingAverage = (phoebeRating * 10) / 2;

}else if(elite4RatingsHoenn[phoebeSorted[0]][phoebeIndex] == 9){

  
    phoebeRating = (elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] ?? 0) + 
    (elite4RatingsHoenn[phoebeSorted[1]]?.[phoebeIndex] ?? 0) + 
    (elite4RatingsHoenn[phoebeSorted[2]]?.[phoebeIndex] ?? 0);

    overallPhoebeRatingAverage = (phoebeRating * 10) / 3;

  }else if(elite4RatingsHoenn[phoebeSorted[0]][phoebeIndex] == 8){
  
    phoebeRating = (elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] ?? 0) + 
    (elite4RatingsHoenn[phoebeSorted[1]]?.[phoebeIndex] ?? 0) + 
    (elite4RatingsHoenn[phoebeSorted[2]]?.[phoebeIndex] ?? 0) + 
    (elite4RatingsHoenn[phoebeSorted[3]]?.[phoebeIndex] ?? 0);

    overallPhoebeRatingAverage = (phoebeRating * 10) / 4;

  }else{

    phoebeRating = (elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] ?? 0) + 
    (elite4RatingsHoenn[phoebeSorted[1]]?.[phoebeIndex] ?? 0)  + (elite4RatingsHoenn[phoebeSorted[2]]?.[phoebeIndex] ?? 0)  
    + (elite4RatingsHoenn[phoebeSorted[3]]?.[phoebeIndex] ?? 0) + (elite4RatingsHoenn[phoebeSorted[4]]?.[phoebeIndex] ?? 0);
    

    overallPhoebeRatingAverage = (phoebeRating * 10) / 5;
  }
console.log(phoebeRating);


                
                
                
switch (missingSlots) {
  case 0:
    console.log("No slots are missing. " + overallPhoebeRatingAverage);
    break;
    
    case 1:

     if(elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] == 10){
overallPhoebeRatingAverage = overallPhoebeRatingAverage * 1;
     }else if(elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] == 9){

      overallPhoebeRatingAverage = overallPhoebeRatingAverage * 1;
     }else if(elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] == 8){
      overallPhoebeRatingAverage = overallPhoebeRatingAverage * 1;
     }else{
      overallPhoebeRatingAverage = overallPhoebeRatingAverage * 0.95;

    }
    console.log("1 slot is missing. " + overallPhoebeRatingAverage);
      break;
      
      case 2:

           if(elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] == 10){
overallPhoebeRatingAverage = overallPhoebeRatingAverage * 1;
     }else if(elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] == 9){

      overallPhoebeRatingAverage = overallPhoebeRatingAverage * 1;
     }else if(elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] == 8){

      overallPhoebeRatingAverage = overallPhoebeRatingAverage * 0.93;
     }else{
        overallPhoebeRatingAverage = overallPhoebeRatingAverage * 0.9;
      }
      console.log("2 slots are missing. " + overallPhoebeRatingAverage);
        break;
        
        case 3:

             if(elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] == 10){
overallPhoebeRatingAverage = overallPhoebeRatingAverage * 1;
     }else if(elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] == 9){
      overallPhoebeRatingAverage = overallPhoebeRatingAverage * 1;
     }else if(elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] == 8){
      overallPhoebeRatingAverage = overallPhoebeRatingAverage * 0.85;
     }else{
          overallPhoebeRatingAverage = overallPhoebeRatingAverage * 0.6;
     }
          console.log("3 slots are missing. " + overallPhoebeRatingAverage);
          break;
          
          case 4:
                 if(elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] == 10){
          overallPhoebeRatingAverage = overallPhoebeRatingAverage * 1;

     }else if(elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] == 9){
                overallPhoebeRatingAverage = overallPhoebeRatingAverage * 0.85;

     }else if(elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] == 8){
                overallPhoebeRatingAverage = overallPhoebeRatingAverage * 0.70;

     }else{
            overallPhoebeRatingAverage = overallPhoebeRatingAverage * 0.45;
     }
            console.log("4 slots are missing. " + overallPhoebeRatingAverage);
            break;
            
            case 5:
                   if(elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] == 10){
          overallPhoebeRatingAverage = overallPhoebeRatingAverage * 0.7;

     }else if(elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] == 9){
                overallPhoebeRatingAverage = overallPhoebeRatingAverage * 0.5;

     }else if(elite4RatingsHoenn[phoebeSorted[0]]?.[phoebeIndex] == 8){
                overallPhoebeRatingAverage = overallPhoebeRatingAverage * 0.33;

     }else{
              overallPhoebeRatingAverage = overallPhoebeRatingAverage * 0.25;
     }
              console.log("5 slots are missing. " + overallPhoebeRatingAverage);
              break;
              
              case 6:

                overallPhoebeRatingAverage = overallPhoebeRatingAverage * 0;
     
                console.log("All 6 slots are missing. " + overallPhoebeRatingAverage);
                break;
                
                default:
                  console.log("Invalid number of missing slots.");
                }
                

                
                console.log(overallPhoebeRatingAverage + "%");
                

                                 if(nuzlock_Mode){
                                   overallPhoebeRatingAverage = overallPhoebeRatingAverage * peantly ;
                  if(overallPhoebeRatingAverage <= 60){

                    peantly -= 0.1;
                  }
                }
console.log("penalty " + peantly);

                 if(elite4RatingsHoenn[phoebeSorted[0]][phoebeIndex] == 11){
                  overallPhoebeRatingAverage = 100;
                }


                const phoebeselect = document.querySelector(`.phoebe-chances`);
                phoebeselect.textContent = overallPhoebeRatingAverage.toFixed(2) + "%";
                
                
                
                
                //Glacia Section
                
                

                let glaciaSorted = [...team];
                
                console.log("Before");
                console.log(glaciaSorted);
                
                glaciaSorted.sort((a, b) => {
    return (
        (elite4RatingsHoenn[b]?.[glaciaIndex] ?? 0) -
        (elite4RatingsHoenn[a]?.[glaciaIndex] ?? 0)
      );
    });
  console.log("After");
  console.log(glaciaSorted);
  console.log((elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] ?? 0));
  
let glaciaRating = 0;
let overallGlaciaRatingAverage = 0

    if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex]  == 10){
glaciaRating = (elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] ?? 0) + 
  (elite4RatingsHoenn[glaciaSorted[1]]?.[glaciaIndex] ?? 0);

  overallGlaciaRatingAverage = (glaciaRating * 10) /2;

    }else if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 9){

  glaciaRating = (elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] ?? 0) + 
  (elite4RatingsHoenn[glaciaSorted[1]]?.[glaciaIndex] ?? 0)  + (elite4RatingsHoenn[glaciaSorted[2]]?.[glaciaIndex] ?? 0);
  
overallGlaciaRatingAverage = (glaciaRating * 10) / 3;


    }else if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 8){


      glaciaRating = (elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] ?? 0) + 
  (elite4RatingsHoenn[glaciaSorted[1]]?.[glaciaIndex] ?? 0)  + (elite4RatingsHoenn[glaciaSorted[2]]?.[glaciaIndex] ?? 0)  
  + (elite4RatingsHoenn[glaciaSorted[3]]?.[glaciaIndex] ?? 0);
  
overallGlaciaRatingAverage = (glaciaRating * 10) / 4;

    }else{

      glaciaRating = (elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] ?? 0) + 
  (elite4RatingsHoenn[glaciaSorted[1]]?.[glaciaIndex] ?? 0)  + (elite4RatingsHoenn[glaciaSorted[2]]?.[glaciaIndex] ?? 0)  
  + (elite4RatingsHoenn[glaciaSorted[3]]?.[glaciaIndex] ?? 0) + (elite4RatingsHoenn[glaciaSorted[4]]?.[glaciaIndex] ?? 0);
  
overallGlaciaRatingAverage = (glaciaRating * 10) / 5;

  }
  console.log(glaciaRating);
  

                  

                  
                  
  
  switch (missingSlots) {
    case 0:
      //same peanltyys as Sydney phoebe but + 0.05
      console.log("No slots are missing. " + overallGlaciaRatingAverage);
      break;
      
      case 1:
          if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 10){
overallGlaciaRatingAverage = overallGlaciaRatingAverage * 1;
     }else if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 9){

      overallGlaciaRatingAverage = overallGlaciaRatingAverage * 1;
     }else if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 8){
      overallGlaciaRatingAverage = overallGlaciaRatingAverage * 1;
     }else{
      overallGlaciaRatingAverage = overallGlaciaRatingAverage * 0.95;

     }
        console.log("1 slot is missing. " + overallGlaciaRatingAverage);
        break;
        
        case 2:
                    if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 10){
overallGlaciaRatingAverage = overallGlaciaRatingAverage * 1;
     }else if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 9){

      overallGlaciaRatingAverage = overallGlaciaRatingAverage * 1;
     }else if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 8){
      overallGlaciaRatingAverage = overallGlaciaRatingAverage * 0.90;
     }else{
      overallGlaciaRatingAverage = overallGlaciaRatingAverage * 0.85;

     }
          console.log("2 slots are missing. " + overallGlaciaRatingAverage);
          break;
          
          case 3:
                      if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 10){
overallGlaciaRatingAverage = overallGlaciaRatingAverage * 1;
     }else if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 9){

      overallGlaciaRatingAverage = overallGlaciaRatingAverage * 0.95;
     }else if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 8){
      overallGlaciaRatingAverage = overallGlaciaRatingAverage * 0.8;
     }else{
      overallGlaciaRatingAverage = overallGlaciaRatingAverage * 0.6;

     }
            console.log("3 slots are missing. " + overallGlaciaRatingAverage);
            break;
            
            case 4:
       if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 10){
overallGlaciaRatingAverage = overallGlaciaRatingAverage * 1;
     }else if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 9){

      overallGlaciaRatingAverage = overallGlaciaRatingAverage * 0.80;
     }else if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 8){
      overallGlaciaRatingAverage = overallGlaciaRatingAverage * 0.65;
     }else{
      overallGlaciaRatingAverage = overallGlaciaRatingAverage * 0.4;

     }
              console.log("4 slots are missing. " + overallGlaciaRatingAverage);
              break;
              
              case 5:
 if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 10){
overallGlaciaRatingAverage = overallGlaciaRatingAverage * 0.6;
     }else if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 9){

      overallGlaciaRatingAverage = overallGlaciaRatingAverage * 0.4;
     }else if(elite4RatingsHoenn[glaciaSorted[0]]?.[glaciaIndex] == 8){
      overallGlaciaRatingAverage = overallGlaciaRatingAverage * 0.25;
     }else{
      overallGlaciaRatingAverage = overallGlaciaRatingAverage * 0.2;

     }
                console.log("5 slots are missing. " + overallGlaciaRatingAverage);
                break;
                
                case 6:
                  overallGlaciaRatingAverage = overallGlaciaRatingAverage * 0;
                  console.log("All 6 slots are missing. " + overallGlaciaRatingAverage);
                  break;
                  
                  default:
                    console.log("Invalid number of missing slots.");
                  }                  
                  
                  console.log(overallGlaciaRatingAverage + "%");
                  

                  if(nuzlock_Mode){
                    overallGlaciaRatingAverage = overallGlaciaRatingAverage * peantly;
                  if(overallGlaciaRatingAverage <= 60){

                    peantly -= 0.1;
                  }

                }
console.log("penalty " + peantly);

                  if(elite4RatingsHoenn[glaciaSorted[0]][glaciaIndex] == 11){
                  overallGlaciaRatingAverage = 100;
                }
                  const glaciaselect = document.querySelector(`.glacia-chances`);
                  glaciaselect.textContent = overallGlaciaRatingAverage.toFixed(2) + "%";
                  
                  
                  
                  
                  //Drake Section
                  
                  
                  
                  let drakeSorted = [...team];
                  
                  console.log("Before");
                  console.log(drakeSorted);
                  
                  drakeSorted.sort((a, b) => {
    return (
      (elite4RatingsHoenn[b]?.[drakeIndex] ?? 0) -
      (elite4RatingsHoenn[a]?.[drakeIndex] ?? 0)
    );
  });
  console.log("After");
  console.log(drakeSorted);
  console.log((elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] ?? 0));
  
let overallDrakeRatingAverage = 0;
let drakeRating = 0;

if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 10){

    drakeRating = (elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] ?? 0) + 
  (elite4RatingsHoenn[drakeSorted[1]]?.[drakeIndex] ?? 0) ;
  console.log(drakeRating);


                  overallDrakeRatingAverage = (drakeRating * 10) / 2;
         
}else if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 9){

  drakeRating = (elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] ?? 0) + 
  (elite4RatingsHoenn[drakeSorted[1]]?.[drakeIndex] ?? 0)  + (elite4RatingsHoenn[drakeSorted[2]]?.[drakeIndex] ?? 0)  
  + (elite4RatingsHoenn[drakeSorted[3]]?.[drakeIndex] ?? 0);
 


                  overallDrakeRatingAverage = (drakeRating * 10) / 4;

}else{

    drakeRating = (elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] ?? 0) + 
  (elite4RatingsHoenn[drakeSorted[1]]?.[drakeIndex] ?? 0)  + (elite4RatingsHoenn[drakeSorted[2]]?.[drakeIndex] ?? 0)  
  + (elite4RatingsHoenn[drakeSorted[3]]?.[drakeIndex] ?? 0) + (elite4RatingsHoenn[drakeSorted[4]]?.[drakeIndex] ?? 0) + (elite4RatingsHoenn[drakeSorted[5]]?.[drakeIndex] ?? 0);
  
  console.log(drakeRating);


                  overallDrakeRatingAverage = (drakeRating * 10) / 6;
  
}
 

                  
   
  
  switch (missingSlots) {
    case 0:
      console.log("No slots are missing. " + overallDrakeRatingAverage);
      break;
      
      case 1:
       if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 10){
        overallDrakeRatingAverage = overallDrakeRatingAverage * 1;
        }else if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 9){

      overallDrakeRatingAverage = overallDrakeRatingAverage * 1;
     }else if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 8){
      overallDrakeRatingAverage = overallDrakeRatingAverage * 0.95;
     }else{
      overallDrakeRatingAverage = overallDrakeRatingAverage * 0.90;

     }
      console.log("1 slot is missing. " + overallDrakeRatingAverage);
        break;
        
        case 2:
       if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 10){
        overallDrakeRatingAverage = overallDrakeRatingAverage * 1;
        }else if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 9){

      overallDrakeRatingAverage = overallDrakeRatingAverage * 1;
     }else if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 8){
      overallDrakeRatingAverage = overallDrakeRatingAverage * 0.85;
     }else{
      overallDrakeRatingAverage = overallDrakeRatingAverage * 0.8;

     }
      console.log("1 slot is missing. " + overallDrakeRatingAverage);
          break;
          
          case 3:
       if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 10){
        overallDrakeRatingAverage = overallDrakeRatingAverage * 0.95;
        }else if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 9){

      overallDrakeRatingAverage = overallDrakeRatingAverage * 0.92;
     }else if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 8){
      overallDrakeRatingAverage = overallDrakeRatingAverage * 0.65;
     }else{
      overallDrakeRatingAverage = overallDrakeRatingAverage * 0.5;

     }
      console.log("3 slot is missing. " + overallDrakeRatingAverage);
            break;
            
            case 4:
       if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 10){
        overallDrakeRatingAverage = overallDrakeRatingAverage * 0.9;
        }else if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 9){

      overallDrakeRatingAverage = overallDrakeRatingAverage * 0.7;
     }else if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 8){
      overallDrakeRatingAverage = overallDrakeRatingAverage * 0.5;
     }else{
      overallDrakeRatingAverage = overallDrakeRatingAverage * 0.3;

     }
      console.log("1 slot is missing. " + overallDrakeRatingAverage);
              break;
              
              case 5:
       if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 10){
        overallDrakeRatingAverage = overallDrakeRatingAverage * 0.5;
        }else if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 9){

      overallDrakeRatingAverage = overallDrakeRatingAverage * 0.3;
     }else if(elite4RatingsHoenn[drakeSorted[0]]?.[drakeIndex] == 8){
      overallDrakeRatingAverage = overallDrakeRatingAverage * 0.15;
     }else{
      overallDrakeRatingAverage = overallDrakeRatingAverage * 0.1;

     }
      console.log("1 slot is missing. " + overallDrakeRatingAverage);
                break;
                
                case 6:
                  overallDrakeRatingAverage = overallDrakeRatingAverage * 0;
                  console.log("All 6 slots are missing. " + overallDrakeRatingAverage);
                  break;
                  
                  default:
                    console.log("Invalid number of missing slots.");
                  }
                                   
                  
                  console.log(overallDrakeRatingAverage + "%");
                  


                                    if(nuzlock_Mode){
                                      overallDrakeRatingAverage = overallDrakeRatingAverage * peantly;
                  if(overallDrakeRatingAverage <= 60){

                    peantly -= 0.1;
                  }
                }
console.log("penalty " + peantly);
                  
                   if(elite4RatingsHoenn[drakeSorted[0]][drakeIndex] == 11){
                  overallDrakeRatingAverage = 100;
                }

                  const drakeselect = document.querySelector(`.drake-chances`);
                  drakeselect.textContent = overallDrakeRatingAverage.toFixed(2) + "%";
                  
                  
                  
                  //Wallice Section
                  
                  
                  
                  let walliceSorted = [...team];
                  
                  console.log("Before");
                  console.log(walliceSorted);
                  
                  walliceSorted.sort((a, b) => {
                    return (
                      (elite4RatingsHoenn[b]?.[walliceIndex] ?? 0) -
                      (elite4RatingsHoenn[a]?.[walliceIndex] ?? 0)
                    );
                  });
                  console.log("After");
                  console.log(walliceSorted);
                  console.log((elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] ?? 0));
                  
let overallWalliceRatingAverage = 0;
let walliceRating = 0;

if(elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 10){

    walliceRating = (elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] ?? 0) + 
  (elite4RatingsHoenn[walliceSorted[1]]?.[walliceIndex] ?? 0) ;
  console.log(walliceRating);


                  overallWalliceRatingAverage = (walliceRating * 10) / 2;
         
}else if(elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 9){

  walliceRating = (elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] ?? 0) + 
  (elite4RatingsHoenn[walliceSorted[1]]?.[walliceIndex] ?? 0)  + (elite4RatingsHoenn[walliceSorted[2]]?.[walliceIndex] ?? 0)  
  + (elite4RatingsHoenn[walliceSorted[3]]?.[walliceIndex] ?? 0);
 


                  overallWalliceRatingAverage = (walliceRating * 10) / 4;

}else{

    walliceRating = (elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] ?? 0) + 
  (elite4RatingsHoenn[walliceSorted[1]]?.[walliceIndex] ?? 0)  + (elite4RatingsHoenn[walliceSorted[2]]?.[walliceIndex] ?? 0)  
  + (elite4RatingsHoenn[walliceSorted[3]]?.[walliceIndex] ?? 0) + (elite4RatingsHoenn[walliceSorted[4]]?.[walliceIndex] ?? 0) + (elite4RatingsHoenn[walliceSorted[5]]?.[walliceIndex] ?? 0);
  
  console.log(walliceRating);


                  overallWalliceRatingAverage = (walliceRating * 10) / 6;
  
}
    
                   
                  switch (missingSlots) {
                    case 0:
                      
                      console.log("No slots are missing. " + overallWalliceRatingAverage);
                      break;
                      
                      case 1:
                    if(elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 10){                        
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.95;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);
                    }else if (elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 9){                        
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.9;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);
        
                      }else if (elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 8){                        
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.85;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);
                    }else {
                    
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.8;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);

                                        }



                        
                        break;
                        
                        case 2:
                           // Highest is 10 penalty is 0.85
                    if(elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 10){                        
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.88;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);
                    }else if (elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 9){                        
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.85;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);
        
                      }else if (elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 8){                        
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.8;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);
                    }else {
                    
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.7;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);

                                        }
                          break;
                          
                          case 3:
                             // Highest is 10 penalty 0.6
                    if(elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 10){                        
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.7;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);
                    }else if (elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 9){                        
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.7;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);
        
                      }else if (elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 8){                        
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.6;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);
                    }else {
                    
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.5;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);

                                        }
                            break;
                            
                      case 4:
                        // Highest is 10 penalty 0.4
                    if(elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 10){                        
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.5;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);
                    }else if (elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 9){                        
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.4;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);
        
                      }else if (elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 8){                        
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.3;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);
                    }else {
                    
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.2;
                      
                    }
                    console.log("1 slot is missing. " + overallWalliceRatingAverage);
                    break;
  
                    case 5:
                         // Highest is 10 penalty 0.15
                    if(elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 10){                        
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.35;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);
                    }else if (elite4RatingsHoenn[walliceSorted[0]]?.[walliceIndex] == 9){                        
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.22;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);
                             
                    }else {
                    
                      overallWalliceRatingAverage = overallWalliceRatingAverage * 0.1;
                        console.log("1 slot is missing. " + overallWalliceRatingAverage);

                                        }
    break;
    
    case 6:
      overallWalliceRatingAverage = overallWalliceRatingAverage * 0;
      console.log("All 6 slots are missing. " + overallWalliceRatingAverage);
      break;
      
      default:

  console.log("Invalid number of missing slots.");
}   
    
      console.log(overallWalliceRatingAverage + "%");
    

      if(nuzlock_Mode){
        overallWalliceRatingAverage = overallWalliceRatingAverage * peantly;
      }
      
      console.log("penalty " + peantly);
      
      
      if(elite4RatingsHoenn[walliceSorted[0]][walliceIndex] == 11){
        overallWalliceRatingAverage = 100;
      }
      
      //If the Nuzlock Mode is on then use Wallaces rating as the overall rating
                              if(nuzlock_Mode){
                 // overallChampRatingAverage = overallWalliceRatingAverage * peantly;
                 overallChampRatingAverage = overallWalliceRatingAverage ;

                select = document.querySelector(`.overall-chances`);
      select.textContent = overallChampRatingAverage.toFixed(2) + "%";
                }

      const walliceselect = document.querySelector(`.wallice-chances`);
      walliceselect.textContent = overallWalliceRatingAverage.toFixed(2) + "%";







  return 0;
}



