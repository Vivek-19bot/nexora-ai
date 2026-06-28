'use client';

export default function Hero() {
  const trustBadges = [
    'Forbes',
    'TechCrunch',
    'Wired',
    'Bloomberg',
    'CNBC'
  ];

  const stats = [
    { label: 'Enterprises', value: '2,000+' },
    { label: 'Workflows Automated', value: '1M+' },
    { label: 'Hours Saved', value: '10M+' },
    { label: 'Data Sources', value: '200+' }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6 grid-bg overflow-hidden">
      {/* Floating Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '1.5s' }}></div>
      <div className="absolute top-1/2 left-10 w-40 h-40 bg-cyan-500/15 rounded-full blur-2xl animate-float-slow pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-52 h-52 bg-pink-500/15 rounded-full blur-2xl animate-float-reverse pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-sm text-gray-300">Trusted by 2,000+ enterprises</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Automate Your <span className="gradient-text">Enterprise Workflows</span>
            </h1>

            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto lg:mx-0">
              Connect your data systems, automate complex workflows, and unlock actionable insights with our AI-powered platform. No code required.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <button className="bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-4 rounded-2xl font-semibold text-lg hover-glow transition-all w-full sm:w-auto">
                Start Free Trial
              </button>
              <button className="glass px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white/10 transition-all w-full sm:w-auto flex items-center justify-center gap-2">
                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-white/10">
                  ▶
                </span>
                Watch Demo
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mb-12">
              <p className="text-sm text-gray-500 mb-4">Trusted by industry leaders</p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-gray-500 font-bold text-lg">
                {trustBadges.map((badge, index) => (
                  <span key={index} className="hover:text-gray-300 transition-all">
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="text-3xl font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Dashboard Preview */}
          <div className="relative">
            {/* Main Dashboard Card */}
            <div className="glass rounded-3xl p-6 glow animate-float">
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6">
                {/* Dashboard Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <span>●</span>
                    <span>Live</span>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {/* Metric Card 1 */}
                  <div className="glass rounded-xl p-4 hover:bg-white/10 transition-all">
                    <div className="text-xs text-gray-400 mb-1">Active Workflows</div>
                    <div className="text-2xl font-bold gradient-text">247</div>
                    <div className="text-xs text-green-400 mt-1">↑ 12% today</div>
                  </div>
                  {/* Metric Card 2 */}
                  <div className="glass rounded-xl p-4 hover:bg-white/10 transition-all">
                    <div className="text-xs text-gray-400 mb-1">Automation Rate</div>
                    <div className="text-2xl font-bold gradient-text">94%</div>
                    <div className="text-xs text-green-400 mt-1">↑ 3% week</div>
                  </div>
                </div>

                {/* AI Dashboard Mock Cards */}
                <div className="space-y-4">
                  <div className="glass rounded-xl p-4 hover:bg-white/10 transition-all flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-lg">
                      🤖
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Data Sync</div>
                      <div className="text-xs text-gray-400">Salesforce → BigQuery</div>
                    </div>
                    <div className="ml-auto flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                      <span className="text-xs text-gray-400">Running</span>
                    </div>
                  </div>

                  <div className="glass rounded-xl p-4 hover:bg-white/10 transition-all flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-lg">
                      📊
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Report Generation</div>
                      <div className="text-xs text-gray-400">Daily analytics summary</div>
                    </div>
                    <div className="ml-auto flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                      <span className="text-xs text-gray-400">Active</span>
                    </div>
                  </div>

                  <div className="glass rounded-xl p-4 hover:bg-white/10 transition-all flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-lg">
                      🔔
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Anomaly Detection</div>
                      <div className="text-xs text-gray-400">Real-time monitoring</div>
                    </div>
                    <div className="ml-auto flex items-center gap-2">
                      <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
                      <span className="text-xs text-gray-400">Monitoring</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-6 -left-6 glass rounded-2xl p-4 w-48 animate-float-slow" style={{ animationDelay: '0.5s' }}>
              <div className="text-xs text-gray-400 mb-2">Tasks Completed</div>
              <div className="flex items-end gap-1">
                {[30, 45, 25, 50, 40, 55, 35].map((height, i) => (
                  <div
                    key={i}
                    className="w-4 bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t-sm"
                    style={{ height: `${height}px` }}
                  />
                ))}
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 glass rounded-2xl p-4 w-44 animate-float-reverse">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-lg">
                  ✅
                </div>
                <div>
                  <div className="text-sm font-semibold">Workflow Done</div>
                  <div className="text-xs text-gray-400">Just now</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
