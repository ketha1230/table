import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Biodata from './Biodata';
import Updatepage from './Upatepage';
import Count from './Count';
import Reactlist from './Reactlist';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
root.render(<Biodata/>);
root.render(<Updatepage/>);
root.render(<Count/>);
root.render(<Reactlist/>);


// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
