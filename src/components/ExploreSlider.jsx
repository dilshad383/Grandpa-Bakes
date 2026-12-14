import React, { useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { MdChevronRight } from "react-icons/md";
import explore1 from "../assets/explore1.jpg";
import explore2 from "../assets/explore2.jpg";
import explore3 from "../assets/explore3.jpg";
import explore4 from "../assets/explore4.jpg";
import explore5 from "../assets/explore5.jpg";
import explore6 from "../assets/explore6.jpg";
import explore7 from "../assets/explore7.jpg";
import explore8 from "../assets/explore8.jpg";
import explore9 from "../assets/explore9.jpg";
import explore10 from "../assets/explore10.jpg";
import explore11 from "../assets/explore11.jpg";
import explore12 from "../assets/explore12.jpg";
import explore13 from "../assets/explore13.jpg";
import explore14 from "../assets/explore14.jpg";
import explore15 from "../assets/explore15.jpg";
import explore16 from "../assets/explore16.jpg";
import explore17 from "../assets/explore17.jpg";
import explore18 from "../assets/explore18.jpg";
import explore19 from "../assets/explore19.jpg";
import explore20 from "../assets/explore20.jpg";
import Button from "./Button";

const ExploreSlider = () => {
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  const slides = [
    { img: explore1, text: "Everyday Essentials" },
    { img: explore2, text: "Pout Perfect" },
    { img: explore3, text: "Feline Eyes" },
  ];

  useEffect(() => {
    if (swiperRef.current && swiperRef.current.params && nextRef.current) {
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);

  return (
    <div>
      {/* ✅ Mobile/Tablet View — Swiper Slider */}
      <div className="relative md:hidden">
        <Swiper
          modules={[Navigation]}
          loop={true}
          slidesPerView="auto"
          spaceBetween={16}
          centeredSlides={false}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          className="mySwiper "
        >
          {slides.map((slide, idx) => (
            <SwiperSlide key={idx} className="!w-[85%] ">
              <div className="rounded-md">
                <div className="rounded-md overflow-hidden">
                  <img src={slide.img} alt="" />
                </div>
                <Button text={slide.text} className="w-full mt-4"/>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          ref={nextRef}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white text-black rounded-full w-10 h-10 flex items-center justify-center shadow-md z-10 cursor-pointer"
        >
          <MdChevronRight size={24} />
        </button>
      </div>

      {/* ✅ Desktop View — Static 3 Cards */}
      <div className="hidden md:grid grid-cols-3 gap-6">
        {slides.map((slide, idx) => (
          <div key={idx} className="rounded-md">
                <div className="rounded-md overflow-hidden">
                  <img src={slide.img} alt="" />
                </div>
                <Button text={slide.text} className="w-full mt-4"/>
              </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreSlider;
