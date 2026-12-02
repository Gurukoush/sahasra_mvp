import React from 'react';
import { HeroAndStatsSection } from '../components/home/HeroAndStatsSection';
import { SpecialtiesAndDoctorsSection } from '../components/home/SpecialtiesAndDoctorsSection';
import { HospitalIntroAndFacilitiesSection } from '../components/home/HospitalIntroAndFacilitiesSection';
import { DigitalCareAndChannelsSection } from '../components/home/DigitalCareAndChannelsSection';
import { PackagesAndTrustSection } from '../components/home/PackagesAndTrustSection';
import { FaqAndContactSection } from '../components/home/FaqAndContactSection';

export const HomePage: React.FC = () => {
  return (
    <>
      <HeroAndStatsSection />
      <SpecialtiesAndDoctorsSection />
      <HospitalIntroAndFacilitiesSection />
      <DigitalCareAndChannelsSection />
      <PackagesAndTrustSection />
      <FaqAndContactSection />
    </>
  );
};
