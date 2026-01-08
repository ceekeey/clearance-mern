import { useState } from "react";
import {
  FaGraduationCap,
  FaBars,
  FaTimes,
  FaRocket,
  FaPlayCircle,
  FaUserGraduate,
  FaBuilding,
  FaChartLine,
  FaBolt,
} from "react-icons/fa";
import aboutImg from "./../logo1.jpg";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section
        id="home"
        className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20"
      >
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10">
            <h1 className="text-5xl font-bold mb-6">
              Streamline Your School <br />
              <span className="text-yellow-300">Clearance Process</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Efficient, digital, and hassle-free clearance management for students,
              departments, and administrators.
            </p>

            <div className="flex gap-4">
              <a
                href="#features"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold"
              >
                <FaRocket className="inline mr-2" />
                Get Started
              </a>
              <a
                href="#about"
                className="border-2 border-white px-8 py-3 rounded-lg font-bold"
              >
                <FaPlayCircle className="inline mr-2" />
                Learn More
              </a>
            </div>
          </div>

          {/* HERO CARDS */}
          <div className="md:w-1/2 bg-white/10 backdrop-blur rounded-2xl p-8 grid grid-cols-2 gap-6">
            <HeroCard icon={<FaUserGraduate />} title="Students" />
            <HeroCard icon={<FaBuilding />} title="Departments" />
            <HeroCard icon={<FaChartLine />} title="Real-time" />
            <HeroCard icon={<FaBolt />} title="Fast" />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <img src={aboutImg} alt="About" className="rounded-2xl shadow-xl" />
          <div>
            <h2 className="text-4xl font-bold mb-6">About ClearancePro</h2>
            <p className="text-gray-600 text-lg">
              ClearancePro is a modern web-based platform that digitizes the entire
              clearance process, eliminating paperwork and delays.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
<section id="features" className="py-20 bg-white">
  <div className="container mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold mb-4 text-gray-800">Key Features</h2>
      <p className="text-gray-600 max-w-2xl mx-auto">
        Powerful features designed to simplify and automate the school clearance
        process.
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">
      <FeatureCard
        icon={<FaUserGraduate />}
        title="Student Portal"
        desc="Students can submit clearance requests and track progress in real-time."
      />
      <FeatureCard
        icon={<FaBuilding />}
        title="Department Approval"
        desc="Departments review, approve or reject clearance requests efficiently."
      />
      <FeatureCard
        icon={<FaChartLine />}
        title="Admin Dashboard"
        desc="Admins monitor system activities, reports, and overall clearance status."
      />
    </div>
  </div>
</section>


{/* STATS */}
<section className="py-20 bg-gray-50">
  <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8 text-center">
    <Stat number="1,200+" label="Students Cleared" />
    <Stat number="15+" label="Departments" />
    <Stat number="98%" label="Success Rate" />
    <Stat number="24/7" label="System Access" />
  </div>
</section>


{/* TESTIMONIALS */}
<section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
  <div className="container mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold mb-4">What Users Say</h2>
      <p className="text-blue-100 max-w-2xl mx-auto">
        Feedback from students and staff using ClearancePro.
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">
      <Testimonial
        name="Amina Yusuf"
        role="Final Year Student"
        text="The clearance process was smooth and stress-free. I could track everything online."
      />
      <Testimonial
        name="Dr. Musa Ahmed"
        role="Department Officer"
        text="Managing clearance approvals has never been this easy and organized."
      />
      <Testimonial
        name="Admin Office"
        role="System Administrator"
        text="The system greatly reduced paperwork and improved processing speed."
      />
    </div>
  </div>
</section>


{/* CONTACT */}
<section id="contact" className="py-20 bg-white">
  <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12">
    
    {/* Contact Info */}
    <div>
      <h2 className="text-4xl font-bold mb-6 text-gray-800">Get In Touch</h2>
      <p className="text-gray-600 mb-8">
        Have questions or need assistance? Reach out to us anytime.
      </p>

      <ul className="space-y-4 text-gray-600">
        <li><strong>Address:</strong> Faculty of Science, Dept. of Computer Science</li>
        <li><strong>Phone:</strong> 0903 056 2356</li>
        <li><strong>Email:</strong> ubaidallahlawan@gmail.com</li>
      </ul>
    </div>

    {/* Contact Form */}
    <form className="bg-gray-50 p-8 rounded-xl shadow">
      <div className="mb-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full px-4 py-3 border rounded focus:ring-2 focus:ring-blue-600"
        />
      </div>
      <div className="mb-4">
        <input
          type="email"
          placeholder="Your Email"
          className="w-full px-4 py-3 border rounded focus:ring-2 focus:ring-blue-600"
        />
      </div>
      <div className="mb-4">
        <textarea
          rows="4"
          placeholder="Your Message"
          className="w-full px-4 py-3 border rounded focus:ring-2 focus:ring-blue-600"
        />
      </div>
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded font-semibold"
      >
        Send Message
      </button>
    </form>
  </div>
</section>


      <Footer />
    </>
  );
}

function HeroCard({ icon, title }) {
  return (
    <div className="bg-white/20 rounded-xl p-6 text-center">
      <div className="text-4xl mb-4 text-yellow-300">{icon}</div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-blue-100 text-sm">Quick access</p>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-gray-50 p-8 rounded-xl shadow hover:-translate-y-2 transition">
      <div className="text-4xl text-blue-600 mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}

function Stat({ number, label }) {
  return (
    <div>
      <h3 className="text-5xl font-bold text-blue-600 mb-2">{number}</h3>
      <p className="text-gray-600 font-medium">{label}</p>
    </div>
  );
}

function Testimonial({ name, role, text }) {
  return (
    <div className="bg-white/10 p-8 rounded-xl backdrop-blur">
      <p className="italic mb-6">“{text}”</p>
      <h4 className="font-bold">{name}</h4>
      <p className="text-sm text-blue-200">{role}</p>
    </div>
  );
}
