import { twMerge } from "tailwind-merge";
import Marquee from "../components/Marquee";
import { fdePrinciples } from "../constants";

const firstRow = fdePrinciples.slice(0, fdePrinciples.length / 2);
const secondRow = fdePrinciples.slice(fdePrinciples.length / 2);

const PrincipleCard = ({ step, title, body }) => {
  return (
    <figure
      className={twMerge(
        "relative h-full w-72 cursor-default overflow-hidden rounded-xl border p-4 border-gray-50/[.1] bg-gradient-to-r bg-indigo to-storm hover:bg-royal hover-animation"
      )}
    >
      <div className="flex flex-col gap-1">
        <span className="text-[11px] font-mono tracking-wider text-aqua uppercase">
          {step}
        </span>
        <figcaption className="text-sm font-semibold text-white">
          {title}
        </figcaption>
      </div>
      <blockquote className="mt-2 text-xs sm:text-sm text-neutral-300 leading-relaxed">
        {body}
      </blockquote>
    </figure>
  );
};

export default function Testimonial() {
  return (
    <div className="items-start mt-25 md:mt-35 c-space">
      <h2 className="text-heading">How I Operate — The FDE Loop</h2>
      <p className="mt-2 text-sm md:text-base text-neutral-400">
        Discover → Define → Design → Build → Deploy → Observe → Adopt → Learn
      </p>
      <div className="relative flex flex-col items-center justify-center w-full mt-10 overflow-hidden">
        <Marquee pauseOnHover className="[--duration:22s]">
          {firstRow.map((item) => (
            <PrincipleCard key={item.step} {...item} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:22s]">
          {secondRow.map((item) => (
            <PrincipleCard key={item.step} {...item} />
          ))}
        </Marquee>
        <div className="absolute inset-y-0 left-0 w-1/4 pointer-events-none bg-gradient-to-r from-primary"></div>
        <div className="absolute inset-y-0 right-0 w-1/4 pointer-events-none bg-gradient-to-l from-primary"></div>
      </div>
    </div>
  );
}
