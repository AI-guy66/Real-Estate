import { MapPin, Navigation } from 'lucide-react';

interface MapPlaceholderProps {
  title: string;
  subtitle: string;
  landmarks?: string[];
}

export function MapPlaceholder({ title, subtitle, landmarks }: MapPlaceholderProps) {
  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
      <div className="relative h-64 sm:h-72 bg-[#EEF2F6] overflow-hidden flex items-center justify-center">
        {/* Clean architectural street grid vector */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 360"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        >
          <rect width="800" height="360" fill="#EEF2F6" />
          {/* Secondary grid streets */}
          <g stroke="#CBD5E1" strokeWidth="1.5" fill="none">
            <path d="M0 90 H800" />
            <path d="M0 180 H800" />
            <path d="M0 270 H800" />
            <path d="M160 0 V360" />
            <path d="M320 0 V360" />
            <path d="M480 0 V360" />
            <path d="M640 0 V360" />
          </g>
          {/* Outer Ring Road & Mombasa Road arteries */}
          <path
            d="M-20 310 C180 260, 420 230, 820 140"
            stroke="#94A3B8"
            strokeWidth="8"
            fill="none"
          />
          <path
            d="M230 -10 C250 130, 290 220, 360 370"
            stroke="#94A3B8"
            strokeWidth="6"
            fill="none"
          />
          <path
            d="M-20 310 C180 260, 420 230, 820 140"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeDasharray="8 6"
            fill="none"
          />
          {/* Green parks */}
          <rect x="340" y="105" width="110" height="55" rx="4" fill="#DCE8DF" />
          <rect x="520" y="205" width="90" height="50" rx="4" fill="#DCE8DF" />
        </svg>

        {/* Center Location Pin Card */}
        <div className="relative z-10 bg-white border border-slate-200 rounded-lg px-5 py-4 shadow-sm max-w-xs mx-4 text-center">
          <div className="w-9 h-9 rounded-full bg-[#0B1D33] text-[#D4A853] flex items-center justify-center mx-auto mb-2.5">
            <MapPin className="w-4 h-4" />
          </div>
          <p className="text-sm font-semibold text-[#0B1D33]">{title}</p>
          <p className="text-xs text-slate-600 mt-1 tabular-nums">{subtitle}</p>
        </div>
      </div>

      {landmarks && landmarks.length > 0 && (
        <div className="px-5 py-4 bg-white border-t border-slate-200">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0B1D33] mb-2">
            <Navigation className="w-3.5 h-3.5 text-[#9E6F1E]" />
            <span>Key Connectivity & Nearby Landmarks</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600">
            {landmarks.map((item) => (
              <li key={item} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
