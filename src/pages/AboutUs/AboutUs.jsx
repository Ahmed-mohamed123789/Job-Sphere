import React, { useEffect } from 'react'
import HeroSec from './HeroSec/HeroSec'
import FeaturesSec from './FeaturesSec/FeaturesSec';
import ServicesSec from './ServicesSec/ServicesSec';
import TeamSec from './TeamSec/TeamSec';

export default function AboutUs() {
  const usePageTitle = (title) => {
              useEffect(() => {
                  document.title = title;
              }, [title]);
          };
          usePageTitle("About Us")
  return (
    <div className='dark:bg-[#00223D] py-10 smooth'>
      <HeroSec/>
      <FeaturesSec/>
      <ServicesSec/>
      <TeamSec/>
    </div>
  )
}
