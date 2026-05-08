import { ShieldCheck, Users, Sparkles } from 'lucide-react';

const features = [
  {
    name: 'Safe & Secure',
    description: '24/7 security, CCTV surveillance, and biometric access ensure complete peace of mind.',
    icon: ShieldCheck,
  },
  {
    name: 'Vibrant Community',
    description: 'Connect with like-minded individuals in our thoughtfully designed communal spaces.',
    icon: Users,
  },
  {
    name: 'Premium Lifestyle',
    description: 'Experience hassle-free living with top-notch amenities completely managed by us.',
    icon: Sparkles,
  },
];

export function Welcome() {
  return (
    <section id="about" className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl text-balance">
            Welcome to Nisarg Homes, Where Comfort Meets Convenience
          </h2>
          <p className="mt-4 text-base leading-7 text-gray-600">
            We understand that moving away from home is tough. That's why we've created a space 
            that feels just like it. Nisarg Homes isn't just a place to stay; it's a place to live, 
            thrive, and make memories.
          </p>
        </div>

        <div className="mx-auto mt-10 sm:mt-12 lg:mt-16 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-12 lg:max-w-none lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">
                  <feature.icon className="h-6 w-6 text-blue-600" aria-hidden="true" />
                </div>
                <dt className="text-lg font-semibold leading-7 text-gray-900">
                  {feature.name}
                </dt>
                <dd className="mt-2 flex flex-auto flex-col text-sm leading-6 text-gray-600">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
