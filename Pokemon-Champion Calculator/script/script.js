/*      This number will have the function create this many pokemon slots and corisponding JS to accommodate its search function             */
const TEAM_SIZE = 6;


/*     We create the list for the pokemon outside of any function in order for all functions to use this list              */
let pokemonList = [];

 
/*        This function will capitalize words as pokemon names taken from the API database will be lowercase           */
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

let messageDisplay = true;

function hideMessages(){
if (messageDisplay){
  document.getElementById("message1").classList.toggle("hide");
  document.getElementById("message2").classList.toggle("hide");
  document.getElementById("message3").classList.toggle("hide");
  document.getElementById("message4").classList.toggle("hide");
  document.getElementById("message5").classList.toggle("hide");
  document.getElementById("message6").classList.toggle("hide");

}else{
  document.getElementById("message1").classList.toggle("show");
  document.getElementById("message2").classList.toggle("show");
  document.getElementById("message3").classList.toggle("show");
  document.getElementById("message4").classList.toggle("show");
  document.getElementById("message5").classList.toggle("show");
  document.getElementById("message6").classList.toggle("show");

}


}

/* Clear all team slots at ones as well as the site cache */
function clearSlots() {
  for (let i = 1; i <= TEAM_SIZE; i++) {

    localStorage.removeItem(`selectedPokemon${i}_${Gen}`);
    clearSearch(i);
    clearPokemon(i);
  }
  clearPokemon(1);
  clearPokemon(2);
  clearPokemon(3);
  clearPokemon(4);
  clearPokemon(5);
  clearPokemon(6);

    clearSiteCache();
}

/* This will clear a single slot when the corrisponding button is pushed. It will also reset the Calcs */
function clearOneSlot(slot) {

  localStorage.removeItem(`selectedPokemon${slot}_${Gen}`);
  clearSearch(slot);
  clearPokemon(slot);
  clearCalcs ();
}



/*    This function will fill up our drop down lists and we will pass the gen 3 dex to it.     
This function is run when the "filterPokemon" function is run        */


function populateDropdown(list, slot) {
  /*    This will select a dropdown box based on the number that corresponds with the pokemon box container               */
  const select = document.getElementById(`pokemonSelect${slot}`);
  select.innerHTML = "";

  /*  This will create the None option              */
  const noneOption = document.createElement("option");
  noneOption.value = "";
  noneOption.textContent = "-- None --";
  select.appendChild(noneOption);


  /*     For each list in the passed list in this case Gen 3 dex, this will create an option and make the pokemons name that value, then append it to the list.           */
  list.forEach(name => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = capitalize(name);
    select.appendChild(option);
  });


}

/*  this function will filter a pokemon based on the input in the search bar for the corrisponding slot              */
function filterPokemon(slot) {
  const input = document
    .getElementById(`searchInput${slot}`)
    .value
    .toLowerCase();

  /*    This is the line of code that will filter the pokemonList for letters that match the search bar            */
  const filtered = pokemonList.filter(name =>
    name.includes(input) && name !== "deoxys"
  );

  /*   This will replace the full dropdown list with our filtered list, not including any pokemon whos names cant fit what is in the search bar for a slot             */
  populateDropdown(filtered, slot);



}


  /* This will load the previous Pokemon that is in storage  */
function loadFromDropdown(slot) {

    /* This will take the selected pokemons value from the passed slot  */
  const selected =
    document.getElementById(`pokemonSelect${slot}`).value;

    /* If nothing is selected the slot will stay clear/remain clear */
  if (!selected) {
    localStorage.removeItem(`selectedPokemon${slot}_${Gen}`);
    clearPokemon(slot);
    return;
  }

    /* This will set the pokemon in storage to this new pokemon for the corisponding slot */
  localStorage.setItem(`selectedPokemon${slot}_${Gen}`, selected);


  loadPokemon(selected, slot);

    /* Clear the current calcs if a pokemon on the team has been changed */
  clearCalcs ();
    /*This will close the selection menu once a pokemon is picked */
  document.getElementById(`controlsOverlay${slot}`).style.display = "none";
  clearSearch(slot);

    /* Once we get the pokemon we can hide the image of the sprite and show the pokeball by setting it to block*/
  document.getElementById(`pokeball${slot}`).style.display = "none";
  document.getElementById(`sprite${slot}`).style.display = "block";
}


  /* This will clear each catagory of the passed slot*/
