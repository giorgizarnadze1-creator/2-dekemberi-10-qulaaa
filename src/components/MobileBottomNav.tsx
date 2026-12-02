import React from 'react';
import { AppView } from '../types/matchmate';

interface MobileBottomNavProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentView,
  onNavigate,
}) => {
  const isJoinActive = currentView === 'filter' || currentView === 'feed';
  const isPartnerActive = currentView === 'mobile' || currentView === 'landing';
  const isProfileActive = currentView === 'auth';

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-light-surface border-t border-light-outline-variant px-gutter-lg py-2 grid grid-cols-3"
      aria-label="Bottom navigation"
    >
      <button
        type="button"
        onClick={() => onNavigate('feed')}
        className={`flex flex-col items-center gap-0.5 py-1 cursor-pointer ${
          isJoinActive
            ? 'text-light-primary'
            : 'text-light-on-surface-variant hover:text-light-primary'
        }`}
      >
        <span
          className={`material-symbols-outlined text-title-lg ${
            isJoinActive ? 'material-symbols-filled' : ''
          }`}
          aria-hidden="true"
        >
          group_add
        </span>
        <span className="font-label text-label-md">Join</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('mobile')}
        className={`flex flex-col items-center gap-0.5 py-1 cursor-pointer ${
          isPartnerActive
            ? 'text-light-primary'
            : 'text-light-on-surface-variant hover:text-light-primary'
        }`}
      >
        <span
          className={`material-symbols-outlined text-title-lg ${
            isPartnerActive ? 'material-symbols-filled' : ''
          }`}
          aria-hidden="true"
        >
          sports_tennis
        </span>
        <span className="font-label text-label-md">Partner</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('auth')}
        className={`flex flex-col items-center gap-0.5 py-1 cursor-pointer ${
          isProfileActive
            ? 'text-light-primary'
            : 'text-light-on-surface-variant hover:text-light-primary'
        }`}
      >
        <span
          className={`material-symbols-outlined text-title-lg ${
            isProfileActive ? 'material-symbols-filled' : ''
          }`}
          aria-hidden="true"
        >
          person
        </span>
        <span className="font-label text-label-md">Profile</span>
      </button>
    </nav>
  );
};
