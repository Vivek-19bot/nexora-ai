'use client';

import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubscribing(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubscribeStatus('success');
      setEmail('');
      setTimeout(() => setSubscribeStatus('idle'), 3000);
    } catch {
      setSubscribeStatus('error');
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <footer className="py-16 px-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold">N</span>
              </div>
              <span className="text-xl font-bold">NextGen AI</span>
            </div>
            <p className="text-gray-400 max-w-xs mb-8">
              The most advanced AI platform for automating enterprise workflows and unlocking data insights.
            </p>
            
            {/* Newsletter */}
            <div className="max-w-sm">
              <h4 className="font-semibold mb-3">Stay updated</h4>
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500/50 transition-all"
                    disabled={isSubscribing}
                  />
                  <button
                    type="submit"
                    disabled={isSubscribing}
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 rounded-xl font-semibold transition-all hover-glow disabled:opacity-50"
                  >
                    {isSubscribing ? 'Subscribing...' : 'Subscribe'}
                  </button>
                </div>
                {subscribeStatus === 'success' && (
                  <p className="text-green-400 text-sm">Thanks for subscribing!</p>
                )}
                {subscribeStatus === 'error' && (
                  <p className="text-red-400 text-sm">Something went wrong, please try again.</p>
                )}
              </form>
            </div>
          </div>
          
          {/* Product Links */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#features" className="hover:text-white transition-all">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition-all">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-all">Enterprise</a></li>
              <li><a href="#" className="hover:text-white transition-all">Changelog</a></li>
            </ul>
          </div>
          
          {/* Resources Links */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-all">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-all">API Reference</a></li>
              <li><a href="#" className="hover:text-white transition-all">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-all">Community</a></li>
            </ul>
          </div>
          
          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-all">About</a></li>
              <li><a href="#" className="hover:text-white transition-all">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-all">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-all">Legal</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-800">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © 2024 NextGen AI. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-all flex items-center gap-2">
              <span className="text-lg">𝕏</span>
              <span className="hidden md:inline">Twitter</span>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-all flex items-center gap-2">
              <span className="text-lg">⌘</span>
              <span className="hidden md:inline">GitHub</span>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-all flex items-center gap-2">
              <span className="text-lg">#</span>
              <span className="hidden md:inline">Discord</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
