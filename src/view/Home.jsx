import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="min-h-dvh w-full grid grid-cols-2 grid-rows-2 gap-4  max-md:grid-cols-1 max-md:grid-rows-[auto_auto_auto]">
      <section className="row-span-1 row-start-1 col-span-2 col-start-1 border border-gray-400 rounded-2xl max-md:row-auto max-md:col-span-1">
        <div className="w-full h-full flex items-center max-md:flex-col">
          <div className="w-[20%] h-[80%] bg-gray-950 mx-8 rounded-3xl bg-no-repeat bg-cover bg-center max-md:w-[90%] max-md:h-[70%] max-md:my-4  ">
            <img
              src="/krit2.png"
              class="w-full h-full rounded-3xl object-cover mb-6"
            />
          </div>
          <div className="w-[65%] flex flex-col gap-2 max-md:w-[90%] max-md:items-center ">
            <h1 className="text-4xl font-medium font-serif">About Me</h1>
            <p className="font-sans text-xl  text-justify text-gray-800 max-md:text-left max-md:mb-2">
              With a background in Agricultural Science and a passion for
              solving complex problems through technology, I have transitioned
              into Full-Stack Development. I have honed my technical skills
              through self-directed learning and completed an intensive Junior
              Software Developer Bootcamp at Generation Thailand.
            </p>
            <div className="md:w-full md:flex md:justify-end">
              <button className="w-40 h-12 bg-gray-950 text-white rounded-2xl text-xl max-md:mb-3">
                <Link to="/about">More</Link>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="row-span-1 row-start-2 col-span-1 col-start-1 border border-gray-400 rounded-2xl max-md:row-auto  max-md:col-span-1">
        <div className="w-full h-full flex flex-col gap-4 justify-evenly px-8 max-md:items-center max-md:justify-normal max-md:h-[500px] ">
          <h1 className="text-4xl font-medium font-serif max-md:my-2">
            My Projects
          </h1>
          <div className="relative w-full h-[70%]">
            <div className="absolute inset-0 bg-gray-600 rounded-3xl translate-x-4 translate-y-4 -scale-z-50  opacity-70"></div>
            <div className="absolute inset-0 bg-gray-900 rounded-3xl translate-x-2 translate-y-2 -scale-z-75  opacity-70"></div>
            <div className="absolute  w-full h-full bg-gray-950 rounded-3xl z-0 px-8 py-9 text-white flex flex-col">
              <span class="self-start border border-zinc-700 px-2 py-1 rounded text-xs">
                React JS
              </span>
              <h3 class="text-2xl font-bold mt-4">
              ScanBlill
              </h3>
              <p class="text-gray-400 text-sm">
                This is a React JS application...
              </p>
              <span className="mt-auto self-end px-4 py-1.5 border border-zinc-700 rounded-xl font-medium">
                <Link to="/project" className="text-2xl">
                  open
                </Link>
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="row-span-1 row-start-2 col-span-1 col-start-2 max-md:row-auto max-md:col-span-1">
        <article className="w-full h-full flex flex-col gap-y-4">
          {/* skills */}
          <section className="w-full h-[65%] border border-gray-400 flex flex-col gap-4 justify-evenly px-8 rounded-2xl ">
            <h1 className=" text-4xl font-medium font-serif">Skills</h1>
            <div className="w-full h-[40%]  flex items-center flex-wrap gap-2 max-md:h-28">
              <h2 className="px-6 py-2 bg-slate-300 text-xl rounded-lg font-serif font-light text-gray-800  max-md:px-2  max-md:py-1 ">
                HTML
              </h2>
              <h2 className="px-6 py-2 bg-slate-300 text-xl rounded-lg font-serif font-light text-gray-800  max-md:px-2  max-md:py-1 ">
                CSS
              </h2>
              <h2 className="px-6 py-2 bg-slate-300 text-xl rounded-lg font-serif font-light text-gray-800 max-md:px-2  max-md:py-1 ">
                JavaScript
              </h2>
              <h2 className="px-6 py-2 bg-slate-300 text-xl rounded-lg font-serif font-light text-gray-800 max-md:px-2  max-md:py-1 ">
                React
              </h2>
              <h2 className="px-6 py-2 bg-slate-300 text-xl rounded-lg font-serif font-light text-gray-800 max-md:px-2  max-md:py-1 ">
                Node.js
              </h2>
            </div>
          </section>
          {/* resume */}
          <section className="w-full h-[35%] border border-gray-400 flex px-8 items-center rounded-2xl md:gap-15 max-md:items-start max-md:flex-col max-md:h-40 ">
            <h1 className="text-4xl font-medium font-serif">Resume</h1>
            <div className=" h-1/2 w-[60%] border flex justify-evenly items-center bg-gray-950 rounded-3xl mx-8 max-md:mx-0 max-md:w-full max-md:mt-4">
              <h2 className="text-lg font-medium text-white">
                Moredetails about me
              </h2>
              <button className="w-[20%] h-1/2 bg-white rounded-xl text-xl max-md:h-[60%]">
                <a
                  href="https://drive.google.com/file/d/1AZaKYKI-diJU9ZCc2LMU9A63G_vHINrj/view?usp=sharing"
                  target="_blank"
                >
                  open
                </a>
              </button>
            </div>
          </section>
        </article>
      </section>
    </main>
  );
}

export default Home;
