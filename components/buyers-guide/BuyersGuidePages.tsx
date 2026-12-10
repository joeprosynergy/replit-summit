"use client";

const summitLogo = "/assets/summit-logo.png";
import { cloudinaryImages } from "@/lib/cloudinary";

type PageProps = {
  exportMode?: boolean;
};

const wrapClass = (exportMode?: boolean) =>
  `pdf-page w-full max-w-4xl bg-white overflow-hidden ${
    exportMode ? "shadow-none mb-0" : "rounded-[12px] border-[1.25px] border-navy shadow-md mb-10"
  }`;

// Image component that handles both web and PDF rendering properly
// PDF: Uses inline styles and natural sizing (html2canvas doesn't handle object-fit well)
// Web: Uses aspect ratio with object-contain to show full image without harsh cropping
const GuideImage = ({ 
  src, 
  alt, 
  exportMode 
}: { 
  src: string; 
  alt: string; 
  exportMode?: boolean;
}) => {
  if (exportMode) {
    // PDF mode: Use simple inline styles that html2canvas can handle
    // No object-fit, just let the image scale naturally within bounds
    return (
      <div 
        style={{ 
          width: '100%', 
          height: '120px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          backgroundColor: '#FAFBFD',
          border: '1px solid #D6E0EB',
          borderRadius: '8px',
          overflow: 'hidden'
        }}
      >
        <img
          crossOrigin="anonymous"
          src={src}
          alt={alt}
          style={{ 
            maxWidth: '100%', 
            maxHeight: '120px',
            width: 'auto',
            height: 'auto'
          }}
        />
      </div>
    );
  }
  
  // Web mode: Show full image with contain (no cropping)
  return (
    <div className="aspect-[16/10] bg-paper border border-rule rounded-[8px] shadow-sm overflow-hidden flex items-center justify-center">
      <img
        crossOrigin="anonymous"
        src={src}
        alt={alt}
        className="w-full h-full object-contain"
      />
    </div>
  );
};

