'use client';

import { memo } from 'react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  company: string;
  gradient: string;
}

const testimonials: Testimonial[] = [
  {
    id: 'sarah-chen',
    name: 'Sarah Chen',
    role: 'CTO at TechFlow',
    avatar: 'SC',
    quote: 'NextGen AI reduced our data pipeline latency by 85% and automated 90% of our manual workflows. A game-changer for enterprise data teams.',
    company: 'TechFlow',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'marcus-johnson',
    name: 'Marcus Johnson',
    role: 'Lead Engineer at DataSync',
    avatar: 'MJ',
    quote: 'The predictive analytics features alone paid for the platform within 3 months. Our team can finally focus on strategic work, not repetitive tasks.',
    company: 'DataSync',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 'emily-rodriguez',
    name: 'Emily Rodriguez',
    role: 'Founder at AI Innovate',
    avatar: 'ER',
    quote: 'Enterprise-grade security, SOC 2 compliance, and seamless integration with our existing stack. We couldn\'t have launched without NextGen AI.',
    company: 'AI Innovate',
    gradient: 'from-green-500 to-emerald-500',
  },
];

const companyLogos = [
  'Stripe',
  'Vercel',
  'Linear',
  'Notion',
  'Figma',
  'Slack',
  'Airtable',
  'Zoom',
];

const TestimonialCard = memo(({ testimonial }: { testimonial: Testimonial }) => {
  return (
    <div className="glass rounded-3xl p-8 transition-all duration-150 ease-out hover:bg-white/10 hover:glow group">
      <div className="flex gap-1 mb-6">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className="text-yellow-400 text-xl group-hover:scale-110 transition-transform duration-150 ease-out">★</span>
        ))}
      </div>
      <p className="text-lg text-gray-300 mb-8 leading-relaxed">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center font-bold text-xl`}>
          {testimonial.avatar}
        </div>
        <div>
          <p className="font-semibold">{testimonial.name}</p>
          <p className="text-gray-400 text-sm">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
});

TestimonialCard.displayName = 'TestimonialCard';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Company Logos */}
        <div className="mb-20">
          <p className="text-center text-sm text-gray-500 mb-8 uppercase tracking-wider">Trusted by innovative companies</p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center justify-center">
            {companyLogos.map((company, index) => (
              <div
                key={index}
                className="text-center text-xl font-bold text-gray-500 hover:text-white transition-all duration-150 ease-out cursor-pointer grayscale hover:grayscale-0"
              >
                {company}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What our customers say</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join 2,000+ enterprises already transforming their workflows
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
