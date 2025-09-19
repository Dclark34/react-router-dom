

import { useState } from 'react';
import { Route, Routes } from 'react-router';
import PokemonList from './components/PokemonList/PokemonList';
import PokemonDetails from './components/PokemonDetails/PokemonDetails';
import NavBar from './components/NavBar/NavBar';
import PokemonForm from './components/PokemonForm/PokemonForm';


const initialState = [
  { _id: 1, name: 'bulbasaur', weight: 69, height: 7 },
  { _id: 2, name: 'ivysaur', weight: 130, height: 10 },
  { _id: 3, name: 'venusaur', weight: 1000, height: 20 },
  { _id: 4, name: 'charmander', weight: 85, height: 6 },
  { _id: 5, name: 'charmeleon', weight: 190, height: 11 },
];

const App = () => {
  const [pokemon, setPokemon] = useState(initialState);

//Function to add new pokemon data to pokemon array state thats above.

const addPokemon = (newPokemonData) => {
  newPokemonData._id = pokemon.length + 1;
  setPokemon([...pokemon, newPokemonData])
}



  return (
    <>
      <h1>Pokemon!</h1>
      <NavBar />
      <Routes>
      <Route path="/" element={<h2>Home Page</h2>} />
      <Route path="/pokemon" element={<PokemonList pokemon={pokemon}/>} />
      <Route path="/pokemon/new" element={<PokemonForm addPokemon={addPokemon} />} />
      <Route path="/pokemon/:pokemonId" element={<PokemonDetails pokemon={pokemon}/>}/>
      <Route path="*" element={<h2>Whoops, nothing here!</h2>} />
      </Routes>
    </>
  );
};

export default App;



