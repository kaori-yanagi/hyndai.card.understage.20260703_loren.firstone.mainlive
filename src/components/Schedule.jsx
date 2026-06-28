import { FaCalendarAlt, FaClock, FaMapMarkerAlt } from "react-icons/fa";

function Schedule() {
  return (
    <section className="bg-neutral-950 py-20 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-3 ">

        <div>
          <FaCalendarAlt className="mb-4 mx-auto text-4xl" />
          <h3 className="mb-2 text-center text-xl">DATE</h3>
          <p className="text-center">2026.7.3 SAT</p>
        </div>

        <div>
          <FaClock className="mb-4 mx-auto text-4xl" />
          <h3 className="mb-2 text-center text-xl">TIME</h3>
           <p className="text-center">8:00 PM</p>
        </div>

        <div>
          <a href="https://dive.hyundaicard.com/web/understage/spaceMain.hdc" target="_blank" rel="noopener noreferrer">

          <FaMapMarkerAlt className="mb-4 mx-auto text-4xl" />
          <h3 className="mb-2 text-center text-xl">VENUE</h3>
            <p className="text-center">Hyundai Card Understage</p>
          </a>
        </div>

      </div>
    </section>
  );
}

export default Schedule;