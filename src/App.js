import React from 'react';
import theming from './images12.jpg';

function App () {
const message ="ketharini";
const paragraph = "I am ketharini";

const PI =3.14159;
const description ='the value of PI is approximately ${PI}.'; 

const theme = <img src ={theming} alt="pic of moon" />;

const welcome =(props) => {
  return <div>{props.childern}</div>
}

  return(
    <div>
    
      <h1>{message}</h1>
      <p>{paragraph}</p>
      <div>
        {theme}
        <p> {description}</p>
      </div>

      
    </div>
  );
 
}

export default App;
