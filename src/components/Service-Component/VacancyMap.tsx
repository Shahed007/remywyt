import React from "react";

interface VacancyMapProps {
  location?: {
    city: string;
    country: string;
  };
}

const VacancyMap: React.FC<VacancyMapProps> = ({ location }) => {
  const city = location?.city || "Antwerp";
  const country = location?.country || "Belgium";

  // Construct Google Maps embed URL dynamically
  const mapQuery = encodeURIComponent(`${city}, ${country}`);
  const mapSrc = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <div className="w-full max-w-3xl">
      <h2 className="text-lg font-semibold mb-2">Locatie</h2>
      <div className="overflow-hidden rounded-lg shadow-md">
        <iframe
          src={mapSrc}
          width="100%"
          height="300"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full border-0"
          title="Vacancy Location"
        />
      </div>
    </div>
  );
};

export default VacancyMap;
