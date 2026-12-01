import React from 'react';
import SEO from '../../components/SEO/SEO';
import ParentZone from '../../components/ParentZone';

export function ParentZonePage({ activeUser }) {
  return (
    <>
      <SEO 
        title="Parent Zone"
        description="Track your child's progress, learning reports, achievements, and future skill development."
        keywords="parent zone, child progress tracker, learning reports, parental controls, kid achievements, AlfaKidz"
      />
      <ParentZone activeUser={activeUser} />
    </>
  );
}

export default ParentZonePage;
