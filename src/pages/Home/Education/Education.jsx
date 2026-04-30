import React from 'react';

const Education = () => {
    return (
        <section id="education" className="py-20 bg-base-200">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                
                {/* Section Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold inline-block relative pb-4 text-primary">
                        Academic Credentials
                        <span className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-full"></span>
                    </h2>
                </div>

                {/* Table Container */}
                <div className="overflow-x-auto shadow-2xl rounded-2xl bg-base-100">
                    <table className="table table-lg w-full">
                        {/* Table Head */}
                        <thead className="bg-primary text-primary-content text-lg">
                            <tr>
                                <th className="py-6">Degree</th>
                                <th className="py-6">Institution</th>
                                <th className="py-6">Year</th>
                                <th className="py-6 text-center">CGPA</th>
                            </tr>
                        </thead>
                        
                        {/* Table Body */}
                        <tbody className="text-base">
                            <tr className="hover:bg-base-200 transition-colors duration-300">
                                <td className="py-8 font-semibold align-top">
                                    Bachelor of Economics in Environmental and Resource Economics
                                    <div className="mt-2">
                                        <span className="badge-sm">Current: 7th Semester (4th Year)</span>
                                    </div>
                                </td>
                                <td className="py-8 align-top">
                                    Dhaka School of Economics, <br />
                                    <span className="text-sm opacity-70">University of Dhaka</span>
                                </td>
                                <td className="py-8 align-top whitespace-nowrap">
                                    Jan 2023 - Present
                                </td>
                                <td className="py-8 text-center align-top">
                                    <div className="radial-progress text-primary" style={{"--value": "91", "--size": "4rem", "--thickness": "4px"}} role="progressbar">
                                        <span className="font-bold text-base-content">3.65</span>
                                    </div>
                                    <p className="text-xs mt-2 opacity-60">(Up to 6th Semester)</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                
                {/* Academic Status Note */}
                <div className="mt-8 text-center opacity-70 italic text-sm">
                    * Currently pursuing final year studies with a focus on Environmental Data Analysis.
                </div>
            </div>
        </section>
    );
};

export default Education;