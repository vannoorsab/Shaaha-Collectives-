import { createFileRoute } from "@tanstack/react-router";
import editorial2 from "@/assets/editorial-2.jpg";

export const Route = createFileRoute("/about")({
  component: AboutUs,
});

function AboutUs() {
  return (
    <div className="flex-1 bg-[var(--cream)]">
      <div className="max-w-[1200px] mx-auto px-6 py-20 lg:py-32 flex flex-col md:flex-row items-center gap-16">
        
        {/* Left Side: Text */}
        <div className="w-full md:w-1/2 space-y-8 animate-fade-right">
          <div className="text-[var(--rose-gold)] font-button text-[10px] tracking-[0.3em] uppercase font-bold">
            Our Story
          </div>
          <h1 className="font-display text-5xl lg:text-7xl text-[var(--brown)] leading-[1.1]">
            About Us
          </h1>
          
          <div className="space-y-6 text-[var(--brown)]/80 font-sans leading-relaxed text-sm">
            <p>
              <strong className="text-[var(--brown)] font-semibold">Shaaha collectives</strong> was founded by Shabreen with a shared love for fashion, trend, design, Girlies and Indian Craftmanship.
            </p>
            <p>
              The name <span className="font-serif italic text-lg text-[var(--rose-gold)]">"Shaaha"</span> means queen / princess in regional language.
            </p>
            <p>
              Thats exactly what the Queens set out to create new rules like wise to create a New TREND as SHAAHA.
            </p>
            <ul className="pl-4 border-l-2 border-[var(--rose-gold)] italic font-serif text-lg">
              <li>— pieces set a trend & feel made for the woman live today.</li>
            </ul>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="w-full md:w-1/2 animate-fade-left">
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-[var(--border)]/30">
            <img 
              src={editorial2} 
              alt="Shaaha Collectives About Us" 
              className="w-full h-full object-cover object-[center_30%]"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
