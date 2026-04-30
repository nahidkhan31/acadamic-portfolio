import React from 'react';
import picture1 from "../../assets/WhatsApp Image 1.jpeg"
import picture2 from "../../assets/WhatsApp Image 2.jpeg"
import picture3 from "../../assets/WhatsApp Image 3.jpeg"
import picture4 from "../../assets/WhatsApp Image 4.jpeg"
import picture5 from "../../assets/WhatsApp Image 5.jpeg"

const Leadership = () => {
    const activityImages = [picture1, picture2, picture3, picture4, picture5];
    return (
        <section id="volunteering" className="py-20 bg-base-100">
            <div className="container mx-auto px-4 md:px-12 lg:px-24">
                
                {/* Section Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold inline-block relative pb-4 text-primary">
                        Leadership & Volunteering
                        <span className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-full"></span>
                    </h2>
                </div>

                <div className="max-w-4xl mx-auto bg-base-200 p-6 md:p-10 rounded-3xl shadow-lg">
                    <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4">
                        <div>
                            <h3 className="text-2xl font-bold text-secondary">Environmental Club</h3>
                            <p className="text-lg font-medium opacity-80">Dhaka School of Economics</p>
                        </div>
                        <div className="badge badge-outline badge-lg py-4">Jan 2024 – Present</div>
                    </div>

                    {/* Timeline for Roles */}
                    <ul className="timeline timeline-vertical timeline-snap-icon max-md:timeline-compact">
                        {/* Current Role */}
                        <li>
                            <div className="timeline-middle text-primary">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                            </div>
                            <div className="timeline-start mb-10 md:text-end">
                                <time className="font-mono italic opacity-60">2025 – Present</time>
                                <div className="text-lg font-black text-primary">General Secretary</div>
                                <ul className="mt-2 space-y-2 text-sm opacity-80">
                                    <li>• Leading club operations and strategic planning to promote environmental awareness.</li>
                                    <li>• Spearheaded the Sustainable Fair featuring student exhibitions and sustainable products.</li>
                                    <li>• Established strategic partnerships with national organizations like The Institute of Wellbeing Bangladesh.</li>
                                </ul>
                            </div>
                            <hr className="bg-primary"/>
                        </li>

                        {/* Previous Role */}
                        <li>
                            <hr className="bg-primary"/>
                            <div className="timeline-middle text-secondary">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                            </div>
                            <div className="timeline-end mb-10">
                                <time className="font-mono italic opacity-60">2024</time>
                                <div className="text-lg font-black text-secondary">Communication and Publication Secretary</div>
                                <ul className="mt-2 space-y-2 text-sm opacity-80">
                                    <li>• Hosted World Environment Day celebrations and managed public relations.</li>
                                    <li>• Oversaw promotional materials to engage the student body in climate discussions.</li>
                                    <li>• Collaborated with diverse environmental organizations on advocacy programs.</li>
                                </ul>
                            </div>
                        </li>
                    </ul>

                    {/* Button to Trigger Modal */}
                    <div className="mt-10 text-center">
                        <button 
                            className="btn btn-primary px-8 rounded-full shadow-lg hover:scale-105 transition-transform"
                            onClick={() => document.getElementById('activity_modal').showModal()}
                        >
                            View Activity Gallery & Links
                        </button>
                    </div>
                </div>

                {/* DaisyUI Modal (Popup) */}
                <dialog id="activity_modal" className="modal modal-bottom sm:modal-middle">
                    <div className="modal-box w-11/12 max-w-5xl bg-base-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-2xl text-primary">Activity Gallery</h3>
                            <form method="dialog">
                                <button className="btn btn-sm btn-circle btn-ghost">✕</button>
                            </form>
                        </div>
                        
                        {/* Image Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {activityImages.map((src, index) => (
                                <div key={index} className="group relative overflow-hidden rounded-xl bg-base-300 aspect-video md:aspect-square">
                                    <img 
                                        src={src} // এখানে ইমপোর্ট করা ফাইলটি সরাসরি কাজ করবে
                                        alt={`Activity ${index + 1}`} 
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                            ))}
                        </div>

                        {/* LinkedIn Footer */}
                        <div className="mt-8 p-6 bg-base-200 rounded-2xl text-center">
                            <a 
                                href="https://www.linkedin.com/feed/update/urn:li:activity:7431945689611296768/" 
                                target="_blank" 
                                className="btn btn-secondary btn-outline"
                            >
                                Connect on LinkedIn
                            </a>
                        </div>
                    </div>
                </dialog>
            </div>
        </section>
    );
};

export default Leadership;