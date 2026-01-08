import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import Me from '../assets/me1.png';
import Grok from '../assets/grok.jpg';
import Chat from '../assets/chat.png';
import Claud from '../assets/claud.png';

export default function MeetOurTeam() {
  const teamMembers = [
    {
      name: "Grok",
      role: "Idea Creator",
      image: Grok,
      description: "Visionary thinker, generating groundbreaking concepts and innovative strategies to shape the future.",
    },
    {
      name: "Chat GPT",
      role: "Problem Solver",
      image: Chat,
      description: "AI-driven problem solver, analyzing complex challenges and providing intelligent, data-driven solutions.",
    },
    {
      name: "Sesuraj",
      role: "Web Developer",
      image: Me,
      description: "Skilled in building responsive, high-performance web applications with seamless user experiences.",
    },
    {
      name: "Claud",
      role: "UI & UX Designer",
      image: Claud,
      description: "Designing visually appealing, user-centric interfaces that enhance accessibility and engagement.",
    },
  ];
  

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-6 mt-12">
      {/* Animated Title */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-orange-500 mb-10"
      >
        Meet Our Team
      </motion.h1>

      {/* Animated Grid */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
        }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl w-full"
      >
        {teamMembers.map((member, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
            }}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center h-96 relative transition-all"
          >
            {/* Animated Image */}
            <motion.img
              src={member.image}
              alt={member.name}
              className="w-24 h-24 rounded-full border-4 border-orange-500 mb-4"
              whileHover={{ rotate: 5 }}
            />
            
            <h2 className="text-2xl font-semibold text-gray-800">{member.name}</h2>
            <p className="text-gray-500  mb-4 text-xl">{member.role}</p>
            <p className="text-gray-600 text-sm text-center">{member.description}</p>

            {/* Animated Social Links */}
            <motion.div
              className="absolute bottom-4 w-full flex justify-center space-x-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <a href="#" className="text-gray-600 hover:text-orange-500">
                <FaFacebookF size={30} />
              </a>
              <a href="#" className="text-gray-600 hover:text-orange-500">
                <FaTwitter size={30} />
              </a>
              <a href="#" className="text-gray-600 hover:text-orange-500">
                <FaInstagram size={30} />
              </a>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
