import React from "react";

function Reactlist() {
     const fruits = ["apple", "banana","cherry","pineapple",]
     const users = [
        { id: 1, name: 'geeks' , age:30},
        { id: 2, name: 'for', age:20},
        {id: 3, name: 'geeks',age:20},
     ];
     
     return (
        <div>
            <table>
                <tr>
            <th> fruits</th>
            <th>Price</th>
            </tr>
            <tr>
                <td>apple</td>
                <td>13</td>
            </tr>
            <tr>
                <td>banana</td>
                <td>20</td>
            </tr>
            <tr> 
                <td>cherry</td>
                <td>30</td>
            </tr>
            </table>
            <ul>
                {fruits.map((f , index) => (
                    <li key={index}>{f}</li>
                )
            )}
            </ul>
            <ul>
            {users.map( (users) => (
               <li key={users.id}>
                {users.name} is {users.age}years old.
               </li> 
            )
        )}
        
            </ul>
            <ul>
                {users.map((user) => (
                    user.age > 30 ? (
                        <li key={user.id}>{user.name} is over 30 years old</li>
                    ) : ( <li key={user.id}>{user.name} is under 30 years old</li>)

                )
            )}
            </ul>
        </div>
     );
}export default Reactlist;