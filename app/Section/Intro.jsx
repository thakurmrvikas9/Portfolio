import Image from "next/image";
import HeroImage from "@/public/hero.jpg";
import { FaLinkedinIn, FaGithub, FaInstagram, FaFacebookF } from "react-icons/fa";


export default function Intro() {
  return (

    <div className="bg-gray-600 min-h overflow-x-hidden">

      <section className="bg-blue-600 text-white">

        <div className=" mx-auto flex px-6 py-16 md:py-24 max-w-screen-xl flex-col md:flex-row items-center">


          <div className="w-full md:w-1/2 mb-12 md:mb-0 flex flex-col items-center md:items-start text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Bridging Technology & Creativity—
              <br className="hidden lg:inline-block" />
              I'm
              <span className="text-primary-700 font-salita"> Vikash Thakur</span>,
              <br />
              <span className="text-xl md:text-2xl font-medium opacity-90">
                A CSE Engineer crafting digital solutions.
              </span>
            </h1>

            <p className="mb-8 text-base md:text-lg lg:text-xl leading-relaxed max-w-lg opacity-90">
              From crafting seamless digital experiences to pushing the boundaries of innovation,
              I build, break, and create solutions that matter.
              Let's shape the future, one line of code at a time!
            </p>


            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a
                href="/contact"
                className="inline-block border-2 border-white hover:bg-white hover:text-blue-600 font-bold px-8 py-3 rounded-lg transition-all duration-300"
              >
                Contact Us
              </a>

              <a
                href="https://drive.google.com/file/d/19H7mG42Mscga1McD3scf8KJ3VzRn5xsI/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border-2 border-white px-8 py-3 rounded-lg hover:bg-white hover:text-blue-600 font-bold transition-all duration-300"
              >
                View Resume
              </a>
            </div>


            <div className="border border-white/40 rounded-2xl flex gap-6 text-white text-2xl p-4 mt-10 w-fit hover:scale-105 transition-transform duration-300 shadow-xl bg-white/5 backdrop-blur-sm">
              <a href="https://www.github.com/thakurmrvikas9/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/vikash-thakur-27p02/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">
                <FaLinkedinIn />
              </a>
              <a href="https://www.instagram.com/_thakur_vikas16" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">
                <FaInstagram />
              </a>
              <a href="https://www.facebook.com/VikashThakur.1609" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">
                <FaFacebookF />
              </a>
            </div>
          </div>


          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <div className="relative group">

              <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px] rounded-3xl border-4 border-white/20 flex items-center 
              justify-center p-3 transition-all duration-500 group-hover:border-white/40">

                {/* Image Container */}
                <div className="w-full h-full rounded-2xl border-4 border-white overflow-hidden relative shadow-2xl">
                  <Image
                    src={HeroImage}
                    alt="Vikash Thakur"
                    fill
                    priority
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}