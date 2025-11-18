import { Mountain } from 'lucide-react';

type Page = 'home' | 'routes' | 'guides' | 'contact' | 'route-detail';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const navItems = [
    { id: 'home', label: '首页' },
    { id: 'routes', label: '路线' },
    { id: 'guides', label: '攻略' },
    { id: 'contact', label: '联系我们' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-end">
          <nav className="flex gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as Page)}
                className={`transition-all duration-300 ${
                  currentPage === item.id
                    ? 'text-white border-b-2 border-white'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}