import React from 'react';
import Header from './Header';

// styles
import './index.css';

import CulinaryEssentials from './CulinaryEssentials';
import FastPriceEstimator from './FastPriceEstimator';
import ReadySolutions from './ReadySolutions';
import BBQComplex from './BBQComplex';
import ClientReviews from './ClientReviews';
import BuiltByUs from './BuiltByUs';
import FAQ from './FAQ';
import Footer from './Footer';
import AnatomiyaGrilya from './AnatomiyaGrilya';

export default function Main() {
  return (
    <div className='empty'>
      <div className='main_content'>
        <Header />
        <CulinaryEssentials />
        <FastPriceEstimator />
        <AnatomiyaGrilya />
        <ReadySolutions />
        <BBQComplex />
        <ClientReviews />
        <BuiltByUs />
        <FAQ />
        <Footer />
      </div>
    </div>
  );
}
