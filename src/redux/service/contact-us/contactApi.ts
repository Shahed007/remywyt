/* eslint-disable @typescript-eslint/no-explicit-any */
import baseApi from "@/redux/api/baseApi";

interface ContactBody {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

const contactApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createContact: build.mutation<any, ContactBody>({
      query: (data) => ({
        url: "/contact-us",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["contacts"],
    }),
  }),
  overrideExisting: true,
});

export const { useCreateContactMutation } = contactApi;
