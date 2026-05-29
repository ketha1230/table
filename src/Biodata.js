import React from 'react';

function Biodata () {
    const Firstname ="ketharini";
    const lastname ="thiruvakaran";
    const element = React.createElement(
      "button",
      {
        className: "btn",
        onClick:() => alert("Clicked!"),
    
      },
      "click me"
    );
    
return(
<div>
    <h1>my name is {Firstname}</h1>
    <div>{element}</div>
</div>
 )
}
export default Biodata;