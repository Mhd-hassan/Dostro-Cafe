import { NavLink } from 'react-router-dom';

export interface NavItem {
  to: string;
  label: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/menu', label: 'Menu' },
  { to: '/locations', label: 'Locations' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/franchise', label: 'Franchise' },
  { to: '/contact', label: 'Contact Us' },
];

interface DesktopNavigationProps {
  className?: string;
}

export function DesktopNavigation({ className = '' }: DesktopNavigationProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className={`items-center gap-4 xl:gap-6 ${className}`}
    >
      {PRIMARY_NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            `relative shrink-0 whitespace-nowrap py-1 text-[12px] font-medium tracking-[0.05em] transition-colors duration-200 xl:text-[13px] ${
              isActive
                ? 'text-[#E6C98A]'
                : 'text-[#F6F0E4]/90 hover:text-[#E6C98A]'
            }`
          }
        >
          {({ isActive }) => (
            <>
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[#C9A45C] transition-transform duration-200 ${
                  isActive ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

interface MobileNavigationProps {
  onNavigate: () => void;
}

export function MobileNavigation({ onNavigate }: MobileNavigationProps) {
  return (
    <div className="flex flex-col divide-y divide-[#C9A45C]/15">
      {PRIMARY_NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          onClick={onNavigate}
          className={({ isActive }) =>
            `py-3.5 text-sm font-medium tracking-[0.07em] transition-colors ${
              isActive ? 'text-[#E6C98A]' : 'text-[#F6F0E4] hover:text-[#E6C98A]'
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </div>
  );
}
