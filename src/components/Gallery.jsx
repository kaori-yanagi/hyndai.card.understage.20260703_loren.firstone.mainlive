import img1 from "../assets/images/live01.png";
import img2 from "../assets/images/live02.png";
import img3 from "../assets/images/live03.png";
import img4 from "../assets/images/live04.png";
import img5 from "../assets/images/live05.png";

const images = [
  {
    image: img1,
    link: "https://www.instagram.com/lorenisalone/",
  },
  {
    image: img2,
    link: "https://www.instagram.com/antideja_vu/",
  },
  {
    image: img3,
    link: "https://www.instagram.com/jackinallgrey/",
  },
  {
    image: img4,
    link: "https://www.instagram.com/mightkeyourcar/",
  },
  {
    image: img5,
    link: "https://www.instagram.com/2km______/",
  },
];

function Gallery() {
  return (
    <section id="gallery" className="bg-black py-2">
      <div className="flex overflow-x-auto gap-1 md:grid md:grid-cols-5">
        {images.map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-[180px] md:min-w-0 overflow-hidden"
          >
            <img
              src={item.image}
              alt={`Live ${index + 1}`}
              className="h-56 w-full object-cover transition duration-500 hover:scale-110"
            />
          </a>
        ))}
      </div>
    </section>
  );
}

export default Gallery;