import { useState } from "react";
import { motion } from "framer-motion";
import CertificationCard from "@/components/CertificationCard";
import CertificationModal from "@/components/CertificationModal";

import { useLocale } from "@/i18n/LocaleProvider";
import { useCertifications, type Certification } from "@/i18n/content";

const Certifications = () => {
  const { m } = useLocale();
  const certifications = useCertifications();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  // Track the selection by position so switching language keeps the same certificate open.
  const selectedCert: Certification | null = selectedIndex === null ? null : certifications[selectedIndex] ?? null;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCertClick = (index: number) => {
    setSelectedIndex(index);
    setIsModalOpen(true);
  };

  return (
    <>
      <section className="py-12 sm:py-20 overflow-x-clip">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-16"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4 text-balance">
              {m.certifications.titleLead} <span className="gradient-text">{m.certifications.titleAccent}</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              {m.certifications.intro}
            </p>
          </motion.div>

          {/* Certifications Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {certifications.map((cert, index) => (
              <CertificationCard 
                key={cert.image} 
                {...cert} 
                index={index} 
                onClick={() => handleCertClick(index)}
              />
            ))}
          </div>

          <CertificationModal 
            certification={selectedCert}
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />
        </div>
      </section>
    </>
  );
};

export default Certifications;
