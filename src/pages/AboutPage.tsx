import { ArrowRight } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/properties';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { PageId } from '../components/Navbar';

interface AboutPageProps {
  onNavigate: (page: PageId, options?: { contactInterest?: string }) => void;
}

const CLIENT_GROUPS = [
  {
    title: 'First-Time Homebuyers',
    detail:
      'Clear guidance on title searches, SACCO or bank mortgages, stamp duty, and realistic neighborhood price checks in Fedha, Southfield, and Utawala.',
  },
  {
    title: 'Growing Families',
    detail:
      'Spacious gated-court maisonettes and bungalows in Nyayo Estate and Utawala close to trusted schools, healthcare, and Outer Ring Road.',
  },
  {
    title: 'Land & Buy-to-Let Investors',
    detail:
      'Data-backed rental yield projections, surveyed 50×100 freehold plots, and end-to-end apartment management that protects monthly cashflow.',
  },
  {
    title: 'Students & Young Professionals',
    detail:
      'Clean, well-lit one-bedroom and two-bedroom rentals in Tassia and Imara Daima within easy reach of JKIA, Mombasa Road, and CBD transit.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 sm:space-y-20">
      {/* Story & Mission Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-semibold tracking-wider text-[#8F641B]">
            About Tsavo
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1D33] leading-tight [text-wrap:balance]">
            Built on honest advice and verified Embakasi property records.
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Tsavo was founded in Embakasi with a straightforward conviction: finding a home or buying land in Nairobi’s fastest-growing eastern corridor should feel calm, transparent, and secure.
          </p>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Our mission is to pair deep neighborhood knowledge across Nyayo Estate, Fedha, Tassia, Utawala, and Imara Daima with rigorous legal due diligence—so whether you are signing your first student rental lease or purchasing a family maisonette, every detail holds up.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate('listings')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#0B1D33] text-white text-sm font-semibold rounded-md hover:bg-[#132C4A] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Browse Properties</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] border border-slate-300 text-[#0B1D33] text-sm font-semibold rounded-md hover:border-[#0B1D33] transition-colors cursor-pointer whitespace-nowrap"
            >
              Visit Our Embakasi Office
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-72 sm:h-96 lg:h-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
            <ImageWithFallback
              src="/src/assets/images/prop_nyayo_maisonette_1795789467684.jpg"
              alt="Residential court in Nyayo Estate, Embakasi"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 sm:p-10">
        <div className="max-w-xl mb-8">
          <p className="text-xs font-semibold tracking-wider text-[#8F641B]">
            Who We Serve
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0B1D33]">
            Tailored Support at Every Stage
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {CLIENT_GROUPS.map((group, idx) => (
            <div key={group.title} className="pt-4 border-t border-slate-100">
              <p className="text-xs font-semibold text-[#8F641B] tabular-nums">
                0{idx + 1}.
              </p>
              <h3 className="mt-1.5 text-lg font-semibold text-[#0B1D33]">
                {group.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {group.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section>
        <div className="max-w-xl mb-10">
          <p className="text-xs font-semibold tracking-wider text-[#8F641B]">
            Leadership & Advisory
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0B1D33]">
            Meet the Tsavo Team
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            Work directly with registered property advisors and valuers who live and work in Nairobi’s Eastlands corridor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
            >
              <div className="aspect-square w-full overflow-hidden bg-slate-100">
                <ImageWithFallback
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  fallbackTitle={member.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs font-medium text-[#8F641B]">
                  {member.credentials}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#0B1D33]">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-slate-600 mt-0.5">
                  {member.role}
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">
                  {member.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
