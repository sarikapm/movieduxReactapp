import React from 'react';
import '../styles.css';

//Component name shld always start with Capitals
export default function Header(){   //We are exporting here bcz to import this component in the App.js file     
     //you cannot have sibling div tags inside return.If you want to achive it the you have to surround the sibling div tags with empty tag<></> i.e return (<><div></div><div></div></>); 
    // if you return from the componet it has to be one element

    return (
        <div className="App">
            <div className = "container">
                <img className="logo" src='logo.png' alt='moviedux' />
                <h2 className="app-subtitle">It's time for popcorn! Find you next movie here.</h2>
            </div>
        </div>
    );
}