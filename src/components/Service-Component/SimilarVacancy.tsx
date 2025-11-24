/* eslint-disable @typescript-eslint/no-explicit-any */
import { useGetVacanciesQuery } from "@/redux/service/vacancies/vacanciesApi";
import VacancyCardSkeleton from "../card/VacancyCardSkeleton";
import { transformVacancy } from "../../utils/transformVacancy";
import { VacancyCard } from "../Home/Vacancies";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { useRef } from "react";

export default function SimilarVacancy() {
    const swiperRef = useRef<SwiperType | null>(null);
  const { data, isLoading } = useGetVacanciesQuery({ params: [] });

  const vacancies = data?.data?.data || [];

  return (
    <section aria-labelledby="vacancies-heading" className="bg-white">
      <div className="max-w-7xl mx-auto px-4  grid grid-cols-1 relative">
        {/* Header */}
 

        {/* Slider */}
        {isLoading ? (
          <div className="grid xl:grid-cols-4 gap-6 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1">
            {new Array(4).fill(0).map((_, idx) => (
              <VacancyCardSkeleton key={idx} />
            ))}
          </div>
        ) : (
          <div className="pb-8 -mx-4 sm:-mx-6 md:-mx-8 lg:-mx-0">
            <Swiper
              onBeforeInit={(swiper) => {
                swiperRef.current = swiper;
              }}
              modules={[Pagination, Autoplay]}
              spaceBetween={8}
              slidesPerView={1}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{
                clickable: true,
                bulletClass:
                  "swiper-pagination-bullet !w-2.5 !h-2.5 !bg-gray-300 !opacity-100 transition-all duration-200",
                bulletActiveClass:
                  "swiper-pagination-bullet-active !bg-[#F5C518] !w-6 !rounded-full",
              }}
              breakpoints={{
                640: {
                  slidesPerView: 1,
                  spaceBetween: 24,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 28,
                },
                1024: {
                  slidesPerView: 3.5,
                  spaceBetween: 16,
                },
              }}
              loop
              className="px-4 sm:px-6 md:px-8 lg:px-0"
            >
              {vacancies?.map((v: any) => (
                <SwiperSlide key={v.id}>
                  <div className=" mb-10">
                    <VacancyCard vacancy={transformVacancy(v)} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>
    </section>
  );
}