/* 
REACT ROUTER: 

Limits of SPAs:

-entire app operaets under single url. This means you cannot bookmakr internal pages or states
of the application. you can bookmark main page, but navigating into internals states require additila steps.

-sharing parts of of the apps with others can be challengein because the SPA is under one url. 
to direct user to specific section, you need to provide instructions on navigating there. 

-traditional anchor tags are infeffective for navigating between different sections within the spa. all navigation
would need to handle changing states. 

to overcome this, we use third party libraries to enable spa navigation tha mimics regular web pages. 


REACT ROUTER:

React Router is both framework and library it allows devs to pick which path they
want to take. We'll be using react router as a library. 

enables client-side routing in react applications. Client sid erouthing is a technique used in web dev were nav within
an app is handled by JS. Rather than making additional requests to the server every time a user navs to  a new page, 
information is conditionally rendered because of URL. 


1. Install react router with npm i react-router

! 2. import to top of MAIN JSX with: 
! import { BrowserRouter } from 'react-router';

! 3. next wrap the <app/> in MAIN.JSX with <browserrouter> tags. This ensures that the routing funcitonality
! is available within the App component Tree. 

4. React router provides a <Link> componenet designed specifically for SPAs. Behaves like <a> tags. 
--Allows us to to change the path of the browser URL with a click, like web links. 

Ex.
        !<Link to='/'>Home</Link>

      VS. 

        <a href="/">Home</a>

!Link components differs because it accepts a TO prop instead of href. THE PROP is used to specify 
!navigation target. THIS PROP CAN REPRESENT THE PATH OR AN OBJECT IF ADDITIONAL INFO IS REQUIRED.



5. CREATE A NAV BAR COMPONENET:
    --add navbar dir and .jsx file
    --add the code to jsx.
    --import into app.jsx


6. Implement links:
    -- import links from react router (its a componenet within react router):
        !--import { Link } from 'react-router'; into the TOP OF THE NAVBAR.JSX

7. update the links in NAVBAR.jsx by wrapping them in link tags. This will change the li components to
clickable links, and if you notice:
  !IT WILL CHANGE THE URL IN YOUR URL. But it wont navigate yet. still need to define that route. 


8.DEFINE EACH ROUTE using the <Routes> and <route> Component:

  ----<Route> Used to define INDIVIDUAL ROUTES. Eeach <route> specifies a PATH and an ELEMENT to render. 

  !<RouteS>! (PLURAL) Acts as a CONTAINER for individualt <route> componenets. When a user access a URL,
  ! the ROUTES componenet looks through its CHILD <route> components to find the best match, then renders
  ! the UI based on that. 


  9. Import: import { Route, Routes } from 'react-router'; to the top of APP.JSX

  10. Then adjust RETURN statement to include the <routes> componenet. This will contain all the <Route>
  child componenets. 


  ! 11. THEN WE UPDATE OUR POKEMON LIST to contain a route:

  ! <Route path="/pokemon" element={<PokemonList pokemon={pokemon}/>} />

  This route component now states a path (url you go to) and the element to be rendered 
  (our PokemonList component, includin ALL THE PROPS passed to that component. )

12. CREATE A DEFAULT ROUTE. So now we'll do the same with our home route:

      <Route path="/" element={<h2>Home Page</h2>} />

    This will be our "home page". 


13. ROUTE PARAMETES in REACT ROUTER:

So now we have 2 static paths.  Now we want to enable paths like /pokemon/1 (like show pages for each pokemon)

To do so we'll we'll make use of our route parameters (/:) as well as a special hook to access route parameters.


14. CREATE DYNAMIC LINKS:
 add import link from router to the top of our pokemon list.jsx



 15. Then we'll update our list of pokemon to be a link which includes a link based on their pokemon_id
      which exists in the pokemon list object. Like This:



    <ul>
        {props.pokemon.map((currentPokemon) => (
          <li key={currentPokemon.name}>
            <Link to={`/pokemon/${currentPokemon._id}`}>
                {currentPokemon.name}
            </Link>
            </li>
        ))}
      </ul>

16. DEFAULT ROUTE:
    Basically now when you click a pokemon, it will route to a blank page with our hompage route. 
    This is because this route based on pokemon_.id does not match any route defined within the routes container.
    You'll also see a warning saying so. 

    To prevent this, we can define a default route inside the app.js <routes> componenet.
    !AT THE BOTTOM AFTER ALL THE ROUTES. LOOKS LIKE THIS:

    <Route path="*" element={<h2>Whoops, nothing here!</h2>} />



17. BUILDING DYNAMIC ROUTES:

    so now we'll create component that renders details of a single pokemon (show route)
    mkdir pokemon details and jsx

18. Build a componenet for pokemon details. Add your jsx. import this component to top of app.jsx

19. build a new route for our pokemon details. path = '/pokemon/:pokemonId'. This route includes our
    params which will reference the pokemon obj. id. This is captured by our param. 

    --Notice we also pass the whole pokemon object again. So we'll use that array combined with our
    pokemonId route parameter to locate and render a specific pokemon in the array. 


20. Now with the route in place, we can now navigate to a details page. 
    Params catch the pokemon._id value from params. This value will be needed to find a specific pokemon in our
    pokemon object in the props.pokemon array. To do so we'll make use of a new hook

  !usePARAMS() hook.

  !The useParams() hook returns an object with properties for each route paramete in the current URL. With this
  !hook, we can store data in the URL, and extract it for USE IN A COMPONENT. 

   APPLY HOOK TO A COMPONENT LIKE THIS:

    const params = useParams();
    console.log(params);

    The return (say in our pokemondetails.jsx), will be an object like {pokemonId: 1}

    **It can aslo take advantage of object destructuring like this:

          const { pokemonId } = useParams();
          console.log(pokemonId); // Expected output: '1'


21. Apply to our pokemondetails.jsx (show.jsx);

    --import {useparams} from 'react-router' to top of pokemon details.jsx

22. Then add the hook before the return statement (we are using the obj destructuring method here).
    Will show the id of the object you grab.

23. RENDERING THE DATA:

  Task now is to use find() to find a specific pokemon in the props.pokemon array using the 
  extracted pokemonId (from our params). So we will create a new function under our hook to find that pokemon.

  const singlePokemon = props.pokemon.find((poke) => (
    poke._id === Number(pokemonId)));
  
  !NOTE ABOUT ABOVE FUNCTION. WE USE 1 INSTANCE OF THE POKEMON OBJECT (POKE) AND ITS ID (POKE._ID)
  ! TO FIND ITS MATCHING DATA IN THE POKEMON OBJECT. NOTE THE NUMER IN LINE 220.

  ! THE NUMBER FUNCTION IS NECESSARY (HERE) BECAUSE THE URL ROUTE PARAMETER WILL ALWAYS BE A STRING. 
  ! SO IT NEEDS TO BE CONVERTED TO A NUMBER TO MATCH THE NUMBER IN THE POKEMON OBJECT
    --QUESTION FOR JAN. When we start looking for actual data in a MongoDB database. We wont have to 
    use this function because technically the auto-generated id is a string?


24. So now we update our show page (pokemon details) with our singlePokemon.data

    EX. <dd>Height</dd>
        <dt>{singlePokemon.height}</dt>

        This will dynamically render data. 


25. UNDERSTANDING PROGRAMMATIC NAVIGATION. 

    -in web apps users are often redirected to a different page after completing certain actions, like a form
    submission. React Router does this through the useNavigate() hook. So now we can redirect without traditional
    links.

    !THE HOOK: 
      const navigate = useNavigate();

    !THE HOOK IS CALLED UPON WITH A STRING REPRESENTING THE PATH TO DIRECT THE USER:
      Ex. navigate('/thepath');

26. ADDING FORMS USING PROGRAMMATIC NAVIGATION (adding a NEW (CREATE GET) Route.)

    1. add directory / .jsx component for a form. 

    2. populate the form (with handlers for submit and handlechange logic because remember form is a state).

    3. Add a new navigation route to the form in the navbar and in app.jsx

    4. YOU DO NOT NEED TO PASS PROPS TO THE FORM

    !5. NOTE: In react-router, route order does not matter. HOWEVER, it is best practice to continue
    ! to have them in order from least specific to most specific. with the catch-all (*) path at the end. 


27. COMPLETE FORM FUNCTIONALITY:

    We'll make our form functional by adding a function to the app.jsx to update the pokemon array and state.

    const addPokemon = (newPokemonData) => {
      newPokemonData._id = pokemon.length + 1;  //!WILL GIVE OUR NEW POKEMON AN ID THATS 1 LONGER THAN CURRENT ARRAY LENGTH.
      setPokemon([...pokemon, newPokemonData])}  //! SETS STATE BY MAKING A COPY OF POKEMON ARRAY WITH SPREAD OPERATOR, THEN ADDING OUR NEWPOKEMON.


28. PASS THE FUNCTION DOWN AS PROPS TO OUR FORM COMPONENT.
    in this route:
                  <Route path="/pokemon/new" element={<PokemonForm addPokemon={addPokemon} />} />


29. Update our FORM SUBMISSION Logic with:

      
    props.addPokemon(formData);
    setFormData(initialState);


30. INCLUDE A PROGRAMMATIC REDIRECT
    -When a user submits a form, they should be redirected to the pokemon list page. (our index page).

    !-we will create this within the form, but it can also be done in the overal app.jsx.

31. Import {usenavigate} from 'react-router' to top of form. 

32. add an instance of navigate inside the component, right after state variable. 

33. Finally call the navigate with the route after the setFormData(initialstate) in our submission handler.

*/