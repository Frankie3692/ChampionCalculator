
//Why write code when you can have a program write it for you lol
//This js function creates blank arrays for the program

let pokemonList = [];

async function showTime(){


    
    const response = await fetch(
        "https://pokeapi.co/api/v2/pokedex/hoenn"
  );



const data = await response.json();


let message = "";


pokemonList = data.pokemon_entries.map(
    entry => entry.pokemon_species.name
  );
  
//lookup table maker

  for (let i = 0; i <= pokemonList.length - 1; i++) {
    //message += "'" + pokemonList[i] + "': \t\t [null , null , null , null , null]," + "\n" ;
message +=  "'" + pokemonList[i] + "': ' ' ," + "\n" ;

//message += "'" + pokemonList[i] + "': \t\t [null , null , null , null , null]," + "\n" ;

    }
console.log(message);
}


showTime();


