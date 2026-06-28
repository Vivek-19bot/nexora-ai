'use client';

import { useState, useEffect, useCallback } from 'react';

interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  size: 'small' | 'medium' | 'large';
  gradient: string;
}

const features: Feature[] = [
  {
    id: 'data-pipelines',
    title: 'AI Data Pipelines',
    description: 'Automated data ingestion, transformation, and loading from 200+ sources with intelligent schema mapping.',
    icon: '🔄',
    size: 'large',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'predictive-analytics',
    title: 'Predictive Analytics',
    description: 'Machine learning models that forecast trends and anomalies before they impact your business.',
    icon: '📈',
    size: 'medium',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 'workflow-automation',
    title: 'Workflow Automation',
    description: 'No-code builder to create complex automated workflows that span all your systems.',
    icon: '⚙️',
    size: 'medium',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    id: 'neural-monitoring',
    title: 'Neural Monitoring',
    description: 'Real-time performance monitoring for your AI models with automatic retraining triggers.',
    icon: '🧠',
    size: 'large',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    id: 'enterprise-security',
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified, end-to-end encryption, and fine-grained access controls.',
    icon: '🔒',
    size: 'small',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'real-time-insights',
    title: 'Real-Time Insights',
    description: 'Live dashboards with streaming data and AI-powered insights delivered instantly.',
    icon: '⚡',
    size: 'small',
    gradient: 'from-yellow-500 to-orange-500',
  },
];

export default function Features() {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const checkIsMobile = useCallback(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  useEffect(() => {
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, [checkIsMobile]);

  const toggleCard = useCallback((id: string) => {
    setActiveCardId(prev => prev === id ? null : id);
  }, []);

  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Everything You Need</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A complete platform for building, deploying, and scaling intelligent workflows
          </p>
        </div>

        {isMobile ? (
          // Mobile Accordion
          <div className="space-y-4">
            {features.map((feature) => {
              const isActive = activeCardId === feature.id;
              return (
                <div
                  key={feature.id}
                  className="glass rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleCard(feature.id)}
                    className="w-full p-6 flex items-center justify-between text-left hover:bg-white/10 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-2xl`}>
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-bold">{feature.title}</h3>
                    </div>
                    <div className={`transform transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`}>
                      ▼
                    </div>
                  </button>
                  {isActive && (
                    <div className="px-6 pb-6 pt-2">
                      <p className="text-gray-400">{feature.description}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          // Desktop Bento Grid
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[200px]">
            {features.map((feature) => {
              const isActive = activeCardId === feature.id;
              return (
                <div
                  key={feature.id}
                  className={`glass rounded-3xl p-8 cursor-pointer transition-all duration-300 hover:bg-white/10 overflow-hidden relative group ${
                    feature.size === 'large' ? 'md:col-span-2 md:row-span-2' :
                    feature.size === 'medium' ? 'md:col-span-2' : ''
                  }`}
                  onClick={() => toggleCard(feature.id)}
                >
                  {/* Gradient Background on Hover/Active */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`} />
                  
                  <div className="relative z-10">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:gradient-text transition-all duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 mb-6">
                      {feature.description}
                    </p>
                    {isActive && (
                      <div className="mt-4 pt-4 border-t border-white/10">
                        <button className="text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-2">
                          Learn more →
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
