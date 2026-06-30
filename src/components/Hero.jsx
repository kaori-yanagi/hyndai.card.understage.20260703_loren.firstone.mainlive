<<<<<<< HEAD
import { motion } from "framer-motion";
import heroImage from "../assets/images/hero01.png";

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Background */}
      <img
        src={heroImage}
        alt="Hero"
        className="absolute inset-0 h-full w-full object-cover object-[65%_center] md:object-center"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center text-white">
<motion.h1
  initial={{ opacity: 0, y: 60 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="
    text-4xl sm:text-5xl md:text-7xl lg:text-8xl
    font-light
    leading-tight
    tracking-[0.08em] md:tracking-[0.2em]
    pt-12 sm:pt-0
  ">
  Hyundai Card
  <br />
  Understage
</motion.h1>
<p className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-[0.25em] mt-10">
  LØREN
</p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 max-w-2xl text-base sm:text-lg md:text-2xl tracking-[0.15em] md:tracking-[0.35em]"
        >
          ONE NIGHT. ONE STAGE. ONE STORY.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 space-y-2"
        >
          <p className="text-lg sm:text-xl md:text-2xl tracking-[0.15em]">
            2026.07.03 FRI
          </p>

          <p className="text-2xl sm:text-3xl md:text-4xl font-light">
         8:00 PM
          </p>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 border border-white px-6 py-3 md:px-10 md:py-4 text-sm md:text-base uppercase tracking-[0.15em] transition hover:bg-white hover:text-black"
        ><a href="https://ticket.yes24.com/Pages/English/Perf/FnPerfDeail.aspx?IdPerf=58807" target="_blank" rel="noopener noreferrer">
          TICKET | YES24
        </a>
        </motion.button>

      </div>

    </section>
  );
}

=======
import { motion } from "framer-motion";
import heroImage from "../assets/images/hero01.png";

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Background */}
      <img
        src={heroImage}
        alt="Hero"
        className="absolute inset-0 h-full w-full object-cover object-[65%_center] md:object-center"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center text-white">
<motion.h1
  initial={{ opacity: 0, y: 60 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="
    text-4xl sm:text-5xl md:text-7xl lg:text-8xl
    font-light
    leading-tight
    tracking-[0.08em] md:tracking-[0.2em]
    pt-12 sm:pt-0
  ">
  Hyundai Card
  <br />
  Understage
</motion.h1>
<p className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-[0.25em] mt-10">
  LØREN
</p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 max-w-2xl text-base sm:text-lg md:text-2xl tracking-[0.15em] md:tracking-[0.35em]"
        >
          ONE NIGHT. ONE STAGE. ONE STORY.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 space-y-2"
        >
          <p className="text-lg sm:text-xl md:text-2xl tracking-[0.15em]">
            2026.07.03 FRI
          </p>

          <p className="text-2xl sm:text-3xl md:text-4xl font-light">
         8:00 PM
          </p>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 border border-white px-6 py-3 md:px-10 md:py-4 text-sm md:text-base uppercase tracking-[0.15em] transition hover:bg-white hover:text-black"
        ><a href="https://ticket.yes24.com/Pages/English/Perf/FnPerfDeail.aspx?IdPerf=58807" target="_blank" rel="noopener noreferrer">
          TICKET | YES24
        </a>
        </motion.button>

      </div>

    </section>
  );
}

>>>>>>> c8685d8 (update)
export default Hero;