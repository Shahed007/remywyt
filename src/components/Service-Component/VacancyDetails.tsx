"use client";

import { MapPin } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import React from "react";
import VacancyMap from "./VacancyMap";
import JobDetails from "./JobDetails";
import ApplicationForm from "./ApplicationForm";
import SimilarVacancy from "./SimilarVacancy";
import { Button } from "antd";
import { useGetVacanciesDetailQuery } from "@/redux/service/vacancies/vacanciesApi";
import Bg from "@/assets/vacancies/background.png";


import { VacancyDetail } from "@/types/global";
import Loading from "@/lib/loadeer";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

interface VacancyDetailsProps {
  id: string;
}

function VacancyDetails({ id }: VacancyDetailsProps) {
  const { data, isLoading, isError } = useGetVacanciesDetailQuery(id);

  if (isLoading) return <Loading />;
  if (isError || !data)
    return <p className="text-center mt-10">Failed to load vacancy details.</p>;

  // Extract the vacancy details for easier access
  const vacancy: VacancyDetail["data"] = data.data;

  return (
    <div className="-mt-7 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="relative">
        <motion.div {...fadeInUp}>
          <div className="relative w-full h-[400px]">
            <Image
              src={vacancy?.bannerImage || Bg}
              alt={vacancy?.title}
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="absolute left-10 -bottom-14 w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg"
        >
          <Image
            src={vacancy?.bannerImage || Bg}
            alt={`${vacancy?.title} logo`}
            fill
            className="object-cover"
          />
        </motion.div>
      </div>

      {/* Main Content */}
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
        className="w-full flex flex-col md:flex-row gap-5 mt-16"
      >
        {/* Left: Job Description */}
        <div className="w-full md:w-[60%]">
          <div className="bg-white">
            <div className="max-w-4xl mx-auto px-6 py-8">
              {/* Job Title */}
              <motion.h1
                className="text-3xl font-bold text-gray-900 mb-6"
                {...fadeInUp}
              >
                {vacancy?.title}
              </motion.h1>

              {/* Job Info Badges */}
              <motion.div
                className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 mb-8"
                {...fadeInUp}
              >
                {/* Location */}
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4 text-[#A9A29D]" />
                  <span className="text-base font-semibold">
                    {vacancy?.location?.city}, {vacancy?.location?.country}
                  </span>
                </div>

                {/* Industry */}
                <div className="flex items-center gap-2">
                  <span className="text-base font-semibold bg-[#F2F2F2] text-[#1C1917] px-2 py-1 rounded">
                    {vacancy?.industry?.name}
                  </span>
                </div>

                {/* Employment Type */}
                <div className="flex items-center gap-2">
                  <span className="text-base bg-[#FFF6D7] font-semibold text-[#DE9400] px-2 py-1 rounded-md">
                    {vacancy?.employmentType}
                  </span>
                </div>
              </motion.div>

              {/* Job Description (HTML) */}
              <motion.div
                className="text-gray-700 leading-relaxed mb-8"
                dangerouslySetInnerHTML={{ __html: vacancy.description }}
                {...fadeInUp}
              />

              {/* Map & Form */}
              <motion.div {...fadeInUp}>
                <VacancyMap location={vacancy.location} />
              </motion.div>
              <motion.div id="apply-now-section" className="mt-5" {...fadeInUp}>
                <ApplicationForm vacancyId={vacancy?.id} title={vacancy?.title} />
              </motion.div>
            </div>
          </div>
        </div>
        {/* asdfgasdf */}
        {/* Right: JobDetails Sidebar */}
        <motion.div
          className="w-full md:w-[40%]"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <JobDetails
            salary={vacancy.salary}
            educationLevel={vacancy.educationLevel}
            seniority={vacancy.seniority}
            jobCategory={vacancy.jobCategory}
            workingHours={vacancy.workingHours}
            tags={vacancy.tags}
            applicationsCount={vacancy.applicationsCount}
            user={data.data.user} // <-- dynamic user
          />
        </motion.div>
      </motion.div>

      {/* Similar Vacancies */}
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
        className="max-w-7xl mx-auto px-6 py-16"
      >
        <motion.div
          className="flex items-start justify-between"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex-1">
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">
              Similar Vacancies
            </h2>
            <div className="w-16 h-1 bg-[#facc15] mb-6"></div>
            <p className="text-gray-600 max-w-md">
              Don&apos;t miss out on the opportunity to be among the first to
              apply for these vacancies
            </p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
            <Button className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium px-6 py-2 rounded-md">
              VIEW ALL VACANCIES
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8"
        >
          <SimilarVacancy />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default VacancyDetails;
