import React from 'react';
import About from '../About/About';
import Education from '../Education/Education';
import Leadership from '../../Leadership/Leadership';

const Home = () => {
    return (
        <div>
            <div id='about' className='pt-3'>
                <About/>
            </div>
            <div id='education' className=''>
                <Education/>
            </div>
            <div id='leadership'>
                 <Leadership/>
            </div>
        </div>
    );
};

export default Home;