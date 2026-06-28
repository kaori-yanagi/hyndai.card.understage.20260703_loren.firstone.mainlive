// import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
function About() {
  return (
    <section className="bg-black py-24 text-white">
      <div className="mx-auto max-w-6xl px-6">

        <a
  href="https://www.instagram.com/the.ayla.0/"
   target="_blank"
      rel="noopener noreferrer"
  className="
    mx-auto
    mt-10
    flex
    w-fit
    items-center
    gap-2
    text-sm
    md:text-2xl
    uppercase
    tracking-[0.25em]
    transition-all
    duration-500
    hover:gap-5
    hover:text-white/70
  "
>
  OFFICIAL WEBSITE
  <HiArrowRight className="text-lg" />
</a>
  </div>
</section>
  );
}

export default About;