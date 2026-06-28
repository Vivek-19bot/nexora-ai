'use client';

import { useState, useMemo, memo } from 'react';

type Currency = 'USD' | 'INR' | 'EUR';
type BillingCycle = 'monthly' | 'annual';

interface Plan {
  id: string;
  name: string;
  description: string;
  basePrice: number; // USD monthly base
  features: string[];
  cta: string;
  popular: boolean;
}

interface CurrencyConfig {
  symbol: string;
  rate: number;
  name: string;
}

const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Perfect for side projects and experimentation',
    basePrice: 0,
    features: ['10k requests/month', '3 models', 'Community support', '1GB storage'],
    cta: 'Get Started',
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For growing teams and production apps',
    basePrice: 49,
    features: ['1M requests/month', 'All models', 'Priority support', '100GB storage', 'Custom fine-tuning'],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For large organizations with complex needs',
    basePrice: -1, // custom pricing
    features: ['Unlimited requests', 'Dedicated infrastructure', 'SLA guarantee', 'Custom models', 'Onboarding support'],
    cta: 'Contact Sales',
    popular: false,
  },
];

const currencyConfig: Record<Currency, CurrencyConfig> = {
  USD: { symbol: '$', rate: 1, name: 'USD' },
  INR: { symbol: '₹', rate: 83, name: 'INR' },
  EUR: { symbol: '€', rate: 0.92, name: 'EUR' },
};

const PriceDisplay = memo(({ plan, currency, billingCycle }: { plan: Plan; currency: Currency; billingCycle: BillingCycle }) => {
  const { symbol, rate } = currencyConfig[currency];
  const isCustom = plan.basePrice === -1;
  const discountMultiplier = billingCycle === 'annual' ? 0.8 : 1;
  
  const price = useMemo(() => {
    if (isCustom) return null;
    return Math.round(plan.basePrice * rate * discountMultiplier);
  }, [plan.basePrice, rate, discountMultiplier, isCustom]);

  return (
    <div className="mb-6">
      {isCustom ? (
        <span className="text-4xl font-bold">Custom</span>
      ) : (
        <>
          <span className="text-4xl font-bold transition-opacity duration-150 ease-out">
            {symbol}
            {price}
          </span>
          <span className="text-gray-400 transition-opacity duration-150 ease-out">
            /{billingCycle === 'monthly' ? 'month' : 'year'}
          </span>
        </>
      )}
    </div>
  );
});

PriceDisplay.displayName = 'PriceDisplay';

const PricingCard = memo(({ plan, currency, billingCycle }: { plan: Plan; currency: Currency; billingCycle: BillingCycle }) => {
  return (
    <div
      className={`glass rounded-3xl p-8 transition-all duration-150 ease-out relative overflow-hidden ${
        plan.popular ? 'glow border-indigo-500/50' : 'hover:bg-white/10'
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-1 rounded-full text-sm font-semibold">
          Most Popular
        </div>
      )}
      <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
      <PriceDisplay plan={plan} currency={currency} billingCycle={billingCycle} />
      <p className="text-gray-400 mb-8">{plan.description}</p>
      <ul className="space-y-4 mb-8">
        {plan.features.map((feature, fIndex) => (
          <li key={fIndex} className="flex items-center gap-3">
            <span className="text-green-400">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button className={`w-full py-4 rounded-2xl font-semibold transition-all duration-150 ease-out ${
        plan.popular 
          ? 'bg-gradient-to-r from-indigo-500 to-purple-600 hover-glow' 
          : 'glass hover:bg-white/10'
      }`}>
        {plan.cta}
      </button>
    </div>
  );
});

PricingCard.displayName = 'PricingCard';

export default function Pricing() {
  const [currency, setCurrency] = useState<Currency>('USD');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');

  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Simple, transparent pricing</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            No hidden fees. Pay only for what you use.
          </p>

          {/* Toggles */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {/* Currency Switcher */}
            <div className="glass rounded-xl p-1 flex gap-1">
              {(Object.keys(currencyConfig) as Currency[]).map((curr) => (
                <button
                  key={curr}
                  onClick={() => setCurrency(curr)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all duration-150 ease-out ${
                    currency === curr
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600'
                      : 'hover:bg-white/10'
                  }`}
                >
                  {currencyConfig[curr].symbol} {currencyConfig[curr].name}
                </button>
              ))}
            </div>

            {/* Billing Toggle */}
            <div className="glass rounded-xl p-1 flex gap-1 items-center">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-150 ease-out ${
                  billingCycle === 'monthly'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600'
                    : 'hover:bg-white/10'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('annual')}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-150 ease-out ${
                  billingCycle === 'annual'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600'
                    : 'hover:bg-white/10'
                }`}
              >
                Annual
                <span className="ml-2 text-xs bg-green-500/20 text-green-300 px-2 py-0.5 rounded-full">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              currency={currency}
              billingCycle={billingCycle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
