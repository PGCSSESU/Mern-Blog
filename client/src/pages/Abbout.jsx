import { motion } from "framer-motion";
import Me from "../assets/me.png";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col items-center w-full px-6 mt-16">
      {/* Animated Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="text-6xl font-bold text-gray-800 text-center mb-6 w-full"
      >
        The AI Tech World & Motivations
      </motion.h1>

      {/* Animated Paragraph */}
      <motion.p
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-gray-600 text-center mb-8 max-w-3xl text-2xl"
      >
        We are a community of AI enthusiasts, developers, and researchers, dedicated to sharing
        knowledge about artificial intelligence, technology, and software development.
        Our goal is to make complex AI concepts accessible to everyone.
      </motion.p>

      {/* Mission and Vision Section */}
      <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-7xl">
        {/* Vision Section - Left */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bg-gray-900 text-white p-6 rounded-r-full flex-1 max-w-[40%] h-64 w-full flex flex-col items-center mb-64"
        >
          <div className="bg-orange-500 w-16 h-16 flex items-center justify-center rounded-full mb-4">
            <span className="text-white text-2xl">👁️</span> {/* Vision Icon */}
          </div>
          <h2 className="text-xl font-semibold">Vision</h2>
          <p className="text-sm mt-2 px-4 text-center">
            To become a globally recognized leader in AI and tech by driving
            innovation, creativity, and excellence in our industry.
          </p>
        </motion.div>

          <div className="w-72 h-[500px] bg-orange-300 rounded-full overflow-hidden flex justify-center items-center">
            <img src={Me} alt="Team Collaboration" className="w-full h-full object-cover" />
          </div>

        {/* Mission Section - Right */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-gray-900 text-white p-6 rounded-l-full flex-1 max-w-[40%] h-64 w-full flex flex-col items-center mt-64"
        >
          <div className="bg-orange-500 w-16 h-16 flex items-center justify-center rounded-full mb-4">
            <span className="text-white text-2xl">🚀</span> {/* Mission Icon */}
          </div>
          <h2 className="text-xl font-semibold">Mission</h2>
          <p className="text-sm mt-2 px-4 text-center">
            To provide customer-centric, innovative, and cost-effective AI solutions
            that empower businesses and individuals in a technology-driven world.
          </p>
        </motion.div>
      </div>

      {/* Who We Are Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="mt-12 text-gray-700 text-left max-w-5xl w-full"
      >
        <h2 className="text-6xl font-semibold text-gray-800 text-center mb-4">
          Who We Are
        </h2>
        <p className="text-center px-6 text-2xl">
          Welcome to Sesu's Blog! We are a passionate group of tech enthusiasts, developers, and AI researchers
          dedicated to sharing knowledge and insights about the evolving world of artificial intelligence, technology,
          and software development. Our goal is to bridge the gap between complex AI concepts and real-world applications,
          making tech more accessible for everyone.
        </p>
      </motion.div>
    </div>
  );
}
