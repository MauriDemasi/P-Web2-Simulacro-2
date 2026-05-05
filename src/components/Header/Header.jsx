import { TvMinimalPlay } from 'lucide-react';


export default function Header({  }) {
  return (
    <header className="bg-purple-950/65 border-be-4 p-4 shadow-sm font-bold text-brand">
      <nav className="flex items-center gap-[85%]">
        <TvMinimalPlay className="w-8 h-8 text-yellow-200" />
        <h1 className="text-xl text-amber-100">Boletería Express</h1>
      </nav>
    </header>
  );
}
