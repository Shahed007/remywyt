"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import bridgedImg from "@/assets/employee/bridge.webp";
import shipbuildingImg from "@/assets/employee/schip.webp";
import infrastructureImg from "@/assets/employee/power.webp";
import oilgasImg from "@/assets/employee/petrol.webp";
import windenergyImg from "@/assets/employee/wind.webp";

export default function SectorsSection() {
  const sectors = [
    { title: "Bridge ", image: bridgedImg },
    { title: "Ship building/Ship repair", image: shipbuildingImg },
    { title: "Power & Infrastructure", image: infrastructureImg },
    { title: "Petrochemical/Oil & Gas", image: oilgasImg },
    { title: "Wind transition industry", image: windenergyImg },
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div
            className="mx-auto text-[11px] uppercase tracking-wider text-[#DE9400] flex items-center justify-center text-center h-6 mb-4 max-w-max px-3 py-1 gap-2 bg-[#FFF5D9] border border-[#DE9400]/20 rounded-md leading-none"
            style={{ fontWeight: 300 }}
          >
            Advantages
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            We serve these sectors
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            We know that a successful recruitment campaign relies on innovation,
            dedication, and personal contact. Our proven strategy has helped
            numerous clients fill their vacancies.
          </p>
        </motion.div>

        {/* Sectors Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          {sectors.map((sector, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl p-8 text-center border border-gray-100 overflow-hidden"
            >
              <div className="mb-6 flex justify-center rounded-lg overflow-hidden">
                <div className="relative w-96 h-96">
                  <Image
                    src={sector.image}
                    alt={sector.title}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              </div>

              <h3 className="text-xl font-semibold text-[#1C1917]">
                {sector.title}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
