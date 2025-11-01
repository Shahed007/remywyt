/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

import { FilterState, ViewMode, FilterTab } from "@/types/job";
import { getFilterTitle, hasActiveFilters } from "@/utils/filterHelpers";
import { JobList } from "@/components/Service-Component/JobList";
import { ViewToggle } from "@/components/Service-Component/ViewToggle";
import { Pagination } from "@/components/Service-Component/Pagination";
import { JobSearchForm } from "@/components/Service-Component/SearchForm";
import craneImg from "@/assets/Crane.png";
import ServiceSection from "@/components/Home/ServiceSection";
import {
  useGetSearchVacanciesQuery,
  useGetTheFilterVacanciesQuery,
} from "@/redux/service/vacancies/vacanciesApi";

function JobSearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [activeTab, setActiveTab] = useState<FilterTab>("industry");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const { data: filterData, isLoading: filterDataLoading } =
    useGetTheFilterVacanciesQuery(undefined);

  const allIndustries = filterData?.data?.industries;
  const allRegions = filterData?.data?.regions;
console.log(allIndustries,"All Industries");


  

  const [filters, setFilters] = useState<FilterState>({
    selectedIndustries: [], // array of strings (multi)
    selectedRegions: "", // single string (not array!)
    selectedEmploymentTypes: "", // single string
  });

  // console.log(filters.selectedIndustries[0]);

  // Sync URL search params on mount
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const query = searchParams.get("query") || "";
    const loc = searchParams.get("location") || "";
    setSearchTerm(query);
    setLocation(loc);
  }, []);

  // API query — send filters directly; no client-side filtering
 const { data, isLoading } = useGetSearchVacanciesQuery({
  query: searchTerm,
  city: location,
  industryIds:
    filters.selectedIndustries.length > 0
      ? `[${filters.selectedIndustries.map(id => String(id)).join(',')}]` // → "[1,2]"
      : undefined,

  region: filters.selectedRegions.toLowerCase() || undefined,
  employmentType: filters.selectedEmploymentTypes || undefined,
});

  const filterPanelRef = useRef<HTMLDivElement>(null);
