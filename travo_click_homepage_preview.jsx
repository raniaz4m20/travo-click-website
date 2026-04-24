import React, { useState } from "react";

const ASSETS = {
  travoClick: "/mnt/data/Logo_travo.png",
  travoGo: "/mnt/data/Logo_design_blue_202604230046.jpeg",
  egyptPass: "/mnt/data/EgyptPass-Logo.png",
  dashboard: "/mnt/data/SaaS_dashboard_UI_202604231406.jpeg",
};

const pages = ["Product", "Ecosystem", "AI", "How It Works", "About", "Careers", "Contact"];

function Button({ children, outline = false, onClick }) {
  return (
    <button
      onClick={onClick}
      className={
        outline
          ? "rounded-full border border-[#071B55]/40 bg-white px-6 py-3 text-sm font-black text-[#071B55] shadow-sm transition hover:bg-slate-50"
          : "rounded-full bg-gradient-to-r from-[#8B35F6] via-[#547BFF] to-[#00D1C1] px-6 py-3 text-sm font-black text-white shadow-xl shadow-cyan-200 transition hover:scale-[1.02]"
      }
    >
      {children}
    </button>
  );
}

function Glow() {
  return <div className="pointer-events-none absolute left-1/2 top-28 h-[390px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-r from-purple-300/55 via-blue-200/60 to-cyan-300/65 blur-3xl" />;
}

function PageShell({ children }) {
  return (
    <div className="relative">
      <Glow />
      <div className="relative">{children}</div>
    </div>
  );
}

function Card({ children, className = "" }) {
  return (
    <div className={`rounded-2xl bg-white/95 p-6 shadow-xl shadow-slate-200/80 ring-1 ring-slate-100 ${className}`}>
      {children}
    </div>
  );
}

function GlassCard({ children, className = "" }) {
  return (
    <div className={`rounded-2xl bg-white/80 p-5 shadow-xl shadow-slate-200/80 ring-1 ring-slate-100 backdrop-blur ${className}`}>
      {children}
    </div>
  );
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto mb-10 max-w-4xl text-center">
      {eyebrow && <p className="text-sm font-black text-slate-500">{eyebrow}</p>}
      <h2 className="mt-1 text-3xl font-black leading-tight tracking-tight md:text-4xl">{title}</h2>
      {subtitle && <p className="mx-auto mt-4 max-w-3xl text-sm font-semibold leading-7 text-slate-600">{subtitle}</p>}
    </div>
  );
}

function MiniIcon({ children }) {
  return <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl shadow-md ring-1 ring-slate-100">{children}</div>;
}

