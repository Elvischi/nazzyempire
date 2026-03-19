import React from 'react';
import imgbg from './images/hand.jpeg';
import './index.css';
import Navbar from './nav';

function Contact() {
    return (
        <div>
            <Navbar />
            <div className='contactbg'>
                <img src={imgbg} alt="contact background" className='w-full h-screen object-cover' />
            </div>
             <div className='contactContent'>
                <h1 className='contacttittle text-center'>CONTACT US</h1>
            </div>
        </div>
    )
}
export default Contact;