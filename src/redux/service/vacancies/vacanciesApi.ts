/* eslint-disable @typescript-eslint/no-explicit-any */
import baseApi from "@/redux/api/baseApi";
import { TQuery, VacancyDetail } from "@/types/global";
import buildSearchQuery from "@/utils/buildSearchQury";

// Types


// API
const vacanciesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getVacancies: build.query<any, { params: TQuery[] }>({
      query: ({ params }) => ({
        url: "/vacancies",
        method: "GET",
        params: buildSearchQuery(params),
      }),
      providesTags: ["vacancies"],
    }),

    getSearchVacancies: build.query<any, { query?: string; city?: string; industryIds?: string; region?: string; employmentType?: string }>({
      query: ({ query, city, industryIds, region, employmentType }) => {
        const params = new URLSearchParams();
        if (query) params.append("query", query);
        if (city) params.append("city", city);
        if (industryIds) params.append("industryIds", industryIds);
        if (region) params.append("region", region);
        if (employmentType) params.append("employmentType", employmentType);

        return {
          url: `/vacancies?${params.toString()}`,
          method: "GET",
        };
      },
      providesTags: ["vacancies"],
    }),

    getVacanciesDetail: build.query<VacancyDetail, string>({
      query: (id) => ({
        url: `/vacancies/${id}`,
        method: "GET",
      }),
      providesTags: ["vacancies"],
    }),

    getTheFilterVacancies: build.query<any, void>({
      query: () => ({
        url: `/vacancies/filters`,
        method: "GET",
      }),
      providesTags: ["vacancies"],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetVacanciesQuery,
  useGetSearchVacanciesQuery,
  useGetTheFilterVacanciesQuery,
  useGetVacanciesDetailQuery,
} = vacanciesApi;
