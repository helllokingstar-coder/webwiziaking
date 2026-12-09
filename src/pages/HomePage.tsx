import React, { useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Check,
  Sparkles, 
  Star, 
  TrendingUp, 
  Layout, 
  Code, 
  ShoppingBag, 
  ShieldCheck, 
  Layers, 
  Search, 
  Target, 
  Smartphone, 
  Headphones, 
  Zap, 
  ExternalLink,
  ChevronRight,
  BarChart3,
  Globe2,
  Users,
  Award,
  Play
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { servicesData } from '../data/servicesData';
import { portfolioData } from '../data/portfolioData';
import { testimonialsData } from '../data/testimonialsData';
import { blogPosts } from '../data/blogData';
import { SeoHead } from '../components/SeoHead';
import { SeoReadySection } from '../components/SeoReadySection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { PortfolioItem } from '../types';
import heroSectionImg from '../assets/images/Hero Section image.png';
import heroBannerImg from '../assets/images/hero_banner.jpg';
import heroBgImg from '../assets/images/Hero BG.png';
import aboutWomanDeskImg from '../assets/images/Home page About us Section image.jpg';
import aboutDirectorImg from '../assets/images/about_director_avatar_1787866909107.jpg';
import serviceWebDesignImg from '../assets/images/service_web_design.jpg';
import serviceEcommerceImg from '../assets/images/service_ecommerce.jpg';
import serviceWordpressImg from '../assets/images/service_wordpress.jpg';
import serviceSeoImg from '../assets/images/service_seo.jpg';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenQuote: (service?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenQuote }) => {
  const [selectedPortfolioCategory, setSelectedPortfolioCategory] = useState<string>('All');
  const [activePortfolioModal, setActivePortfolioModal] = useState<PortfolioItem | null>(null);

  const filteredPortfolio = selectedPortfolioCategory === 'All'
    ? portfolioData
    : portfolioData.filter(item => item.category === selectedPortfolioCategory);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case '01':
        return <Layout className="w-8 h-8 transition-colors" />;
      case '02':
        return <ShoppingBag className="w-8 h-8 transition-colors" />;
      case '03':
        return <Globe2 className="w-8 h-8 transition-colors" />;
      case '04':
        return <Search className="w-8 h-8 transition-colors" />;
      default:
        return <Sparkles className="w-8 h-8 transition-colors" />;
    }
  };

  const getServiceImage = (slug: string, number?: string) => {
    if (slug === 'web-designing' || number === '01') return serviceWebDesignImg;
    if (slug === 'e-commerce-website' || number === '02') return serviceEcommerceImg;
    if (slug === 'wordpress-website-design' || number === '03') return serviceWordpressImg;
    if (slug === 'seo-services' || number === '04') return serviceSeoImg;
    return serviceWebDesignImg;
  };

  const getFeatureIcon = (icon: string) => {
    switch (icon) {
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-blue-600" />;
      case 'Target':
        return <Target className="w-6 h-6 text-blue-600" />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-blue-600" />;
      case 'Headphones':
        return <Headphones className="w-6 h-6 text-blue-600" />;
      default:
        return <Zap className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <>
      <SeoHead
        title="Web Design & SEO Agency in Lahore | Webwizia"
        description="Webwizia is a leading web design company and digital marketing agency in Lahore. We deliver custom website development, WordPress design, e-commerce stores, and SEO services."
        keywords={[
          'Web Design Agency in Lahore',
          'Web Design Company in Lahore',
          'Website Design Lahore',
          'Digital Marketing Agency in Lahore',
          'SEO Services in Lahore',
          'SEO Agency in Lahore',
          'Professional Web Design Lahore',
          'Website Development Lahore',
          'WordPress Website Design Lahore',
          'E-Commerce Website Development Lahore',
          'Local SEO Services Lahore',
          'Responsive Website Design',
          'Professional Website Development',
          'Web Development Company Lahore',
          'Online Marketing Services Lahore',
          'Business Website Design',
          'Custom Website Design Lahore',
          'Affordable Web Design Lahore',
          'Webwizia',
          'Webwizia Lahore',
          'Webwizia Web Design',
          'Webwizia SEO Services'
        ]}
        canonicalPath="/"
      />

      {/* ========================================================
          HERO SECTION (MATCHING REFERENCE TEMPLATE DESIGN)
          ======================================================== */}
      <section className="relative pt-10 sm:pt-14 lg:pt-16 pb-0 overflow-hidden bg-gradient-to-b from-[#f8f9fe] via-[#f1f3fd] to-[#f9f7ff]">
        {/* Ambient Hero BG Image uploaded by user */}
        {heroBgImg && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            <img
              src={heroBgImg}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-top opacity-30 mix-blend-multiply select-none"
              referrerPolicy="no-referrer"
            />
          </div>
        )}

        {/* Floating Geometric Decorative Elements (Matching Template) */}
        <div className="absolute top-10 left-8 sm:left-16 w-8 h-8 sm:w-10 sm:h-10 border-2 sm:border-[2.5px] border-blue-400/40 rounded-[3px] rotate-12 pointer-events-none" />
        <div className="absolute top-44 left-6 sm:left-24 w-4 h-4 rounded-full bg-orange-300/60 pointer-events-none" />
        <div className="absolute top-80 left-8 sm:left-14 w-3.5 h-3.5 bg-cyan-300/60 rotate-45 pointer-events-none" />
        
        {/* Dot matrix accents */}
        <div className="absolute top-12 right-1/4 w-32 h-32 opacity-25 pointer-events-none bg-[radial-gradient(#4338ca_1.5px,transparent_1.5px)] [background-size:12px_12px]" />
        <div className="absolute top-72 right-12 sm:right-24 w-32 h-32 opacity-25 pointer-events-none bg-[radial-gradient(#4338ca_1.5px,transparent_1.5px)] [background-size:12px_12px]" />

        {/* Far-right pastel ring & sparkle */}
        <div className="absolute top-44 right-6 sm:right-10 w-14 h-14 sm:w-18 sm:h-18 rounded-full border-2 border-purple-300/50 pointer-events-none" />
        <div className="absolute bottom-56 right-36 w-3 h-3 bg-amber-300/70 rotate-45 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Hero Content (Heading, Paragraph, Buttons) */}
            <div className="lg:col-span-7 xl:col-span-7 space-y-6 text-center lg:text-left order-1">
              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.65rem] xl:text-[3.15rem] font-black tracking-tight text-[#031b4e] leading-[1.14]">
                Professional <br className="hidden sm:inline" />
                <span className="text-[#15ace6]">Web Design</span> Company <br className="hidden sm:inline" />
                in Pakistan
              </h1>

              {/* Supporting Description */}
              <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Webwizia is a leading web design company in Pakistan providing professional website development, custom WordPress website design, e-commerce solutions, and results-driven SEO services to help businesses attract qualified inquiries and scale digital revenue.
              </p>

              {/* Action Buttons (Matching Template) */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-5 sm:gap-7">
                <button
                  id="hero-get-quote-btn"
                  onClick={() => onNavigate('/quote')}
                  className="px-8 sm:px-9 py-3.5 sm:py-4 bg-gradient-to-r from-[#046BD2] to-[#15ace6] hover:from-[#0353a4] hover:to-[#0d99d1] active:scale-95 text-white font-extrabold text-xs sm:text-sm tracking-wider uppercase rounded-full shadow-xl shadow-sky-500/25 hover:shadow-sky-500/35 transition-all duration-200"
                >
                  GET A FREE QUOTE
                </button>

                <button
                  id="hero-how-we-work-btn"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex items-center space-x-3 group cursor-pointer text-left transition-all duration-200"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-[#15ace6] group-hover:bg-[#15ace6] group-hover:text-white flex items-center justify-center text-[#15ace6] transition-all duration-200 shadow-sm">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </div>
                  <span className="font-extrabold text-xs sm:text-sm text-[#031b4e] group-hover:text-[#046BD2] tracking-wider uppercase transition-colors">
                    HOW WE WORK !
                  </span>
                </button>
              </div>
            </div>

            {/* Right Column: Hero Cutout Model Image */}
            <div className="lg:col-span-5 xl:col-span-5 relative flex justify-center items-end order-2 pt-4 lg:pt-0 z-30">
              <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg flex justify-center items-end">
                <img
                  id="hero-businesswoman-image"
                  src={heroBannerImg}
                  alt="Webwizia Web Design and Digital Marketing Lahore Specialist Team"
                  className="relative z-30 w-full h-auto max-h-[460px] sm:max-h-[500px] lg:max-h-[540px] object-cover rounded-3xl border-4 border-white shadow-2xl shadow-[#031b4e]/25 select-none"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            BOTTOM DARK CURVED WAVE WITH 3 STATS (FROM TEMPLATE)
            ======================================================== */}
        <div className="relative w-full mt-6 lg:mt-4 z-20">
          {/* Organic Curved Wave Divider */}
          <svg
            className="w-full h-12 sm:h-16 lg:h-20 text-[#031b4e] block preserve-3d"
            viewBox="0 0 1440 90"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0,60 C320,95 640,15 1060,45 C1240,58 1360,54 1440,50 L1440,90 L0,90 Z"
              fill="currentColor"
            />
          </svg>

          {/* Deep Navy/Purple Stats Bar */}
          <div className="bg-[#031b4e] pt-1 pb-10 sm:pb-12 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* 3 Metrics on Dark Surface (Aligned under Hero text on large screens) */}
                <div className="lg:col-span-7 flex flex-wrap items-center justify-center lg:justify-start gap-8 sm:gap-14">
                  <div className="text-center lg:text-left">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#15ace6] tracking-tight">
                      49k+
                    </div>
                    <div className="text-sky-200/90 text-[10px] sm:text-xs font-bold tracking-widest uppercase mt-1">
                      PROJECT DONE
                    </div>
                  </div>

                  <div className="text-center lg:text-left">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#15ace6] tracking-tight">
                      38k+
                    </div>
                    <div className="text-sky-200/90 text-[10px] sm:text-xs font-bold tracking-widest uppercase mt-1">
                      HAPPY CLIENTS
                    </div>
                  </div>

                  <div className="text-center lg:text-left">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#15ace6] tracking-tight">
                      4.7
                    </div>
                    <div className="text-sky-200/90 text-[10px] sm:text-xs font-bold tracking-widest uppercase mt-1">
                      CLIENT RATING
                    </div>
                  </div>
                </div>

                {/* Spacer on right for image column */}
                <div className="hidden lg:block lg:col-span-5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          ABOUT US SECTION (EXACT TEMPLATE MATCH)
          ======================================================== */}
      <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-5 text-left">
              {/* Subheading Badge matching other subheadings */}
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-[#046BD2] text-xs font-black uppercase tracking-wider shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 fill-current text-[#15ace6]" />
                <span>About Us</span>
              </div>

              {/* Main Heading matching template typography */}
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-[#031b4e] leading-[1.16] tracking-tight">
                Web Design & SEO <br className="hidden sm:inline" />
                Agency in <span className="text-[#15ace6]">Lahore</span>
              </h2>

              {/* Description Paragraphs */}
              <div className="space-y-4 text-slate-600 text-sm sm:text-[15px] leading-relaxed max-w-xl font-normal">
                <p>
                  Webwizia is a full-service web design agency in Lahore and digital marketing company specializing in website development Lahore, custom WordPress website design in Lahore, and local SEO services Lahore. We work closely with commercial enterprises, healthcare providers, retail stores, and emerging brands across Pakistan.
                </p>
                <p>
                  Our experienced team creates business website design tailored for high performance and conversions. From affordable web design Lahore solutions to sophisticated custom website design Lahore projects, we combine responsive website design with on-page SEO services in Lahore to turn search visitors into customers.
                </p>
              </div>

              {/* Thin gray divider line above feature checklist (matching template) */}
              <div className="border-t border-slate-200/70 pt-6 max-w-xl">
                {/* 4 Feature Items with Exact Template Colored Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-6">
                  {/* Left Col - Item 1: Dark Navy Circle */}
                  <div className="flex items-center space-x-3.5">
                    <div className="w-7 h-7 rounded-full bg-[#031b4e] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="text-sm sm:text-[15px] font-bold text-[#031b4e]">Custom Website Design</span>
                  </div>

                  {/* Right Col - Item 2: Cyan Circle */}
                  <div className="flex items-center space-x-3.5">
                    <div className="w-7 h-7 rounded-full bg-[#15ace6] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="text-sm sm:text-[15px] font-bold text-[#031b4e]">SEO-Friendly Websites</span>
                  </div>

                  {/* Left Col - Item 3: Royal Azure Circle */}
                  <div className="flex items-center space-x-3.5">
                    <div className="w-7 h-7 rounded-full bg-[#046BD2] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="text-sm sm:text-[15px] font-bold text-[#031b4e]">Responsive Web Design</span>
                  </div>

                  {/* Right Col - Item 4: Dark Navy Circle */}
                  <div className="flex items-center space-x-3.5">
                    <div className="w-7 h-7 rounded-full bg-[#031b4e] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="text-sm sm:text-[15px] font-bold text-[#031b4e]">Digital Marketing</span>
                  </div>
                </div>
              </div>

              {/* Bottom Row: Read More Button + Director Profile matching template */}
              <div className="pt-6 flex flex-wrap items-center gap-7 sm:gap-10">
                <button
                  id="about-read-more-btn"
                  onClick={() => onNavigate('/about')}
                  className="px-7 py-3.5 bg-gradient-to-r from-[#046BD2] to-[#15ace6] hover:from-[#0353a4] hover:to-[#0d99d1] active:scale-95 text-white font-extrabold text-xs sm:text-sm tracking-wider uppercase rounded-[14px] shadow-lg shadow-sky-500/25 transition-all"
                >
                  READ MORE
                </button>

                <div className="flex items-center space-x-3.5">
                  <img
                    src={aboutDirectorImg}
                    alt="Meggie Wilson"
                    className="w-12 h-12 rounded-full object-cover border-2 border-sky-100 shadow-sm"
                  />
                  <div>
                    <h4 className="text-base font-black text-[#031b4e] leading-tight">Meggie Wilson</h4>
                    <p className="text-[11px] font-bold text-slate-400 tracking-wider uppercase mt-0.5">CEO, HEAD DIRECTOR</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Column with Curved Frame & Floating Stats Badges */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end mt-12 lg:mt-0">
              <div className="relative w-full max-w-lg lg:max-w-xl">
                {/* Main Image Container with Asymmetric Rounded Corners (Matching template without border) */}
                <div className="relative z-10 rounded-tl-2xl rounded-tr-[70px] sm:rounded-tr-[100px] rounded-bl-2xl rounded-br-[50px] sm:rounded-br-[70px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] bg-slate-100">
                  <img
                    src={aboutWomanDeskImg}
                    alt="Webwizia digital marketing and web development specialist"
                    className="w-full h-auto object-cover aspect-[4/3] sm:aspect-[1.15/1]"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Floating Badge 1: 120% Engagement Pill (Matching template: capsule shape overlapping left) */}
                <div className="absolute top-10 sm:top-12 -left-4 sm:-left-10 lg:-left-14 z-20 bg-white/95 backdrop-blur-md pl-3 pr-6 sm:pl-3.5 sm:pr-7 py-2.5 sm:py-3 rounded-full shadow-[0_12px_32px_rgba(3,27,78,0.08)] border border-sky-100/90 flex items-center gap-3.5">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#15ace6] text-white flex items-center justify-center shrink-0 shadow-md shadow-sky-400/30">
                    <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-black text-[#031b4e] leading-none">120%</div>
                    <div className="text-[10px] sm:text-[11px] font-extrabold text-slate-400 tracking-wider uppercase mt-1">ENGAGEMENT</div>
                  </div>
                </div>

                {/* Floating Badge 2: Increase Sales Chart (Matching template: 2-line title + curve chart) */}
                <div className="absolute bottom-8 sm:bottom-10 -left-3 sm:-left-8 lg:-left-12 z-20 bg-white rounded-2xl shadow-[0_16px_40px_rgba(3,27,78,0.1)] border border-sky-100/90 p-4 sm:p-5 w-48 sm:w-56">
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-xs sm:text-sm font-bold text-[#031b4e] leading-tight">
                      Increase<br />Sales
                    </div>
                    <span className="text-[11px] sm:text-xs font-black text-[#10b981] bg-emerald-50 px-2 py-0.5 rounded-md">
                      +65,4%
                    </span>
                  </div>
                  {/* Smooth Green SVG Line Chart matching template */}
                  <svg viewBox="0 0 110 38" className="w-full h-11 overflow-visible">
                    <defs>
                      <linearGradient id="salesTrendGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,30 Q12,12 25,24 T55,14 T85,22 T108,6 L108,38 L0,38 Z"
                      fill="url(#salesTrendGrad)"
                    />
                    <path
                      d="M0,30 Q12,12 25,24 T55,14 T85,22 T108,6"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="108" cy="6" r="3" fill="#10b981" />
                  </svg>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      <section className="py-20 lg:py-28 bg-[#f2f9fd] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto space-y-3 mb-16">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white border border-sky-200 text-[#046BD2] text-xs font-bold uppercase tracking-wider">
              <span>Our Core Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#031b4e] tracking-tight">
              Services We Provide
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Professional web design Lahore, custom WordPress websites, e-commerce development, and search engine marketing for Pakistani businesses.
            </p>
          </div>

          {/* Exactly 4 Services in a 2-Column × 2-Row Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto text-left">
            {servicesData.slice(0, 4).map((service) => (
              <div
                key={service.id}
                id={`service-card-${service.slug}`}
                onClick={() => onNavigate(`/services/${service.slug}`)}
                className="group relative bg-white hover:bg-[#031b4e] rounded-2xl sm:rounded-3xl p-8 sm:p-10 shadow-md shadow-[#031b4e]/5 hover:shadow-2xl hover:shadow-[#046BD2]/25 border border-sky-100 hover:border-transparent transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between h-full"
              >
                <div>
                  {/* Top-left Service Image Badge (Fitted in circle) */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 aspect-square rounded-full overflow-hidden bg-white border-2 border-sky-100 group-hover:border-[#15ace6] flex items-center justify-center p-1 transition-all duration-300 shadow-sm group-hover:shadow-lg group-hover:shadow-[#15ace6]/20 mb-6 shrink-0">
                    <img
                      src={getServiceImage(service.slug, service.number)}
                      alt={service.title}
                      className="w-full h-full object-contain object-center rounded-full select-none transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-[#031b4e] group-hover:text-white transition-colors duration-300 mb-3">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 group-hover:text-sky-100 text-sm sm:text-base leading-relaxed mb-8 transition-colors duration-300 font-normal">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Bottom Action Button */}
                <div className="pt-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate(`/services/${service.slug}`);
                    }}
                    className="px-7 py-3 bg-[#046BD2] hover:bg-[#0353a4] group-hover:bg-[#15ace6] text-white group-hover:text-[#031b4e] font-bold text-xs sm:text-sm tracking-wider uppercase rounded-lg shadow-sm group-hover:shadow-md transition-all duration-300 inline-flex items-center space-x-2"
                  >
                    <span>Learn More</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <button
              id="view-all-services-btn"
              onClick={() => onNavigate('/services')}
              className="px-8 py-4 bg-[#031b4e] hover:bg-[#046BD2] text-white font-bold text-sm rounded-xl shadow-lg shadow-[#031b4e]/20 transition-all duration-200 inline-flex items-center space-x-2"
            >
              <span>VIEW ALL SERVICES</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================
          SEO-READY WEBSITES SECTION (Immediately after Services)
          ======================================================== */}
      <SeoReadySection onNavigate={onNavigate} />

      {/* ========================================================
          PORTFOLIO SECTION
          ======================================================== */}
      <section className="py-20 lg:py-28 bg-[#f2f9fd]/50 border-t border-sky-100/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto space-y-3 mb-12">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-[#046BD2] text-xs font-bold uppercase tracking-wider">
              <span>Our Work</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#031b4e] tracking-tight">
              Selected Recent Projects
            </h2>
            <p className="text-slate-600 text-base sm:text-lg font-normal">
              A showcase of custom website design Lahore, online stores, and SEO projects built for growing businesses by Webwizia Lahore.
            </p>
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {['All', 'Web Design', 'E-Commerce', 'SEO'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedPortfolioCategory(cat)}
                className={`px-5 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                  selectedPortfolioCategory === cat
                    ? 'bg-[#046BD2] text-white shadow-md shadow-sky-500/20'
                    : 'bg-white text-[#031b4e] hover:bg-sky-50 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {filteredPortfolio.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-sky-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="relative overflow-hidden aspect-[16/10] bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.altText}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#031b4e]/85 backdrop-blur-md text-white text-[11px] font-bold tracking-wider uppercase">
                      {item.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-xl text-xs font-black text-[#046BD2] shadow-sm">
                    {item.impactMetric} {item.impactLabel}
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-xl font-bold text-[#031b4e] group-hover:text-[#046BD2] transition-colors mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4 font-normal">
                      {item.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">
                      Client: {item.client}
                    </span>
                    <button
                      onClick={() => setActivePortfolioModal(item)}
                      className="text-xs font-bold text-[#046BD2] hover:text-[#15ace6] inline-flex items-center space-x-1"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          WHY CHOOSE US / OUR EDGE (After Services & Before Blog)
          ======================================================== */}
      <WhyChooseUsSection onNavigate={onNavigate} />

      {/* ========================================================
          TESTIMONIAL SECTION
          ======================================================== */}
      <section className="py-20 lg:py-28 bg-[#f2f9fd]/50 border-t border-sky-100/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto space-y-3 mb-16">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-[#046BD2] text-xs font-bold uppercase tracking-wider">
              <span>Client Feedback</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#031b4e] tracking-tight">
              What Our Clients Say
            </h2>
            <p className="text-slate-600 text-base sm:text-lg font-normal">
              Direct feedback from business founders who partner with Webwizia for professional web design Lahore, SEO services in Lahore, and digital marketing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {testimonialsData.map((item) => (
              <div
                key={item.id}
                className="bg-white p-7 rounded-3xl border border-sky-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed italic font-normal">
                    "{item.content}"
                  </p>
                </div>

                <div className="flex items-center space-x-3 pt-4 border-t border-slate-100">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-[#15ace6]"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-[#031b4e]">
                      {item.name}
                    </h4>
                    <span className="block text-xs text-slate-500">
                      {item.role}, {item.company}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          BLOG SECTION ON HOME PAGE
          ======================================================== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto space-y-3 mb-16">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-sky-50 text-[#046BD2] text-xs font-bold uppercase tracking-wider">
              <span>Articles & Advice</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#031b4e] tracking-tight">
              Latest Insights & Industry Guides
            </h2>
            <p className="text-slate-600 text-base sm:text-lg font-normal">
              Practical guides on website design, SEO rankings, and online marketing strategies for Pakistani businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {blogPosts.slice(0, 3).map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-sky-300 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={post.featuredImage}
                      alt={post.altText}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-[#046BD2] text-white text-xs font-bold uppercase tracking-wider">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex items-center space-x-3 text-xs text-slate-400 mb-3">
                      <span>{post.publishedDate}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="text-xl font-bold text-[#031b4e] group-hover:text-[#046BD2] transition-colors line-clamp-2 mb-3">
                      {post.title}
                    </h3>

                    <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed font-normal">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 sm:p-7 pt-0">
                  <button
                    onClick={() => onNavigate(`/blog/${post.slug}`)}
                    className="w-full py-2.5 px-4 bg-slate-50 hover:bg-[#046BD2] text-slate-700 hover:text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center space-x-2"
                  >
                    <span>READ MORE</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <button
              id="view-all-blog-posts-btn"
              onClick={() => onNavigate('/blog')}
              className="px-8 py-4 bg-[#031b4e] hover:bg-[#046BD2] text-white font-bold text-sm rounded-xl shadow-lg shadow-[#031b4e]/20 transition-all inline-flex items-center space-x-2"
            >
              <span>VIEW ALL BLOG POSTS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>


      {/* Portfolio Item Detail Modal */}
      {activePortfolioModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-100">
            <div className="relative aspect-video">
              <img
                src={activePortfolioModal.image}
                alt={activePortfolioModal.altText}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActivePortfolioModal(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-slate-900"
              >
                ✕
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#046BD2] bg-sky-50 px-3 py-1 rounded-full">
                  {activePortfolioModal.category}
                </span>
                <span className="text-xs text-slate-500 font-semibold">
                  Location: {activePortfolioModal.location}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-[#031b4e]">
                {activePortfolioModal.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed font-normal">
                {activePortfolioModal.fullDescription}
              </p>
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">
                  Key Deliverables
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activePortfolioModal.deliverables.map((del, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-100 text-[#031b4e] text-xs font-semibold rounded-lg">
                      {del}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="text-xs">
                  <span className="font-bold text-[#031b4e]">{activePortfolioModal.impactMetric}</span> <span className="text-slate-500">{activePortfolioModal.impactLabel}</span>
                </div>
                <button
                  onClick={() => {
                    setActivePortfolioModal(null);
                    onNavigate('/quote');
                  }}
                  className="px-5 py-2 bg-gradient-to-r from-[#046BD2] to-[#15ace6] text-white text-xs font-bold rounded-xl hover:from-[#0353a4] hover:to-[#0d99d1] transition-all"
                >
                  Get a Free Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