export const CoverPage = ({ exportMode }: PageProps) => (
  <section className={wrapClass(exportMode)} aria-label="Summit Buyer's Guide Cover">
    <div
      className="min-h-[700px] md:min-h-[900px] p-8 md:p-16 flex flex-col justify-between text-white border-[10px] border-rust"
      style={{
        background: `linear-gradient(rgba(21, 49, 88, 0.88), rgba(14, 34, 64, 0.90)), url('${cloudinaryImages.heroShed}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="text-center flex-grow flex flex-col justify-start pt-8">
        <p className="text-xs uppercase tracking-[0.35em] font-heading font-bold text-[#F07B5B] mb-8">
          Built the Old Fashioned Way • Hand-Crafted in the USA
        </p>
        <div className="text-center mb-16">
          <img
            src={summitLogo}
            alt="Summit Portable Buildings Logo"
            className="max-h-32 md:max-h-40 w-auto mx-auto brightness-0 invert"
          />
        </div>
      </div>
      <div className="text-center">
        <div className="bg-rust h-2 w-28 mx-auto mb-8" />
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black uppercase leading-[0.9] text-white">
          STORAGE<br />BUILDING<br />
          <span className="text-[#F07B5B]">BUYER&apos;S</span>
          <br />GUIDE
        </h1>
        <p className="mt-6 text-lg md:text-xl font-semibold text-white/90 italic">
          Your 5-Step Roadmap to the Perfect Storage Solution
        </p>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-end border-t border-white/25 pt-8 mt-8 gap-4">
        <div>
          <p className="text-sm font-heading font-bold uppercase tracking-widest text-[#F07B5B]">The Summit Standard</p>
          <p className="text-lg text-white">Premium American Craftsmanship</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-white/75">summitbuildings.com</p>
        </div>
      </div>
    </div>
  </section>
);

export const Step1Page = ({ exportMode }: PageProps) => (
  <section className={wrapClass(exportMode)} aria-label="Buyer's Guide Step 1">
    <div className="p-8 md:p-12 flex flex-col min-h-[700px]">
      <header className="flex justify-between items-center border-b-2 border-navy pb-4 mb-10">
        <div className="flex items-center gap-4">
          <div className="font-heading font-black text-navy border-r-2 border-rust pr-3 text-lg tracking-wide">SUMMIT</div>
          <div className="font-heading font-bold text-rust text-sm tracking-wide">BUYER&apos;S GUIDE</div>
        </div>
        <div className="text-xs font-heading font-bold text-ink-muted uppercase tracking-widest">Step 1</div>
      </header>

      <div className="flex gap-5 mb-7">
        <div className="bg-rust text-white w-11 h-11 min-w-[44px] flex items-center justify-center rounded-full font-heading font-black text-lg">
          1
        </div>
        <div>
          <h3 className="text-navy text-xl font-heading font-black uppercase mb-2">Define Your Purpose &amp; Apply the &quot;Plus 25%&quot; Rule</h3>
          <p className="text-ink-muted leading-relaxed">
            Start by identifying the primary use: storage, workshop, home office, garage, cabin, or something unique. Summit offers fully customizable options—from utility sheds to lofted barns and tiny home shells.
          </p>
          <p className="text-ink-muted leading-relaxed mt-4">
            <strong className="text-navy">Proven Tip:</strong> Industry experts, including Summit craftsmen, recommend adding at least 25% to your initial size estimate. Most customers outgrow their building faster than expected.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-5">
        <GuideImage src={cloudinaryImages.loftedBarn1} alt="Spacious lofted barn shed" exportMode={exportMode} />
        <GuideImage src={cloudinaryImages.cabin1} alt="Custom cabin interior" exportMode={exportMode} />
        <GuideImage src={cloudinaryImages.utilityShed1} alt="Organized utility shed" exportMode={exportMode} />
      </div>

      <footer className="mt-auto border-t border-rule pt-5 text-center">
        <p className="font-heading font-bold text-navy">Free Delivery &amp; Setup within 50 Miles • Rent-to-Own Available</p>
      </footer>
    </div>
  </section>
);

export const Step2Page = ({ exportMode }: PageProps) => (
  <section className={wrapClass(exportMode)} aria-label="Buyer's Guide Step 2">
    <div className="p-8 md:p-12 flex flex-col min-h-[700px]">
      <header className="flex justify-between items-center border-b-2 border-navy pb-4 mb-10">
        <div className="flex items-center gap-4">
          <div className="font-heading font-black text-navy border-r-2 border-rust pr-3 text-lg tracking-wide">SUMMIT</div>
          <div className="font-heading font-bold text-rust text-sm tracking-wide">BUYER&apos;S GUIDE</div>
        </div>
        <div className="text-xs font-heading font-bold text-ink-muted uppercase tracking-widest">Step 2</div>
      </header>

      <div className="flex gap-5 mb-7">
        <div className="bg-rust text-white w-11 h-11 min-w-[44px] flex items-center justify-center rounded-full font-heading font-black text-lg">
          2
        </div>
        <div>
          <h3 className="text-navy text-xl font-heading font-black uppercase mb-2">Choose Premium Materials &amp; Aesthetics</h3>
          <p className="text-ink-muted leading-relaxed">
            Your building should boost property value and blend beautifully. Summit uses top-tier <strong className="text-navy">LP® SmartSide®</strong> engineered wood siding—treated to resist impact, fungal decay, and termites—for lasting durability.
          </p>
          <p className="text-ink-muted leading-relaxed mt-4">Customize colors, rooflines, doors, and windows to match your home perfectly.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-5">
        <GuideImage src={cloudinaryImages.cabinShed} alt="Elegant cabin style storage building" exportMode={exportMode} />
        <GuideImage src={cloudinaryImages.garage1} alt="Modern garage with roll-up door" exportMode={exportMode} />
        <GuideImage src={cloudinaryImages.sideLoftedBarn1} alt="Side lofted barn with premium siding" exportMode={exportMode} />
      </div>

      <footer className="mt-auto border-t border-rule pt-5 text-center">
        <p className="font-heading font-bold text-navy">Hand-Crafted Quality • Built to Last Decades</p>
      </footer>
    </div>
  </section>
);

export const Step3Page = ({ exportMode }: PageProps) => (
  <section className={wrapClass(exportMode)} aria-label="Buyer's Guide Step 3">
    <div className="p-8 md:p-12 flex flex-col min-h-[700px]">
      <header className="flex justify-between items-center border-b-2 border-navy pb-4 mb-10">
        <div className="flex items-center gap-4">
          <div className="font-heading font-black text-navy border-r-2 border-rust pr-3 text-lg tracking-wide">SUMMIT</div>
          <div className="font-heading font-bold text-rust text-sm tracking-wide">BUYER&apos;S GUIDE</div>
        </div>
        <div className="text-xs font-heading font-bold text-ink-muted uppercase tracking-widest">Step 3</div>
      </header>

      <div className="flex gap-5 mb-7">
        <div className="bg-rust text-white w-11 h-11 min-w-[44px] flex items-center justify-center rounded-full font-heading font-black text-lg">
          3
        </div>
        <div>
          <h3 className="text-navy text-xl font-heading font-black uppercase mb-2">Permits &amp; Site Preparation</h3>
          <p className="text-ink-muted leading-relaxed">
            <strong className="text-navy">Permits:</strong> Customer responsibility—check local zoning, HOAs, and obtain required permits.
          </p>
          <p className="text-ink-muted leading-relaxed mt-4">
            <strong className="text-navy">Site Requirements:</strong>
          </p>
          <ul className="list-disc pl-5 my-3 text-ink-muted text-sm leading-relaxed space-y-1">
            <li>Clear path: Minimum 2&apos; wider than building + 17&apos; high overhead clearance (wider for turns).</li>
            <li>Remove obstacles: stumps, limbs, low wires, fences, etc.</li>
            <li>Level site within 18&quot; slope; Summit levels up to 18&quot;.</li>
            <li>Recommended: Compacted gravel pad (4&quot;+ thick, 2&apos; wider/longer than building).</li>
            <li>For 40&apos;+ buildings: Laser-level concrete/rock/dirt pad required.</li>
          </ul>
          <p className="text-ink-muted leading-relaxed mt-4">
            <strong className="text-navy">Warranty Notes:</strong>
          </p>
          <ul className="list-disc pl-5 my-3 text-ink-muted text-sm leading-relaxed space-y-1">
            <li>Up to 36&apos;: Max 24&quot; block height (ground to runner) or warranty void.</li>
            <li>40&apos;+: Max 12&quot; block height or warranty void.</li>
            <li>Use new concrete blocks only—used blocks void warranty.</li>
            <li>Extra labor &gt;2 hours: $100/hr. Inadequate prep: $300 re-delivery fee.</li>
          </ul>
          <div className="mt-4 bg-paper border border-rule border-l-4 border-l-rust rounded-r-[6px] p-3 italic text-ink-muted text-sm">
            <strong className="text-navy">Summit Tip:</strong> Refer to our{" "}
            <a 
              href="/block-chart" 
              className="text-rust font-semibold hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Block Chart
            </a>{" "}
            for exact concrete block quantities based on building size and site slope.
          </div>
        </div>
      </div>

      <footer className="mt-auto border-t border-rule pt-5 text-center">
        <p className="font-heading font-bold text-navy">Proper Prep Ensures Full Warranty &amp; Smooth Delivery</p>
      </footer>
    </div>
  </section>
);

export const Step4Page = ({ exportMode }: PageProps) => (
  <section className={wrapClass(exportMode)} aria-label="Buyer's Guide Step 4">
    <div className="p-8 md:p-12 flex flex-col min-h-[700px]">
      <header className="flex justify-between items-center border-b-2 border-navy pb-4 mb-10">
        <div className="flex items-center gap-4">
          <div className="font-heading font-black text-navy border-r-2 border-rust pr-3 text-lg tracking-wide">SUMMIT</div>
          <div className="font-heading font-bold text-rust text-sm tracking-wide">BUYER&apos;S GUIDE</div>
        </div>
        <div className="text-xs font-heading font-bold text-ink-muted uppercase tracking-widest">Step 4</div>
      </header>

      <div className="flex gap-5 mb-7">
        <div className="bg-rust text-white w-11 h-11 min-w-[44px] flex items-center justify-center rounded-full font-heading font-black text-lg">
          4
        </div>
        <div>
          <h3 className="text-navy text-xl font-heading font-black uppercase mb-2">Professional Delivery &amp; Setup</h3>
          <p className="text-ink-muted leading-relaxed">
            Summit uses specialized &quot;Shed Mule&quot; equipment to precisely place your building—even in tight backyard spaces—without damaging your lawn.
          </p>
          <p className="text-ink-muted leading-relaxed mt-4">Enjoy free delivery and setup within 50 miles. Custom orders typically ready in 10–30 days.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-5">
        <GuideImage src={cloudinaryImages.loftedBarn2} alt="Lofted barn delivered on site" exportMode={exportMode} />
        <GuideImage src={cloudinaryImages.economyShed1} alt="Economy shed setup" exportMode={exportMode} />
        <GuideImage src={cloudinaryImages.sideUtility1} alt="Professional storage building placement" exportMode={exportMode} />
      </div>

      <footer className="mt-auto border-t border-rule pt-5 text-center">
        <p className="font-heading font-bold text-navy">Hassle-Free from Order to Installation</p>
      </footer>
    </div>
  </section>
);

export const Step5ContactPage = ({ exportMode }: PageProps) => (
  <section className={wrapClass(exportMode)} aria-label="Buyer's Guide Step 5 and Contact">
    <div className="p-8 md:p-12 flex flex-col min-h-[700px]">
      <header className="flex justify-between items-center border-b-2 border-navy pb-4 mb-10">
        <div className="flex items-center gap-4">
          <div className="font-heading font-black text-navy border-r-2 border-rust pr-3 text-lg tracking-wide">SUMMIT</div>
          <div className="font-heading font-bold text-rust text-sm tracking-wide">BUYER&apos;S GUIDE</div>
        </div>
        <div className="text-xs font-heading font-bold text-ink-muted uppercase tracking-widest">Step 5</div>
      </header>

      <div className="flex gap-5 mb-7">
        <div className="bg-rust text-white w-11 h-11 min-w-[44px] flex items-center justify-center rounded-full font-heading font-black text-lg">
          5
        </div>
        <div>
          <h3 className="text-navy text-xl font-heading font-black uppercase mb-2">Warranty &amp; Long-Term Maintenance</h3>
          <p className="text-ink-muted leading-relaxed">
            Summit stands behind every building with strong manufacturer&apos;s warranties. Protect your investment by keeping vegetation cleared around the base for proper airflow.
          </p>
          <p className="text-ink-muted leading-relaxed mt-4">With proper care, your Summit structure will serve beautifully for decades.</p>
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-xl font-heading font-bold text-navy">Ready to Build Your Perfect Summit Structure?</p>
        <p className="mt-3 text-ink-muted">Contact us today for a free quote or visit our lot!</p>
        
        <div className="mt-5 p-4 bg-paper border border-rule border-t-[3px] border-t-rust rounded-[8px]">
          <p className="font-heading font-bold text-navy mb-2">Visit Us Online:</p>
          <p className="text-sm text-ink-muted">
            <strong className="text-navy">Website:</strong>{" "}
            <a 
              href="https://www.summitbuildings.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-rust font-semibold hover:underline"
            >
              summitbuildings.com
            </a>
          </p>
          <p className="text-sm text-ink-muted mt-1">
            <strong className="text-navy">3D Builder:</strong>{" "}
            <a 
              href="https://summitbuildings.shedpro.co/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-rust font-semibold hover:underline"
            >
              summitbuildings.shedpro.co
            </a>
          </p>
        </div>
      </div>

      <footer className="mt-auto border-t border-rule pt-4 text-center">
        <p className="font-heading font-bold text-navy">7336 State Highway 32, Farmington, MO 63640</p>
        <p className="mt-1 text-ink-muted">
          <strong className="text-navy">Phone:</strong>{" "}
          <a href="tel:5737474700" className="text-rust font-semibold hover:underline">573-747-4700</a>
          {" "} • <strong className="text-navy">Email:</strong>{" "}
          <a href="mailto:sales@summitbuildings.com" className="text-rust font-semibold hover:underline">sales@summitbuildings.com</a>
        </p>
        <p className="mt-2 uppercase tracking-wider text-rust font-heading font-bold text-sm">
          Hand-Crafted in the USA • Rent-To-Own Available
        </p>
      </footer>
    </div>
  </section>
);
