import React from "react";
import {  } from "@/redux/service/vacancies/vacanciesApi";
import { EducationLevel, JobCategory, Salary, Seniority, User, WorkingHours } from "@/types/global";

interface JobDetailsProps {
  salary: Salary;
  educationLevel: EducationLevel;
  seniority: Seniority;
  jobCategory: JobCategory;
  workingHours: WorkingHours;
  tags: string[];
  applicationsCount: number;
  location?: { city: string; country: string };
  employmentType?: string;
  user?: User; // dynamic user for contact info
}

export default function JobDetails({
  salary,
  educationLevel,
  seniority,
  jobCategory,
  workingHours,
  tags,
  // applicationsCount,
  location,
  employmentType,
  user,
}: JobDetailsProps) {
  return (
    <div className="mx-auto space-y-4">
      {/* Job Details Card */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold mb-4">Vacaturedetails</h2>
        <ul className="space-y-2 text-gray-700">
          {location && (
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
              {location.city}, {location?.country}
            </li>
          )}
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
            {workingHours.from} – {workingHours?.to} uur/week
            {employmentType && (
              <span className="bg-yellow-100 text-yellow-700 text-xs font-medium px-2 py-0.5 rounded ml-2">
                {employmentType}
              </span>
            )}
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
            {salary?.currency} {salary?.from} – {salary?.to} / {salary?.period}
          </li>
        </ul>

        <div className="mt-4 text-sm text-gray-800 space-y-1">
          <p>
            <span className="font-medium">Opleidingsniveau:</span> {educationLevel?.name}
          </p>
          <p>
            <span className="font-medium">Seniority:</span> {seniority?.name}
          </p>
          <p>
            <span className="font-medium">Functiecategorie:</span> {jobCategory?.name}
          </p>
          {/* <p>
            <span className="font-medium">Aantal sollicitaties:</span> {applicationsCount}
          </p> */}
        </div>
<button
  type="button"
  onClick={() => {
    const element = document.getElementById('apply-now-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }}
  className="mt-4 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded text-sm"
>
  SOLLICITEER NU
</button>

        {/* <Link href="/vacancies/123#application-form">
  <button className="...">SOLLICITEER NU</button>
</Link> */}
      </div>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-md font-semibold mb-2">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="bg-gray-200 text-gray-800 text-xs px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Contact Card */}
      {user && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <p className="text-gray-700 text-sm mb-4">
            Heb je vragen over deze vacature? Neem gerust contact op met:
          </p>
          <p className="font-bold mb-4">{user?.firstName} {user?.lastName}</p>

          <div className="space-y-2 text-sm text-gray-800">
            {user?.phone && (
              <div className="flex items-center gap-2">
                <span className="text-gray-500">WHATSAPP</span> {user?.phone}
              </div>
            )}
            {user?.email && (
              <div className="flex items-center gap-2">
                <span className="text-gray-500">EMAIL</span> {user?.email}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
