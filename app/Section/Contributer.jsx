import React from 'react'

const Contributer = () => {
    return (

        <section className="text-gray-300 bg-[#142F32] body-font py-20">
            <div className='container mx-auto px-6 py-20  flex flex-col  items-center justify-center'>
                <div className='w-full max-w-4xl'>
                    <div className='border-2 rounded-lg text-center border-indigo-500 p-6 shadow-lg'>
                        <h1 className='title-font sm:text-4xl text-3xl text-white mb-4'>Contribute & Make a Difference!</h1>
                        <p className='mb-4 leading-relaxed text-lg'>I've some open-source project and would love your contributions.
                            Your contributions can help enhance its impact and functionality.</p>
                        <div className='flex flex-col sm:flex-row justify-center text-center space-x-0 sm:space-x-4 py-4'>
                            <a href="https://github.com/thakurmrvikas9/" target='_blank' rel='noopener noreferrer' className='flex items-center justify-center font-semibold 
                            text-gray-950 bg-[#E2FECC] py-5 px-6 rounded-lg w-full sm:w-auto hover:bg-white hover:scale-105 
                            transition-transform focus:outline-none shadow-md'>
                                <svg role='img' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg' className='w-7 h-7 mr-2'>
                                    <path fillRule='currentcolor' d='M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.207 11.387.6.113.793-.26.793-.577v-2.266c-3.338.726-4.037-1.61-4.037-1.61-.547-1.39-1.335-1.76-1.335-1.76-1.09-.743.084-.727.084-.727 
                                    1.204.085 1.838 1.236 1.838 1.236 1.07 1.835 2.806 1.305 3.49.997.108-.776.42-1.305.764-1.605-2.665-.304-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.236-3.22-.124-.303-.536-1.525.116-3.176 0 0 1.01-.323 3.3 1.23a11.43 
                                    11.43 0 0 1 3-.404c1.02.006 2.045.137 3 .404 2.29-1.553 3.298-1.23 3.298-1.23.653 1.65.242 2.873.12 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.804 5.625-5.477 5.922.43.37.81 1.104.81 2.226v3.293c0 .32.19.694.8.577C20.565 
                                    21.796 24 17.3 24 12 24 5.37 18.63 0 12 0z'></path>
                                </svg>
                                Visit github
                                <svg className='w-7 h-7 mr-2' fillRule='none' stroke='currentcolor' strokeLinecap="round" strokeLinejoin="round"
                                    strokeWidth="2" viewBox='0 0 24 24'>
                                    <path d='M5 12h14M12 5l7 7-7 7'></path>
                                </svg>
                            </a>
                            <a href='https://github.com/thakurmrvikas9/readme-md-ai.git' target='_blank' rel='nooperer noreferrer' className='flex flex-col sm:flex-row items-center  justify-center 
                            text-center sm:text-start font-semibold text-gray-950 bg-white py-4 px-6 rounded-lg w-full sm:w-auto hover:bg-gray-100 hover:scale-105 
                            transition-transform duration-200 focus:outline-none shadow-md '>
                                <svg className='w-7 h-7 mr-2' fillRule='none' stroke='currentcolor' strokeLinecap='round' strokeLinejoin="round"
                                    strokeWidth="2" viewBox='0 0 24 24'>
                                    <path d='M6 3v8'></path>
                                    <path d='M18 3v8'></path>
                                    <path d='M6 12a6 6 0 0 0 12 0'></path>
                                    <circle cx='6' cy='3' r='2'></circle>
                                    <circle cx='18' cy='3' r='2'></circle>
                                    <circle cx='12' cy='15' r='2'></circle>
                                </svg>
                                <span className='leading-4'>Want to contibute?
                                    <br className='hidden sm:block'></br>
                                    <span className='text-xs'>fork the repo & submit a pull request!</span>

                                </span>
                                <svg className='w-7 h-7 mr-2' fillRule='none' stroke='currentcolor' strokeLinecap="round" strokeLinejoin="round"
                                    strokeWidth="2" viewBox='0 0 24 24'>
                                    <path d='M5 12h14M12 5l7 7-7 7'></path>
                                </svg>

                            </a>
                        </div>
                        <p className='text-sm text-gray-400 mt-4'>Get involved and help shape the future of this project.</p>
                    </div>
                </div>

            </div>

        </section>


    )
}

export default Contributer
