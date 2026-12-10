import React, { useState } from 'react';
import { CountryCode } from '../types/geo';

interface CountryFlagProps {
  code: CountryCode;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<CountryFlagProps['size']>, string> = {
  xs: 'w-5 h-3.5',
  sm: 'w-6 h-4',
  md: 'w-8 h-[22px]',
  lg: 'w-14 h-10',
};

export const CountryFlag: React.FC<CountryFlagProps> = ({
  code,
  name,
  size = 'sm',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);
  const iso = code.toLowerCase();

  if (failed) {
    return (
      <span
        className={`inline-flex items-center justify-center font-mono text-[10px] font-bold bg-[#171513] text-[#FAF7F0] px-1 ${SIZE_CLASSES[size]} ${className}`}
      >
        {code}
      </span>
    );
  }

  return (
    <img
      src={`https://flagcdn.com/${iso}.svg`}
      alt={name ? `Bandeira de ${name}` : `Bandeira ${code}`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`inline-block shrink-0 object-cover border border-[#171513]/30 bg-white ${SIZE_CLASSES[size]} ${className}`}
    />
  );
};
