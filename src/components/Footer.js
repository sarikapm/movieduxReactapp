import React from 'react';
import '../styles.css';

export default function Footer(){

    const currentYear = new Date().getFullYear();  //js code

    return (
        <footer className='footer'>   {/* //html code*/}
            <p className='footer-text'>
                 © {currentYear} Moviedux! All rights reserved. 
                   {/* we are using {} for currentYear here bcz we want to access the javascript variable inside jsx  */}
                    {/* {} is used to jumpout to get the javascript variable */}
            </p>

        </footer>
    );
}