import React from 'react';
import picture from '../../../assets/B612_20230516_184156_796.jpg'

const About = () => {
    return (
        <section id="about" className="py-20 bg-base-100">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                
                {/* Section Heading - Middle aligned with border */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold inline-block relative pb-4">
                        About Me
                        {/* Custom Bottom Border */}
                        <span className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-full"></span>
                        <span className="absolute bottom-0 left-1/4 w-1/2 h-1 bg-secondary rounded-full"></span>
                    </h2>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-12">
                    
                    {/* Left Side: Image */}
                    <div className="w-full md:w-1/2 flex justify-center">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                            <img 
                                src={picture} // এখানে আপনার ছবির পাথ দিন
                                alt="Nahid Khan Niloy"
                                className="relative rounded-2xl w-80 h-96 object-cover shadow-2xl transition duration-500 transform group-hover:scale-[1.02]"
                            />
                        </div>
                    </div>

                    {/* Right Side: Description */}
                    <div className="w-full md:w-1/2 text-left">
                        <div className="space-y-4 text-lg text-base-content leading-relaxed">
                            <p>
                                I am <span className="font-bold text-secondary text-xl">Nahid Khan Niloy</span>, 
                                a dedicated professional pursuing a Bachelor of Economics in Environmental 
                                and Resource Economics at the Dhaka School of Economics.
                            </p>
                            <p>
                                My academic journey focuses on analyzing the complex interplay between economic growth and environmental sustainability, with a specific focus on climate policy and carbon reduction strategies.
                            </p>
                            <p>
                                Complementing my analytical background, I serve as a <strong>Product Analyst & Developer at Econology Magazine</strong>, where I manage web operations and optimize digital product performance.
                            </p>
                            <p>
                                To further bridge the gap between data and user experience, I have successfully completed a <strong>React Frontend Development certification from Programming Hero</strong>, mastering the art of building scalable, responsive, and high-performance web applications.
                            </p>
                            <p>
                                I specialize in the intersection of <strong>Data-Driven Economic Analysis and Creative Technology</strong>. My objective is to develop innovative digital tools that address global resource challenges.
                            </p>
                        </div>

                        {/* Stats / Skill Tags */}
                        {/* <div className="mt-8 flex flex-wrap gap-2">
                            <div className="badge badge-primary badge-outline p-4">Environmental Economics</div>
                            <div className="badge badge-secondary badge-outline p-4">React.js</div>
                            <div className="badge badge-accent badge-outline p-4">MERN Stack</div>
                            <div className="badge badge-ghost badge-outline p-4">Data Analysis</div>
                        </div> */}
                        
                        <div className="mt-10">
                            <button className="btn btn-primary px-8">Download My Resume</button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;