function MapNetwork({ small = false }) {
  return (
    <div className={`relative mx-auto overflow-hidden ${small ? "h-[190px] max-w-4xl" : "h-[310px] max-w-5xl"}`}>
      <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(circle at 2px 2px,#071B55 1.2px,transparent 0)", backgroundSize: "13px 13px" }} />
      <svg viewBox="0 0 880 310" className="absolute inset-0 h-full w-full">
        <path d="M95 170 C230 42 370 85 500 160" fill="none" stroke="#7A51F4" strokeWidth="1.8" />
        <path d="M165 245 C315 105 505 100 745 165" fill="none" stroke="#00D1C1" strokeWidth="1.8" />
        <path d="M300 82 C440 235 585 55 800 120" fill="none" stroke="#3DAEFF" strokeWidth="1.8" />
        {[95,230,500,165,745,800,300].map((x, i) => <circle key={i} cx={x} cy={[170,72,160,245,165,120,82][i]} r="6" fill={i % 2 ? "#8B35F6" : "#00D1C1"} />)}
      </svg>
      {["✈️", "🏛️", "🚌", "🎟️", "📍", "🧭"].map((e, i) => (
        <div key={i} className="absolute flex h-9 w-9 items-center justify-center rounded-full bg-white text-base shadow-lg" style={{ left: [84, 220, 490, 730, 790, 290][i], top: [150, 52, 140, 146, 100, 62][i] }}>{e}</div>
      ))}
    </div>
  );
}

function DashboardPreview({ compact = false }) {
  return (
    <div className="relative mx-auto max-w-6xl">
      <div className="absolute -inset-7 rounded-[3rem] bg-gradient-to-r from-purple-300/30 via-blue-200/30 to-cyan-300/40 blur-3xl" />
      <div className="relative overflow-hidden rounded-[2rem] bg-white p-3 shadow-2xl shadow-slate-300/80 ring-1 ring-slate-200">
        <img src={ASSETS.dashboard} alt="TravoGo AI Dashboard" className={`${compact ? "max-h-[430px]" : ""} w-full rounded-[1.5rem] object-cover`} />
      </div>
    </div>
  );
}

function TopHero({ setPage }) {
  return (
    <section className="relative px-8 pb-12 pt-10">
      <Glow />
      <div className="relative grid items-center gap-10 md:grid-cols-[0.95fr_1.05fr]">
        <div>
          <h1 className="max-w-2xl text-5xl font-black leading-[1.05] tracking-tight md:text-6xl">
            The infrastructure layer of global travel.
          </h1>
          <p className="mt-6 max-w-xl text-sm font-semibold leading-7 text-slate-700">
            Travo Click connects tourism suppliers, real-time inventory, and global distribution through an AI-powered ecosystem powered by TravoGo and Egypt Pass.
          </p>
          <div className="mt-7 flex gap-4">
            <Button onClick={() => setPage("Contact")}>Book a Demo</Button>
            <Button outline onClick={() => setPage("Product")}>Explore Platform</Button>
          </div>
        </div>
        <div className="relative">
          <MapNetwork />
        </div>
      </div>
    </section>
  );
}

function EcosystemCards() {
  return (
    <section className="relative px-8 py-10 text-center">
      <p className="text-sm font-black text-slate-500">Ecosystem</p>
      <h2 className="text-3xl font-black">One connected travel ecosystem</h2>
      <div className="mx-auto mt-8 grid max-w-5xl gap-6 md:grid-cols-3">
        <Card className="text-left"><div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-sm font-black">OS</div><h3 className="text-xl font-black">TravoGo</h3><p className="mt-2 text-sm font-black text-slate-700">Travel operating system for suppliers</p><ul className="mt-3 text-sm font-semibold leading-6"><li>- Manage activities</li><li>- Control availability</li><li>- Handle bookings</li></ul></Card>
        <Card className="text-left"><img src={ASSETS.egyptPass} className="mb-4 h-11 w-14 rounded-xl object-contain"/><h3 className="text-xl font-black">Egypt Pass</h3><p className="mt-2 text-sm font-black text-slate-700">Marketplace for travelers</p><ul className="mt-3 text-sm font-semibold leading-6"><li>- Discover experiences</li><li>- Book activities</li><li>- Connected demand layer</li></ul></Card>
        <Card className="text-left"><div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-sm font-black">AI</div><h3 className="text-xl font-black">AI Engine</h3><p className="mt-2 text-sm font-black text-slate-700">Intelligence layer</p><ul className="mt-3 text-sm font-semibold leading-6"><li>- Smart pricing</li><li>- Demand forecasting</li><li>- Distribution optimization</li></ul></Card>
      </div>
    </section>
  );
}

function FlowSection() {
  return (
    <section className="px-8 py-14 text-center">
      <h2 className="text-3xl font-black">How It Works</h2>
      <div className="relative mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-4">
        <div className="absolute left-[13%] right-[13%] top-7 hidden h-[2px] bg-gradient-to-r from-[#8B35F6] via-[#3DAEFF] to-[#00D1C1] md:block" />
        {[["👥", "Suppliers", "Suppliers digitize activities"], ["📅", "TravoGo Platform", "Inventory & availability managed in real time"], ["🔗", "Distribution", "Across Egypt Pass & global OTAs"], ["👥", "Travelers", "Discover and book experiences"]].map(([emoji, title, desc], i) => (
          <div key={title} className="relative">
            <MiniIcon>{emoji}</MiniIcon>
            <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-[#8B35F6] to-[#00D1C1] text-xs font-black text-white">{i + 1}</div>
            <h3 className="mt-3 text-lg font-black">{title}</h3>
            <p className="mx-auto mt-1 max-w-[180px] text-xs font-bold leading-5 text-slate-700">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProductShowcase() {
  return (
    <section className="grid gap-10 bg-[#F7F9FC] px-8 py-14 md:grid-cols-[1fr_1.05fr]">
      <div>
        <p className="text-sm font-black text-slate-500">How it Works</p>
        <h2 className="text-3xl font-black">One connected travel ecosystem</h2>
        <div className="mt-8 space-y-7">
          <div>
            <h3 className="text-2xl font-black">TravoGo</h3>
            <p className="mt-2 max-w-sm text-sm font-semibold leading-6 text-slate-700">Dashboard design for suppliers, DMCs and travel agencies to manage activities, bookings, availability and inventory.</p>
            <ul className="mt-3 text-sm font-semibold leading-6"><li>• Activity management</li><li>• Availability engine</li><li>• Booking engine</li><li>• Inventory control</li></ul>
          </div>
          <div>
            <h3 className="text-2xl font-black">Egypt Pass</h3>
            <p className="mt-2 max-w-sm text-sm font-semibold leading-6 text-slate-700">Consumer-facing marketplace experience to let travelers discover, book and pay for connected tourism products.</p>
            <ul className="mt-3 text-sm font-semibold leading-6"><li>• Marketplace</li><li>• Traveler booking experience</li><li>• Connected supply</li></ul>
          </div>
        </div>
      </div>
      <DashboardPreview compact />
    </section>
  );
}

function AIGrid() {
  return (
    <section className="px-8 py-14 text-center">
      <p className="text-sm font-black text-slate-500">AI section</p>
      <h2 className="text-3xl font-black">AI-powered. Scalable. Fully connected.</h2>
      <div className="mx-auto mt-8 grid max-w-4xl gap-5 md:grid-cols-2">
        {[["📈", "Demand forecasting", "Predict high-demand dates, destinations and products."], ["💸", "Smart pricing", "Pricing recommendations using inventory and booking analytics."], ["📊", "Supplier insights", "Performance insights for top products, weak products and missed opportunities."], ["🔀", "Distribution optimization", "Recommend the best split between Egypt Pass, B2B partners and future OTAs."]].map(([emoji, title, desc]) => (
          <GlassCard key={title} className="min-h-[145px] bg-gradient-to-br from-white via-purple-50/80 to-cyan-50 text-left">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl shadow-sm">{emoji}</div>
            <h3 className="text-xl font-black">{title}</h3>
            <p className="mt-2 text-xs font-semibold leading-5 text-slate-600">{desc}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

function WhoTractionWhy({ setPage }) {
  return (
    <>
      <section className="px-8 py-10 text-center">
        <h2 className="text-3xl font-black">Who We Serve</h2>
        <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-5 md:grid-cols-5">
          {[["🚌", "Tour operators"], ["🏄", "Activity providers"], ["✈️", "Travel agencies"], ["🏨", "Hotels"], ["🎟️", "Experience brands"]].map(([emoji, title]) => <Card key={title} className="p-5"><MiniIcon>{emoji}</MiniIcon><p className="text-sm font-black leading-5">{title}</p></Card>)}
        </div>
      </section>
      <section className="bg-[#F7F9FC] px-8 py-12 text-center">
        <h2 className="text-3xl font-black">Traction</h2>
        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-5 md:grid-cols-5">
          {[["500+", "suppliers"], ["2,500+", "activities"], ["1M+", "bookings"], ["$10M+", "GMV"], ["AI", "ready"]].map(([num, label]) => <div key={label} className="rounded-2xl bg-white p-5 shadow-xl shadow-slate-200 ring-1 ring-slate-100"><p className="bg-gradient-to-r from-[#8B35F6] to-[#00D1C1] bg-clip-text text-3xl font-black text-transparent">{num}</p><p className="mt-1 text-xs font-black text-slate-600">{label}</p></div>)}
        </div>
      </section>
      <section className="px-8 py-12 text-center">
        <h2 className="text-3xl font-black">Why Travo Click</h2>
        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-5 md:grid-cols-4">
          {[["🔗", "API-first"], ["⏱️", "Real-time inventory"], ["🔁", "Multi-channel distribution"], ["🧠", "AI-ready infrastructure"]].map(([emoji, title]) => <div key={title} className="p-4"><MiniIcon>{emoji}</MiniIcon><p className="text-xs font-black leading-5">{title}</p></div>)}
        </div>
      </section>
      <section className="relative px-8 py-20 text-center">
        <div className="absolute inset-x-0 top-8 mx-auto h-52 max-w-4xl opacity-40"><MapNetwork small /></div>
        <div className="relative">
          <p className="text-sm font-black text-slate-500">Final CTA</p>
          <h2 className="text-4xl font-black leading-tight">Ready to scale your<br /> travel business?</h2>
          <div className="mt-7"><Button onClick={() => setPage("Contact")}>Book a Demo</Button></div>
        </div>
      </section>
    </>
  );
}

function Home({ setPage }) {
  return <><TopHero setPage={setPage} /><EcosystemCards /><FlowSection /><ProductShowcase /><AIGrid /><WhoTractionWhy setPage={setPage} /></>;
}

function Product() {
  return (
    <PageShell>
      <section className="px-8 py-16">
        <SectionTitle eyebrow="Product" title="TravoGo + Egypt Pass + AI Engine" subtitle="A connected platform that helps suppliers digitize operations, control inventory, distribute products and receive AI-powered business recommendations." />
        <ProductShowcase />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {["Activity & Inventory Management", "Booking & Availability Engine", "Distribution to Egypt Pass & B2B"].map((x) => <Card key={x}><h3 className="text-xl font-black">{x}</h3><p className="mt-3 text-sm font-semibold leading-6 text-slate-600">Built for tourism operations, not generic software. Suppliers manage sellable experiences with clear availability and scalable distribution.</p></Card>)}
        </div>
      </section>
    </PageShell>
  );
}

function Ecosystem() {
  return <PageShell><EcosystemCards /><FlowSection /><WhoTractionWhy setPage={() => {}} /></PageShell>;
}

function HowItWorks() {
  const steps = [
    ["01", "Supplier onboarding", "The supplier, DMC, travel agency, hotel, tour operator or experience provider creates an account and adds company information."],
    ["02", "Dashboard setup", "The team adds experiences, tours, activities, transfers, meeting points, images, prices, cancellation rules and capacity."],
    ["03", "Inventory control", "TravoGo manages availability, bookings, allotments, OTA connections and AI alerts from one dashboard."],
    ["04", "Marketing support", "Travo Click improves packaging, presentation, marketplace exposure, campaign planning and demand generation through Egypt Pass."],
    ["05", "Distribution", "Products become ready for Egypt Pass, B2B networks and future global OTAs through the distribution layer."],
    ["06", "Traveler booking", "Travelers discover and book experiences. Confirmed bookings return back to the dashboard with capacity updated."],
  ];
  return (
    <PageShell>
      <section className="px-8 py-16">
        <SectionTitle eyebrow="How It Works" title="From supplier dashboard to traveler booking" subtitle="A complete explanation of how the supplier works inside the dashboard, how inventory reaches the traveler, and how Travo Click helps suppliers sell more." />
        <DashboardPreview />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {steps.map(([n, title, desc]) => <Card key={title}><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-[#8B35F6] to-[#00D1C1] font-black text-white">{n}</div><h3 className="text-xl font-black">{title}</h3><p className="mt-3 text-sm font-semibold leading-7 text-slate-600">{desc}</p></Card>)}
        </div>
      </section>
    </PageShell>
  );
}

function AIEngine() {
  return <PageShell><AIGrid /><section className="px-8 pb-16"><DashboardPreview /></section></PageShell>;
}

function About() {
  return (
    <PageShell>
      <section className="px-8 py-16">
        <SectionTitle eyebrow="About" title="Building the AI infrastructure layer for travel in MENA" subtitle="Travo Click Software Group builds travel technology infrastructure for tourism companies, suppliers, marketplaces and future distribution networks." />
        <div className="grid gap-6 md:grid-cols-3">
          {[["Mohamed Zakaria", "Co-Founder & CEO", "Strategy, partnerships, fundraising, sales and tourism ecosystem leadership."], ["Rania El-Feki", "Co-Founder & CMO", "Marketing strategy, growth, supplier acquisition, campaigns and marketplace positioning."], ["Amr Salah", "CTO", "Technology architecture, scalable product development and AI-ready systems."]].map(([name, role, desc]) => <Card key={name}><div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-[#8B35F6] to-[#00D1C1] text-2xl font-black text-white">{name[0]}</div><h3 className="text-2xl font-black">{name}</h3><p className="mt-1 font-black text-[#6C4CF1]">{role}</p><p className="mt-3 text-sm font-semibold leading-7 text-slate-600">{desc}</p></Card>)}
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-5">{[["2024", "Foundation"], ["2025", "Product Launch"], ["2026", "Traction"], ["2027", "SaaS Scaling"], ["2028+", "GCC Expansion"]].map(([year, title]) => <Card key={year}><p className="text-3xl font-black text-[#6C4CF1]">{year}</p><h4 className="mt-2 font-black">{title}</h4><p className="mt-2 text-sm font-semibold text-slate-600">Roadmap milestone for building and scaling Travo Click.</p></Card>)}</div>
      </section>
    </PageShell>
  );
}

function Careers() {
  return (
    <PageShell>
      <section className="px-8 py-16">
        <SectionTitle eyebrow="Careers" title="Join the team building travel infrastructure" subtitle="We are building across SaaS, AI, marketplace distribution and tourism operations. Here are the roles we are preparing for." />
        <div className="grid gap-6 md:grid-cols-3">
          {["Sales & Business Development", "Product & Operations", "Marketing & Growth", "Backend Engineering", "Frontend / UI Engineering", "AI & Data"].map((role) => <Card key={role}><h3 className="text-xl font-black">{role}</h3><p className="mt-3 text-sm font-semibold leading-7 text-slate-600">Help Travo Click scale supplier adoption, product experience, AI infrastructure and travel distribution across MENA.</p><button className="mt-5 rounded-full bg-slate-100 px-5 py-2 text-sm font-black text-[#071B55]">Apply Soon</button></Card>)}
        </div>
      </section>
    </PageShell>
  );
}

function Privacy() {
  return (
    <PageShell>
      <section className="px-8 py-16">
        <SectionTitle eyebrow="Privacy Policy" title="How Travo Click protects data" subtitle="We protect supplier, traveler and platform data through clear access control, company-level isolation and secure operational workflows." />
        <div className="mx-auto max-w-4xl space-y-5">{["Information we collect", "How we use data", "Data sharing", "Security", "Retention", "Contact"].map((x) => <Card key={x}><h3 className="text-xl font-black">{x}</h3><p className="mt-2 text-sm font-semibold leading-7 text-slate-600">This section explains our handling of company, supplier, traveler, booking and analytics data. For questions contact partner@egyptpass.net.</p></Card>)}</div>
      </section>
    </PageShell>
  );
}

function Contact() {
  return (
    <PageShell>
      <section className="px-8 py-16">
        <SectionTitle eyebrow="Contact" title="Book a demo with Travo Click" subtitle="Tell us about your company and we will show you how TravoGo, Egypt Pass and the AI Engine can help you digitize and scale." />
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <Card><h3 className="text-2xl font-black">Contact Details</h3><p className="mt-4 font-black text-[#6C4CF1]">partner@egyptpass.net</p><p className="mt-2 text-slate-600">travoclick.com</p><p className="mt-6 text-sm font-semibold leading-7 text-slate-600">Best for: tour operators, DMCs, activity suppliers, accommodation providers, travel agencies, marine & safari operators and experience brands.</p></Card>
          <Card><h3 className="text-2xl font-black">Demo Request</h3><div className="mt-5 space-y-3"><input placeholder="Company name" className="w-full rounded-xl border p-3" /><input placeholder="Email" className="w-full rounded-xl border p-3" /><input placeholder="Business type" className="w-full rounded-xl border p-3" /><textarea placeholder="Tell us what you need" className="h-28 w-full rounded-xl border p-3" /><Button>Submit Request</Button></div></Card>
        </div>
      </section>
    </PageShell>
  );
}

export default function TravoClickWebsite() {
  const [page, setPage] = useState("Home");
  const renderPage = () => ({ Home: <Home setPage={setPage} />, Product: <Product />, Ecosystem: <Ecosystem />, AI: <AIEngine />, "How It Works": <HowItWorks />, About: <About />, Careers: <Careers />, Contact: <Contact />, Privacy: <Privacy /> }[page]);

  return (
    <div className="min-h-screen bg-[#EEF3F8] p-4 text-slate-950">
      <div className="mx-auto max-w-[1380px] overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-slate-300/60 ring-1 ring-slate-100">
        <header className="flex items-center justify-between gap-4 px-8 py-5">
          <button onClick={() => setPage("Home")} className="flex items-center gap-3"><img src={ASSETS.travoClick} className="h-12 w-20 object-contain" /></button>
          <nav className="hidden items-center gap-6 text-xs font-black md:flex">
            {pages.map((p) => <button key={p} onClick={() => setPage(p)} className={page === p ? "text-[#6C4CF1]" : "text-slate-800"}>{p}</button>)}
          </nav>
          <Button onClick={() => setPage("Contact")}>Request Demo</Button>
        </header>
        {renderPage()}
        <footer className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 px-8 py-8 text-xs font-semibold text-slate-500 md:flex-row">
          <div><button onClick={() => setPage("Home")}>Home</button><span className="mx-3">Products</span><span>Solutions</span><span className="mx-3">Company</span></div>
          <p>Travo Click Software Group</p>
          <div className="flex gap-5"><button onClick={() => setPage("Privacy")}>Privacy</button><span>Links</span><span>Terms</span></div>
        </footer>
      </div>
    </div>
  );
}
