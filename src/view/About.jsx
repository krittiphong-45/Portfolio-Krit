import React from "react";
import Form from "../components/Form";
import { certificates } from "../Data.js";
import Card from "../components/Card.jsx";
function About() {
  return (
    <main className="min-h-screen w-full space-y-6 ">
      {/* Section 1: About Me Card */}
      <section className="bg-white border-2 border-gray-400 rounded-4xl p-8 md:p-12 flex flex-col-reverse md:flex-row gap-12 items-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex-1 space-y-6">
          <div className="inline-block px-4 py-1 bg-yellow-200 border-2 border-black rounded-full text-sm font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            MY STORY
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-700">
            From Agriculture to{" "}
            <span className="text-blue-700">Full-Stack.</span>
          </h1>
          <p className="text-lg text-slate-700 leading-relaxed font-medium">
            Personally, I've always been interested in technology. During my
            studies, I had the opportunity to intern with a company that used
            technology in its manufacturing processes, which allowed me to see
            the potential of technology in solving problems and improving
            efficiency.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            With a background in<b>Agricultural Science</b> , I apply my
            analytical and systems problem-solving skills to the world of
            technology to create unique solutions for web applications. I have
            honed these technical skills through self-directed learning and
            completed an intensive Junior Software Developer Bootcamp at
            Generation Thailand, specializing in the MERN stack
          </p>
        </div>

        <div className="w-64 h-64 md:w-80 md:h-80 bg-slate-200 rounded-3xl overflow-hidden shrink-0 border-4 border-black rotate-2 hover:rotate-0 transition-transform shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
          <img
            src="/krit2.png"
            alt="Krit"
            className="w-full h-full object-cover "
          />
        </div>
      </section>

      {/* Section 2: Education & Skills (Grid) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Education & Certifications */}
        <section className=" border-2 border-gray-400 rounded-3xl p-8 space-y-6">
          <h3 className="text-2xl font-bold">Education & Certifications</h3>
          <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
            {/* Certificate Item */}
            {certificates.map((cert) => (
              <Card
                key={cert.id}
                logo={cert.logo}
                title={cert.title}
                name={cert.name}
                photo={cert.photo}
              />
            ))}
          </div>
        </section>

        {/* Philosophy & Skills */}
        <section className=" border-2 border-gray-400 rounded-3xl p-8 space-y-4">
          <h3 className="text-2xl font-bold">My Philosophy & Skills</h3>
          <div className="space-y-2 text-slate-700">
            <p>
              <strong className="text-slate-800">Technical Focus:</strong> Full-Stack Development, System Architecture, Performance
              Optimization
            </p>
            <p>
              <strong className="text-slate-800">Soft Skills:</strong> Teamwork,
              systematic problem-solving, adaptability, and continuous learning.
            </p>
            <div className="pt-4">
              <p className="font-bold text-slate-800 mb-3">
                Currently Exploring:
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-200 rounded-lg text-sm font-medium">
                  Next.js 15
                </span>
                <span className="px-3 py-1 bg-slate-200 rounded-lg text-sm font-medium">
                  TypeScript
                </span>
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* Section 3: Let's Connect (Form) */}
      <section
        id="contact-form"
        className=" border-2 border-gray-400 rounded-3xl p-8"
      >
        <Form />
      </section>
    </main>
  );
}

export default About;
