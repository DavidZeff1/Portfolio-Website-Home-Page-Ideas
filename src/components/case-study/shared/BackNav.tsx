import { ArrowLeft } from 'lucide-react';

interface BackNavProps {
  onBack: () => void;
}

export function BackNav({ onBack }: BackNavProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-neutral-600 hover:text-neutral-900 hover:-translate-x-1 transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>
      </div>
    </nav>
  );
}
