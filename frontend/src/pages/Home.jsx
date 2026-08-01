import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, CheckCircle, Users, TrendingUp } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
      <section className="py-20 px-4 text-center text-white">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            ValideX AI
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
          From Idea to Investment — Your AI Co-Founder for the Complete Startup Journey
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link to="/validate" className="bg-indigo-600 hover:bg-indigo-700 px-8 py-3 rounded-lg font-semibold transition">
            🚀 Start Validation
          </Link>
          <Link to="/profile" className="bg-gray-700 hover:bg-gray-600 px-8 py-3 rounded-lg font-semibold transition">
            👤 Build Profile
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-900 bg-opacity-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Your Complete Journey</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Sparkles, title: 'Phase 1: Validate', desc: 'AI validates your startup idea' },
              { icon: CheckCircle, title: 'Phase 2: Profile', desc: 'Build your founder identity' },
              { icon: Users, title: 'Phase 3: Team', desc: 'Find perfect co-founders' },
              { icon: TrendingUp, title: 'Phase 4: Invest', desc: 'Connect with investors' }
            ].map((phase, idx) => {
              const Icon = phase.icon;
              return (
                <div key={idx} className="bg-indigo-900 bg-opacity-30 p-6 rounded-lg border border-indigo-500 border-opacity-30">
                  <Icon className="w-12 h-12 text-indigo-400 mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">{phase.title}</h3>
                  <p className="text-gray-300 text-sm">{phase.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
