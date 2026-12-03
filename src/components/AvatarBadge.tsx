import React from 'react';
import { AVATAR_OPTIONS } from '../utils/ranks';

interface AvatarBadgeProps {
  avatarId: string;
  customUrl?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  glow?: boolean;
}

export const AvatarBadge: React.FC<AvatarBadgeProps> = ({
  avatarId,
  customUrl,
  size = 'md',
  glow = false,
}) => {
  const avatarOption = AVATAR_OPTIONS.find((a) => a.id === avatarId) || AVATAR_OPTIONS[0];

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-11 h-11 text-sm',
    lg: 'w-16 h-16 text-xl',
    xl: 'w-24 h-24 text-3xl',
  };

  if (customUrl) {
    return (
      <div
        className={`relative rounded-full overflow-hidden border-2 border-orange-500/80 bg-[#161824] shrink-0 ${sizeClasses[size]} ${
          glow ? 'shadow-lg shadow-orange-500/30' : ''
        }`}
      >
        <img
          src={customUrl}
          alt="Shinobi Avatar"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-full flex items-center justify-center font-ninja font-black text-white shrink-0 border-2 border-orange-500/80 ${sizeClasses[size]} ${
        glow ? 'shadow-lg shadow-orange-500/30' : ''
      }`}
      style={{
        background: `linear-gradient(135deg, ${avatarOption.color}, #0F111A)`,
      }}
    >
      <span>{avatarOption.symbol}</span>
      <span className="absolute inset-0 rounded-full bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
    </div>
  );
};