function clearPokemon(slot) {
  document.getElementById(`name${slot}`).textContent = "";
  document.getElementById(`rating${slot}`).textContent =
    "Click the Pokeball to Enter a Pokemon";
  document.getElementById(`message${slot}`).textContent = "";
  document.getElementById(`sprite${slot}`).src = "";
  document.getElementById(`typeContainer${slot}`).innerHTML = "";


  document.getElementById(`pokeball${slot}`).style.display = "block";
  document.getElementById(`sprite${slot}`).style.display = "none";
}


  /* This function will connect to the API and get the information for a pokemon that should be on the dropdown teams (Runs when the loadFromDropdown function runs)*/
async function loadPokemon(pokeName, slot) {

/* try in case a pokemon isnt avaliabel or doesnt match */
  try {


      /* create a cache key to access when needed ,have it named after the pokemn so it is easy to search*/
    const cacheKey = `pokemonData_${pokeName}`;


    let data;

    // Actually checks or local base to see if a pokemon is there and assigns it 
    const customData = localPokemonData[pokeName.toLowerCase()];

if (customData) {

    console.log(`Loaded from ${Gen} PokemonData:`, pokeName);

    /* gets the values for the pokemon */
    data = {
        name: customData.name,
        sprite: customData.sprite,
        types: customData.types
    };

    /*if its not local data and we cant assign a value to custom data */
}else{

      /* Check local cache assign it if its there*/
    const cachedData = localStorage.getItem(cacheKey);


    if (cachedData) {


      console.log("Loaded from cache:", pokeName);

/* JSON.parse() coverts the stored json string back into a java script object
go from 
'{"name":"mightyena","sprite":"mightyena.png","types":["dark"]}'
to
      name: "mightyena",
      sprite: "mightyena.png",
      types: ["dark"]
      */
      data = JSON.parse(cachedData);
      //console.log(cacheKey);
      //console.log(data);

/*IMPORTANT CHANGE from now on we will fetch data from the API if the pokemon isnt in cache OR in localPokemonData*/
    } else {


      console.log("Fetching from API:", pokeName);


        // Fetch from the API */
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokeName}`
      );

//Error if pokemon isnt found
      if (!response.ok) {
        throw new Error("Pokémon not found");
      }


const apiData = await response.json();

/* Take certain data fields not the whole shabang. Cache got destroyed when we took the whole thing. */
data = {
name: apiData.name,
sprite: apiData.sprites.front_default,
speciesUrl: apiData.species.url,
types: apiData.types.map(t => t.type.name)
};


localStorage.setItem(cacheKey,JSON.stringify(data)); 

    }
    }


    
    document.getElementById(`name${slot}`).textContent =
      capitalize(data.name);


    
    document.getElementById(`sprite${slot}`).src =
      data.sprite || "";


 


    
    const rating =
      overallRatings[pokeName] ?? "No rating";


    document.getElementById(`rating${slot}`).textContent =
      "Rating: " + rating;


    
    let message = "";

// If there isnt a rating then we assume their is not a pokemon that you can use in the video game, no need for a message
    if (rating === "No rating") {
      message = "?";
    }
    else if (
      rating != "No rating" &&
      boxTips[pokeName]
    ) {
      message += boxTips[pokeName];
    }







    document.getElementById(`message${slot}`).textContent =
      message;


// Types
    const rawTypes =
     data.types;

// filter out fairy types, this will NEED to be changed for Gen 6 games most likey an if statment to gent the gen
    const types =
      rawTypes.filter(t => t !== "fairy");

// Select a container to put the type box in for the dropdown teams
    const container =
      document.getElementById(`typeContainer${slot}`);


    container.innerHTML = "";


    types.forEach(type => {

// Create the div and give it the propertys of a type box
      const wrapper =
        document.createElement("div");


      wrapper.classList.add("type-box");

      
// Look for the image of that type and create an image
      const img =
        document.createElement("img");

img.src = `images/types/${type}.png`;
     

// Create a span to put inside the type box for text
    const text = document.createElement("span");
text.classList.add("type-text");
text.textContent = type.toUpperCase();
          
     img.classList.add("type-image");

/* if there is a problem because the image doesnt exist then the type-fallback will jsut make the typeContainer corrisponding with the 
 wrapper a grey box instead */
      img.onerror = () => {     
        wrapper.classList.add("type-fallback");
        wrapper.textContent =
          type.toUpperCase();
      };

//add the image to the typeContainer then add the text on top
      wrapper.appendChild(img);
wrapper.appendChild(text);

      container.appendChild(wrapper);
    });


    // if there is an error clear the slot but add the error text to the name.
  } catch (error) {


    console.error(error);


    clearPokemon(slot);


    document.getElementById(`name${slot}`).textContent =
      "Error loading Pokémon";
  }
}



/* This will clear the search bar of any text inside */
function clearSearch(slot) {
  document.getElementById(`searchInput${slot}`).value = "";
  populateDropdown(pokemonList, slot);
}




// this will add triggers to our pokeballs and menus 
function setupTeamSlots() {
  for (let i = 1; i <= TEAM_SIZE; i++) {
    const pokeball =
      document.getElementById(`pokeball${i}`);

    //  Gets the menu 
    const overlay =
      document.getElementById(`controlsOverlay${i}`);

    // Gets the button to close the menu 
    const closeBtn =
      document.getElementById(`closeBtn${i}`);

    // Gets the sprite 
    const sprite =
      document.getElementById(`sprite${i}`);


    // This will set up the  Spin animation by adding a rotation class when the mouse enters 
    pokeball.addEventListener("mouseenter", () => {
      pokeball.classList.remove("rotation");
      void pokeball.offsetWidth;
      pokeball.classList.add("rotation");
    });


    // This will open the menu when the pokeball is clicked, it will unhide it by switching it to block 
    pokeball.addEventListener("click", () => {
      overlay.style.display = "block";
    });


    // When the button is clicked this will switch the display of the menu to none 
    closeBtn.addEventListener("click", () => {
      overlay.style.display = "none";
      clearSearch(i);
    });


    // This will open the menu when a pokemons sprite is clicked 
    sprite.addEventListener("click", () => {
      if (sprite.src) {
        overlay.style.display = "block";
      }
    });
  }
}





/* Loading fixed pokemon */
function loadTeamsPremade(pokeName, elementId = pokeName) {

  const data =
    localPokemonData[pokeName.toLowerCase()];

  if (!data) return;

  /* 
  This will create each member of each team for the e4 and champion
      */
  document.getElementById(`name-${elementId}`).textContent =
    data.name;


  document.getElementById(`sprite-${elementId}`).src =
    data.sprite;

// get the id for the typecontainer of each enemy team member
  const container =
    document.getElementById(`typeContainer-${elementId}`);

  container.innerHTML = "";

  data.types.forEach(type => {

    //this will create the type boxes
    const wrapper = document.createElement("div");
    wrapper.classList.add("type-box");

    //this creates a span to put the text into
     const text = document.createElement("span");
text.classList.add("type-text");
text.textContent = type.toUpperCase();

// this will select the approprite type box image
    const img = document.createElement("img");

    img.src = `images/types/${type}.png`;
    img.classList.add("type-image");
// if the image isnt there then it will be a grey background
    img.onerror = () => {
      wrapper.classList.add("type-fallback");
      wrapper.textContent = type.toUpperCase();
    };


// append the image to the type box, then this puts the text on top of it.
//Finally we will append this type box created to the corrisponding typecontainer in the html
    wrapper.appendChild(img);
    wrapper.appendChild(text);
    container.appendChild(wrapper);

  });
}






/* Our Start up Functions*/
setupTeamSlots();
loadTheDex();