// dfa
  const handleFilterChange = (
    type: "industry" | "region" | "employment",
    value: string
  ) => {
    setFilters((prev) => {
      if (type === "industry") {
        // Toggle in array
        return {
          ...prev,
          selectedIndustries: prev.selectedIndustries.includes(value)
            ? prev.selectedIndustries.filter((item) => item !== value)
            : [...prev.selectedIndustries, value],
        };
      } else if (type === "region") {
        // Single select: toggle off if same value
        return {
          ...prev,
          selectedRegions: prev.selectedRegions === value ? "" : value,
        };
      } else {
        // Employment type: single select
        return {
          ...prev,
          selectedEmploymentTypes:
            prev.selectedEmploymentTypes === value ? "" : value,
        };
      }
    });
  };

  const clearFilters = () => {
    setFilters({
      selectedIndustries: [],
      selectedRegions: "",
      selectedEmploymentTypes: "",
    });
    setActiveTab("industry");
  };

  const applyFilters = () => {
    setShowFilters(false);
    setActiveTab("industry");
  };

  const openFilters = () => {
    setShowFilters(true);
    setActiveTab("industry");
  };

  // Close filter panel on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filterPanelRef.current &&
        !filterPanelRef.current.contains(event.target as Node)
      ) {
        setShowFilters(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="bg-white py-12 rounded-xl">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10 bg-[#f8f7f7] p-10 rounded-xl shadow-md">
          {/* Text & Form */}
          <div className="flex-1 max-w-3xl relative">
            <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
              Vacancies for every talent
            </h1>
            <p className="text-gray-600 mb-8 text-lg">
              HTC Techniek provides challenging projects across various
              industries for skilled technical professionals ready to make an
              impact. Explore new roles that match your expertise and ambitions.
            </p>

            <JobSearchForm
              searchTerm={searchTerm}
              location={location}
              onSearchChange={setSearchTerm}
              onLocationChange={setLocation}
              onFilterClick={openFilters}
              filterTitle={getFilterTitle(filters)}
              hasActiveFilters={hasActiveFilters(filters)}
            />

            {/* Filter Panel */}
            {showFilters && (
              <div
                ref={filterPanelRef}
                className="absolute z-50 top-full left-0 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg p-5"
              >
                {/* Tabs */}
                <div className="flex border-b border-gray-200 mb-4">
                  <button
                    onClick={() => setActiveTab("industry")}
                    className={`flex-1 py-2 px-4 text-sm font-medium text-center ${
                      activeTab === "industry"
                        ? "border-b-2 border-gray-900 text-gray-900"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    Industry
                  </button>
                  <button
                    onClick={() => setActiveTab("region")}
                    className={`flex-1 py-2 px-4 text-sm font-medium text-center ${
                      activeTab === "region"
                        ? "border-b-2 border-gray-900 text-gray-900"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    Region
                  </button>
                  <button
                    onClick={() => setActiveTab("employment")}
                    className={`flex-1 py-2 px-4 text-sm font-medium text-center ${
                      activeTab === "employment"
                        ? "border-b-2 border-gray-900 text-gray-900"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    Employment Type
                  </button>
                </div>

                {/* Filter Options */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {activeTab === "industry" && (
                    <>
                      <button
                        onClick={() =>
                          setFilters((prev) => ({
                            ...prev,
                            selectedIndustries: [],
                          }))
                        }
                        className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                          filters.selectedIndustries.length === 0
                            ? "bg-gray-900 text-white border-gray-900"
                            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-200"
                        }`}
                      >
                        All Industries
                      </button>
                      {allIndustries?.map((ind: any) => {
                        // console.log(ind);
                        return (
                          <button
                            key={ind.id}
                            onClick={() =>
                              handleFilterChange("industry", ind?.id)
                            }
                            className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                              filters.selectedIndustries.includes(ind?.id)
                                ? "bg-gray-900 text-white border-gray-900"
                                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-200"
                            }`}
                          >
                            {ind.name}
                          </button>
                        );
                      })}
                    </>
                  )}

                  {activeTab === "region" && (
                    <>
                      <button
                        onClick={() =>
                          setFilters((prev) => ({
                            ...prev,
                            selectedRegions: "",
                          }))
                        }
                        className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                          !filters.selectedRegions
                            ? "bg-gray-900 text-white border-gray-900"
                            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-200"
                        }`}
                      >
                        All Regions
                      </button>
                      {allRegions?.map((region: string, idx: number) => (
                        <button
                          key={idx}
                          onClick={() => handleFilterChange("region", region)}
                          className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                            filters.selectedRegions === region
                              ? "bg-gray-900 text-white border-gray-900"
                              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-200"
                          }`}
                        >
                          {region}
                        </button>
                      ))}
                    </>
                  )}

                  {activeTab === "employment" && (
                    <>
                      <button
                        onClick={() =>
                          setFilters((prev) => ({
                            ...prev,
                            selectedEmploymentTypes: "",
                          }))
                        }
                        className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                          !filters.selectedEmploymentTypes
                            ? "bg-gray-900 text-white border-gray-900"
                            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-200"
                        }`}
                      >
                        All Types
                      </button>
                      {filterData?.data?.employmentTypes?.map((emp: any) => (
                        <button
                          key={emp.value}
                          onClick={() =>
                            handleFilterChange("employment", emp.value)
                          }
                          className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                            filters.selectedEmploymentTypes === emp.value
                              ? "bg-gray-900 text-white border-gray-900"
                              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-200"
                          }`}
                        >
                          {emp.label}
                        </button>
                      ))}
                    </>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3">
                  <button
                    onClick={clearFilters}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    CLEAR
                  </button>
                  <button
                    onClick={applyFilters}
                    className="px-8 py-2 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-500"
                  >
                    APPLY FILTER
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Image */}
          <div className="relative w-full max-w-sm h-[250px] lg:h-[300px]">
            <Image
              src={craneImg}
              alt="Construction crane"
              fill
              className="object-contain opacity-80"
              priority
            />
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            {data?.data?.count !== undefined
              ? `${data?.data.count} jobs found`
              : "Loading..."}
          </p>
          <ViewToggle viewMode={viewMode} onViewModeChange={setViewMode} />
        </div>

        <JobList
          loading={isLoading || filterDataLoading}
          jobs={data?.data?.data}
          viewMode={viewMode}
        />

        <Pagination
          currentPage={data?.meta?.page || 1}
          totalPages={data?.meta?.totalPages || 1}
          onPageChange={() => {}}
        />
      </div>

      <ServiceSection />
    </div>
  );
}

export default JobSearchPage;
