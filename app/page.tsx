'use client';
import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { GlobeAlt, CheckCircle, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

const features = [
  { icon: <GlobeAlt />, title: "Global Reach", description: "Expand your influence worldwide with our platform." },
  { icon: <CheckCircle />, title: "Accuracy", description: "High-level precision and reliable outcomes every time." },
  { icon: <ArrowRight />, title: "Efficiency", description: "Boost productivity with streamlined processes." },
  // Add more features
];

const testimonials = [
  { name: "Jane Doe", feedback: "This service transformed our business!" },
  { name: "John Smith", feedback: "Fast, reliable, and secure platform!" },
  // Add more testimonials
];

const pricingOptions = [
  { tier: "Basic", price: "$19/mo", features: ["Feature 1", "Feature 2"] },
  { tier: "Pro", price: "$49/mo", features: ["Feature 1", "Feature 2"], popular: true },
  { tier: "Enterprise", price: "$99/mo", features: ["Feature 1", "Feature 2"] },
];

export default function Page() {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
  return (
    <div className="bg-zinc-950 text-white">
      <nav className="sticky top-0 bg-zinc-900/80 backdrop-blur-xl border-b border-zinc-800/60 flex justify-between items-center h-16 px-6">
        <div className="text-2xl font-semibold">BrandName</div>
        <ul className="flex space-x-4">
          <li>Features</li>
          <li>Pricing</li>
          <li>FAQ</li>
          <li>Contact</li>
        </ul>
      </nav>

      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-6xl font-bold text-gradient bg-gradient-to-r from-cyan-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">Welcome to the Future of SaaS</h1>
          <p className="text-xl mt-4 max-w-2xl">Experience unparalleled productivity and efficiency with our cutting-edge tools and services.</p>
          <div className="mt-8 flex space-x-4">
            <button className="py-2 px-4 bg-cyan-600 hover:bg-cyan-700 rounded-lg">Get Started</button>
            <button className="py-2 px-4 border border-cyan-600 hover:bg-cyan-600 rounded-lg">Learn More</button>
          </div>
        </motion.div>
      </section>

      <section className="py-12 px-6">
        <h2 className="text-4xl font-bold text-center mb-8">Trusted By</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Logos of trusted partners */}
          <motion.div whileHover={{ scale: 1.1 }} className="p-6 bg-zinc-800 rounded-lg glass">
            <img src="/path/to/logo1.png" alt="Company 1" />
          </motion.div>
          {/* More logos */}
        </div>
      </section>

      <section className="py-12 px-6 bg-gradient-to-br from-cyan-500/20 via-purple-500/10 to-transparent">
        <h2 className="text-4xl font-bold text-center mb-8">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div key={idx} whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }} className="p-6 border border-zinc-800 rounded-lg glass backdrop-blur-md">
              <div className="flex items-center">
                <span className="bg-cyan-500 p-2 rounded-full text-zinc-950">{feature.icon}</span>
                <h3 className="text-2xl font-semibold ml-4">{feature.title}</h3>
              </div>
              <p className="mt-2 text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-12 px-6">
        <h2 className="text-4xl font-bold text-center mb-8">Our Impact</h2>
        <div className="flex space-x-8 justify-center">
          <motion.div whileInView={{ scale: [0.9, 1.1, 1] }} transition={{ duration: 0.6 }} className="text-center">
            <div className="text-5xl font-bold text-cyan-500">100K+</div>
            <div className="text-gray-400">Users</div>
          </motion.div>
          {/* More stats */}
        </div>
      </section>

      <section className="py-12 px-6 bg-zinc-800">
        <h2 className="text-4xl font-bold text-center mb-8">Testimonials</h2>
        <div className="space-x-4 flex overflow-x-auto">
          {testimonials.map((testimonial, idx) => (
            <motion.div key={idx} whileHover={{ scale: 1.05 }} className="min-w-[300px] p-6 border border-cyan-600 rounded-lg glass backdrop-blur-md">
              <p className="text-gray-300">“{testimonial.feedback}”</p>
              <div className="mt-4 text-cyan-500">- {testimonial.name}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-12 px-6">
        <h2 className="text-4xl font-bold text-center mb-8">Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingOptions.map((option, idx) => (
            <motion.div key={idx} whileHover={{ scale: 1.05 }} className={clsx("p-6 border rounded-lg", option.popular ? "bg-cyan-600/10 border-cyan-600" : "bg-zinc-900 border-zinc-700")}> 
              <h3 className={clsx("text-2xl font-semibold", option.popular && "text-cyan-500")}>{option.tier}</h3>
              <div className="text-4xl font-bold mt-4">{option.price}</div>
              <ul className="mt-4 space-y-2">
                {option.features.map((feat, idx2) => <li key={idx2} className="text-gray-400">{feat}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-12 px-6">
        <h2 className="text-4xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[1, 2, 3].map((faqIdx) => (
            <div key={faqIdx} className="p-4 border border-zinc-800 rounded-lg">
              <div onClick={() => setActiveFAQ(activeFAQ === faqIdx ? null : faqIdx)} className="cursor-pointer flex justify-between">
                <span className="text-lg font-semibold">FAQ Question {faqIdx}</span>
                <ArrowRight className="transition-transform" style={{ transform: `rotate(${activeFAQ === faqIdx ? 90 : 0}deg)` }} />
              </div>
              {activeFAQ === faqIdx && <p className="mt-4 text-gray-400">Answer to FAQ {faqIdx} goes here...</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to supercharge your workflow?</h2>
        <button className="mt-4 py-3 px-6 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 rounded-full text-white font-semibold">Get Started Now</button>
      </section>

      <footer className="py-8 px-6 bg-zinc-900 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} BrandName. All rights reserved.</p>
      </footer>
    </div>
  );
}