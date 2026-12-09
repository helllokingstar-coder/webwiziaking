import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  Mail, 
  MapPin, 
  Sparkles, 
  Send, 
  ShieldCheck, 
  Clock, 
  Layout, 
  ShoppingBag, 
  Layers, 
  Search, 
  MessageSquare, 
  AlertCircle,
  Check,
  Building2,
  Calendar,
  DollarSign
} from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SeoHead } from '../components/SeoHead';
import { siteConfig } from '../data/siteConfig';

interface QuotePageProps {
  onNavigate: (path: string) => void;
  defaultService?: string;
}

const serviceOptions = [
  {
    id: 'web-designing',
    name: 'Web Designing',
    icon: Layout,
    description: 'Custom business websites, corporate portals & landing pages',
  },
  {
    id: 'e-commerce-website',
    name: 'E-Commerce Website',
    icon: ShoppingBag,
    description: 'WooCommerce, Shopify stores with local payment gateways',
  },
  {
    id: 'wordpress-website-design',
    name: 'WordPress Website Design',
    icon: Layers,
    description: 'Custom themes, fast load times, easy client CMS control',
  },
  {
    id: 'seo-services',
    name: 'SEO Services',
    icon: Search,
    description: 'Local Lahore SEO, technical audits & Google top rankings',
  }
];

const budgetRanges = [
  'PKR 30,000 - 50,000',
  'PKR 50,000 - 100,000',
  'PKR 100,000 - 200,000',
  'PKR 200,000+'
];

const pageCounts = [
  '1 - 5 Pages (Starter / Landing Page)',
  '6 - 12 Pages (Standard Business)',
  '13 - 25 Pages (Extensive / Corporate)',
  '25+ Pages / Multi-product E-Commerce'
];

const timelineOptions = [
  'Urgent (Within 1 - 2 weeks)',
  'Standard (Within 3 - 4 weeks)',
  'Flexible (1 - 2 months)'
];

const commonFeatures = [
  'Mobile-First Responsive Design',
  'JazzCash / EasyPaisa / Bank Gateways',
  'WhatsApp Chat Integration',
  'Search Engine Optimization (SEO Ready)',
  'Contact / Inquiry Forms',
  'Admin Content Management (CMS)',
  'Lightning Fast Speed & Security Setup'
];

