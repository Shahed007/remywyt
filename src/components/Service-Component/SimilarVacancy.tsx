/* eslint-disable @typescript-eslint/no-explicit-any */
import { useGetVacanciesQuery } from "@/redux/service/vacancies/vacanciesApi";
import VacancyCardSkeleton from "../card/VacancyCardSkeleton";
import { transformVacancy } from "../../utils/transformVacancy";
import { VacancyCard } from "../Home/Vacancies";

// ✅ Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function SimilarVacancy() {
  const { data, isLoading } = useGetVacanciesQuery({ params: [] });

  return (
    <div className="w-full">
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {new Array(3).fill(0).map((_, index) => (
            <VacancyCardSkeleton key={index} />
          ))}
        </div>
      ) : (
        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="py-4"
        >
          {data?.data?.data?.map((job: any) => (
            <SwiperSlide key={job.id}>
              <VacancyCard vacancy={transformVacancy(job)} />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  );
}
