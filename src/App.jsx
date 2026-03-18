import { useState } from "react";
import { motion } from "framer-motion";

const NavLink = ({ href, children }) => (
  <a href={href} className="mx-3 hover:underline">
    {children}
  </a>
);

const Button = ({ children, link }) => (
  <a href={link} target="_blank" rel="noreferrer">
    <button className="px-5 py-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white mr-3 hover:scale-105 transition">
      {children}
    </button>
  </a>
);

const Card = ({ children }) => (
  <div className="bg-white/80 backdrop-blur shadow-lg rounded-2xl p-5 hover:shadow-2xl transition">
    {children}
  </div>
);

export default function Portfolio() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "bg-black text-white" : "bg-gray-50 text-black"}>
      <div className="max-w-6xl mx-auto p-6">

        {/* Navbar */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-2xl font-bold">Razi.dev</h1>
          <div className="hidden md:flex">
            <NavLink href="#about">About</NavLink>
            <NavLink href="#skills">Skills</NavLink>
            <NavLink href="#projects">Projects</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </div>
          <button onClick={() => setDark(!dark)} className="border px-3 py-1 rounded">
            {dark ? "Light" : "Dark"}
          </button>
        </div>

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-5xl font-extrabold">Razi Ur Rahman Ansari</h1>
          <p className="mt-3 text-lg opacity-80">Full Stack Developer | MERN | Computer Vision</p>
          <div className="mt-6">
            <Button link="https://github.com/raziurrahman359-a11y">GitHub</Button>
            <Button link="https://linkedin.com/in/razi-ur-rahman-ansari-4b7777297">LinkedIn</Button>
           
          </div>
        </motion.div>

        {/* About */}
        <div id="about" className="mb-12">
          <Card>
            <h2 className="text-2xl font-semibold mb-3">About Me</h2>
            <p>
              Full Stack Developer with hands-on experience in MERN stack and AI-based systems like PPE Detection. Focused on building performant, scalable applications with clean UI and strong backend logic.
            </p>
          </Card>
        </div>

        {/* Skills */}
        <div id="skills" className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["JavaScript","React","Node.js","MongoDB","Python","OpenCV","Git","REST APIs"].map(skill => (
              <Card key={skill}>
                <p className="text-center font-medium">{skill}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div id="projects" className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">

            <Card>
              <h3 className="text-xl font-bold">PPE Detection System</h3>
              <p className="mt-2">Real-time AI system using OpenCV to detect safety equipment compliance.</p>
              <div className="mt-3">
                <Button link="#">View Code</Button>
              </div>
            </Card>

            <Card>
              <h3 className="text-xl font-bold">Image to Animation</h3>
              <p className="mt-2">Transforms static images into animated visuals using processing techniques.</p>
              <div className="mt-3">
                <Button link="#">View Code</Button>
              </div>
            </Card>

            <Card>
              <h3 className="text-xl font-bold">TODO App</h3>
              <p className="mt-2">MERN stack CRUD application with responsive UI.</p>
              <div className="mt-3">
                <Button link="#">View Code</Button>
              </div>
            </Card>

            <Card>
              <h3 className="text-xl font-bold">Restaurant App</h3>
              <p className="mt-2">React app with API integration and dynamic UI rendering.</p>
              <div className="mt-3">
                <Button link="#">View Code</Button>
              </div>
            </Card>

          </div>
        </div>

        {/* Contact */}
        <div id="contact" className="mb-12">
          <Card>
            <h2 className="text-2xl font-semibold mb-3">Contact</h2>
            <p>Email: raziurrahman359@gmail.com</p>
            <p>Phone: +91 8332045471</p>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center text-sm opacity-60">
          © 2026 Razi Ur Rahman Ansari | Built with React
        </div>

      </div>
    </div>
  );
}



