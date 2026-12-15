import { useRef } from "react";
import cake1 from '../assets/explore1.jpg'
import cake2 from '../assets/explore2.jpg'
import cake3 from '../assets/explore3.jpg'
import cake4 from '../assets/explore4.jpg'
import cake5 from '../assets/explore5.jpg'
import cake6 from '../assets/explore6.jpg'
import cake7 from '../assets/explore7.jpg'
import cake8 from '../assets/explore8.jpg'
import cake9 from '../assets/explore9.jpg'
import cake10 from '../assets/explore10.jpg'
import cake11 from '../assets/explore11.jpg'
import cake12 from '../assets/explore12.jpg'
import cake13 from '../assets/explore13.jpg'
import cake14 from '../assets/explore14.jpg'
import cake15 from '../assets/explore15.jpg'
import cake16 from '../assets/explore16.jpg'
import cake17 from '../assets/explore17.jpg'
import cake18 from '../assets/explore18.jpg'
import cake19 from '../assets/explore19.jpg'
import cake20 from '../assets/explore20.jpg'

const DEFAULT_CAKES = [
  { id: 1, name: "Chocolate Brownie", price: "\u20b9 100", image: cake1 },
  { id: 2, name: "ivory pastry", price: "\u20b9 100", image: cake3 },
//   { id: 3, name: "Royalty", price: "\u20b9 100", image: cake3 },
  { id: 4, name: "Taco Pastry", price: "\u20b9 100", image: cake4 },
  { id: 5, name: "Cake 5", price: "\u20b9 100", image: cake5 },
  { id: 6, name: "Cake 6", price: "\u20b9 100", image: cake6 },
  { id: 7, name: "Cake 7", price: "\u20b9 100", image: cake7 },
  { id: 8, name: "Cake 8", price: "\u20b9 100", image: cake8 },
  { id: 9, name: "Cake 9", price: "\u20b9 100", image: cake9 },
  { id: 10, name: "Cake 10", price: "\u20b9 100", image: cake10 },
  { id: 11, name: "Cake 11", price: "\u20b9 100", image: cake11 },
  { id: 12, name: "Cake 12", price: "\u20b9 100", image: cake12 },
  { id: 13, name: "Cake 13", price: "\u20b9 100", image: cake13 },
  { id: 14, name: "Cake 14", price: "\u20b9 100", image: cake14 },
  { id: 15, name: "Cake 15", price: "\u20b9 100", image: cake15 },
  { id: 16, name: "Cake 16", price: "\u20b9 100", image: cake16 },
  { id: 17, name: "Cake 17", price: "\u20b9 100", image: cake17 },
  { id: 18, name: "Cake 18", price: "\u20b9 100", image: cake18 },
  { id: 19, name: "Cake 19", price: "\u20b9 100", image: cake19 },
  { id: 20, name: "Cake 20", price: "\u20b9 100", image: cake20 },
];
function ArrowButton({ direction, onClick }) {
  const isPrev = direction === "prev";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrev ? "Previous cakes" : "Next cakes"}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#fff] text-[#fff] transition-colors hover:bg-[#fff] hover:text-[#000] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8731A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8F0]"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={isPrev ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
      </svg>
    </button>
  );
}

function CakeCard({ cake, onAddToCart }) {
  return (
    <article className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[23.5%]">
      <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-[#F7E9D7]">
        <img
          src={cake.image}
          alt={`${cake.name} cake`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3 px-2 ">
        <h3 className="text-lg font-semibold text-white">{cake.name}</h3>
        <p className="text-lg font-semibold text-[#fff]">{cake.price}</p>
      </div>

      <button
        type="button"
        onClick={() => onAddToCart?.(cake)}
        className="mt-3 w-full rounded-full bg-[#fff] text-[#C4182A] hover:text-white px-5 py-2.5 text-sm font-semibold  transition-colors hover:bg-[#C4182A] hover:border hover:border-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2418] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8F0]"
      >
        Add to cart
      </button>
    </article>
  );
}

export default function FeaturedCakes({
  cakes = DEFAULT_CAKES,
  onAddToCart,
  viewAllHref = "cake.html",
}) {
  const trackRef = useRef(null);

  const scrollByPage = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
  };

  return (
    <section className="bg-[#C4182A] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 text-white sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold  sm:text-4xl">
              Our Featured Cakes
            </h2>
            <p className="mt-2 text-base ">
              Best couture cakes in Abuja
            </p>
            <div className="my-6 text-[#C4182A]">
                <a
                href={viewAllHref}
                className=" bg-white px-4 inline-block py-2.5  font-semibold transition-colors hover:bg-[#C4182A] hover:text-[#FFF6EA] hover:border hover:border-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8731A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8F0]"
                >
                View all products
                </a>
            </div>
          </div>

          <div className="">
            <div className="hidden items-center gap-2 sm:flex">
              <ArrowButton direction="prev" onClick={() => scrollByPage(-1)} />
              <ArrowButton direction="next" onClick={() => scrollByPage(1)} />
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {cakes.map((cake) => (
            <CakeCard key={cake.id} cake={cake} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
}