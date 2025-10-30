/* eslint-disable @typescript-eslint/no-explicit-any */
import baseApi from "@/redux/api/baseApi";
import { TQuery } from "@/types/global";
import buildSearchQuery from "@/utils/buildSearchQury";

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
  getSearchVacancies: build.query({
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
  providesTags: ["vacancies"]
}),
    getTheFilterVacancies: build.query({
      query: () => ({
        url: `/vacancies/filters`,
        method: "GET"
      }),
      providesTags: ["vacancies"]
    })
    // getSingleVacancy: build.query<any, string>({
    //   query: (id) => ({
    //     url: `/vacancies/${id}`,
    //     method: "GET",
    //   }),
    //   providesTags: ["vacancies"],
    // }),
    // updatedVacancy: build.mutation<any, any>({
    //   query: (data) => ({
    //     url: `/vacancies/${data.id}`,
    //     method: "PUT",
    //     body: data,
    //   }),
    //   invalidatesTags: ["vacancies"],
    // }),
    // deleteVacancy: build.mutation<any, string>({
    //   query: (id) => ({
    //     url: `/vacancies/${id}`,
    //     method: "DELETE",
    //   }),
    //   invalidatesTags: ["vacancies"],
    // }),
    // createVacancy: build.mutation<any, any>({
    //   query: (data) => ({
    //     url: "/vacancies",
    //     method: "POST",
    //     body: data,
    //   }),
    //   invalidatesTags: ["vacancies"],
    // }),
  }),
  overrideExisting: true,
});
export const {
  useGetVacanciesQuery,
  useGetSearchVacanciesQuery,
  useGetTheFilterVacanciesQuery
  //   useGetSingleVacancyQuery,
  //   useUpdatedVacancyMutation,
  //   useDeleteVacancyMutation,
  //   useCreateVacancyMutation,
} = vacanciesApi;
