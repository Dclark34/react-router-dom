
import { useParams } from 'react-router';




const PokemonDetails = (props) => {
  // Always verify that any props are being passed correctly!
  console.log(props); 

  //our hook to use params (obj destructure version)

  const { pokemonId } = useParams(); //will show the id of the object
  console.log('pokemonId: ', pokemonId); //verify we are grabbing correct id.

  const singlePokemon = props.pokemon.find((poke) => (
    poke._id === Number(pokemonId)
  ));
  console.log('Pokemon Object: ', singlePokemon); //verify correct object has been selected. 

  return (
    <>
      <h2>Pokemon Details</h2>
        <h3>{singlePokemon.name}</h3>
      <dl>
        <dt>Weight:</dt>
        <dd>{singlePokemon.weight}</dd>
        <dt>Height:</dt>
        <dd>{singlePokemon.height}</dd>
      </dl>
    </>
  );
};

export default PokemonDetails;


//!ask jan what are these dt and dd tags?

/*

ANSWER These are new tags ideal for showing info from key:properties. 

<dl> = This is called a description list. It is a container that pairs terms with definitions.

<dt> = This is a definition term. The key for our key:value of the property we want to display.

<dd> = This is a description detail. This is the  value of our key:value of the property we want to display. 




*/


