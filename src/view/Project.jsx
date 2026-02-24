import { projects } from "../Data.js"; // สร้างข้อมูลโปรเจกต์ใน Data.js
import ProjectCard from "../components/ProjectCard";
import GitHubLanguages from "../components/GttHub.jsx";

function Project() {
  return (
    <main className="min-h-screen md:h-[calc(100vh-120px)] w-full flex flex-col md:flex-row gap-6  md:overflow-hidden ">
      {/* --- ฝั่งซ้าย: รายละเอียด --- */}
      <section className="w-full md:w-1/3 space-y-6 p-8 bg-white border-2 border-gray-400 rounded-3xl shrink-0 md:overflow-y-auto">
        <h1 className="text-4xl font-black">My Projects</h1>
        <p className="text-slate-700 text-lg leading-relaxed ">
          This is a compilation of my past web application development projects.
          Each project emphasized real-world experience and the fun of learning
          through hands-on experience.
        </p>
        <div className=" h-[80%] ">
          <div className="mt-8 p-4 bg-gray-900 rounded-3xl border-2 border-gray-300 flex justify-between items-center">
            <p className="text-lg font-bold text-gray-100">Total Projects</p>
            <p className="text-2xl font-bold text-gray-100">
              {projects.length}
            </p>
          </div>
          <h2 className="my-8 text-3xl md:text-4xl font-black">
            GitHub Repositories
          </h2>
          <GitHubLanguages />
        </div>
      </section>

      {/* --- ฝั่งขวา: รายการโปรเจกต์  --- */}
      <section className="w-full md:flex-1 h-full overflow-y-auto p-4 space-y-8 md:flex md:flex-col md:items-center">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
        {/* Padding ท้ายรายการเพื่อให้เห็นใบสุดท้ายชัดๆ */}
        <div className="h-10"></div>
      </section>
    </main>
  );
}

export default Project;
