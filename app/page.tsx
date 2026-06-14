import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Competencies from "@/components/Competencies";
import Journey from "@/components/Journey";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Competencies />
        <Journey />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
