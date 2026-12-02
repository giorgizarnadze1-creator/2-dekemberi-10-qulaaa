import React, { useState } from 'react';
import { Player } from '../types/matchmate';

interface PlayerAvatarProps {
  player: Player;
  sizeClass?: string;
  showRing?: boolean;
}

const VECTOR_PORTRAITS: Record<string, { bg: string; jersey: string; skin: string; hair: string; accent: string }> = {
  p3: {
    bg: '#E7F7F0',
    jersey: '#006948',
    skin: '#E6B89C',
    hair: '#241B18',
    accent: '#68DBA9',
  },
  p4: {
    bg: '#EEF3FF',
    jersey: '#0051D5',
    skin: '#DDA88A',
    hair: '#131B2E',
    accent: '#B4C5FF',
  },
  p5: {
    bg: '#FEF3C7',
    jersey: '#00855D',
    skin: '#F0C7AF',
    hair: '#5C3A21',
    accent: '#F59E0B',
  },
};

export const PlayerAvatar: React.FC<PlayerAvatarProps> = ({
  player,
  sizeClass = 'w-14 h-14',
  showRing = true,
}) => {
  const [imgError, setImgError] = useState(false);

  const ringClass = showRing
    ? `border-2 ${
        player.ringVariant === 'primary'
          ? 'border-light-primary'
          : 'border-light-secondary'
      }`
    : '';

  const palette = VECTOR_PORTRAITS[player.id];

  if (!player.avatarUrl || imgError || palette) {
    const colors = palette || {
      bg: '#E7F7F0',
      jersey: '#006948',
      skin: '#E6B89C',
      hair: '#131B2E',
      accent: '#10B981',
    };

    const isFemale = player.id === 'p5' || player.id === 'p2' || player.id === 'p7';

    return (
      <div
        className={`${sizeClass} rounded-full ${ringClass} overflow-hidden shrink-0 flex items-center justify-center`}
        style={{ backgroundColor: colors.bg }}
      >
        <svg
          viewBox="0 0 80 80"
          className="w-full h-full"
          role="img"
          aria-label={player.name}
        >
          <rect width="80" height="80" fill={colors.bg} />
          {/* Subtle court arc background */}
          <circle cx="40" cy="40" r="34" fill="none" stroke={colors.accent} strokeWidth="1.5" strokeOpacity="0.45" />
          {/* Shoulders / Jersey */}
          <path
            d="M14 80 C16 61, 26 55, 40 55 C54 55, 64 61, 66 80 Z"
            fill={colors.jersey}
          />
          {/* Collar V-neck */}
          <path d="M33 55 L40 64 L47 55 Z" fill="#FFFFFF" fillOpacity="0.9" />
          {/* Neck */}
          <rect x="35" y="45" width="10" height="12" rx="4" fill={colors.skin} />
          {/* Hair back for female styles */}
          {isFemale && (
            <path
              d="M23 36 C22 50, 26 55, 31 56 L49 56 C54 55, 58 50, 57 36 Z"
              fill={colors.hair}
            />
          )}
          {/* Head */}
          <ellipse cx="40" cy="34" rx="13" ry="15" fill={colors.skin} />
          {/* Hair top */}
          {isFemale ? (
            <path
              d="M26 32 C26 20, 34 16, 42 17 C50 18, 54 23, 54 32 C50 26, 44 24, 38 25 C32 26, 28 29, 26 32 Z"
              fill={colors.hair}
            />
          ) : (
            <path
              d="M27 31 C27 19, 34 15, 41 16 C49 17, 53 21, 53 31 C50 26, 45 24, 39 24 C34 24, 29 27, 27 31 Z"
              fill={colors.hair}
            />
          )}
          {/* Sweatband on p3 */}
          {player.id === 'p3' && (
            <rect x="27" y="23" width="26" height="4.5" rx="2" fill="#FFFFFF" />
          )}
          {/* Eyes & Smile */}
          <circle cx="35" cy="34" r="1.5" fill="#131B2E" />
          <circle cx="45" cy="34" r="1.5" fill="#131B2E" />
          <path
            d="M36 40 Q40 43.5 44 40"
            fill="none"
            stroke="#131B2E"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-full ${ringClass} overflow-hidden shrink-0 bg-light-surface-container`}
    >
      <img
        src={player.avatarUrl}
        alt={`${player.name} ${player.distanceLabel} away`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-top"
      />
    </div>
  );
};
