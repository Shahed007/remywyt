"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";

// Import certification/partner logos
import logo1 from "@/assets/footer/Group 8 (1).png";
import logo2 from "@/assets/footer/Frame 2147224405.png";
import logo3 from "@/assets/footer/SNA.png";
import logo4 from "@/assets/footer/Frame (4).png";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

// Example links
const employers = [
  { label: "Our services", href: "/services" },
  { label: "Self-employed", href: "/for-employee" },
];

const jobSeekers = [
  { label: "Vacancies", href: "/vacancies" },
  { label: "Self-employed", href: "/for-employee" },
];

const company = [
  { label: "About us", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

export default function Footer() {
  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <footer role="contentinfo" className="bg-[#1C1917] text-[#878686]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
        {/* Top Section: Logo, Tagline, Contact & Rating */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {/* Left: Logo & Contact Info */}
          <div>
            <Link href="/" aria-label="Home" className="inline-block mb-4">
              <Image
                src="/images/logo-footer.png"
                alt="HTC Techniek Logo"
                width={140}
                height={36}
                className="object-contain"
                priority
              />
            </Link>

            <h4 className="text-white text-lg font-semibold mb-4">
              Your talent in the right place
            </h4>

            <div className="space-y-1 text-sm text-[#79716B]">
              <p>Rivium Quadrant 2, 2909 LC Capelle aan den IJssel</p>
              <Link
                href="mailto:info@htctechniek.com"
                className="hover:opacity-90 block"
              >
                info@htctechniek.nl
              </Link>
              <Link href="tel:0104215255" className="hover:opacity-90 block">
                010 421 5255
              </Link>
            </div>
          </div>

          {/* Right: Rating & CTA */}
          <div className="flex flex-col items-start md:items-end space-y-3">
            <div className="flex items-center gap-2">
              {/* Simple star rating (5 stars, 4.8 filled) */}
              <div className="flex">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                >
                  <path
                    d="M9.84427 1.2814C9.50437 0.572871 8.49442 0.572867 8.15452 1.28139L6.27226 5.205L1.93972 5.77307C1.15968 5.87535 0.842872 6.83776 1.41809 7.3809L4.58499 10.3712L3.78988 14.6423C3.64519 15.4195 4.46694 16.0088 5.15637 15.6366L8.9994 13.5619L12.8424 15.6366C13.5318 16.0088 14.3536 15.4195 14.2089 14.6423L13.4137 10.3712L16.5807 7.3809C17.1559 6.83776 16.8391 5.87535 16.0591 5.77307L11.7265 5.205L9.84427 1.2814Z"
                    fill="#FFB700"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                >
                  <path
                    d="M9.84427 1.2814C9.50437 0.572871 8.49442 0.572867 8.15452 1.28139L6.27226 5.205L1.93972 5.77307C1.15968 5.87535 0.842872 6.83776 1.41809 7.3809L4.58499 10.3712L3.78988 14.6423C3.64519 15.4195 4.46694 16.0088 5.15637 15.6366L8.9994 13.5619L12.8424 15.6366C13.5318 16.0088 14.3536 15.4195 14.2089 14.6423L13.4137 10.3712L16.5807 7.3809C17.1559 6.83776 16.8391 5.87535 16.0591 5.77307L11.7265 5.205L9.84427 1.2814Z"
                    fill="#FFB700"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                >
                  <path
                    d="M9.84427 1.2814C9.50437 0.572871 8.49442 0.572867 8.15452 1.28139L6.27226 5.205L1.93972 5.77307C1.15968 5.87535 0.842872 6.83776 1.41809 7.3809L4.58499 10.3712L3.78988 14.6423C3.64519 15.4195 4.46694 16.0088 5.15637 15.6366L8.9994 13.5619L12.8424 15.6366C13.5318 16.0088 14.3536 15.4195 14.2089 14.6423L13.4137 10.3712L16.5807 7.3809C17.1559 6.83776 16.8391 5.87535 16.0591 5.77307L11.7265 5.205L9.84427 1.2814Z"
                    fill="#FFB700"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                >
                  <path
                    d="M9.84427 1.2814C9.50437 0.572871 8.49442 0.572867 8.15452 1.28139L6.27226 5.205L1.93972 5.77307C1.15968 5.87535 0.842872 6.83776 1.41809 7.3809L4.58499 10.3712L3.78988 14.6423C3.64519 15.4195 4.46694 16.0088 5.15637 15.6366L8.9994 13.5619L12.8424 15.6366C13.5318 16.0088 14.3536 15.4195 14.2089 14.6423L13.4137 10.3712L16.5807 7.3809C17.1559 6.83776 16.8391 5.87535 16.0591 5.77307L11.7265 5.205L9.84427 1.2814Z"
                    fill="#FFB700"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                >
                  <path
                    d="M9.84427 1.2814C9.50437 0.572871 8.49442 0.572867 8.15452 1.28139L6.27226 5.205L1.93972 5.77307C1.15968 5.87535 0.842872 6.83776 1.41809 7.3809L4.58499 10.3712L3.78988 14.6423C3.64519 15.4195 4.46694 16.0088 5.15637 15.6366L8.9994 13.5619L12.8424 15.6366C13.5318 16.0088 14.3536 15.4195 14.2089 14.6423L13.4137 10.3712L16.5807 7.3809C17.1559 6.83776 16.8391 5.87535 16.0591 5.77307L11.7265 5.205L9.84427 1.2814Z"
                    fill="#FFB700"
                  />
                </svg>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                >
                  <mask
                    id="mask0_489_934"
                    maskUnits="userSpaceOnUse"
                    x="1"
                    y="0"
                    width="16"
                    height="16"
                  >
                    <path
                      d="M9.84427 1.2814C9.50437 0.572871 8.49442 0.572867 8.15452 1.28139L6.27226 5.205L1.93972 5.77307C1.15968 5.87535 0.842872 6.83776 1.41809 7.3809L4.58499 10.3712L3.78988 14.6423C3.64519 15.4195 4.46694 16.0088 5.15637 15.6366L8.9994 13.5619L12.8424 15.6366C13.5318 16.0088 14.3536 15.4195 14.2089 14.6423L13.4137 10.3712L16.5807 7.3809C17.1559 6.83776 16.8391 5.87535 16.0591 5.77307L11.7265 5.205L9.84427 1.2814Z"
                      fill="#FFB700"
                    />
                  </mask>
                  <g mask="url(#mask0_489_934)">
                    <rect x="1" width="16" height="16" fill="#FFB700" />
                    <rect x="9" width="8" height="16" fill="#57534E" />
                  </g>
                </svg>
              </div>
              <span className="text-yellow-400 font-semibold text-sm">7.6</span>
            </div>
            <p className="text-[#79716B] ">Powered by Google</p>
            <Link
              href="/rate-us"
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-5 py-2 rounded text-sm transition"
            >
              RATE US
            </Link>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex md:justify-end mb-8">
          <div className="flex space-x-4">
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              // className="w-10 h-10 border border-gray-600 hover:border-gray-400 flex items-center justify-center text-gray-300 hover:text-white rounded-full transition"
            >
              <FaInstagram className="w-5 h-5" />
            </Link>

            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className=" flex items-center justify-center"
            >
              <FaLinkedin className="w-5 h-5" />
            </Link>

            <Link
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter / X"
              // className="w-10 h-10 border border-gray-600 hover:border-gray-400 flex items-center justify-center text-gray-300 hover:text-white rounded-full transition"
            >
              <FaXTwitter className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-[#3D3A39] my-8" />

        {/* Middle Section: Links & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Left: Link Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 md:gap-6 ">
            {[
              { title: "EMPLOYERS", links: employers },
              { title: "JOB SEEKERS", links: jobSeekers },
              { title: "COMPANY", links: company },
            ].map((section) => (
              <div key={section.title}>
                <h5 className="text-xs font-semibold tracking-widest text-[#79716B] mb-3 uppercase">
                  {section.title}
                </h5>
                <ul className="space-y-2">
                  {section.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-white hover:text-white hover:opacity-90 transition"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: Certifications & Partnerships */}
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-6">
            {/* Certified By */}
            <div>
              <h5 className="text-xs font-semibold tracking-widest text-[#79716B] mb-3 uppercase">
                Certified by
              </h5>
              <div className="flex flex-wrap gap-5">
                <Image src={logo1} alt="VCUV logo" width={70} height={35} />
                <Image src={logo2} alt="NBBU logo" width={70} height={35} />
              </div>
              <Image
                src={logo3}
                alt="Seal logo "
                className="mt-3"
                width={70}
                height={35}
              />
            </div>

            {/* Partnership */}
            <div>
              <h5 className="text-xs font-semibold tracking-widest text-[#79716B] mb-3 uppercase">
                Partnership
              </h5>
              <div className="h-[130px] w-[130px]">
                <Image src={logo4} alt="jaicob" />
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}

        {/* Bottom Bar: Copyright & Legal Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="text-[#79716B] md:text-left text-center">
            © {year} HTC Techniek
          </div>
          <div className="flex flex-wrap justify-center md:justify-end gap-2 md:gap-2">
            <Link href="/terms" className="text-[#79716B] ">
              General terms and conditions
            </Link>
            <div className=" border-gray-600 mx-2"></div>
            <Link href="/privacy" className="text-[#79716B] ">
              Privacy statement
            </Link>
            <div className=" border-gray-600 mx-2"></div>
            <Link href="/anti-discrimination" className="text-[#79716B] ">
              Anti-discrimination policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
