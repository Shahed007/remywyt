/* eslint-disable @typescript-eslint/no-explicit-any */
export type TQuery = {
  name: string;
  value: any;
};
// types/jaicob-api.ts

export interface JaicobVacancy {
  id: string;
  title: string;
  bannerImage?: string;
  location: {
    city: string;
    country: string;
  };
  industry: {
    name: string;
  };
  employmentType: "permanent" | "temporary";
  // Add other fields if needed later
}





export interface Salary {
  period: string; // e.g., "monthly"
  from: number;
  to: number;
  currency: string; // e.g., "EUR"
}

export interface Location {
  addressLine1: string;
  addressLine2: string;
  postcode: string;
  city: string;
  country: string;
  allowsRemoteWork: boolean;
}

export interface WorkingHours {
  from: number;
  to: number;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  slug: string;
  phone: string;
}

export interface JobCategory {
  id: number;
  name: string;
}

export interface EducationLevel {
  id: number;
  name: string;
}

export interface Industry {
  id: number;
  name: string;
}

export interface Seniority {
  id: number;
  name: string;
}

export interface ApplicationSettings {
  socialShare: boolean;
  indeedApply: boolean;
  resume: "REQUIRED" | "OPTIONAL" | "HIDDEN";
  coverLetter: "REQUIRED" | "OPTIONAL" | "HIDDEN";
  photo: "REQUIRED" | "OPTIONAL" | "HIDDEN";
  remarks: "REQUIRED" | "OPTIONAL" | "HIDDEN";
}

export interface VacancyDetail {
  data: {
    id: string;
    title: string;
    description: string; // HTML string
    employmentType: string;
    salary: Salary;
    location: Location;
    workingHours: WorkingHours;
    yearsOfExperience: number;
    tags: string[];
    bannerImage: string;
    user: User;
    jobCategory: JobCategory;
    educationLevel: EducationLevel;
    industry: Industry;
    seniority: Seniority;
    applicationSettings: ApplicationSettings;
    leadToVacanciesCount: number;
    applicationsCount: number;
    createdAt: string;
    updatedAt: string;
    
  };
}




