'use client';

import { useHomeState } from './useHomeState';
import { useScrollAnimations } from './useScrollAnimations';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Marquee from './sections/Marquee';
import About from './sections/About';
import Categories from './sections/Categories';
import WhyChooseUs from './sections/WhyChooseUs';
import Quality from './sections/Quality';
import Applications from './sections/Applications';
import FeaturedProducts from './sections/FeaturedProducts';
import Trust from './sections/Trust';
import GlobalSupply from './sections/GlobalSupply';
import Resources from './sections/Resources';
import Faq from './sections/Faq';
import Quote from './sections/Quote';
import Footer from './sections/Footer';

export default function HomePage() {
  const v = useHomeState();
  useScrollAnimations();
  return (
    <div style={{ width: '100%', color: '#0B1B33', background: '#ffffff' }}>
      <div id="scroll-progress" aria-hidden="true" />

      <Header v={v} />
      <Hero v={v} />
      <Marquee v={v} />
      <About v={v} />
      <Categories v={v} />
      <WhyChooseUs v={v} />
      <Quality v={v} />
      <Applications v={v} />
      <FeaturedProducts v={v} />
      <Trust v={v} />
      <GlobalSupply v={v} />
      <Resources v={v} />
      <Faq v={v} />
      <Quote v={v} />
      <Footer v={v} />
    </div>
  );
}
