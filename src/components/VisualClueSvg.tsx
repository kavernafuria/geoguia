import React, { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';

interface VisualClueSvgProps {
  svgId: string;
  imageUrl?: string;
  imageCaption?: string;
  imageCredit?: string;
  alt?: string;
  className?: string;
  hideSpoiler?: boolean;
}

export const VisualClueSvg: React.FC<VisualClueSvgProps> = ({
  svgId,
  imageUrl,
  imageCaption,
  imageCredit,
  alt = 'Pista visual',
  className = 'w-full h-28',
  hideSpoiler = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const [viewMode, setViewMode] = useState<'photo' | 'svg'>('photo');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setImgError(false);
    setViewMode('photo');
  }, [imageUrl]);

  useEffect(() => {
    if (hideSpoiler && viewMode === 'svg') {
      setViewMode('photo');
    }
  }, [hideSpoiler, viewMode]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  const hasValidPhoto = Boolean(imageUrl) && !imgError;

  if (hasValidPhoto && (viewMode === 'photo' || hideSpoiler)) {
    return (
      <>
        <div
          className={`${className} relative group bg-[#171513] border border-[#171513]/30 overflow-hidden`}
        >
          <img
            src={imageUrl}
            alt={alt}
            loading="lazy"
            onError={() => setImgError(true)}
            onClick={() => setLightboxOpen(true)}
            className="w-full h-full object-cover cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.03]"
          />

          <div className="absolute top-1.5 right-1.5 flex items-center gap-1">
            {!hideSpoiler && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setViewMode('svg');
                }}
                className="px-1.5 py-0.5 bg-[#171513]/85 text-[#FAF7F0] hover:bg-[#F4C430] hover:text-[#171513] font-mono text-[9px] font-bold uppercase border border-[#FAF7F0]/30 cursor-pointer"
                title="Alternar para diagrama SVG"
              >
                SVG
              </button>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxOpen(true);
              }}
              className="p-1 bg-[#171513]/85 text-[#F4C430] hover:bg-[#F4C430] hover:text-[#171513] border border-[#FAF7F0]/30 cursor-pointer"
              title="Ampliar foto"
            >
              <Maximize2 className="w-3 h-3" />
            </button>
          </div>
        </div>

        {lightboxOpen && (
          <div
            className="fixed inset-0 z-50 bg-[#171513]/85 backdrop-blur-[2px] flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="w-full max-w-3xl bg-[#FAF7F0] border-2 border-[#171513] shadow-[8px_8px_0px_#0B5D3B] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-4 py-3 bg-[#171513] text-[#FAF7F0] flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-bold uppercase text-[#F4C430] truncate">
                  {alt}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="p-1 bg-[#FAF7F0] text-[#171513] hover:bg-[#F4C430] cursor-pointer"
                  aria-label="Fechar ampliação"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="bg-[#0F0E0D] flex items-center justify-center max-h-[70vh]">
                <img
                  src={imageUrl}
                  alt={alt}
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                />
              </div>
              {!hideSpoiler && (imageCaption || imageCredit) && (
                <div className="p-3.5 bg-[#F3EFE6] border-t-2 border-[#171513] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  {imageCaption && <p className="text-[#171513] font-medium">{imageCaption}</p>}
                  {imageCredit && (
                    <span className="font-mono text-[10px] text-[#6E675B] shrink-0">
                      Fonte: {imageCredit}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div
      className={`${className} relative bg-[#E9E3D5] border border-[#171513]/20 flex items-center justify-center overflow-hidden p-1.5`}
    >
      {hasValidPhoto && viewMode === 'svg' && (
        <button
          type="button"
          onClick={() => setViewMode('photo')}
          className="absolute top-1.5 right-1.5 px-1.5 py-0.5 bg-[#0B5D3B] text-white font-mono text-[9px] font-bold uppercase border border-[#171513] cursor-pointer"
          title="Voltar para foto real"
        >
          FOTO
        </button>
      )}
      <svg
        viewBox="0 0 180 100"
        className="w-full h-full"
        role="img"
        aria-label={alt}
      >
        {renderGraphic(svgId)}
      </svg>
    </div>
  );
};

function renderRoadBase(
  outerColor: string,
  outerDash: string | undefined,
  centerColor: string,
  centerType: 'dashed' | 'double' | 'nz'
) {
  return (
    <g>
      {/* Shoulder / grass */}
      <rect x="0" y="0" width="180" height="100" fill="#1e293b" />
      {/* Asphalt */}
      <polygon points="36,0 144,0 164,100 16,100" fill="#334155" />
      {/* Left outer line */}
      <line
        x1="44"
        y1="0"
        x2="26"
        y2="100"
        stroke={outerColor}
        strokeWidth="4"
        strokeDasharray={outerDash}
      />
      {/* Right outer line */}
      <line
        x1="136"
        y1="0"
        x2="154"
        y2="100"
        stroke={outerColor}
        strokeWidth="4"
        strokeDasharray={outerDash}
      />
      {/* Center line */}
      {centerType === 'dashed' && (
        <line
          x1="90"
          y1="2"
          x2="90"
          y2="98"
          stroke={centerColor}
          strokeWidth="3.5"
          strokeDasharray="12 10"
        />
      )}
      {centerType === 'double' && (
        <>
          <line x1="87" y1="0" x2="87" y2="100" stroke={centerColor} strokeWidth="2.8" />
          <line x1="93" y1="0" x2="93" y2="100" stroke={centerColor} strokeWidth="2.8" />
        </>
      )}
      {centerType === 'nz' && (
        <>
          <line x1="87" y1="0" x2="87" y2="100" stroke="#facc15" strokeWidth="3" />
          <line
            x1="93"
            y1="2"
            x2="93"
            y2="98"
            stroke="#ffffff"
            strokeWidth="2.8"
            strokeDasharray="10 8"
          />
        </>
      )}
    </g>
  );
}

function renderGraphic(svgId: string): React.ReactNode {
  switch (svgId) {
    // ==================== ROAD LINES ====================
    case 'road-za':
      return renderRoadBase('#facc15', undefined, '#ffffff', 'dashed');
    case 'road-au':
      return renderRoadBase('#ffffff', undefined, '#ffffff', 'dashed');
    case 'road-nz':
      return renderRoadBase('#ffffff', undefined, '#facc15', 'nz');
    case 'road-latam':
      return renderRoadBase('#ffffff', undefined, '#facc15', 'double');
    case 'road-se':
      return renderRoadBase('#ffffff', '6 9', '#ffffff', 'dashed');
    case 'road-no':
      return renderRoadBase('#ffffff', '16 10', '#facc15', 'dashed');
    case 'road-fi':
      return renderRoadBase('#ffffff', undefined, '#ffffff', 'dashed');
    case 'road-ie':
      return renderRoadBase('#facc15', '10 8', '#ffffff', 'dashed');
    case 'road-my':
      return (
        <g>
          <rect x="0" y="0" width="180" height="100" fill="#1e293b" />
          <polygon points="36,0 144,0 164,100 16,100" fill="#334155" />
          <line x1="44" y1="0" x2="26" y2="100" stroke="#ffffff" strokeWidth="4" />
          <line x1="136" y1="0" x2="154" y2="100" stroke="#ffffff" strokeWidth="4" />
          <line x1="87" y1="0" x2="87" y2="100" stroke="#ffffff" strokeWidth="2.8" />
          <line x1="93" y1="0" x2="93" y2="100" stroke="#ffffff" strokeWidth="2.8" />
        </g>
      );

    // ==================== BOLLARDS ====================
    case 'bollard-au':
      return (
        <g>
          <rect x="0" y="82" width="180" height="18" fill="#1e293b" />
          {/* Left post (red reflector) */}
          <rect x="64" y="16" width="14" height="70" rx="2" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
          <rect x="67" y="24" width="8" height="12" rx="1" fill="#ef4444" />
          {/* Right post (white reflector) */}
          <rect x="102" y="16" width="14" height="70" rx="2" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
          <rect x="105" y="24" width="8" height="12" rx="1" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.8" />
        </g>
      );
    case 'bollard-nz':
      return (
        <g>
          <rect x="0" y="82" width="180" height="18" fill="#1e293b" />
          <rect x="78" y="14" width="24" height="72" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
          {/* Thick wrap-around red band */}
          <rect x="78" y="24" width="24" height="20" fill="#dc2626" />
          <rect x="81" y="28" width="18" height="12" fill="#ef4444" opacity="0.6" />
        </g>
      );
    case 'bollard-za':
      return (
        <g>
          <rect x="0" y="82" width="180" height="18" fill="#1e293b" />
          <rect x="80" y="20" width="20" height="66" rx="2" fill="#e2e8f0" />
          <rect x="80" y="28" width="20" height="9" fill="#facc15" />
          <rect x="80" y="42" width="20" height="9" fill="#ef4444" />
        </g>
      );
    case 'bollard-pl':
      return (
        <g>
          <rect x="0" y="82" width="180" height="18" fill="#1e293b" />
          <path d="M78,86 L78,22 Q90,12 102,22 L102,86 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
          {/* Red angled band (no black top!) */}
          <polygon points="78,34 102,26 102,42 78,50" fill="#dc2626" />
          <rect x="86" y="34" width="8" height="10" rx="1" fill="#fca5a5" />
        </g>
      );
    case 'bollard-czsk':
      return (
        <g>
          <rect x="0" y="82" width="180" height="18" fill="#1e293b" />
          <rect x="78" y="16" width="24" height="70" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
          {/* Black angled top */}
          <polygon points="78,16 102,16 102,42 78,32" fill="#0f172a" />
          {/* TWO orange reflectors */}
          <rect x="83" y="24" width="6" height="10" rx="1" fill="#f97316" />
          <rect x="92" y="27" width="6" height="10" rx="1" fill="#f97316" />
        </g>
      );
    case 'bollard-se':
    case 'bollard-no':
      return (
        <g>
          <rect x="0" y="82" width="180" height="18" fill="#1e293b" />
          <rect x="81" y="16" width="18" height="70" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
          <polygon points="81,28 99,22 99,36 81,42" fill="#0f172a" />
          <rect x="87" y="27" width="6" height="11" fill={svgId === 'bollard-se' ? '#fb923c' : '#e2e8f0'} />
        </g>
      );
    case 'bollard-fi':
      return (
        <g>
          <rect x="0" y="82" width="180" height="18" fill="#1e293b" />
          <rect x="86" y="12" width="8" height="74" rx="2" fill="#f97316" />
          <rect x="86" y="20" width="8" height="10" fill="#f8fafc" />
        </g>
      );
    case 'bollard-ca':
      return (
        <g>
          <rect x="0" y="82" width="180" height="18" fill="#1e293b" />
          <rect x="87" y="54" width="6" height="32" fill="#64748b" />
          <rect x="76" y="16" width="28" height="42" rx="2" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />
          <line x1="76" y1="26" x2="104" y2="16" stroke="#0f172a" strokeWidth="4" />
          <line x1="76" y1="40" x2="104" y2="30" stroke="#0f172a" strokeWidth="4" />
          <line x1="76" y1="54" x2="104" y2="44" stroke="#0f172a" strokeWidth="4" />
        </g>
      );
    case 'bollard-br':
    case 'bollard-co':
    case 'bollard-mx':
    case 'bollard-us':
      return (
        <g>
          <rect x="0" y="82" width="180" height="18" fill="#1e293b" />
          <rect x="82" y="20" width="16" height="66" rx="2" fill="#e2e8f0" />
          <rect
            x="82"
            y="24"
            width="16"
            height="12"
            fill={svgId === 'bollard-co' ? '#0f172a' : '#facc15'}
          />
          {svgId === 'bollard-co' && (
            <text x="90" y="52" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0f172a">
              PR
            </text>
          )}
        </g>
      );
    case 'bollard-fr':
      return (
        <g>
          <rect x="0" y="82" width="180" height="18" fill="#1e293b" />
          <rect x="74" y="14" width="32" height="72" rx="14" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="74" y="34" width="32" height="14" fill="#dc2626" />
        </g>
      );
    case 'bollard-it':
      return (
        <g>
          <rect x="0" y="82" width="180" height="18" fill="#1e293b" />
          <rect x="77" y="16" width="26" height="70" rx="2" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
          <rect x="77" y="16" width="26" height="18" fill="#0f172a" />
          <rect x="86" y="21" width="8" height="9" fill="#ef4444" />
        </g>
      );
    case 'bollard-es':
      return (
        <g>
          <rect x="0" y="82" width="180" height="18" fill="#1e293b" />
          <rect x="20" y="42" width="140" height="14" fill="#94a3b8" stroke="#475569" strokeWidth="1" />
          <rect x="82" y="34" width="16" height="52" rx="2" fill="#f8fafc" stroke="#64748b" strokeWidth="1" />
          <rect x="85" y="42" width="10" height="12" fill="#f97316" />
        </g>
      );
    case 'bollard-ru':
      return (
        <g>
          <rect x="0" y="82" width="180" height="18" fill="#1e293b" />
          <rect x="80" y="16" width="20" height="70" rx="2" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
          <polygon points="80,26 100,20 100,32 80,38" fill="#0f172a" />
          <rect x="86" y="25" width="8" height="8" fill="#ef4444" />
        </g>
      );
    case 'bollard-is':
      return (
        <g>
          <rect x="0" y="82" width="180" height="18" fill="#1e293b" />
          <rect x="82" y="14" width="16" height="72" rx="3" fill="#facc15" stroke="#0f172a" strokeWidth="1.2" />
          <rect x="82" y="24" width="16" height="10" fill="#0f172a" />
          <rect x="86" y="38" width="8" height="10" fill="#ffffff" />
        </g>
      );

    // ==================== SIGNS ====================
    case 'sign-za':
      return (
        <g>
          {/* Blank inverted triangle */}
          <polygon points="36,20 94,20 65,76" fill="#ffffff" stroke="#dc2626" strokeWidth="6" strokeLinejoin="round" />
          {/* Round speed sign */}
          <circle cx="132" cy="50" r="26" fill="#ffffff" stroke="#dc2626" strokeWidth="6" />
          <text x="132" y="56" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">
            100
          </text>
        </g>
      );
    case 'sign-au':
      return (
        <g>
          {/* GIVE WAY in BLACK */}
          <polygon points="30,18 96,18 63,78" fill="#ffffff" stroke="#dc2626" strokeWidth="5.5" strokeLinejoin="round" />
          <text x="63" y="34" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0f172a">
            GIVE
          </text>
          <text x="63" y="45" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0f172a">
            WAY
          </text>
          {/* Rectangular white speed sign */}
          <rect x="110" y="16" width="46" height="68" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="133" cy="48" r="18" fill="#ffffff" stroke="#dc2626" strokeWidth="4.5" />
          <text x="133" y="53" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
            100
          </text>
        </g>
      );
    case 'sign-nz':
      return (
        <g>
          {/* GIVE WAY in RED */}
          <polygon points="30,18 96,18 63,78" fill="#ffffff" stroke="#dc2626" strokeWidth="5.5" strokeLinejoin="round" />
          <text x="63" y="34" textAnchor="middle" fontSize="9" fontWeight="800" fill="#dc2626">
            GIVE
          </text>
          <text x="63" y="45" textAnchor="middle" fontSize="9" fontWeight="800" fill="#dc2626">
            WAY
          </text>
          {/* Round speed sign */}
          <circle cx="132" cy="50" r="26" fill="#ffffff" stroke="#dc2626" strokeWidth="6" />
          <text x="132" y="56" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">
            100
          </text>
        </g>
      );
    case 'sign-br':
      return (
        <g>
          {/* PARE octagon */}
          <polygon points="48,20 76,20 92,36 92,64 76,80 48,80 32,64 32,36" fill="#dc2626" stroke="#ffffff" strokeWidth="3" />
          <text x="62" y="56" textAnchor="middle" fontSize="16" fontWeight="800" fill="#ffffff">
            PARE
          </text>
          {/* Black back */}
          <rect x="112" y="24" width="38" height="52" rx="3" fill="#09090b" stroke="#475569" strokeWidth="1.5" />
          <text x="131" y="53" textAnchor="middle" fontSize="8" fontWeight="700" fill="#94a3b8">
            COSTAS
          </text>
          <text x="131" y="63" textAnchor="middle" fontSize="8" fontWeight="700" fill="#94a3b8">
            PRETAS
          </text>
        </g>
      );
    case 'sign-pare-latam':
      return (
        <g>
          <polygon points="48,20 76,20 92,36 92,64 76,80 48,80 32,64 32,36" fill="#dc2626" stroke="#ffffff" strokeWidth="3" />
          <text x="62" y="56" textAnchor="middle" fontSize="16" fontWeight="800" fill="#ffffff">
            PARE
          </text>
          <polygon points="134,18 164,48 134,78 104,48" fill="#facc15" stroke="#0f172a" strokeWidth="2.5" />
          <text x="134" y="55" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0f172a">
            !
          </text>
        </g>
      );
    case 'sign-stop-generic':
      return (
        <g>
          <polygon points="48,20 76,20 92,36 92,64 76,80 48,80 32,64 32,36" fill="#dc2626" stroke="#ffffff" strokeWidth="3" />
          <text x="62" y="56" textAnchor="middle" fontSize="16" fontWeight="800" fill="#ffffff">
            STOP
          </text>
          <polygon points="134,18 164,48 134,78 104,48" fill="#facc15" stroke="#0f172a" strokeWidth="2.5" />
          <text x="134" y="55" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0f172a">
            !
          </text>
        </g>
      );
    case 'sign-eu-warn':
      return (
        <g>
          <polygon points="56,18 90,78 22,78" fill="#ffffff" stroke="#dc2626" strokeWidth="5.5" strokeLinejoin="round" />
          <text x="56" y="67" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a">
            !
          </text>
          <circle cx="132" cy="48" r="25" fill="#ffffff" stroke="#dc2626" strokeWidth="5.5" />
          <text x="132" y="55" textAnchor="middle" fontSize="20" fontWeight="800" fill="#0f172a">
            50
          </text>
        </g>
      );
    case 'sign-eu-yellow':
      return (
        <g>
          <polygon points="56,18 90,78 22,78" fill="#facc15" stroke="#dc2626" strokeWidth="5.5" strokeLinejoin="round" />
          <text x="56" y="67" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a">
            !
          </text>
          <circle cx="132" cy="48" r="25" fill="#ffffff" stroke="#dc2626" strokeWidth="5.5" />
          <text x="132" y="55" textAnchor="middle" fontSize="20" fontWeight="800" fill="#0f172a">
            50
          </text>
        </g>
      );
    case 'sign-co':
      return (
        <g>
          <polygon points="48,20 76,20 92,36 92,64 76,80 48,80 32,64 32,36" fill="#dc2626" stroke="#ffffff" strokeWidth="3" />
          <text x="62" y="56" textAnchor="middle" fontSize="16" fontWeight="800" fill="#ffffff">
            PARE
          </text>
          {/* Yellow diamond */}
          <polygon points="134,18 164,48 134,78 104,48" fill="#facc15" stroke="#0f172a" strokeWidth="2.5" />
          <text x="134" y="52" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">
            CO
          </text>
        </g>
      );
    case 'sign-mx':
      return (
        <g>
          <polygon points="74,16 106,16 124,34 124,66 106,84 74,84 56,66 56,34" fill="#dc2626" stroke="#ffffff" strokeWidth="3.5" />
          <text x="90" y="57" textAnchor="middle" fontSize="20" fontWeight="800" fill="#ffffff">
            ALTO
          </text>
        </g>
      );
    case 'sign-us':
      return (
        <g>
          <rect x="58" y="12" width="64" height="76" rx="5" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          <text x="90" y="29" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">
            SPEED
          </text>
          <text x="90" y="41" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">
            LIMIT
          </text>
          <text x="90" y="75" textAnchor="middle" fontSize="30" fontWeight="800" fill="#0f172a">
            55
          </text>
        </g>
      );
    case 'sign-ca':
      return (
        <g>
          <rect x="56" y="12" width="68" height="76" rx="5" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          <text x="90" y="30" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0f172a">
            MAXIMUM
          </text>
          <text x="90" y="64" textAnchor="middle" fontSize="26" fontWeight="800" fill="#0f172a">
            100
          </text>
          <text x="90" y="78" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">
            km/h
          </text>
        </g>
      );
    case 'sign-se':
    case 'sign-fi':
    case 'sign-no': {
      const warnBg = svgId === 'sign-no' ? '#ffffff' : '#facc15';
      const stripes = svgId === 'sign-fi' ? 5 : 4;
      return (
        <g>
          {/* Warning triangle */}
          <polygon points="56,16 90,78 22,78" fill={warnBg} stroke="#dc2626" strokeWidth="5.5" strokeLinejoin="round" />
          <text x="56" y="67" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a">
            !
          </text>
          {/* Blue pedestrian sign */}
          <rect x="108" y="18" width="52" height="62" rx="4" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2" />
          <polygon points="134,26 152,70 116,70" fill="#ffffff" />
          {/* Stripes */}
          {Array.from({ length: stripes }).map((_, i) => (
            <rect
              key={i}
              x={120 + i * (28 / stripes)}
              y="62"
              width={Math.max(2.5, 18 / stripes)}
              height="7"
              fill="#0f172a"
            />
          ))}
          <text x="134" y="92" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#94a3b8">
            {stripes} listras
          </text>
        </g>
      );
    }
    case 'sign-pl':
      return (
        <g>
          <polygon points="58,18 92,78 24,78" fill="#facc15" stroke="#dc2626" strokeWidth="5.5" strokeLinejoin="round" />
          <text x="58" y="67" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a">
            !
          </text>
          <rect x="106" y="34" width="56" height="30" rx="3" fill="#15803d" stroke="#ffffff" strokeWidth="2" />
          <text x="134" y="53" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            Łódź
          </text>
        </g>
      );
    case 'sign-cz':
      return (
        <g>
          <polygon points="58,18 92,78 24,78" fill="#ffffff" stroke="#dc2626" strokeWidth="5.5" strokeLinejoin="round" />
          <text x="58" y="67" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a">
            !
          </text>
          <rect x="104" y="34" width="60" height="28" rx="3" fill="#b91c1c" stroke="#ffffff" strokeWidth="2" />
          <text x="134" y="52" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
            ULICE
          </text>
        </g>
      );
    case 'sign-sk':
      return (
        <g>
          <polygon points="58,18 92,78 24,78" fill="#ffffff" stroke="#dc2626" strokeWidth="5.5" strokeLinejoin="round" />
          <text x="58" y="67" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a">
            !
          </text>
          <rect x="104" y="34" width="60" height="28" rx="3" fill="#ffffff" stroke="#dc2626" strokeWidth="3" />
          <text x="134" y="52" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">
            ULICA
          </text>
        </g>
      );
    case 'sign-fr':
      return (
        <g>
          <polygon points="52,18 86,78 18,78" fill="#ffffff" stroke="#dc2626" strokeWidth="5.5" strokeLinejoin="round" />
          <text x="52" y="67" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a">
            !
          </text>
          {/* Town entry sign (white + red border) */}
          <rect x="98" y="20" width="66" height="24" rx="2.5" fill="#ffffff" stroke="#dc2626" strokeWidth="2.8" />
          <text x="131" y="36" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">
            VILLE
          </text>
          {/* Stacked green & blue directional plates */}
          <rect x="98" y="49" width="66" height="14" rx="2" fill="#15803d" stroke="#ffffff" strokeWidth="1.4" />
          <text x="131" y="59" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#ffffff">
            N 12  →
          </text>
          <rect x="98" y="66" width="66" height="14" rx="2" fill="#1d4ed8" stroke="#ffffff" strokeWidth="1.4" />
          <text x="131" y="76" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#ffffff">
            A 6   ↗
          </text>
        </g>
      );
    case 'sign-jp':
      return (
        <g>
          <polygon points="48,18 132,18 90,84" fill="#dc2626" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round" />
          <text x="90" y="43" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff">
            止まれ
          </text>
        </g>
      );
    case 'sign-kr':
      return (
        <g>
          <rect x="26" y="24" width="128" height="52" rx="4" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2.5" />
          <text x="90" y="48" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff">
            세종대로
          </text>
          <text x="90" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="#bfdbfe">
            Sejong-daero
          </text>
        </g>
      );
    case 'ped-es':
    case 'ped-ch':
    case 'ped-fi':
    case 'ped-se':
    case 'ped-pl': {
      const cfg: Record<string, { stripes: number; faceRight?: boolean; belt?: boolean; detachedHead?: boolean; label: string }> = {
        'ped-es': { stripes: 8, belt: true, label: '8 listras (Espanha)' },
        'ped-ch': { stripes: 7, label: '7 listras (Suíça)' },
        'ped-fi': { stripes: 5, detachedHead: true, label: '5 listras (Finlândia)' },
        'ped-se': { stripes: 4, label: '4 listras (Suécia)' },
        'ped-pl': { stripes: 3, faceRight: true, label: '3 listras largas (Polônia)' },
      };
      const c = cfg[svgId];
      const totalW = 46;
      const startX = 90 - totalW / 2;
      const step = totalW / c.stripes;
      const barW = Math.max(2.2, step * 0.56);
      return (
        <g>
          {/* Blue EU pedestrian square sign */}
          <rect x="52" y="8" width="76" height="72" rx="5" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2.5" />
          {/* Inner white triangle */}
          <polygon points="90,15 120,73 60,73" fill="#ffffff" />
          {/* Walking pedestrian silhouette */}
          <g transform={c.faceRight ? 'translate(180,0) scale(-1,1)' : undefined}>
            <circle cx="90" cy={c.detachedHead ? 33 : 35} r="3.4" fill="#0f172a" />
            <line x1="90" y1="39" x2="88" y2="50" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
            {c.belt && <line x1="86.5" y1="45" x2="91.5" y2="45" stroke="#ffffff" strokeWidth="1.2" />}
            {/* Arms */}
            <line x1="89" y1="41" x2="82" y2="46" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="89" y1="41" x2="96" y2="47" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
            {/* Legs */}
            <line x1="88" y1="50" x2="83" y2="61" stroke="#0f172a" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="88" y1="50" x2="95" y2="61" stroke="#0f172a" strokeWidth="2.6" strokeLinecap="round" />
          </g>
          {/* Exact zebra stripes */}
          {Array.from({ length: c.stripes }).map((_, i) => (
            <rect
              key={i}
              x={startX + i * step + (step - barW) / 2}
              y="63"
              width={barW}
              height="7.5"
              rx="0.6"
              fill="#0f172a"
            />
          ))}
          <text x="90" y="93" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">
            {c.label}
          </text>
        </g>
      );
    }
    case 'sign-es':
      return (
        <g>
          <rect x="64" y="14" width="52" height="62" rx="4" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2" />
          <polygon points="90,22 108,66 72,66" fill="#ffffff" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={75 + i * 3.8} y="59" width="2" height="6" fill="#0f172a" />
          ))}
          <text x="90" y="90" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0f172a">
            8 listras
          </text>
        </g>
      );
    case 'sign-gb':
      return (
        <g>
          <circle cx="90" cy="46" r="28" fill="#ffffff" stroke="#dc2626" strokeWidth="6" />
          <text x="90" y="53" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0f172a">
            60
          </text>
          <text x="90" y="90" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">
            MPH
          </text>
        </g>
      );
    case 'sign-ie':
      return (
        <g>
          <rect x="22" y="16" width="84" height="54" rx="4" fill="#15803d" stroke="#ffffff" strokeWidth="2" />
          <text x="64" y="37" textAnchor="middle" fontSize="10" fontStyle="italic" fontWeight="700" fill="#dcfce7">
            Baile Átha Cliath
          </text>
          <text x="64" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">
            DUBLIN
          </text>
          <circle cx="136" cy="44" r="22" fill="#ffffff" stroke="#dc2626" strokeWidth="5" />
          <text x="136" y="46" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
            100
          </text>
          <text x="136" y="56" textAnchor="middle" fontSize="7" fontWeight="700" fill="#475569">
            km/h
          </text>
        </g>
      );
    case 'sign-pe':
      return (
        <g>
          {/* Black/white striped post */}
          {[46, 56, 66, 76, 86].map((y, idx) => (
            <rect key={y} x="86" y={y} width="8" height="10" fill={idx % 2 === 0 ? '#0f172a' : '#f8fafc'} stroke="#475569" strokeWidth="0.6" />
          ))}
          <polygon points="74,10 106,10 120,24 120,44 106,58 74,58 60,44 60,24" fill="#dc2626" stroke="#ffffff" strokeWidth="2.5" />
          <text x="90" y="39" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff">
            PARE
          </text>
        </g>
      );
    case 'sign-de':
      return (
        <g>
          <rect x="28" y="24" width="124" height="52" rx="4" fill="#facc15" stroke="#0f172a" strokeWidth="3" />
          <text x="90" y="48" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">
            BERLIN
          </text>
          <text x="90" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">
            Hauptstraße
          </text>
        </g>
      );
    case 'sign-at':
      return (
        <g>
          <rect x="28" y="24" width="124" height="52" rx="4" fill="#ffffff" stroke="#1d4ed8" strokeWidth="5" />
          <text x="90" y="48" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">
            WIEN
          </text>
          <text x="90" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1d4ed8">
            Gasse / Straße
          </text>
        </g>
      );
    case 'sign-gr':
      return (
        <g>
          <rect x="24" y="22" width="132" height="56" rx="4" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2.5" />
          <text x="90" y="46" textAnchor="middle" fontSize="14" fontWeight="800" fill="#facc15">
            ΑΘΗΝΑ
          </text>
          <text x="90" y="65" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            ATHENS
          </text>
        </g>
      );
    case 'sign-tr':
      return (
        <g>
          <polygon points="74,16 106,16 124,34 124,66 106,84 74,84 56,66 56,34" fill="#dc2626" stroke="#ffffff" strokeWidth="3.5" />
          <text x="90" y="57" textAnchor="middle" fontSize="22" fontWeight="800" fill="#ffffff">
            DUR
          </text>
        </g>
      );
    case 'sign-il':
      return (
        <g>
          <rect x="22" y="16" width="136" height="68" rx="4" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2.5" />
          <text x="90" y="36" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
            ירושלים
          </text>
          <text x="90" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e2e8f0">
            القدس
          </text>
          <text x="90" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill="#facc15">
            JERUSALEM
          </text>
        </g>
      );
    case 'sign-ar-fr':
      return (
        <g>
          <rect x="24" y="22" width="132" height="56" rx="4" fill="#ffffff" stroke="#1d4ed8" strokeWidth="3" />
          <text x="90" y="45" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
            تونس
          </text>
          <text x="90" y="65" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
            TUNIS (FR)
          </text>
        </g>
      );
    case 'sign-ar-en':
      return (
        <g>
          <rect x="24" y="22" width="132" height="56" rx="4" fill="#15803d" stroke="#ffffff" strokeWidth="2.5" />
          <text x="90" y="45" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
            وسط المدينة ←
          </text>
          <text x="90" y="65" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#dcfce7">
            CITY CENTER ←
          </text>
        </g>
      );

    // ==================== LICENSE PLATES ====================
    case 'plate-eu':
      return (
        <g>
          <rect x="20" y="32" width="140" height="36" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="2" />
          <rect x="20" y="32" width="20" height="36" rx="3" fill="#1d4ed8" />
          <circle cx="30" cy="43" r="4.5" fill="none" stroke="#facc15" strokeWidth="1.2" strokeDasharray="2 1.5" />
          <text x="98" y="56" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            AB 12345
          </text>
        </g>
      );
    case 'plate-no':
      return (
        <g>
          {/* White + Green commercial */}
          <rect x="24" y="18" width="132" height="28" rx="3" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
          <rect x="24" y="18" width="16" height="28" rx="2" fill="#1d4ed8" />
          <text x="96" y="37" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            AB 12345
          </text>
          <rect x="24" y="54" width="132" height="28" rx="3" fill="#4ade80" stroke="#15803d" strokeWidth="1.5" />
          <rect x="24" y="54" width="16" height="28" rx="2" fill="#1d4ed8" />
          <text x="96" y="73" textAnchor="middle" fontSize="12" fontWeight="800" fill="#052e16" fontFamily="monospace">
            VAN VERDE
          </text>
        </g>
      );
    case 'plate-br':
      return (
        <g>
          <rect x="26" y="26" width="128" height="48" rx="5" fill="#ffffff" stroke="#475569" strokeWidth="2" />
          <rect x="26" y="26" width="128" height="13" rx="4" fill="#1d4ed8" />
          <text x="90" y="35.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="#ffffff">
            BRASIL
          </text>
          <text x="90" y="61" textAnchor="middle" fontSize="19" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            BRA2E19
          </text>
        </g>
      );
    case 'plate-mercosul':
      return (
        <g>
          <rect x="26" y="26" width="128" height="48" rx="5" fill="#ffffff" stroke="#475569" strokeWidth="2" />
          <rect x="26" y="26" width="128" height="13" rx="4" fill="#1d4ed8" />
          <text x="90" y="35.5" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#ffffff">
            MERCOSUL
          </text>
          <text x="90" y="61" textAnchor="middle" fontSize="19" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            AAA 1234
          </text>
        </g>
      );
    case 'plate-yellow-generic':
      return (
        <g>
          <rect x="34" y="26" width="112" height="48" rx="5" fill="#facc15" stroke="#0f172a" strokeWidth="2.5" />
          <text x="90" y="57" textAnchor="middle" fontSize="19" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            ABC 123
          </text>
        </g>
      );
    case 'plate-white-generic':
      return (
        <g>
          <rect x="34" y="26" width="112" height="48" rx="5" fill="#ffffff" stroke="#475569" strokeWidth="2" />
          <text x="90" y="57" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            ABC-482
          </text>
        </g>
      );
    case 'plate-co':
      return (
        <g>
          <rect x="36" y="24" width="108" height="52" rx="5" fill="#facc15" stroke="#0f172a" strokeWidth="2.5" />
          <text x="90" y="55" textAnchor="middle" fontSize="20" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            ABC 123
          </text>
          <text x="90" y="69" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a">
            BOGOTÁ D.C.
          </text>
        </g>
      );
    case 'plate-mx':
    case 'plate-us':
    case 'plate-ca':
    case 'plate-au':
    case 'plate-nz':
    case 'plate-za':
      return (
        <g>
          <rect x="34" y="26" width="112" height="48" rx="5" fill="#ffffff" stroke="#475569" strokeWidth="2" />
          {svgId === 'plate-mx' && <rect x="34" y="26" width="112" height="10" rx="4" fill="#15803d" />}
          {svgId === 'plate-us' && <rect x="34" y="26" width="112" height="10" rx="4" fill="#2563eb" />}
          {svgId === 'plate-ca' && <rect x="34" y="26" width="112" height="10" rx="4" fill="#dc2626" />}
          <text x="90" y="58" textAnchor="middle" fontSize="17" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            {svgId.replace('plate-', '').toUpperCase()}-482
          </text>
        </g>
      );
    case 'plate-pt':
      return (
        <g>
          <rect x="20" y="32" width="140" height="36" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="2" />
          <rect x="20" y="32" width="18" height="36" rx="3" fill="#1d4ed8" />
          <rect x="142" y="32" width="18" height="36" rx="3" fill="#facc15" />
          <text x="90" y="55" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            AA-12-BB
          </text>
        </g>
      );
    case 'plate-it':
      return (
        <g>
          <rect x="28" y="32" width="124" height="36" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="2" />
          <rect x="28" y="32" width="17" height="36" rx="3" fill="#1d4ed8" />
          <rect x="135" y="32" width="17" height="36" rx="3" fill="#1d4ed8" />
          <text x="90" y="55" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            AB 123CD
          </text>
        </g>
      );
    case 'plate-gb':
      return (
        <g>
          <rect x="28" y="18" width="124" height="27" rx="3" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
          <text x="90" y="36" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            FRENTE BRANCA
          </text>
          <rect x="28" y="54" width="124" height="27" rx="3" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />
          <text x="90" y="72" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            TRÁS AMARELA
          </text>
        </g>
      );
    case 'plate-jp':
      return (
        <g>
          <rect x="34" y="16" width="112" height="30" rx="3" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
          <text x="90" y="36" textAnchor="middle" fontSize="12" fontWeight="800" fill="#15803d" fontFamily="monospace">
            品川 300
          </text>
          <rect x="34" y="54" width="112" height="30" rx="3" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />
          <text x="90" y="74" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            KEI CAR
          </text>
        </g>
      );
    case 'plate-id':
      return (
        <g>
          <rect x="22" y="30" width="136" height="40" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="2" />
          <text x="90" y="53" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff" fontFamily="monospace">
            B 1234 ABC
          </text>
          <text x="90" y="65" textAnchor="middle" fontSize="7" fontWeight="700" fill="#94a3b8">
            3 BLOCOS (ID)
          </text>
        </g>
      );
    case 'plate-my':
      return (
        <g>
          <rect x="24" y="30" width="132" height="40" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="2" />
          <text x="90" y="53" textAnchor="middle" fontSize="16" fontWeight="800" fill="#ffffff" fontFamily="monospace">
            WXY 1234
          </text>
          <text x="90" y="65" textAnchor="middle" fontSize="7" fontWeight="700" fill="#94a3b8">
            2 BLOCOS (MY)
          </text>
        </g>
      );
    case 'plate-ua':
      return (
        <g>
          <rect x="20" y="32" width="140" height="36" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="2" />
          <rect x="20" y="32" width="16" height="18" fill="#2563eb" />
          <rect x="20" y="50" width="16" height="18" fill="#facc15" />
          <text x="94" y="56" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            AA 1234 BB
          </text>
        </g>
      );
    case 'plate-ar':
      return (
        <g>
          <rect x="24" y="28" width="132" height="44" rx="4" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
          <text x="58" y="56" textAnchor="middle" fontSize="16" fontWeight="800" fill="#ffffff" fontFamily="monospace">
            ABC
          </text>
          <circle cx="90" cy="50" r="3.5" fill="#94a3b8" />
          <text x="122" y="56" textAnchor="middle" fontSize="16" fontWeight="800" fill="#ffffff" fontFamily="monospace">
            123
          </text>
        </g>
      );
    case 'plate-ec':
      return (
        <g>
          <rect x="34" y="16" width="112" height="28" rx="3" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
          <text x="90" y="35" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            PBA-1234
          </text>
          <rect x="34" y="54" width="112" height="28" rx="3" fill="#f97316" stroke="#0f172a" strokeWidth="1.5" />
          <text x="90" y="73" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            TÁXI / BUS
          </text>
        </g>
      );
    case 'plate-nl':
      return (
        <g>
          <rect x="20" y="32" width="140" height="36" rx="4" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
          <rect x="20" y="32" width="20" height="36" rx="3" fill="#1d4ed8" />
          <text x="98" y="56" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            AB-123-C
          </text>
        </g>
      );
    case 'plate-be':
      return (
        <g>
          <rect x="20" y="32" width="140" height="36" rx="4" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />
          <rect x="20" y="32" width="20" height="36" rx="3" fill="#1d4ed8" />
          <text x="98" y="56" textAnchor="middle" fontSize="15" fontWeight="800" fill="#b91c1c" fontFamily="monospace">
            1-ABC-234
          </text>
        </g>
      );
    case 'plate-bt':
      return (
        <g>
          <rect x="26" y="28" width="128" height="44" rx="4" fill="#b91c1c" stroke="#0f172a" strokeWidth="2" />
          <text x="90" y="56" textAnchor="middle" fontSize="16" fontWeight="800" fill="#ffffff" fontFamily="monospace">
            BP-1-A123
          </text>
        </g>
      );
    case 'plate-kg':
      return (
        <g>
          <rect x="20" y="32" width="140" height="36" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="2" />
          <rect x="20" y="32" width="22" height="36" rx="3" fill="#dc2626" />
          <text x="31" y="54" textAnchor="middle" fontSize="9" fontWeight="800" fill="#facc15" fontFamily="monospace">
            KG
          </text>
          <text x="99" y="56" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            01 123 ABC
          </text>
        </g>
      );
    case 'plate-qa':
      return (
        <g>
          <rect x="20" y="32" width="140" height="36" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="2" />
          <rect x="20" y="32" width="26" height="36" rx="3" fill="#7f1d1d" />
          <text x="33" y="54" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#ffffff" fontFamily="monospace">
            QAT
          </text>
          <text x="102" y="56" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            123456
          </text>
        </g>
      );
    case 'plate-ru':
      return (
        <g>
          <rect x="22" y="32" width="136" height="36" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="2" />
          <line x1="126" y1="32" x2="126" y2="68" stroke="#475569" strokeWidth="1.5" />
          <text x="74" y="56" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            A 123 BC
          </text>
          <text x="142" y="52" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a" fontFamily="monospace">
            77
          </text>
        </g>
      );

    // ==================== POLES ====================
    case 'pole-br':
    case 'pole-pl':
      return (
        <g>
          <rect x="78" y="8" width="24" height="86" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
          {[16, 28, 40, 52, 64, 76].map((y) => (
            <rect key={y} x="84" y={y} width="12" height="7" rx="1.5" fill="#0f172a" />
          ))}
        </g>
      );
    case 'pole-co':
      return (
        <g>
          {/* Colombian Cross behind sign */}
          <rect x="86" y="14" width="8" height="78" fill="#94a3b8" />
          <polygon points="90,14 126,44 90,74 54,44" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          {/* Metal cross */}
          <rect x="66" y="40" width="48" height="8" rx="1" fill="#334155" />
          <rect x="86" y="22" width="8" height="44" rx="1" fill="#334155" />
        </g>
      );
    case 'pole-mx':
      return (
        <g>
          {/* Octagonal concrete pole */}
          <rect x="80" y="10" width="20" height="82" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
          <line x1="86" y1="10" x2="86" y2="92" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="94" y1="10" x2="94" y2="92" stroke="#94a3b8" strokeWidth="1.2" />
          {/* Octagon top cross-section badge */}
          <polygon points="134,30 144,30 151,37 151,47 144,54 134,54 127,47 127,37" fill="#cbd5e1" stroke="#38bdf8" strokeWidth="2" />
          <text x="139" y="68" textAnchor="middle" fontSize="8" fontWeight="700" fill="#94a3b8">
            8 lados
          </text>
        </g>
      );
    case 'pole-stobie':
      return (
        <g>
          {/* Stobie pole: two dark steel beams with concrete center */}
          <rect x="78" y="10" width="5" height="82" fill="#475569" />
          <rect x="83" y="10" width="14" height="82" fill="#cbd5e1" />
          <rect x="97" y="10" width="5" height="82" fill="#475569" />
          <text x="136" y="54" textAnchor="middle" fontSize="9" fontWeight="700" fill="#94a3b8">
            Aço + Concreto
          </text>
        </g>
      );
    case 'pole-wood':
      return (
        <g>
          <rect x="84" y="12" width="12" height="80" rx="2" fill="#78350f" stroke="#451a03" strokeWidth="1.2" />
          <rect x="54" y="22" width="72" height="6" rx="1" fill="#92400e" />
          <circle cx="62" cy="20" r="3" fill="#cbd5e1" />
          <circle cx="118" cy="20" r="3" fill="#cbd5e1" />
        </g>
      );
    case 'pole-tw':
      return (
        <g>
          <rect x="78" y="8" width="24" height="86" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />
          {[12, 28, 44, 60, 76].map((y) => (
            <polygon
              key={y}
              points={`78,${y} 102,${y - 8} 102,${y} 78,${y + 8}`}
              fill="#0f172a"
            />
          ))}
        </g>
      );
    case 'pole-th':
      return (
        <g>
          <rect x="78" y="8" width="24" height="86" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          {[16, 30, 44, 58, 72].map((y) => (
            <rect key={y} x="86" y={y} width="8" height="9" fill="#1e293b" />
          ))}
        </g>
      );
    case 'pole-my':
      return (
        <g>
          <rect x="81" y="8" width="18" height="86" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.2" />
          <rect x="79" y="38" width="22" height="24" fill="#0f172a" />
          <text x="90" y="53" textAnchor="middle" fontSize="7" fontWeight="700" fill="#ffffff">
            TNB
          </text>
        </g>
      );
    case 'pole-pe':
      return (
        <g>
          {[10, 24, 38, 52, 66, 80].map((y, idx) => (
            <rect
              key={y}
              x="84"
              y={y}
              width="12"
              height="14"
              fill={idx % 2 === 0 ? '#0f172a' : '#f8fafc'}
              stroke="#475569"
              strokeWidth="0.8"
            />
          ))}
        </g>
      );

    // ==================== GOOGLE CAR ====================
    case 'car-antenna':
    case 'car-stubby':
    case 'car-gen3':
    case 'car-gen4':
    case 'car-ua-red':
    case 'car-jp-low':
    case 'car-pickup':
    case 'car-gh-tape':
    case 'car-escort':
    case 'car-snorkel':
    case 'car-shitcam':
    case 'car-lk':
    case 'car-mn-rack':
    case 'car-gt-rack':
    case 'car-do-rack':
      if (svgId === 'car-gt-rack') {
        return (
          <g>
            {/* Top-down silver roof rack with visible side mirrors */}
            <rect x="42" y="20" width="96" height="60" rx="8" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
            <rect x="28" y="26" width="14" height="10" rx="3" fill="#475569" />
            <rect x="138" y="26" width="14" height="10" rx="3" fill="#475569" />
            <line x1="52" y1="30" x2="128" y2="30" stroke="#94a3b8" strokeWidth="5" />
            <line x1="52" y1="70" x2="128" y2="70" stroke="#94a3b8" strokeWidth="5" />
            <line x1="60" y1="22" x2="60" y2="78" stroke="#64748b" strokeWidth="4" />
            <line x1="120" y1="22" x2="120" y2="78" stroke="#64748b" strokeWidth="4" />
            <text x="90" y="54" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0f172a">
              RACK + ESPELHOS
            </text>
          </g>
        );
      }
      if (svgId === 'car-do-rack') {
        return (
          <g>
            {/* Top-down roof rack with thick black rubber blocks */}
            <rect x="38" y="18" width="104" height="64" rx="8" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
            <line x1="48" y1="30" x2="132" y2="30" stroke="#94a3b8" strokeWidth="5" />
            <line x1="48" y1="70" x2="132" y2="70" stroke="#94a3b8" strokeWidth="5" />
            <rect x="52" y="24" width="22" height="12" rx="2" fill="#09090b" />
            <rect x="106" y="24" width="22" height="12" rx="2" fill="#09090b" />
            <rect x="52" y="64" width="22" height="12" rx="2" fill="#09090b" />
            <rect x="106" y="64" width="22" height="12" rx="2" fill="#09090b" />
            <text x="90" y="54" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0f172a">
              RACK BARRA PRETA
            </text>
          </g>
        );
      }
      if (svgId === 'car-gh-tape') {
        return (
          <g>
            {/* Top-down roof rack view with Ghana Black Tape */}
            <rect x="38" y="18" width="104" height="64" rx="8" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
            <line x1="48" y1="30" x2="132" y2="30" stroke="#94a3b8" strokeWidth="5" />
            <line x1="48" y1="70" x2="132" y2="70" stroke="#94a3b8" strokeWidth="5" />
            <line x1="56" y1="22" x2="56" y2="78" stroke="#64748b" strokeWidth="4" />
            <line x1="124" y1="22" x2="124" y2="78" stroke="#64748b" strokeWidth="4" />
            {/* Iconic BLACK TAPE on front-right bar */}
            <rect x="116" y="22" width="16" height="16" rx="2" fill="#09090b" stroke="#facc15" strokeWidth="1.5" />
            <text x="90" y="55" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">
              FITA PRETA (GANA)
            </text>
          </g>
        );
      }
      if (svgId === 'car-escort') {
        return (
          <g>
            {/* Follow police car */}
            <path d="M40,72 L52,50 L124,50 L140,72 Z" fill="#1e3a8a" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="34" y="68" width="112" height="16" rx="4" fill="#1d4ed8" />
            <rect x="74" y="42" width="16" height="8" rx="2" fill="#ef4444" />
            <rect x="90" y="42" width="16" height="8" rx="2" fill="#38bdf8" />
            <circle cx="58" cy="84" r="8.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
            <circle cx="122" cy="84" r="8.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
            <text x="90" y="28" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">
              ESCOLTA POLICIAL
            </text>
          </g>
        );
      }
      if (svgId === 'car-snorkel') {
        return (
          <g>
            <path d="M36,72 L48,50 L122,50 L142,72 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
            <rect x="30" y="68" width="120" height="16" rx="5" fill="#94a3b8" />
            {/* Iconic black snorkel */}
            <path d="M126,66 L126,32 L118,32" fill="none" stroke="#09090b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="56" cy="84" r="9" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="124" cy="84" r="9" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
            <text x="72" y="30" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">
              SNORKEL (KE)
            </text>
          </g>
        );
      }
      if (svgId === 'car-shitcam') {
        return (
          <g>
            <rect x="14" y="10" width="152" height="80" rx="6" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
            <ellipse cx="90" cy="74" rx="52" ry="18" fill="#64748b" opacity="0.7" />
            <ellipse cx="90" cy="74" rx="34" ry="11" fill="#334155" opacity="0.75" />
            <text x="90" y="34" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">
              SHITCAM (ÍNDIA)
            </text>
            <text x="90" y="48" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#475569">
              Borrão circular gigante
            </text>
          </g>
        );
      }
      if (svgId === 'car-lk') {
        return (
          <g>
            <rect x="34" y="24" width="38" height="52" fill="#1d4ed8" />
            <rect x="72" y="24" width="36" height="52" fill="#ffffff" />
            <rect x="108" y="24" width="38" height="52" fill="#dc2626" />
            <rect x="34" y="24" width="112" height="52" fill="none" stroke="#0f172a" strokeWidth="2" />
            <text x="90" y="90" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0f172a">
              LISTRAS SRI LANKA
            </text>
          </g>
        );
      }
      if (svgId === 'car-mn-rack') {
        return (
          <g>
            <path d="M36,74 L48,54 L122,54 L142,74 Z" fill="#475569" stroke="#1e293b" strokeWidth="1.5" />
            <rect x="30" y="70" width="120" height="14" rx="4" fill="#334155" />
            {/* Expedition roof rack + bags */}
            <rect x="46" y="42" width="76" height="12" rx="2" fill="#d97706" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="60" y1="42" x2="60" y2="54" stroke="#0f172a" strokeWidth="2" />
            <line x1="108" y1="42" x2="108" y2="54" stroke="#0f172a" strokeWidth="2" />
            <circle cx="56" cy="84" r="8.5" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="124" cy="84" r="8.5" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
            <text x="90" y="28" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">
              RACK EXPEDIÇÃO (MN)
            </text>
          </g>
        );
      }
      if (svgId === 'car-pickup') {
        return (
          <g>
            {/* Pickup truck silhouette (Ecuador Gen 4) */}
            <rect x="26" y="60" width="60" height="22" rx="2" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
            <path d="M86,82 L86,48 L122,48 L138,62 L152,64 L152,82 Z" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
            <polygon points="92,52 119,52 130,62 92,62" fill="#94a3b8" />
            <circle cx="52" cy="83" r="9.5" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="130" cy="83" r="9.5" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
            {/* Camera rig in bed/cab */}
            <rect x="76" y="30" width="5" height="30" fill="#475569" />
            <circle cx="78.5" cy="26" r="7.5" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.2" />
            <text x="142" y="28" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">
              PICKUP
            </text>
          </g>
        );
      }
      return (
        <g>
          {/* Car silhouette */}
          <path
            d="M36,72 L48,50 L122,50 L142,72 Z"
            fill={svgId === 'car-ua-red' ? '#b91c1c' : '#334155'}
            stroke="#64748b"
            strokeWidth="1.5"
          />
          <rect
            x="30"
            y="68"
            width="120"
            height="16"
            rx="5"
            fill={svgId === 'car-ua-red' ? '#dc2626' : '#475569'}
          />
          <circle cx="56" cy="84" r="9" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
          <circle cx="124" cy="84" r="9" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
          {/* Camera pod */}
          <rect
            x="82"
            y={svgId === 'car-jp-low' ? 42 : 34}
            width="6"
            height={svgId === 'car-jp-low' ? 8 : 16}
            fill="#94a3b8"
          />
          <circle
            cx="85"
            cy={svgId === 'car-jp-low' ? 39 : 30}
            r="8"
            fill={svgId === 'car-gen4' ? '#38bdf8' : '#e2e8f0'}
          />
          {/* Antenna */}
          {(svgId === 'car-antenna' || svgId === 'car-ua-red') && (
            <line x1="112" y1="50" x2="122" y2="12" stroke="#e2e8f0" strokeWidth="2" />
          )}
          {svgId === 'car-stubby' && (
            <line x1="112" y1="50" x2="115" y2="36" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
          )}
          <text x="148" y="30" textAnchor="middle" fontSize="10" fontWeight="800" fill="#64748b">
            {svgId === 'car-gen4'
              ? 'GEN 4'
              : svgId === 'car-antenna'
                ? 'ANTENA'
                : svgId === 'car-stubby'
                  ? 'STUBBY'
                  : svgId === 'car-ua-red'
                    ? 'UA RED'
                    : svgId === 'car-jp-low'
                      ? 'LOWCAM'
                      : 'GEN 3'}
          </text>
        </g>
      );

    // ==================== VEGETATION & LANDSCAPE ====================
    case 'veg-babacu':
      return (
        <g>
          <rect x="0" y="0" width="180" height="72" fill="#bae6fd" />
          <rect x="0" y="72" width="180" height="28" fill="#84cc16" />
          {/* Tall straight trunk + upright feather shuttlecock fronds */}
          <rect x="86" y="42" width="8" height="36" fill="#78350f" />
          <path d="M90,44 Q64,14 48,18 M90,44 Q74,8 66,8 M90,44 Q90,6 90,6 M90,44 Q106,8 114,8 M90,44 Q116,14 132,18" stroke="#15803d" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <text x="90" y="92" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1e293b">
            BABAÇU (PENACHO)
          </text>
        </g>
      );
    case 'veg-carnauba':
      return (
        <g>
          <rect x="0" y="0" width="180" height="72" fill="#fef3c7" />
          <rect x="0" y="72" width="180" height="28" fill="#d6d3d1" />
          {/* Thin trunk + spiky fan spheres */}
          <rect x="87" y="34" width="6" height="44" fill="#92400e" />
          <circle cx="90" cy="30" r="17" fill="#4d7c0f" opacity="0.9" />
          <path d="M90,30 L68,18 M90,30 L112,18 M90,30 L66,34 M90,30 L114,34 M90,30 L90,8" stroke="#84cc16" strokeWidth="2.5" />
          <text x="90" y="92" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1e293b">
            CARNAÚBA (LEQUE)
          </text>
        </g>
      );
    case 'veg-palmeira-canaria':
      return (
        <g>
          <rect x="0" y="0" width="180" height="72" fill="#dbeafe" />
          <rect x="0" y="72" width="180" height="28" fill="#ca8a04" />
          {/* Thick textured trunk + dense pineapple crown */}
          <rect x="82" y="42" width="16" height="36" rx="2" fill="#78350f" />
          <path d="M90,42 Q50,24 38,44 M90,42 Q56,12 52,22 M90,42 Q90,8 90,14 M90,42 Q124,12 128,22 M90,42 Q130,24 142,44" stroke="#166534" strokeWidth="5" fill="none" strokeLinecap="round" />
          <text x="90" y="92" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1e293b">
            CANÁRIAS / TAMAREIRA
          </text>
        </g>
      );
    case 'veg-coqueiro':
      return (
        <g>
          <rect x="0" y="0" width="180" height="72" fill="#7dd3fc" />
          <rect x="0" y="72" width="180" height="28" fill="#22c55e" />
          {/* Curved coconut trunk */}
          <path d="M84,78 Q78,52 94,32" stroke="#78350f" strokeWidth="6" fill="none" />
          <path d="M94,32 Q66,24 58,40 M94,32 Q74,14 70,22 M94,32 Q114,14 120,24 M94,32 Q122,26 128,44" stroke="#15803d" strokeWidth="4" fill="none" strokeLinecap="round" />
          <text x="90" y="92" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1e293b">
            COQUEIRO / DENDEZEIRO
          </text>
        </g>
      );
    case 'veg-araucaria':
      return (
        <g>
          <rect x="0" y="0" width="180" height="72" fill="#bae6fd" />
          <rect x="0" y="72" width="180" height="28" fill="#4d7c0f" />
          {/* Bare straight trunk + flat candelabra crown */}
          <rect x="86" y="26" width="8" height="52" fill="#57534e" />
          <path d="M90,34 L48,24 M90,34 L132,24 M90,26 L62,16 M90,26 L118,16" stroke="#14532d" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="54" cy="22" rx="16" ry="5" fill="#166534" />
          <ellipse cx="126" cy="22" rx="16" ry="5" fill="#166534" />
          <ellipse cx="90" cy="14" rx="22" ry="6" fill="#15803d" />
          <text x="90" y="92" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fafaf9">
            ARAUCÁRIA (TAÇA PLANA)
          </text>
        </g>
      );
    case 'veg-pinheiro-manso':
      return (
        <g>
          <rect x="0" y="0" width="180" height="72" fill="#fef08a" />
          <rect x="0" y="72" width="180" height="28" fill="#a16207" />
          <path d="M88,78 L88,42 M88,44 L70,34 M88,44 L108,34" stroke="#78350f" strokeWidth="5" fill="none" />
          {/* Dense rounded umbrella canopy */}
          <ellipse cx="90" cy="28" rx="46" ry="14" fill="#15803d" />
          <ellipse cx="90" cy="22" rx="34" ry="10" fill="#166534" />
          <text x="90" y="92" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fef9c3">
            PINHEIRO MEDITERRÂNEO
          </text>
        </g>
      );
    case 'veg-taiga':
      return (
        <g>
          <rect x="0" y="0" width="180" height="72" fill="#cbd5e1" />
          <rect x="0" y="72" width="180" height="28" fill="#365314" />
          {/* Narrow pointed boreal spruces */}
          <polygon points="52,14 40,72 64,72" fill="#14532d" />
          <polygon points="90,8 75,72 105,72" fill="#166534" />
          <polygon points="128,16 116,72 140,72" fill="#14532d" />
          <text x="90" y="92" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#f8fafc">
            TAIGA / ESPRUCE FINO
          </text>
        </g>
      );
    case 'veg-betula':
      return (
        <g>
          <rect x="0" y="0" width="180" height="72" fill="#e2e8f0" />
          <rect x="0" y="72" width="180" height="28" fill="#65a30d" />
          {/* White bark trunks with black marks */}
          <rect x="54" y="22" width="8" height="54" fill="#f8fafc" stroke="#334155" strokeWidth="1" />
          <rect x="86" y="18" width="9" height="58" fill="#f8fafc" stroke="#334155" strokeWidth="1" />
          <rect x="118" y="24" width="8" height="52" fill="#f8fafc" stroke="#334155" strokeWidth="1" />
          <line x1="55" y1="44" x2="61" y2="44" stroke="#0f172a" strokeWidth="2" />
          <line x1="87" y1="38" x2="94" y2="38" stroke="#0f172a" strokeWidth="2" />
          <line x1="87" y1="54" x2="93" y2="54" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="90" cy="18" rx="48" ry="14" fill="#4d7c0f" opacity="0.85" />
          <text x="90" y="92" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#f8fafc">
            BÉTULA (TRONCO BRANCO)
          </text>
        </g>
      );
    case 'veg-eucalipto':
      return (
        <g>
          <rect x="0" y="0" width="180" height="72" fill="#bae6fd" />
          <rect x="0" y="72" width="180" height="28" fill="#b45309" />
          <path d="M88,78 L88,36 M88,52 L66,34 M88,46 L112,30" stroke="#cbd5e1" strokeWidth="5" fill="none" strokeLinecap="round" />
          <ellipse cx="64" cy="28" rx="18" ry="12" fill="#4d7c0f" opacity="0.8" />
          <ellipse cx="110" cy="24" rx="22" ry="14" fill="#3f6212" opacity="0.8" />
          <ellipse cx="88" cy="18" rx="20" ry="12" fill="#65a30d" opacity="0.75" />
          <text x="90" y="92" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fef3c7">
            EUCALIPTO (CASCA CLARA)
          </text>
        </g>
      );
    case 'veg-acacia':
      return (
        <g>
          <rect x="0" y="0" width="180" height="72" fill="#fde68a" />
          <rect x="0" y="72" width="180" height="28" fill="#a16207" />
          <path d="M90,76 L90,46 M90,46 L52,32 M90,46 L128,32" stroke="#451a03" strokeWidth="4" fill="none" />
          <ellipse cx="90" cy="28" rx="56" ry="8" fill="#365314" />
          <text x="90" y="92" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fef3c7">
            ACÁCIA (COPA RASA)
          </text>
        </g>
      );
    case 'veg-baoba':
      return (
        <g>
          <rect x="0" y="0" width="180" height="72" fill="#fed7aa" />
          <rect x="0" y="72" width="180" height="28" fill="#ca8a04" />
          {/* Huge bottle trunk */}
          <path d="M74,76 Q78,44 76,34 L104,34 Q102,44 106,76 Z" fill="#78350f" stroke="#451a03" strokeWidth="1.5" />
          <path d="M80,34 L62,18 M90,34 L90,12 M100,34 L118,18" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="64" cy="18" rx="14" ry="6" fill="#4d7c0f" />
          <ellipse cx="116" cy="18" rx="14" ry="6" fill="#4d7c0f" />
          <text x="90" y="92" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fef3c7">
            BAOBÁ (TRONCO GIGANTE)
          </text>
        </g>
      );
    case 'veg-cacto':
      return (
        <g>
          <rect x="0" y="0" width="180" height="72" fill="#fef08a" />
          <rect x="0" y="72" width="180" height="28" fill="#d6d3d1" />
          {/* Columnar cactus */}
          <rect x="84" y="18" width="12" height="58" rx="6" fill="#15803d" stroke="#14532d" strokeWidth="1.5" />
          <path d="M84,46 L68,46 L68,30" stroke="#15803d" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M96,40 L112,40 L112,26" stroke="#15803d" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="90" y="92" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1e293b">
            CACTOS COLUNARES
          </text>
        </g>
      );
    case 'veg-pampa':
      return (
        <g>
          <rect x="0" y="0" width="180" height="54" fill="#bae6fd" />
          <path d="M0,56 Q90,46 180,58 L180,100 L0,100 Z" fill="#65a30d" />
          <path d="M0,68 Q90,62 180,70 L180,100 L0,100 Z" fill="#84cc16" />
          <text x="90" y="90" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1e293b">
            PAMPA (CAMPOS SEM ÁRVORES)
          </text>
        </g>
      );
    case 'veg-estepe':
      return (
        <g>
          <rect x="0" y="0" width="180" height="52" fill="#93c5fd" />
          <path d="M0,52 L42,40 L84,50 L132,38 L180,50 L180,70 L0,70 Z" fill="#a8a29e" />
          <rect x="0" y="64" width="180" height="36" fill="#d97706" opacity="0.75" />
          <text x="90" y="90" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1e293b">
            ESTEPE SECA (ÁSIA CENTRAL)
          </text>
        </g>
      );
    case 'veg-tundra-ilha':
      return (
        <g>
          <rect x="0" y="0" width="180" height="48" fill="#cbd5e1" />
          <path d="M0,48 L46,24 L94,46 L142,20 L180,46 L180,74 L0,74 Z" fill="#334155" />
          <path d="M0,62 Q60,52 120,64 T180,60 L180,100 L0,100 Z" fill="#4d7c0f" />
          <text x="90" y="90" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#f8fafc">
            MUSGO &amp; PENHASCO (IS/FO)
          </text>
        </g>
      );
    case 'veg-cerrado':
      return (
        <g>
          <rect x="0" y="0" width="180" height="66" fill="#bae6fd" />
          <rect x="0" y="66" width="180" height="34" fill="#b91c1c" />
          {/* Twisted gnarled cerrado tree + dry tall grass */}
          <path d="M88,72 Q78,56 90,46 Q102,38 82,28 M88,48 L112,34" stroke="#451a03" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <ellipse cx="80" cy="26" rx="18" ry="9" fill="#65a30d" />
          <ellipse cx="112" cy="30" rx="16" ry="8" fill="#4d7c0f" />
          <text x="90" y="92" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fef2f2">
            CERRADO + TERRA VERMELHA
          </text>
        </g>
      );

    default:
      return (
        <text x="90" y="54" textAnchor="middle" fontSize="12" fill="#64748b">
          {svgId}
        </text>
      );
  }
}
