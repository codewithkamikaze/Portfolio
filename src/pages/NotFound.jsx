import { Link } from "react-router-dom";
import { Home, Compass } from "lucide-react";

export const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#0b0c16] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a1c2e] via-[#0b0c16] to-[#05050a] flex flex-col items-center justify-center text-white px-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-400 rounded-full animate-ping" />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-indigo-400 rounded-full animate-pulse delay-75" />
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-purple-500 rounded-full animate-pulse delay-150" />
      </div>

      <div className="text-center z-10 max-w-xl mx-auto space-y-8">
        <div className="relative inline-block animate-bounce [animation-duration:3s]">
          <h1 className="text-9xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-purple-600 drop-shadow-[0_0_35px_rgba(168,85,247,0.4)] select-none">
            404
          </h1>
          <Compass className="absolute -top-6 -right-6 w-12 h-12 text-indigo-400 animate-spin [animation-duration:10s] opacity-80" />
        </div>

        <div className="space-y-3">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-purple-100">
            Wait, Where am I?
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-md mx-auto leading-relaxed">
            It looks like you&apos;ve drifted off course. <br />
            The page you&apos;re looking for has vanished into space.
          </p>
        </div>

        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium px-8 py-3.5 rounded-full shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_30px_rgba(147,51,234,0.6)] border border-purple-400/20 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <Home className="w-5 h-5" />
            Back to Home Portfolio
          </Link>
        </div>
      </div>

      <div className="absolute bottom-6 text-center w-full">
        <p className="text-xs tracking-wider text-gray-600 font-medium uppercase">
          Khalil Arian <span className="text-purple-500/60">Portfolio</span>
        </p>
      </div>
    </div>
  );
};