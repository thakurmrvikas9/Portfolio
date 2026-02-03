import React from 'react'

const Edu = () => {
    return (
        <div className="bg-gray-600 min-h-[10vh] overflow-x-hidden">
            <section className="text-gray-600 bg-gray-200 body-font">
                <div className="container px-5 py-16 md:py-24 max-w-screen-xl mx-auto">


                    <div className="flex flex-col text-center w-full mb-12 md:mb-20">
                        <h2 className="text-xs text-indigo-500 tracking-widest font-medium title-font mb-1 uppercase">
                            The Journey starts From Here...
                        </h2>
                        <h1 className='text-2xl md:text-4xl font-bold title-font text-gray-900 px-2'>
                            The Best <span className="text-indigo-600">Technology</span> Is The One That's Effortless
                            <br className="hidden md:block" />
                            Just Like <span className="text-indigo-600">Great Code</span>, It works Without <span className="text-indigo-600">Being Noticed</span>
                        </h1>
                    </div>


                    <div className='max-w-3xl mx-auto px-4 sm:px-8'>


                        <ol className='relative border-s-2 border-gray-400 ms-4 md:ms-6'>

                            {/* Item 1 - Parul University */}
                            <li className='mb-12 ms-8'>
                                {/* Timeline Dot */}
                                <span className='absolute flex items-center justify-center w-6 h-6 bg-blue-600 rounded-full -start-3 ring-4 ring-gray-200'>
                                    <svg className="w-3 h-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" />
                                    </svg>
                                </span>

                                <h3 className="flex flex-wrap items-center mb-1 text-xl font-bold text-gray-900">
                                    Parul University
                                    <span className='mt-1 sm:mt-0 sm:ml-3 bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full'>
                                        Currently
                                    </span>
                                </h3>
                                <time className='block mb-2 text-sm font-medium leading-none text-gray-500 italic'>
                                    Journey Began in 2022 – Still Exploring
                                </time>
                                <p className='text-indigo-600 font-medium text-sm mb-3'>
                                    P.O.Limda, Ta.Waghodia, Vadodara, Gujarat, India - 391760
                                </p>
                                <p className='mb-4 text-base text-gray-700 leading-relaxed'>
                                    Currently pursuing a B.Tech in Computer Science and Engineering with a strong focus on full-stack development, data structures, and emerging technologies.
                                </p>

                                <a href='https://drive.google.com/file/d/...' target="_blank" className='inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-blue-700 transition-colors'>
                                    <svg className='w-3.5 h-3.5 mr-2.5' fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M14.707 7.793a1 1 0 0 0-1.414 0L11 10.086V1.5a1 1 0 0 0-2 0v8.586L6.707 7.793a1 1 0 1 0-1.414 1.414l4 4a1 1 0 0 0 1.416 0l4-4a1 1 0 0 0-.002-1.414Z"></path>
                                    </svg>
                                    Download Resume
                                </a>
                            </li>

                            {/* Item 2 - National InfoTech */}
                            <li className="mb-12 ms-8">
                                <span className='absolute flex items-center justify-center w-6 h-6 bg-blue-600 rounded-full -start-3 ring-4 ring-gray-200'>
                                    <svg className="w-3 h-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" />
                                    </svg>
                                </span>
                                <h3 className="text-xl font-bold text-gray-900 mb-1">National InfoTech College</h3>
                                <time className='block mb-2 text-sm font-medium text-gray-500 italic'>A Journey from 2020 to 2022</time>
                                <p className='text-indigo-600 font-medium text-sm mb-2'>Shiromani Tole, Birgunj 44300, Nepal</p>
                                <p className='text-base text-gray-700 leading-relaxed'>
                                    Successfully completed Higher Secondary Education (+2) with a strong academic focus on PCM. Developed a deep understanding of scientific principles and analytical reasoning.
                                </p>
                            </li>

                            {/* Item 3 - Holy Land School */}
                            <li className="ms-8">
                                <span className='absolute flex items-center justify-center w-6 h-6 bg-blue-600 rounded-full -start-3 ring-4 ring-gray-200'>
                                    <svg className="w-3 h-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" />
                                    </svg>
                                </span>
                                <h3 className="text-xl font-bold text-gray-900 mb-1">Holy Land English Secondary School</h3>
                                <time className='block mb-2 text-sm font-medium text-gray-500 italic'>A Journey from 2008 to 2020</time>
                                <p className='text-indigo-600 font-medium text-sm mb-2'>RaniGhat, Birganj, Parsa, Madhesh, Nepal</p>
                                <p className='text-base text-gray-700 leading-relaxed'>
                                    Completed secondary education (Class 10) with a comprehensive curriculum, building a strong foundation in core subjects and essential critical thinking skills.
                                </p>
                            </li>
                        </ol>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Edu