"use client";

import VacancyDetails from "@/components/Service-Component/VacancyDetails";
import { useParams } from "next/navigation";
import React from "react";

function VacancyDetailsPage() {
  const id = useParams().id as string;

  return (
    <div className="">
      <VacancyDetails id={id} />
    </div>
  );
}

export default VacancyDetailsPage;
