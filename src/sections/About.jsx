import { useRef } from "react";
import Card from "../components/Card";
import { Globe } from "../components/globe";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/Frameworks";

const About = () => {
  const grid2Container = useRef();
  return (
    <section className="c-space section-spacing" id="about" style={{ scrollMarginTop: "60px" }}>
      <h2 className="text-heading">About Me</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        {/* Grid 1 */}
        <div className="flex items-end grid-default-color grid-1 relative overflow-hidden">
          <img
            src="/assets/coding-pov.png"
            alt="Coding point of view"
            className="absolute opacity-50 md:opacity-80 scale-125 md:scale-150 -right-10 -top-5 md:right-0 md:top-0 object-contain pointer-events-none transition-transform duration-500 hover:scale-160"
          />
          <div className="z-10 relative p-2">
            <p className="headtext font-bold text-white">Hello, I'm Unnati Gaur</p>
            <p className="subtext text-neutral-300">
              SDE, Full-Stack Developer, AI Engineer &amp; Forward Deployed Engineer (FDE) — B.Tech CSE &apos;26 &amp; former Full-Stack Intern at Moutups (completed). Building React/Next.js/Three.js apps, Node.js APIs, and AI workflows under transparent system limits; open to full-time SDE, AI &amp; FDE roles.
            </p>
          </div>
          <div className="absolute inset-x-0 pointer-events-none bottom-0 h-2/3 bg-gradient-to-t from-midnight via-midnight/60 to-transparent" />
        </div>
        {/* Grid 2 */}
        <div className="grid-default-color grid-2">
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full"
          >
            <p className="flex items-end text-5xl text-gray-500">
              CODE IS CRAFT
            </p>
            <Card
              style={{ rotate: "75deg", top: "30%", left: "20%" }}
              text="GRASP"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-30deg", top: "60%", left: "45%" }}
              text="SOLID"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "90deg", bottom: "30%", left: "70%" }}
              text="Design Patterns"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "55%", left: "0%" }}
              text="Design Principles"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "20deg", top: "10%", left: "38%" }}
              text="SRP"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "30deg", top: "70%", left: "70%" }}
              image="/assets/logos/react.svg"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "70%", left: "25%" }}
              image="/assets/logos/threejs.svg"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "5%", left: "10%" }}
              image="/assets/logos/tailwindcss.svg"
              containerRef={grid2Container}
            />
          </div>
        </div>
        {/* Grid 3 */}
        <div className="grid-black-color grid-3 relative overflow-hidden">
          <div className="z-10 w-full sm:w-[55%]">
            <p className="headtext font-bold text-white">Time Zone & Location</p>
            <p className="subtext text-neutral-300">
              Based in India (IST), collaborating with agile engineering teams across Bangalore and pan-India.
            </p>
          </div>
          <figure className="absolute -right-10 -bottom-10 sm:right-0 sm:top-4 opacity-80 sm:opacity-100 pointer-events-none">
            <Globe />
          </figure>
        </div>
        {/* Grid 4 */}
        <div className="grid-special-color grid-4">
          <div className="flex flex-col items-center justify-center gap-4 size-full">
            <p className="text-center headtext">
              Do you want to start a project together?
            </p>
            <CopyEmailButton />
          </div>
        </div>
        {/* Grid 5 */}
        <div className="grid-default-color grid-5 relative overflow-hidden">
          <div className="z-10 w-full sm:w-[45%]">
            <p className="headtext font-bold text-white">Tech Stack</p>
            <p className="subtext text-neutral-300">
              I specialize in a variety of modern languages, frameworks, and tools that
              allow me to build robust, animated, and scalable applications.
            </p>
          </div>
          <div className="absolute inset-y-0 right-0 w-full sm:w-[55%] flex items-center justify-center pointer-events-none">
            <Frameworks />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
