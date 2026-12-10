import React from 'react';

interface VisualClueSvgProps {
  svgId: string;
  imageUrl?: string;
  alt?: string;
  className?: string;
}

export const VisualClueSvg: React.FC<VisualClueSvgProps> = ({
  svgId,
  imageUrl,
  alt = 'Pista visual',
  className = 'w-full h-28',
}) => {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        className={`${className} object-cover border border-[#171513]/20`}
      />
    );
  }

  return (
    <div
      className={`${className} bg-[#E9E3D5] border border-[#171513]/20 flex items-center justify-center overflow-hidden p-1.5`}
    >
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
            MPH (Reino Unido)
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
            عمّان / دبي
          </text>
          <text x="90" y="65" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#dcfce7">
            AMMAN / DUBAI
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

    default:
      return (
        <text x="90" y="54" textAnchor="middle" fontSize="12" fill="#64748b">
          {svgId}
        </text>
      );
  }
}
