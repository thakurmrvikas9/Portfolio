import Card from "./Card";

export default function Cards() {
  const projects = [
    {
      image: "/Fake.png",
      title: "Diabetic-Retinopathy-Classification",
      description:
        "The project aims to develop an automated diabetic retinopathy screening system by detecting microaneurysms in fundus images. Microaneurysms are early signs of the disease, and their count helps assess severity, enabling timely treatment to reduce the risk of blindness.",
      repoLink:
        "https://github.com/thakurmrvikas9/Diabetic-Retinopathy-Classification",
      liveLink: "https://authflow.vercel.app",
    },
    {
      image: "/Fake.png",
      title: "Fake Product Detection",
      description:
        "The Fake Product Review Detection System is a machine learning-powered web application designed to analyze and detect fake reviews on eCommerce platforms. It helps users identify whether a product has genuine or manipulated reviews by leveraging Natural Language Processing (NLP) and supervised learning models.",
      repoLink:
        "https://github.com/thakurmrvikas9/Fake-Product-Detection-System",
      liveLink: "https://example.com",
    },
    {
      image: "/skin.png",
      title: "AI-Skin-Disease-Classification",
      description:
        "Built an AI skin disease classification with VGG19, hitting 86.8% accuracy across 9 conditions with real-time confidence scores. Developed a full-stack React (TypeScript) +  Flask app for secure, interactive medical analysis. Delivered a privacy-first solution, processing images locally and showcasing TensorFlow, Python, and modern web skills.",
      repoLink:
        "https://github.com/thakurmrvikas9/AI-Skin-Disease-Classification.git",
      liveLink: "https://example.com",
    },
    {
      image: "/library.png",
      title: "Life-Changer-Library",
      description:
        "Welcome to the Life Changer Library! This is a fully responsive library website designed to offer an  range of books and resources to users. The site is live and accessible to everyone",
      repoLink: "https://github.com/thakurmrvikas9/Life-Changer-Library.git",
      liveLink: "https://example.com",
    },
  ];
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-6">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-center mb-12 mt-6">
        My GitHub Projects
      </h1>

      {/* Cards  map Method*/}
      <div className="flex flex-wrap justify-center gap-8">
        {projects.map((items, index) => (
          <Card
            key={index}
            image={items.image}
            title={items.title}
            description={items.description}
            repoLink={items.repoLink}
            liveLink={items.liveLink}
          />
        ))}
      </div>
    </main>
  );
}
