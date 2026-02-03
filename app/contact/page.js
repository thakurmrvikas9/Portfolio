"use client";
import { FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import Image from "next/image";
import profile from "@/public/profile.jpg";
import linkedinIcon from "@/public/linkedin.webp";

const Contact = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Title */}
        <h1 className="text-4xl font-bold mb-4">Contact Me</h1>

        {/* Subtitle */}
        <p className="text-gray-600 text-xl mb-12">
          Feel free to reach out to me through any of the platforms below. I'm
          always open to collaboration and new opportunities!
        </p>

        {/* Contact Card */}
        <div className="relative bg-white shadow-lg hover:shadow-xl  rounded-lg p-8">
          <span className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-blue-500 to-purple-500"></span>

          <div className="flex flex-col md:flex-row gap-6">
            {/* Left Content */}
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-lg font-semibold text-gray-600 sm:text-xl">
                Passionate Data Science and Frontend Developer
              </h3>

              <p className="mt-1 text-sm text-gray-600">By Vikash Thakur</p>

              {/* Image — mobile below name, desktop on right */}
              <div className="mt-4 flex justify-center md:hidden">
                <Image
                  src={profile}
                  alt="Profile"
                  width={96}
                  height={96}
                  className="rounded-full border-4 border-white shadow-md"
                />
              </div>

              <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                I'm a CSE Student with a passion for
                <strong> Data Science, Machine Learning </strong>
                and
                <strong> Frontend Development.</strong>I enjoy working on{" "}
                <strong> real-world challenges</strong>, creating efficient
                software solutions, and constantly improving my skills.
                Currently a <strong> Frontend Developer Intern </strong> at
                <strong> Dynamic Technosoft Pvt.Ltd.</strong>
              </p>

              <dl className="mt-6 flex gap-6 text-xs text-gray-500 justify-center md:justify-start">
                <div>
                  <dt className="font-medium">Education</dt>
                  <dd>B.Tech in Computer Science</dd>
                </div>
                <div>
                  <dt className="font-medium">Experience</dt>
                  <dd>
                    Frontend Developer Intern at Dynamic Technosoft Pvt.Ltd.
                  </dd>
                </div>
              </dl>
            </div>

            {/* Desktop Image */}
            <div className="hidden md:flex shrink-0 items-start">
              <Image
                src={profile}
                alt="Profile"
                width={96}
                height={96}
                className="rounded-full border-4 border-white shadow-md"
              />
            </div>
          </div>
        </div>

        {/* Contact Methods */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 ">
          {/* Mail */}
          <a
            href="mailto:thakur221@gmail.com"
            className="flex flex-col items-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition"
          >
            <FaEnvelope className="text-red-500 text-3xl mb-2" />
            <h4 className="font-semibold text-gray-700">Mail Me</h4>
            <p className="text-sm text-gray-500">thakur221@gmail.com</p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/vikash-thakur-27p02/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition"
          >
            <Image
              src={linkedinIcon}
              alt="LinkedIn"
              width={32}
              height={32}
              className="mb-2"
            />
            <h4 className="font-semibold text-gray-700">LinkedIn</h4>
            <p className="text-sm text-gray-500">View Profile</p>
          </a>

          {/* Location */}
          <a
            href="https://www.google.com/maps/place/Vadodara,+Gujarat"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition"
          >
            <FaMapMarkerAlt className="text-green-500 text-3xl mb-2" />
            <h4 className="font-semibold text-gray-700">Vadodara, Gujarat</h4>
            <p className="text-sm text-gray-500">India</p>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