export const QuotePage: React.FC<QuotePageProps> = ({ onNavigate, defaultService }) => {
  // Read service from URL query params or prop
  const [selectedService, setSelectedService] = useState<string>(defaultService || 'Web Designing');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [budget, setBudget] = useState('PKR 50,000 - 100,000');
  const [pages, setPages] = useState('6 - 12 Pages (Standard Business)');
  const [timeline, setTimeline] = useState('Standard (Within 3 - 4 weeks)');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'Mobile-First Responsive Design',
    'WhatsApp Chat Integration',
    'Search Engine Optimization (SEO Ready)',
    'Contact / Inquiry Forms'
  ]);
  const [projectDetails, setProjectDetails] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState('');

  // Extract service from query string if available
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const sParam = params.get('service');
      if (sParam) {
        setSelectedService(sParam);
      }
    }
  }, []);

  const toggleFeature = (feat: string) => {
    setSelectedFeatures(prev => 
      prev.includes(feat) ? prev.filter(f => f !== feat) : [...prev, feat]
    );
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = 'Please enter your full name';
    if (!email.trim()) {
      newErrors.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!phone.trim()) {
      newErrors.phone = 'Please enter your WhatsApp or phone number';
    }
    if (!projectDetails.trim()) {
      newErrors.projectDetails = 'Please briefly describe your project goals or requirements';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const generatedRef = `WBZ-${Math.floor(100000 + Math.random() * 900000)}`;
    setReferenceId(generatedRef);

    try {
      const response = await fetch('https://formspree.io/f/mljealja', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          referenceId: generatedRef,
          name: fullName,
          email,
          phone,
          company: companyName || 'Not specified',
          currentWebsite: websiteUrl || 'None / New Website',
          serviceType: selectedService,
          budgetRange: budget,
          pagesCount: pages,
          timeline,
          desiredFeatures: selectedFeatures.join(', '),
          projectDetails,
          _subject: `[Quote Request ${generatedRef}] ${fullName} - ${selectedService} (Webwizia)`,
        }),
      });

      if (response.ok) {
        setIsSuccess(true);
        window.scrollTo({ top: 150, behavior: 'smooth' });
      } else {
        const data = await response.json().catch(() => null);
        if (data && data.errors && data.errors.length > 0) {
          setSubmitError(data.errors.map((item: { message: string }) => item.message).join(', '));
        } else {
          setSubmitError('Failed to send quote request. Please try again or reach us directly via WhatsApp.');
        }
      }
    } catch (err) {
      console.error('Quote submission error:', err);
      setSubmitError('Network error. Please check your internet connection or contact our team directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setSubmitError(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setCompanyName('');
    setWebsiteUrl('');
    setProjectDetails('');
  };

  return (
    <>
      <SeoHead
        title="Get a Free Website & SEO Quote | Webwizia Lahore"
        description="Request a transparent, no-obligation project quote for Web Design, WordPress Development, E-Commerce, and SEO services in Lahore. Fast response within 2 hours."
        keywords={[
          'Get a Free Quote Web Design Lahore',
          'Website Development Cost Lahore',
          'WordPress Website Price Quote Lahore',
          'SEO Services Quote Pakistan',
          'Webwizia Project Quote',
          'Hire Web Designer Lahore'
        ]}
        canonicalPath="/quote"
      />

      {/* Top Banner (Midnight Navy & Cyan Grid) */}
      <section className="bg-gradient-to-r from-[#031b4e] via-[#046BD2] to-[#15ace6] text-white py-16 sm:py-20 relative overflow-hidden text-left">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff14_1px,transparent_1px),linear-gradient(to_bottom,#ffffff14_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <Breadcrumb
            items={[
              { label: 'Get a Free Quote' }
            ]}
            onNavigate={onNavigate}
            lightMode={true}
          />
          
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/15 text-sky-100 text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-sky-200" />
            <span>100% Free • No-Obligation Proposal</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Get a Free Project Quote
          </h1>
          <p className="text-sky-100 text-sm sm:text-base lg:text-lg max-w-3xl leading-relaxed">
            Tell us about your business goals and website requirements. Receive a comprehensive technical scope, realistic timeline, and transparent pricing proposal within 2 business hours.
          </p>
        </div>
      </section>

      {/* Main Form Content Section */}
      <section className="py-12 sm:py-16 bg-[#f2f9fd]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
            {/* Left Column (8 cols): Interactive Quote Form */}
            <div className="lg:col-span-8">
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-sky-100 shadow-xl text-left">
                
                {isSuccess ? (
                  /* Success State View */
                  <div className="text-center py-10 space-y-6 animate-in fade-in zoom-in-95 duration-300">
                    <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-200 shadow-lg shadow-emerald-500/10">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-bold uppercase tracking-widest text-[#046BD2]">
                        Quote Request Received
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-black text-[#031b4e]">
                        Thank You, {fullName || 'Valued Client'}!
                      </h2>
                      <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
                        Your custom quote request for <span className="font-bold text-[#046BD2]">{selectedService}</span> has been logged with reference number <span className="font-mono font-bold text-slate-800 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-100">{referenceId}</span>.
                      </p>
                    </div>

                    <div className="bg-[#f2f9fd] border border-sky-100 rounded-2xl p-6 max-w-md mx-auto space-y-3 text-left">
                      <div className="flex items-center space-x-2 text-[#031b4e] font-bold text-sm">
                        <Clock className="w-4 h-4 text-[#046BD2]" />
                        <span>Expected Turnaround: Under 2 Hours</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Our lead technical consultant will review your specifications, prepare a tailored proposal, and contact you at <span className="font-semibold text-slate-800">{email}</span> and WhatsApp <span className="font-semibold text-slate-800">{phone}</span>.
                      </p>
                    </div>

                    <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                      <a
                        href={`https://wa.me/923036346909?text=Hello%20Webwizia%2C%20I%20just%20submitted%20a%20Quote%20Request%20(${referenceId})%20for%20${encodeURIComponent(selectedService)}.%20Please%20connect%20with%20me.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md inline-flex items-center space-x-2 transition-all"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Chat Instantly on WhatsApp</span>
                      </a>
                      
                      <button
                        onClick={handleReset}
                        className="px-6 py-3.5 bg-sky-50 hover:bg-sky-100 text-[#046BD2] font-bold rounded-xl text-xs uppercase tracking-wider border border-sky-200 transition-all"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Form Input View */
                  <form onSubmit={handleSubmit} className="space-y-10">
                    
                    {/* Header Eyebrow */}
                    <div className="border-b border-slate-100 pb-6">
                      <div className="flex items-center space-x-2 text-[#046BD2] text-xs font-bold uppercase tracking-wider mb-1">
                        <Sparkles className="w-4 h-4" />
                        <span>Tailored Project Pricing</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-black text-[#031b4e] tracking-tight">
                        Tell Us What You Need
                      </h2>
                      <p className="text-slate-600 text-sm mt-1">
                        Fill out the details below to receive an accurate, transparent cost estimate for your business.
                      </p>
                    </div>

                    {submitError && (
                      <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start space-x-3">
                        <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    {/* Step 1: Service Selection */}
                    <div className="space-y-4">
                      <label className="block text-sm font-bold text-[#031b4e] uppercase tracking-wide">
                        1. Select Primary Service *
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {serviceOptions.map((srv) => {
                          const IconComp = srv.icon;
                          const isSelected = selectedService === srv.name;
                          return (
                            <div
                              key={srv.id}
                              onClick={() => setSelectedService(srv.name)}
                              className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start space-x-3.5 ${
                                isSelected
                                  ? 'border-[#046BD2] bg-sky-50/70 shadow-sm'
                                  : 'border-slate-200 hover:border-sky-300 hover:bg-slate-50/50'
                              }`}
                            >
                              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                isSelected ? 'bg-[#046BD2] text-white' : 'bg-sky-50 text-[#046BD2]'
                              }`}>
                                <IconComp className="w-5 h-5" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between">
                                  <span className={`text-sm font-bold ${isSelected ? 'text-[#046BD2]' : 'text-[#031b4e]'}`}>
                                    {srv.name}
                                  </span>
                                  {isSelected && (
                                    <Check className="w-4 h-4 text-[#046BD2] shrink-0" />
                                  )}
                                </div>
                                <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                                  {srv.description}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 2: Project Specifications */}
                    <div className="space-y-6 pt-4 border-t border-slate-100">
                      <label className="block text-sm font-bold text-[#031b4e] uppercase tracking-wide">
                        2. Scope & Budget Details
                      </label>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Approximate Pages */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center space-x-1.5">
                            <Layers className="w-3.5 h-3.5 text-[#046BD2]" />
                            <span>Estimated Page Count</span>
                          </label>
                          <select
                            value={pages}
                            onChange={(e) => setPages(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl text-slate-800 font-medium focus:ring-2 focus:ring-[#046BD2] focus:border-transparent outline-none transition-all"
                          >
                            {pageCounts.map((pc) => (
                              <option key={pc} value={pc}>{pc}</option>
                            ))}
                          </select>
                        </div>

                        {/* Budget Range */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center space-x-1.5">
                            <DollarSign className="w-3.5 h-3.5 text-[#046BD2]" />
                            <span>Estimated Budget Range</span>
                          </label>
                          <select
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl text-slate-800 font-medium focus:ring-2 focus:ring-[#046BD2] focus:border-transparent outline-none transition-all"
                          >
                            {budgetRanges.map((br) => (
                              <option key={br} value={br}>{br}</option>
                            ))}
                          </select>
                        </div>

                        {/* Desired Timeline */}
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center space-x-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#046BD2]" />
                            <span>Desired Delivery Timeline</span>
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            {timelineOptions.map((opt) => (
                              <button
                                type="button"
                                key={opt}
                                onClick={() => setTimeline(opt)}
                                className={`px-3 py-2 text-xs font-semibold rounded-xl border text-center transition-all ${
                                  timeline === opt
                                    ? 'bg-[#046BD2] text-white border-[#046BD2] shadow-xs'
                                    : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Required Features Checklist */}
                      <div className="space-y-2.5 pt-2">
                        <span className="block text-xs font-semibold text-slate-700">
                          Required Features / Add-ons (Select all that apply)
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {commonFeatures.map((feat) => {
                            const isChecked = selectedFeatures.includes(feat);
                            return (
                              <div
                                key={feat}
                                onClick={() => toggleFeature(feat)}
                                className={`px-3 py-2 rounded-xl border text-xs font-medium flex items-center space-x-2.5 cursor-pointer transition-all ${
                                  isChecked
                                    ? 'bg-sky-50 text-[#046BD2] border-sky-300 font-semibold'
                                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                                }`}
                              >
                                <div className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                                  isChecked ? 'bg-[#046BD2] border-[#046BD2] text-white' : 'border-slate-300 bg-white'
                                }`}>
                                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                                </div>
                                <span>{feat}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Step 3: Contact & Business Information */}
                    <div className="space-y-5 pt-4 border-t border-slate-100">
                      <label className="block text-sm font-bold text-[#031b4e] uppercase tracking-wide">
                        3. Your Contact Details
                      </label>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Full Name */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Your Full Name *
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Ali Hassan"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border rounded-xl text-slate-800 focus:ring-2 focus:ring-[#046BD2] focus:border-transparent outline-none transition-all ${
                              errors.fullName ? 'border-red-400 bg-red-50/30' : 'border-slate-200'
                            }`}
                          />
                          {errors.fullName && (
                            <span className="text-[11px] text-red-600 mt-1 block">{errors.fullName}</span>
                          )}
                        </div>

                        {/* Email Address */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            placeholder="e.g. ali@company.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border rounded-xl text-slate-800 focus:ring-2 focus:ring-[#046BD2] focus:border-transparent outline-none transition-all ${
                              errors.email ? 'border-red-400 bg-red-50/30' : 'border-slate-200'
                            }`}
                          />
                          {errors.email && (
                            <span className="text-[11px] text-red-600 mt-1 block">{errors.email}</span>
                          )}
                        </div>

                        {/* Phone / WhatsApp */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Phone / WhatsApp Number *
                          </label>
                          <input
                            type="tel"
                            placeholder="e.g. +92 300 1234567"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border rounded-xl text-slate-800 focus:ring-2 focus:ring-[#046BD2] focus:border-transparent outline-none transition-all ${
                              errors.phone ? 'border-red-400 bg-red-50/30' : 'border-slate-200'
                            }`}
                          />
                          {errors.phone && (
                            <span className="text-[11px] text-red-600 mt-1 block">{errors.phone}</span>
                          )}
                        </div>

                        {/* Company Name */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Business / Company Name (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Hassan Logistics"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-[#046BD2] focus:border-transparent outline-none transition-all"
                          />
                        </div>

                        {/* Current Website URL */}
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Existing Website URL (If requesting a redesign or SEO audit)
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. https://www.mywebsite.com"
                            value={websiteUrl}
                            onChange={(e) => setWebsiteUrl(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-[#046BD2] focus:border-transparent outline-none transition-all"
                          />
                        </div>

                        {/* Project Details */}
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Project Summary / Specific Requirements *
                          </label>
                          <textarea
                            rows={4}
                            placeholder="Describe your project, target audience, preferred design inspirations, or any special functionality you require..."
                            value={projectDetails}
                            onChange={(e) => setProjectDetails(e.target.value)}
                            className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border rounded-xl text-slate-800 focus:ring-2 focus:ring-[#046BD2] focus:border-transparent outline-none transition-all resize-y ${
                              errors.projectDetails ? 'border-red-400 bg-red-50/30' : 'border-slate-200'
                            }`}
                          />
                          {errors.projectDetails && (
                            <span className="text-[11px] text-red-600 mt-1 block">{errors.projectDetails}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Submit Button & Trust Note */}
                    <div className="pt-4 space-y-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 bg-gradient-to-r from-[#046BD2] via-[#0353a4] to-[#15ace6] hover:from-[#0353a4] hover:to-[#0d99d1] text-white font-extrabold text-sm uppercase tracking-wider rounded-2xl shadow-xl shadow-sky-500/25 transition-all flex items-center justify-center space-x-2 disabled:opacity-60 active:scale-[0.99]"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>PROCESSING PROPOSAL REQUEST...</span>
                          </>
                        ) : (
                          <>
                            <span>SUBMIT & GET A FREE QUOTE</span>
                            <ArrowRight className="w-4 h-4 ml-1" />
                          </>
                        )}
                      </button>

                      <div className="flex items-center justify-center space-x-2 text-slate-500 text-xs text-center">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Strict privacy guaranteed. We never sell or share your business data.</span>
                      </div>
                    </div>

                  </form>
                )}

              </div>
            </div>

            {/* Right Column (4 cols): Sticky Sidebar */}
            <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24 text-left">
              
              {/* Card 1: What Happens Next? */}
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-sky-100 shadow-sm space-y-5">
                <div className="flex items-center space-x-2 pb-3 border-b border-slate-100">
                  <Sparkles className="w-4 h-4 text-[#046BD2]" />
                  <h3 className="text-base font-black text-[#031b4e] uppercase tracking-wide">
                    What Happens Next?
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-7 h-7 rounded-lg bg-sky-50 text-[#046BD2] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#031b4e]">
                        Requirement Analysis
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                        Our lead web architect analyzes your scope, competitors, and technical needs within 2 business hours.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-7 h-7 rounded-lg bg-sky-50 text-[#046BD2] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#031b4e]">
                        Transparent Proposal
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                        You receive an itemized proposal with clear deliverables, timeline milestones, and honest pricing.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-7 h-7 rounded-lg bg-sky-50 text-[#046BD2] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#031b4e]">
                        Free Strategy Session
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                        Schedule a 20-minute Zoom call or visit our Lahore office to finalize details before kick-off.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Why Choose Webwizia */}
              <div className="bg-[#f2f9fd] rounded-3xl p-6 sm:p-7 border border-sky-100 space-y-4">
                <h3 className="text-base font-black text-[#031b4e] tracking-tight">
                  Why Webwizia?
                </h3>
                <div className="space-y-3">
                  {[
                    '100+ projects completed across Pakistan & overseas',
                    'Zero bloated themes — clean, hand-crafted code',
                    'Direct access to senior developers & SEO experts',
                    'Sub-2-second website load speed guarantee',
                    'Physical verified office in Hall Road, Lahore'
                  ].map((benefit, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#046BD2] shrink-0 mt-0.5" />
                      <span className="text-xs font-semibold text-[#031b4e]">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 3: Direct Contact Box */}
              <div className="bg-[#031b4e] text-white rounded-3xl p-6 sm:p-7 shadow-xl space-y-4 relative overflow-hidden">
                <span className="text-[#15ace6] text-[11px] font-black tracking-widest uppercase block">
                  NEED IMMEDIATE ASSISTANCE?
                </span>
                <h3 className="text-lg font-black leading-tight text-white">
                  Speak Directly With Our Project Lead
                </h3>
                <p className="text-sky-100/80 text-xs leading-relaxed">
                  Have an urgent deadline or specific technical RFP? Call or WhatsApp us right now.
                </p>

                <div className="pt-2 space-y-2.5 text-xs text-sky-100">
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-[#15ace6]" />
                    <a href={`tel:${siteConfig.phoneRaw}`} className="hover:text-white font-semibold">
                      {siteConfig.phoneFormatted}
                    </a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-[#15ace6]" />
                    <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                      {siteConfig.email}
                    </a>
                  </div>
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-4 h-4 text-[#15ace6] shrink-0 mt-0.5" />
                    <span>Office # 5, Brother Plaza, Hall Road, Lahore</span>
                  </div>
                </div>

                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#25D366] hover:bg-[#1ebd5a] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all text-center block mt-4"
                >
                  CHAT ON WHATSAPP
                </a>
              </div>

            </aside>
          </div>

        </div>
      </section>
    </>
  );
};
