"use client";
import {
  FaReact,
  FaPython,
  FaDatabase,
  FaJs,
  FaLinux,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiTensorflow,
  SiVite,
  SiTableau,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
} from "react-icons/si";
import { MdOutlinePsychology } from "react-icons/md"; // soft skill icon

// Skills categorized
const technicalSkills = [
  {
    icon: <FaReact className="text-blue-500 w-16 h-16 mx-auto mb-4" />,
    title: "React.js",
    description: "Building dynamic and interactive user interfaces.",
  },
  {
    icon: <SiNextdotjs className="text-black w-16 h-16 mx-auto mb-4" />,
    title: "Next.js",
    description: "Creating server-side rendered React applications.",
  },
  {
    icon: <FaPython className="text-yellow-500 w-16 h-16 mx-auto mb-4" />,
    title: "Python",
    description: "Versatile programming for AI, ML, and automation.",
  },
  {
    icon: <SiTailwindcss className="text-teal-500 w-16 h-16 mx-auto mb-4" />,
    title: "Tailwind CSS",
    description: "Utility-first CSS framework for modern styling.",
  },
  {
    icon: <FaDatabase className="text-blue-600 w-16 h-16 mx-auto mb-4" />,
    title: "SQL",
    description: "Relational database management.",
  },
  {
    icon: <FaHtml5 className="text-orange-600 w-16 h-16 mx-auto mb-4" />,
    title: "HTML",
    description:
      "Markup language for structuring web content and building web pages.",
  },
  {
    icon: <FaCss3Alt className="text-blue-500 w-16 h-16 mx-auto mb-4" />,
    title: "CSS",
    description: "Styling web pages and designing responsive, modern layouts.",
  },
  {
    icon: <SiTensorflow className="text-orange-500 w-16 h-16 mx-auto mb-4" />,
    title: "TensorFlow",
    description:
      "Developing intelligent models using Python and ML frameworks.",
  },
  {
    icon: <FaJs className="text-yellow-400 w-16 h-16 mx-auto mb-4" />,
    title: "JavaScript",
    description: "Core programming language for web development.",
  },
];

const tools = [
  {
    icon: <SiPandas className="text-blue-500 w-16 h-16 mx-auto mb-4" />,
    title: "Pandas",
    description: "Data manipulation and analysis using DataFrames.",
  },
  {
    icon: <SiNumpy className="text-green-500 w-16 h-16 mx-auto mb-4" />,
    title: "NumPy",
    description: "Efficient numerical computing and array operations.",
  },
  {
    icon: <SiScikitlearn className="text-purple-500 w-16 h-16 mx-auto mb-4" />,
    title: "scikit-learn",
    description: "Machine learning models and data preprocessing.",
  },
  {
    icon: <SiVite className="text-purple-500 w-16 h-16 mx-auto mb-4" />,
    title: "Vite",
    description: "Next-generation frontend build tool for fast development.",
  },
  {
    icon: <FaLinux className="text-gray-700 w-16 h-16 mx-auto mb-4" />,
    title: "Linux",
    description: "Command-line proficiency and server management.",
  },
  {
    icon: <SiTableau className="text-blue-400 w-16 h-16 mx-auto mb-4" />,
    title: "Tableau",
    description: "Visualizing and analyzing data effectively.",
  },
];

const softSkills = [
  {
    icon: (
      <MdOutlinePsychology className="text-purple-600 w-16 h-16 mx-auto mb-4" />
    ),
    title: "Problem Solving",
    description: "Analyzing challenges and finding effective solutions.",
  },
  {
    icon: (
      <MdOutlinePsychology className="text-green-500 w-16 h-16 mx-auto mb-4" />
    ),
    title: "Communication",
    description: "Conveying ideas clearly and collaborating effectively.",
  },
  {
    icon: (
      <MdOutlinePsychology className="text-red-400 w-16 h-16 mx-auto mb-4" />
    ),
    title: "Adaptability",
    description: "Quickly adjusting to new technologies and environments.",
  },
];

const Skills = () => {
  const renderSkills = (skillsArray) =>
    skillsArray.map((skill, index) => (
      <div
        key={index}
        className="bg-white p-6 rounded-lg shadow hover:shadow-lg hover:scale-105 transition transform hover:-translate-y-1"
      >
        {skill.icon}
        <h3 className="text-xl font-semibold mb-2">{skill.title}</h3>
        <p className="text-gray-500">{skill.description}</p>
      </div>
    ));

  return (
    <section className="py-16 bg-gray-100  w-full overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-bold mb-4">My Skills & Expertise</h1>
        <p className="text-gray-600 text-lg sm:text-xl mb-12">
          I am learning Frontend, Data Science, and essential tools. Here are
          the technologies, tools, and soft skills I work with.
        </p>

        {/* Technical Skills */}
        <h2 className="text-2xl font-semibold mb-8">Technical Skills</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-16">
          {renderSkills(technicalSkills)}
        </div>

        {/* Tools */}
        <h2 className="text-2xl font-semibold mb-8">Technologies & Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-16">
          {renderSkills(tools)}
        </div>

        {/* Soft Skills */}
        <h2 className="text-2xl font-semibold mb-8">Soft Skills</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {renderSkills(softSkills)}
        </div>
      </div>
    </section>
  );
};

export default Skills;
