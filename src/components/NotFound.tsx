import React from 'react';
import { HardHat, Home, ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6 text-center">
      <div className="max-w-md space-y-6">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500">
          <HardHat className="w-8 h-8" />
        </div>

        <h1 className="text-4xl font-black text-white">404 — Sivua ei löytynyt</h1>

        <p className="text-neutral-400 text-sm leading-relaxed">
          Etsimääsi sivua ei ole olemassa tai se on siirretty. Palaa takaisin Malistan Palvelun etusivulle.
        </p>

        <div className="pt-2">
          <a
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm transition-all shadow-lg shadow-amber-500/20"
          >
            <Home className="w-4 h-4" />
            <span>Palaa etusivulle</span>
          </a>
        </div>
      </div>
    </div>
  );
};
