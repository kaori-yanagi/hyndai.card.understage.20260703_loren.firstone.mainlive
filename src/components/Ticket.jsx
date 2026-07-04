function Ticket() {
  return (
    <section
      id="ticket"
      className="bg-black py-24 text-center text-white"
    >
      <a
        href="https://ticket.yes24.com/Pages/English/Perf/FnPerfDeail.aspx?IdPerf=58807"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block transition-all duration-500 hover:scale-105 hover:text-white/70"
      >
        <h2 className="mb-4 text-4xl md:text-5xl font-light tracking-[0.3em]">
          TICKET
        </h2>

        <p className="text-sm md:text-lg tracking-[0.35em] uppercase">
     
          Event Ended
          <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
            ↗
          </span>
        </p>
      </a>
    </section>
  );
}

export default Ticket;