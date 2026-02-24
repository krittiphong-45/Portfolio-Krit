function ProjectCard({ title, description, tags, videoSrc, githubLink, liveLink }) {
  return (
    <div className=" bg-white border-2 border-gray-400 rounded-3xl  shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all duration-300 w-full max-w-[600px] shrink-0 ">
      <div className="w-full h-full flex flex-col">
        
        {/* ส่วนวิดีโอ  */}
        <div className="w-full aspect-video bg-gray-950 rounded-t-[22px]  relative group max-md:aspect-square">
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover rounded-t-[22px] grayscale group-hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-xs backdrop-blur-md">
            Demo Clip
          </div>
        </div>

        {/* ส่วนเนื้อหา */}
        <div className=" p-6 md:p-8 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-2xl font-black mb-2">{title}</h3>
            <p className="text-slate-500 text-sm line-clamp-3">{description}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-slate-300 rounded-lg text-[12px] font-bold  tracking-wider">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <a href={githubLink} target="_blank" className="flex-1 text-center py-2 bg-gray-950 text-white rounded-xl font-bold text-sm hover:bg-gray-700">GitHub</a>
            <a href={liveLink} target="_blank" className="flex-1 text-center py-2 border-2 border-gray-950 rounded-xl font-bold text-sm hover:bg-slate-50">Visit Site</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;