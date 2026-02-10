"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Card } from "@/components/ui/card";
import { FaQuoteLeft } from "react-icons/fa";

export default function Testimonial() {
  const testimonials = [
    {
      id: 1,
      img: "/img/testimonial-1.jpg",
      text: "Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat.",
      name: "Client Name",
      profession: "Profession",
    },
    {
      id: 2,
      img: "/img/testimonial-2.jpg",
      text: "Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat.",
      name: "Client Name",
      profession: "Profession",
    },
    {
      id: 3,
      img: "/img/testimonial-3.jpg",
      text: "Dolores sed duo clita tempor justo dolor et stet lorem kasd labore dolore lorem ipsum. At lorem lorem magna ut et, nonumy et labore et tempor diam tempor erat.",
      name: "Client Name",
      profession: "Profession",
    },
  ];

  return (
    <section id="testimonial" className="bg-gray-100 py-16 my-10">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-10">Testimonial</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative">
          {/* Left floating images */}
          <div className="hidden lg:block relative col-span-3 h-96">
            <img
              src="/img/testimonial-1.jpg"
              className="absolute top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full border border-gray-400 p-1"
              alt=""
            />
            <img
              src="/img/testimonial-2.jpg"
              className="absolute top-1/2 -translate-y-1/2 left-5 w-16 h-16 rounded-full border border-gray-400 p-1"
              alt=""
            />
            <img
              src="/img/testimonial-3.jpg"
              className="absolute bottom-10 right-5 w-14 h-14 rounded-full border border-gray-400 p-1"
              alt=""
            />
          </div>

          {/* Swiper Carousel */}
          <div className="col-span-12 lg:col-span-6">
            <Swiper
              modules={[Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              loop={true}
              autoplay={{ delay: 3000 }}
              pagination={{ clickable: true }}
              className="pb-10"
            >
              {testimonials.map((t) => (
                <SwiperSlide key={t.id}>
                  <Card className="text-center p-6 shadow-md rounded-2xl bg-white">
                    <div className="relative mb-6">
                      <img
                        src={t.img}
                        className="w-28 h-28 mx-auto rounded-full border-2 border-gray-400 p-1"
                        alt={t.name}
                      />
                      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center justify-center w-10 h-10 bg-white border border-gray-400 rounded-full">
                        <FaQuoteLeft className="text-blue-600" />
                      </div>
                    </div>
                    <p className="italic text-gray-600 mb-4">{t.text}</p>
                    <hr className="w-1/4 mx-auto border-gray-400" />
                    <h5 className="mt-4 font-semibold text-lg">{t.name}</h5>
                    <span className="text-sm text-gray-500">{t.profession}</span>
                  </Card>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Right floating images */}
          <div className="hidden lg:block relative col-span-3 h-96">
            <img
              src="/img/testimonial-3.jpg"
              className="absolute bottom-10 right-5 w-14 h-14 rounded-full border border-gray-400 p-1"
              alt=""
            />
            <img
              src="/img/testimonial-2.jpg"
              className="absolute top-1/2 -translate-y-1/2 left-5 w-16 h-16 rounded-full border border-gray-400 p-1"
              alt=""
            />
            <img
              src="/img/testimonial-1.jpg"
              className="absolute top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full border border-gray-400 p-1"
              alt=""
            />
          </div>
        </div>
      </div>
    </section>
  );
}
