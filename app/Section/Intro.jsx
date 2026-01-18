import Image from "next/image";


// 👉 Import your image from public folder
import HeroImage from "@/public/hero.jpg";
// OR use: import HeroImage from "../../../public/hero.jpg";

import { FaLinkedinIn, FaGithub, FaInstagram, FaFacebookF } from "react-icons/fa";

export default function Intro() {
  return (
    <div className="bg-gray-600 min-h">

      {/* Section: Hero */}
      <section className="bg-blue-600 text-white py-20 ">
        <div className="max-w-6xl mx-auto px-6 mt-8 flex flex-col md:flex-row items-center justify-between">

          {/* Left Content */}
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Bridging Technology & Creativity
            </h1>

            <p className="mb-6 text-lg md:text-xl leading-relaxed">
              I'm Vikash Thakur, a CSE Engineer crafting digital solutions that make an impact.
              From crafting seamless digital experiences to pushing the boundaries of innovation,
              I build, break, and create solutions that matter.
              Let’s shape the future, one line of code at a time!
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-blue-600 font-semibold px-6 py-2 rounded hover:bg-gray-200 transition">
                <a href="/contact">Contact Us</a>
              </button>

              <button className="border border-white px-6 py-2 rounded hover:bg-white hover:text-blue-600 transition">
                <a href="https://drive.google.com/file/d/19H7mG42Mscga1McD3scf8KJ3VzRn5xsI/view?usp=sharing">View Resume</a>
              </button>
            </div>
            <div className=" border rounded flex gap-4 text-white text-xl mr-80 p-4 pr-6 mt-6 w-fit hover:scale-105 transition">
              <a href="https://www.github.com/thakurmrvikas9/" target="_blank" rel="noopener noreferrer">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/vikash-thakur-27p02/" target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn />
              </a>
              <a href="https://www.instagram.com/_thakur_vikas16" target="_blank" rel="noopener noreferrer">
                <FaInstagram />
              </a>
              <a href="https://www.facebook.com/VikashThakur.1609" target="_blank" rel="noopener noreferrer">
                <FaFacebookF />
              </a>
            </div>
          </div>
          {/* Right Image */}
          <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
            <div className="w-[344px] h-[344px] rounded-xl border-4 border-gray-400 flex items-center justify-center">
              <div className="w-[328px] h-[328px] rounded-lg border-4 border-white overflow-hidden relative">
                <Image
                  src={HeroImage}
                  alt="Vikash Thakur"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
