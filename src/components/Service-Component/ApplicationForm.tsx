/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useRef, useState } from "react";
import { Button, message } from "antd";
import { toast } from "sonner";
import { useCreateApplicationMutation } from "@/redux/service/applications/applicationsApi";

// Define form data type
interface ApplicationFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  motivation: string;
  privacyChecked: boolean;
}

interface ApplicationFormProps {
  vacancyId: string;
  title: string;
}

const ApplicationForm: React.FC<ApplicationFormProps> = ({ vacancyId ,title}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [fileName, setFileName] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [formData, setFormData] = useState<ApplicationFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    motivation: "",
    privacyChecked: false,
  });

  const [createApplication, { isLoading }] = useCreateApplicationMutation();

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setFileName(file.name);
      setResumeFile(file);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const target = e.target;
    const value =
      target.type === "checkbox"
        ? (target as HTMLInputElement).checked
        : target.value;
    const name = target.name;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.firstName.trim()) {
      message.error("Please enter your first name.");
      return;
    }
    if (!formData.lastName.trim()) {
      message.error("Please enter your last name.");
      return;
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      message.error("Please enter a valid email address.");
      return;
    }
    if (!formData.motivation.trim()) {
      message.error("Motivation is required.");
      return;
    }
    if (!resumeFile) {
      message.error("Please upload your CV.");
      return;
    }
    if (!formData.privacyChecked) {
      message.warning("You must agree to the Privacy Policy.");
      return;
    }

    // Prepare payload
    const applicationData = {
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      motivation: formData.motivation.trim(),
    };

    try {
      const result = await createApplication({
        id: vacancyId,
        resume: resumeFile,
        data: applicationData,
      }).unwrap();

      if (result.success) {
        toast.success(result.message || "Application submitted successfully!");

        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          motivation: "",
          privacyChecked: false,
        });
        setFileName("");
        if (fileInputRef.current) fileInputRef.current.value = "";
        setResumeFile(null);
      } else {
        toast.error(
          result.message || "Failed to submit application. Please try again."
        );
      }
    } catch (error: any) {
      const errorMsg =
        error?.data?.message ||
        error?.message ||
        "Something went wrong. Please check your network and try again.";
      toast.error(errorMsg);
    }
  };

  return (
    <div className="md:max-w-2xl mx-auto bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold mb-2">Apply Now</h2>
      <p className="text-gray-600 text-sm mb-6">
        Vacancies like {title} are usually filled very
        quickly. Act fast and increase your chance of getting this job.
      </p>

      <form className="space-y-5" onSubmit={handleSubmit}>
        {/* First Name */}
        <div>
          <label
            htmlFor="firstName"
            className="block text-xs font-semibold text-gray-700 mb-1"
          >
            FIRST NAME*
          </label>
          <input
            id="firstName"
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            placeholder="e.g. James Tom"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        {/* Last Name */}
        <div>
          <label
            htmlFor="lastName"
            className="block text-xs font-semibold text-gray-700 mb-1"
          >
            LAST NAME*
          </label>
          <input
            id="lastName"
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            placeholder="e.g. Smith"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold text-gray-700 mb-1"
          >
            EMAIL ADDRESS*
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="e.g. jamestom@htctechniek.com"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold text-gray-700 mb-1"
          >
            PHONE NUMBER
          </label>
          <input
            id="phone"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="e.g. +31 6 12345678"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        {/* Motivation */}
        <div>
          <label
            htmlFor="motivation"
            className="block text-xs font-semibold text-gray-700 mb-1"
          >
            MOTIVATION*
          </label>
          <textarea
            id="motivation"
            name="motivation"
            value={formData.motivation}
            onChange={handleInputChange}
            placeholder="Type your message here"
            rows={4}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        {/* CV Upload */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            CURRICULUM VITAE
          </label>
          <div
            onClick={handleFileClick}
            role="button"
            tabIndex={0}
            aria-label="Upload CV"
            className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center text-sm text-gray-500 cursor-pointer hover:border-yellow-400 transition-colors"
          >
            {fileName || "Click to upload or drag your CV here"}
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx"
            className="hidden"
            aria-hidden="true"
          />
        </div>

        {/* Privacy Checkbox */}
        <div className="flex items-start gap-2">
          <input
            type="checkbox"
            name="privacyChecked"
            id="privacyCheck"
            checked={formData.privacyChecked}
            onChange={handleInputChange}
            className="mt-1 h-4 w-4 rounded border-gray-300 focus:ring-yellow-400"
          />
          <label
            htmlFor="privacyCheck"
            className="text-xs text-gray-600 leading-relaxed"
          >
            I agree to the{" "}
            <h1
              // href="/privacy"
              // target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-yellow-600 underline hover:text-yellow-700"
            >
              privacy policy
            </h1>{" "}
            and give permission to process and store my personal data.
          </label>
        </div>

        {/* Submit Button */}
        <Button
          type="primary"
          htmlType="submit"
          loading={isLoading}
          disabled={isLoading}
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-5 py-2 rounded text-sm min-h-10 w-full sm:w-auto"
        >
          SEND APPLICATION
        </Button>
      </form>
    </div>
  );
};

export default ApplicationForm;
