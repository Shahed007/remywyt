/* eslint-disable @typescript-eslint/no-explicit-any */
import baseApi from "@/redux/api/baseApi";
// types/application.ts
export interface ApplicationData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  motivation: string;
}


// types/application.ts

export interface ApplicantDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  dateOfBirth: string | null;
  nationality: string | null;
  gender: string | null;
  avatar: string | null;
}

export interface WorkExperience {
  companyName: string;
  position: string;
  startDate: string | null; // ISO date or null
  endDate: string | null;
  industry: string | null;
  responsibilities: string;
  achievements: string | null;
  location: string | null;
}

export interface Education {
  degree: string;
  issuingOrganization: string;
  licenseNumber: string;
  issueDate: string; // Format: YYYY-MM
  expirationDate: string;
}

export interface Certification {
  certificationName: string;
  issuingOrganization: string;
  licenseNumber: string;
  issueDate: string;
  expirationDate: string;
}

export interface ApplicationResponseData {
  applicantDetails: ApplicantDetails;
  function: string;
  description: string;
  resumeUrl: string;
  workExperiences: WorkExperience[];
  educations: Education[];
  certifications: Certification[];
}

export interface ApplicationApiResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ApplicationResponseData;
}

const applicationsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    uploadResume: build.mutation<{ message: string }, { file: File }>({
      query: ({ file }) => {
        const formData = new FormData();
        formData.append("file", file);
        return {
          url: "/file/resume",
          method: "POST",
          body: formData,
        };
      },
      invalidatesTags: ["file"],
    }),
    getApplications: build.query<any, void>({
      query: () => ({
        url: "/applications/public",
        method: "GET",
      }),
      providesTags: ["applications"],
    }),
    getSingleApplication: build.query<any, string>({
      query: (id) => ({
        url: `/applications/public/${id}`,
        method: "GET",
      }),
      providesTags: ["applications"],
    }),
    // ✅ FIXED: Create Application with vacancy ID + resume + data
// In your applicationsApi.ts

createApplication: build.mutation<
  ApplicationApiResponse,           // ✅ Proper response type
  { id: string; resume: File; data: ApplicationData }
>({
  query: ({ id, resume, data }) => {
    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("data", JSON.stringify(data));

    return {
      url: `/applications/${id}`,
      method: "POST",
      body: formData,
    };
  },
  invalidatesTags: ["applications"],
}),





// {
//     "success": true,
//     "statusCode": 201,
//     "message": "Applications created successfully",
//     "data": {
//         "applicantDetails": {
//             "firstName": "Rahat",
//             "lastName": "Khan",
//             "email": "modasserhasan04@gmail.com",
//             "phone": "+8801955709505",
//             "address": "Dhaka, Bangladesh",
//             "dateOfBirth": "",
//             "nationality": "",
//             "gender": "",
//             "avatar": ""
//         },
//         "function": "Full Stack Developer",
//         "description": "Passionate about building clean, efficient, and scalable web applications.",
//         "resumeUrl": "https://jaicob-prod.s3.eu-central-1.amazonaws.com/jaicob-prod/Resume_of_Siam-_Full_Stack__Developer_.pdf",
//         "workExperiences": [
//             {
//                 "companyName": "AlgaeCal Inc.",
//                 "position": "Front-End Developer (Intern)",
//                 "startDate": null,
//                 "endDate": null,
//                 "industry": null,
//                 "responsibilities": "Front-End development as an intern.",
//                 "achievements": null,
//                 "location": "Canada"
//             },
//             {
//                 "companyName": "SM Technology",
//                 "position": "Junior Front End Developer",
//                 "startDate": "2025-03-01",
//                 "endDate": "Present",
//                 "industry": null,
//                 "responsibilities": "Junior Front End Developer responsibilities.",
//                 "achievements": null,
//                 "location": null
//             }
//         ],
//         "educations": [
//             {
//                 "degree": "B.Sc. in Computer Science & Engineering",
//                 "issuingOrganization": "The European University of Bangladesh",
//                 "licenseNumber": "",
//                 "issueDate": "2022-02",
//                 "expirationDate": ""
//             }
//         ],
//         "certifications": [
//             {
//                 "certificationName": "Complete Web Development Level - 1 (batch-09)",
//                 "issuingOrganization": "Programming Hero",
//                 "licenseNumber": "",
//                 "issueDate": "",
//                 "expirationDate": ""
//             },
//             {
//                 "certificationName": "Complete Web Development Level - 2 (batch-05)",
//                 "issuingOrganization": "Programming Hero",
//                 "licenseNumber": "",
//                 "issueDate": "",
//                 "expirationDate": ""
//             }
//         ]
//     }
// }















  }),
  overrideExisting: true,
});

export const { useUploadResumeMutation, useGetApplicationsQuery, useGetSingleApplicationQuery, useCreateApplicationMutation } = applicationsApi;
