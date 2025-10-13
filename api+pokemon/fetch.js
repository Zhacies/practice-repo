async function fetchPokemon () {
try{    
    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
    
    if (!response.ok ){
        throw new Error("nigga wrong fetch");
    }
     const data = await response.json();
     const pokemonSprite = data.sprites.front_shiny;
     const pokemonSprite1 = data.sprites.front_default;

     const imgElement = document.getElementById("pokemonSprite");
     const imgElement1 = document.getElementById("pokemonSprite1");

     imgElement.src = pokemonSprite;
     imgElement1.src = pokemonSprite1;


     imgElement.style.display ="inline";
      imgElement1.style.display ="inline";
     console.log(data); 


 }
 catch(error){
    console.error(error);
        
 }

}
