/* eslint-disable @typescript-eslint/no-explicit-any */
// Ported from the canvas design logic (hero slides, chemical wheel, FAQ, menu, about tabs, scroll-drawn quality line)
import { useCallback, useEffect, useRef, useState } from 'react';
import { useSettings } from './site/SettingsContext';

type St = { slide: number; faq: number; menu: boolean; wheel: number; aboutTab: 'mission' | 'vision'; qp: number | null };

export type HomeState = any;

const AUTOPLAY_SECONDS = 5;

export function useHomeState(): HomeState {
  const { hero } = useSettings();
  const [st, setSt] = useState<St>({ slide: 0, faq: 0, menu: false, wheel: 0, aboutTab: 'mission', qp: null });
  const setState = useCallback((p: Partial<St>) => setSt((s) => ({ ...s, ...p })), []);
  const slideTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const qpRef = useRef<number | null>(null);

  const startTimer = useCallback(() => {
    if (slideTimer.current) clearInterval(slideTimer.current);
    slideTimer.current = setInterval(() => setSt((s) => ({ ...s, slide: (s.slide + 1) % 3 })), AUTOPLAY_SECONDS * 1000);
  }, []);

  const wheelTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startWheelTimer = useCallback(() => {
    if (wheelTimerRef.current) clearInterval(wheelTimerRef.current);
    wheelTimerRef.current = setInterval(() => setSt((s) => ({ ...s, wheel: (s.wheel + 1) % 8 })), 4200);
  }, []);

  useEffect(() => {
    startTimer();
    startWheelTimer();
    let raf: number | null = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const el = document.getElementById('q-track-box');
        if (!el) return;
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        let p = (vh * 0.85 - r.top) / (r.height * 0.9 + vh * 0.25);
        p = Math.max(0, Math.min(1, p));
        if (Math.abs(p - (qpRef.current == null ? -1 : qpRef.current)) > 0.004) {
          qpRef.current = p;
          setSt((s) => ({ ...s, qp: p }));
        }
      });
    };
    document.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onScroll);
    const t = setTimeout(onScroll, 300);
    const slides = slideTimer;
    return () => {
      if (slides.current) clearInterval(slides.current);
      if (wheelTimerRef.current) clearInterval(wheelTimerRef.current);
      clearTimeout(t);
      document.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
    };
  }, [startTimer, startWheelTimer]);

  const self = { state: st, setState, startTimer };

    const img = {
      h1: '/images/hero-print.webp',
      h2: '/images/hero-fabric.webp',
      h3: '/images/hero-binder.webp',
      m1: '/images/hero-print-mobile.webp',
      m2: '/images/hero-fabric-mobile.webp',
      m3: '/images/hero-binder-mobile.webp',
      wide: '/images/dye-wide.jpg',
      pink: '/images/dye-pink.jpg',
      blue: '/images/dye-blue.jpg',
      amber: '/images/dye-amber.jpg',
      violet: '/images/dye-violet.jpg',
      teal: '/images/dye-teal.jpg',
      indigo: '/images/dye-indigo.jpg',
      red: '/images/dye-red.jpg',
      green: '/images/dye-green.jpg'
    };
    const slideData = [
      { img: img.h1, mob: img.m1, eyebrow: 'MANUFACTURER & EXPORTER · SINCE 2013', titleA: 'Leading Textile Printing', titleB: 'Chemicals Manufacturer in India', text: 'Eco-friendly auxiliaries, thickeners and binders that bring vibrant prints and superior fabric quality.' },
      { img: img.h2, mob: img.m2, eyebrow: 'PRINTING THICKENERS & BINDERS', titleA: 'Innovative Chemical Solutions for', titleB: 'Precise Fabric Printing', text: 'From advanced printing thickeners to specialty softeners – engineered in Ahmedabad for global quality.' },
      { img: img.h3, mob: img.m3, eyebrow: 'R&D-DRIVEN · ECO-FRIENDLY', titleA: 'Complete Range of Textile', titleB: 'Printing & Processing Chemicals', text: 'Enhance colour vibrancy and fabric feel with our sustainable thickeners, inks and finishing agents.' }
    ];
    // images uploaded in Admin > Settings replace the built-in ones
    slideData.forEach((s, i) => {
      const own = hero[i];
      if (own?.desktop) s.img = '/uploads/' + own.desktop;
      if (own?.mobile || own?.desktop) s.mob = '/uploads/' + (own.mobile || own.desktop);
    });
    const cur = st.slide;
    const slides = slideData.map((s: any, i: number) => {
      return {
        img: s.img,
        mob: s.mob,
        op: i === cur ? 1 : 0,
        label: 'Show slide ' + (i + 1),
        dotW: i === cur ? '48px' : '22px',
        dotBg: i === cur ? '#0B6FD8' : '#C9D8EC',
        go: () => { self.setState({ slide: i }); self.startTimer(); }
      };
    });

    const cats = [
      { no: '01', name: 'Printing Chemicals & Auxiliaries', items: 'Printing & reactive thickeners, acrylic thickeners, khadi powder', img: '/images/cat-printing.webp' },
      { no: '02', name: 'Textile Auxiliaries', items: 'Acrylic copolymer thickener, OT paste wetting agent, polymers', img: '/images/cat-auxiliaries.webp' },
      { no: '03', name: 'Textile Chemicals', items: 'Pigment & gold printing binders, PVA emulsion, additives', img: '/images/cat-chemicals.webp' },
      { no: '04', name: 'Textile Softeners', items: 'Cationic & nonionic flakes, hydrophilic silicone softener', img: '/images/cat-softeners.webp' },
      { no: '05', name: 'Dyeing Auxiliaries', items: 'Levelling, dispersing, sequestering & dye fixing agents', img: '/images/cat-dyeing.webp' },
      { no: '06', name: 'Finishing Chemicals', items: 'ULTRASIL, C.SOFT, defoamer, polyester whitening agent', img: '/images/cat-finishing.webp' },
      { no: '07', name: 'Chemical Binders', items: 'Pigment, khadi, zari & foil binders for vivid prints', img: '/images/cat-binders.webp' },
      { no: '08', name: 'Pretreatment Auxiliaries', items: 'Desizing, scouring, wetting & sequestering agents', img: '/images/cat-pretreatment.webp' }
    ];
    // hero copy + colour theme per chemical (index matches `cats` / the wheel)
    const heroThemes = [
      { ac: '#D6336C', t1: '#FFD9E8', t2: '#FFF3F8', eyebrow: 'PRINTING CHEMICALS & AUXILIARIES', titleA: 'Sharper, Cleaner Prints with', titleB: 'Printing Thickeners', text: 'Printing & reactive thickeners, acrylic thickeners and khadi powder for crisp outlines and rich colour yield.' },
      { ac: '#0B6FD8', t1: '#D6E8FF', t2: '#F2F8FF', eyebrow: 'TEXTILE AUXILIARIES', titleA: 'Smart Auxiliaries for', titleB: 'Consistent Print Paste', text: 'Acrylic copolymer thickeners, OT paste wetting agents and polymers that keep every batch stable.' },
      { ac: '#C77700', t1: '#FFE8BD', t2: '#FFF8EA', eyebrow: 'TEXTILE CHEMICALS', titleA: 'Strong Binders & Emulsions for', titleB: 'Brilliant Pigment Prints', text: 'Pigment & gold printing binders, PVA emulsion and additives built for durable, vibrant finishes.' },
      { ac: '#7048E8', t1: '#E6DCFF', t2: '#F7F3FF', eyebrow: 'TEXTILE SOFTENERS', titleA: 'Silky Hand-Feel with', titleB: 'Premium Softeners', text: 'Cationic and nonionic flakes and hydrophilic silicone softeners for a luxurious, lasting touch.' },
      { ac: '#0C8599', t1: '#CDEFF4', t2: '#F0FAFB', eyebrow: 'DYEING AUXILIARIES', titleA: 'Even Shades, Every Time with', titleB: 'Dyeing Auxiliaries', text: 'Levelling, dispersing, sequestering and dye-fixing agents for uniform, deep colour.' },
      { ac: '#3B4CCA', t1: '#D9DEFF', t2: '#F4F5FF', eyebrow: 'FINISHING CHEMICALS', titleA: 'Perfect Fabric Finish with', titleB: 'Advanced Finishing Agents', text: 'ULTRASIL, C.SOFT, defoamers and polyester whitening agents that complete your fabric.' },
      { ac: '#D9363E', t1: '#FFD8D8', t2: '#FFF4F4', eyebrow: 'CHEMICAL BINDERS', titleA: 'Vivid, Wash-Fast Prints with', titleB: 'High-Performance Binders', text: 'Pigment, khadi, zari and foil binders that lock in colour and shine wash after wash.' },
      { ac: '#2F9E44', t1: '#D3F2DA', t2: '#F1FAF3', eyebrow: 'PRETREATMENT AUXILIARIES', titleA: 'A Clean Start for', titleB: 'Flawless Processing', text: 'Desizing, scouring, wetting and sequestering agents that prepare fabric for perfect results.' }
    ];
    const marq = cats.concat(cats);
    const CX = 620, CY = 400, R = 350, act = st.wheel, N = cats.length;
    const wheel = cats.map((c: any, i: number) => {
      let off = ((i - act) % N + N) % N; if (off > N / 2) off -= N;
      const ang = (180 - off * 45) * Math.PI / 180;
      const ao = Math.abs(off);
      const size = ao === 0 ? 300 : ao === 1 ? 150 : ao === 2 ? 130 : 90;
      const x = CX + R * Math.cos(ang), y = CY + R * Math.sin(ang);
      return { img: c.img, l: Math.round(x - size / 2) + 'px', t: Math.round(y - size / 2) + 'px', s: size + 'px',
        o: ao <= 2 ? 1 : 0, z: 10 - ao, b: ao === 0 ? '8px' : '5px' };
    });
    const tags = [
      { t: 'Reactive Printing', bg: '#EAF3FF', fg: '#0B6FD8' },
      { t: 'Pigment Printing', bg: '#FFEAF2', fg: '#C2255C' },
      { t: 'Khadi & Foil Prints', bg: '#FFF4DB', fg: '#A86A00' },
      { t: 'Cotton Dyeing', bg: '#E3F7EE', fg: '#11744A' },
      { t: 'Polyester & Blends', bg: '#F1ECFF', fg: '#6A4DE0' },
      { t: 'Denim Processing', bg: '#E6F6FB', fg: '#0B7A99' },
      { t: 'Home Textiles', bg: '#EAF3FF', fg: '#0B6FD8' },
      { t: 'Garment Finishing', bg: '#FFEAF2', fg: '#C2255C' },
      { t: 'Eco-friendly · APEO-free', bg: '#E3F7EE', fg: '#11744A' },
      { t: 'Export Quality', bg: '#F1ECFF', fg: '#6A4DE0' }
    ];
    const marq2 = tags.concat(tags);

    const usps = [
      { n: '01', t: 'Comprehensive Range', d: 'Eight categories and 100+ proprietary formulations — one reliable source for printing, dyeing, finishing and pretreatment.', c1: '#38B6FF', c2: '#0B6FD8', bg: '#EEF5FF', sh: 'rgba(11,111,216,.28)', icon: 'M3 7l9-4 9 4-9 4-9-4zM3 12l9 4 9-4M3 17l9 4 9-4' },
      { n: '02', t: 'Eco-Friendly Focus', d: 'Natural gum thickeners and formaldehyde-free formulations that cut water, power and heat use.', c1: '#34D399', c2: '#0E9F6E', bg: '#ECFAF3', sh: 'rgba(14,159,110,.28)', icon: 'M11 20A7 7 0 0 1 4 13c0-6 7-10 16-10 0 9-4 16-10 16zM4 21c3-6 6-9 11-12' },
      { n: '03', t: 'Expert R&D', d: 'A dedicated lab behind innovations like SAKU RST — powder reactive thickener with low dosage and easy wash-off.', c1: '#A78BFA', c2: '#6A4DE0', bg: '#F4F0FF', sh: 'rgba(106,77,224,.28)', icon: 'M9 3h6M10 3v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3M7 15h10' },
      { n: '04', t: 'Stringent Quality Control', d: 'Viscosity, solids, pH and contamination checked for every batch before release.', c1: '#FBBF24', c2: '#E08A00', bg: '#FFF7E6', sh: 'rgba(224,138,0,.28)', icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4' },
      { n: '05', t: 'Technical Support', d: 'Application guidance and free samples so your team can test on your own fabric before you scale.', c1: '#F472B6', c2: '#D6336C', bg: '#FFF0F6', sh: 'rgba(214,51,108,.26)', icon: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM8 9h8M8 13h5', cls: 'span2', dir: 'row', align: 'center' },
      { n: '06', t: 'Large-Scale Capacity', d: 'High production capacity and flexible packaging (25–220 kg) to deliver bulk and repeat orders on schedule.', c1: '#22D3EE', c2: '#0B7A99', bg: '#ECFAFD', sh: 'rgba(11,122,153,.26)', icon: 'M3 21h18M5 21V10l5 3V10l5 3V6l4 2v13', cls: 'span2', dir: 'row', align: 'center' }
    ].map((u: any) => { return Object.assign({ cls: '', dir: 'column', align: 'flex-start' }, u); });

    const qp = st.qp == null ? 1 : st.qp;
    const qsteps = [
      { n: '01', t: 'Raw material testing', d: 'Plant gums, co-polymers and additives from approved vendors are tested for purity and consistency.', tag: 'Purity · Moisture', icon: 'M9 3h6M10 3v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3' },
      { n: '02', t: 'Controlled production', d: 'Polymerisation, blending and granulation on dedicated lines with high-shear mixers and homogenisers.', tag: 'Polymerisation · Blending', icon: 'M3 21h18M5 21V10l5 3V10l5 3V6l4 2v13' },
      { n: '03', t: 'Batch lab checks', d: 'Every batch is checked for viscosity, solids content, pH and contamination in our in-house lab.', tag: 'Viscosity · Solids · pH', icon: 'M3 12h3l3-8 4 16 3-8h5' },
      { n: '04', t: 'Traceable release', d: 'Approved batches are packed with traceability and dispatched — with TDS, SDS and COA on request.', tag: 'TDS · SDS · COA', icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4' }
    ].map((q: any, i: number) => {
      const on = qp >= i / 3 - 0.001;
      return Object.assign(q, {
        on: on, fill: on ? '#0B6FD8' : '#ffffff', numFg: on ? '#ffffff' : '#0B6FD8',
        border: on ? '#CFE0F7' : '#E3EBF5', shadow: on ? '0 22px 44px rgba(11,60,130,.12)' : 'none',
        ty: on ? '0px' : '14px', op: on ? 1 : .55
      });
    });
    const qFill = Math.round(qp * 1000) / 10 + '%';

    const apps = [
      { t: 'Apparel Printing', d: 'Screen & rotary printing', img: '/images/app-apparel.webp' },
      { t: 'Home Textiles', d: 'Bed linen, curtains, towels', img: '/images/app-home-textiles.webp' },
      { t: 'Denim & Khadi', d: 'Desizing, khadi & foil prints', img: '/images/app-denim-khadi.webp' },
      { t: 'Cotton Dyeing', d: 'Reactive & vat dye processes', img: '/images/app-cotton-dyeing.webp' },
      { t: 'Polyester & Blends', d: 'Disperse dyeing, whitening', img: '/images/app-polyester.webp' },
      { t: 'Yarn Dyeing', d: 'Levelling & fixing agents', img: '/images/app-yarn-dyeing.webp' },
      { t: 'Garment Processing', d: 'Washing, softening, finishing', img: '/images/app-garment.webp' },
      { t: 'Industrial Fabrics', d: 'Technical & coated textiles', img: '/images/app-industrial.webp' }
    ];

    const featured = [
      { name: 'SAKU RST', cat: 'PRINTING CHEMICALS', tag: 'IN-HOUSE R&D', d: 'Powder reactive-dye thickener — low dosage, easy removal after printing.', img: '/images/prod-saku-rst.webp' },
      { name: 'ULTRASIL', cat: 'FINISHING CHEMICALS', tag: 'BESTSELLER', d: 'Nano-silicone softener for a silky, durable hand-feel without dulling colour.', img: '/images/prod-ultrasil.webp' },
      { name: 'C.SOFT', cat: 'TEXTILE SOFTENERS', tag: 'COTTON', d: 'Cationic softener delivering excellent softness on cotton and blends.', img: '/images/prod-csoft.webp' },
      { name: 'Gold Printing Binder', cat: 'CHEMICAL BINDERS', tag: 'METALLIC', d: 'Strong-adhesion binder for bright, wash-durable gold and foil effects.', img: '/images/prod-gold-binder.webp' }
    ];

    const posts = [
      { tag: 'DYEING GUIDE', t: 'Choosing the right thickener for reactive printing', d: 'Natural vs synthetic thickeners — what changes in colour yield, sharpness and wash-off.', img: '/images/blog-thickener.webp' },
      { tag: 'TECHNICAL ARTICLE', t: 'How sequestering agents protect your shade', d: 'Why water hardness matters in dyeing, and how to control it for repeatable results.', img: '/images/blog-sequestering.webp' },
      { tag: 'PRODUCT SELECTION', t: 'Cationic vs silicone softeners: a quick guide', d: 'Match the softener to fibre, hand-feel and colour requirements.', img: '/images/blog-softeners.webp' }
    ];

    const faqData = [
      { q: 'Do you export textile chemicals outside India?', a: 'Yes. Saku Gums Industries is a registered exporter (IEC 0815001444) and supplies textile printing chemicals and auxiliaries to customers in India and abroad.' },
      { q: 'Can I get a free sample before placing a bulk order?', a: 'Yes. We provide samples along with technical guidance so your team can evaluate the product on your own fabric and process.' },
      { q: 'What packaging options are available?', a: 'Products are supplied in drums, HDPE bags and customised packs, typically from 25 kg to 220 kg depending on the product.' },
      { q: 'Do you provide TDS, SDS and COA documents?', a: 'Yes. Technical data sheets, safety data sheets and batch-wise certificates of analysis are available on request with your order.' },
      { q: 'Are your products eco-friendly?', a: 'Our range is built around eco-friendly formulations — natural gum thickeners, APEO-free and formaldehyde-free products designed to reduce water, electricity and heat usage.' }
    ];
    const openFaq = st.faq;
    const faqs = faqData.map((f: any, i: number) => {
      const open = openFaq === i;
      return {
        q: f.q, a: f.a, open: open,
        sign: open ? '−' : '+',
        cardBg: open ? '#F5F9FF' : '#ffffff',
        border: open ? '#CFE0F7' : '#E3EBF5',
        iconBg: open ? '#0B6FD8' : '#EEF5FF',
        iconFg: open ? '#ffffff' : '#0B6FD8',
        toggle: () => { self.setState({ faq: open ? -1 : i }); }
      };
    });

    const isM = st.aboutTab === 'mission';
    const on = { bg: '#ffffff', fg: '#0B6FD8', sh: '0 6px 16px rgba(11,60,130,.12)' }, off = { bg: 'transparent', fg: '#51607A', sh: 'none' };
    const aboutVals = {
      aboutMission: isM, aboutVision: !isM,
      showMission: () => { self.setState({ aboutTab: 'mission' }); },
      showVision: () => { self.setState({ aboutTab: 'vision' }); },
      tabMBg: isM ? on.bg : off.bg, tabMFg: isM ? on.fg : off.fg, tabMSh: isM ? on.sh : off.sh,
      tabVBg: isM ? off.bg : on.bg, tabVFg: isM ? off.fg : on.fg, tabVSh: isM ? off.sh : on.sh,
      aboutText: isM ? 'To serve the textile printing industry with eco-friendly essentials at affordable rates — using less water, electricity and heat, and sharing the benefit with our customers.' : 'To lead textile-printing product manufacturing in India and abroad, while protecting nature by making only eco-friendly products.'
    };
    return Object.assign(aboutVals, {
      menuOpen: !!st.menu,
      toggleMenu: () => { self.setState({ menu: !self.state.menu }); },
      closeMenu: () => { self.setState({ menu: false }); },
      slides: slides,
      slide: slideData[cur],
      hero: heroThemes[st.wheel],
      heroDots: heroThemes.map((h, i) => ({
        label: 'Show ' + cats[i].name,
        w: i === st.wheel ? '40px' : '16px',
        bg: i === st.wheel ? h.ac : '#C9D8EC',
        go: () => { self.setState({ wheel: i }); startWheelTimer(); }
      })),
      cats: cats, marq: marq, marq2: marq2, wheel: wheel, wheelName: cats[st.wheel].name, wheelOrbitTop: '50px', wheelInnerTop: '170px', wheelLabelLeft: '120px', wheelLabelTop: '570px', usps: usps, qsteps: qsteps, qFill: qFill, qTipOp: qp > 0.01 && qp < 0.999 ? 1 : 0, apps: apps,
      featured: featured, posts: posts, faqs: faqs
    });
}
