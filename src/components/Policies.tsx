import { FileText, ShieldAlert, FileCheck, Building } from 'lucide-react';
import { useLocation } from '../LocationContext';

export function Policies() {
  const { activeLocation } = useLocation();

  if (!activeLocation) return null;

  const { rulesAndPolicies, depositInfo, documentsRequired, propertyType, capacity } = activeLocation;

  if (!rulesAndPolicies && !depositInfo && !documentsRequired) return null;

  return (
    <section id="policies" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">
            Rental Information & Policies
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to know before moving into {activeLocation.name}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Rules & Policies */}
          {rulesAndPolicies && rulesAndPolicies.length > 0 && (
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900">Rules & Policies</h3>
              </div>
              <ul className="space-y-4">
                {rulesAndPolicies.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-700">
                    <span className="text-blue-500 mt-1.5">•</span>
                    <span className="leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-8">
            {/* Deposit Info */}
            {depositInfo && (
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                    <FileText className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900">Terms & Deposit</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">{depositInfo}</p>
              </div>
            )}

            {/* Documents Required */}
            {documentsRequired && documentsRequired.length > 0 && (
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                    <FileCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900">Documents Required</h3>
                </div>
                <ul className="space-y-3">
                  {documentsRequired.map((doc, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-700 bg-white px-4 py-3 rounded-lg border border-gray-100 shadow-sm">
                      <FileCheck className="w-5 h-5 text-green-500" />
                      <span className="font-medium">{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Property Info */}
        {(propertyType || capacity) && (
          <div className="mt-8 bg-blue-600 text-white rounded-2xl p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
            {activeLocation.heroImages?.[0]?.url && (
              <div 
                className="absolute inset-0 mix-blend-overlay opacity-10 object-cover w-full h-full"
                style={{ backgroundImage: `url(${activeLocation.heroImages[0].url})`, backgroundPosition: 'center', backgroundSize: 'cover' }}
              />
            )}
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <Building className="w-6 h-6" /> Property Information
              </h3>
              <p className="text-blue-100 text-lg">Detailed specifications for this location.</p>
            </div>
            <div className="relative z-10 flex flex-wrap gap-4">
              {propertyType && (
                <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                  <div className="text-blue-200 text-sm font-medium mb-1">Property Type</div>
                  <div className="font-bold text-xl">{propertyType}</div>
                </div>
              )}
              {capacity && (
                <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                  <div className="text-blue-200 text-sm font-medium mb-1">Total Capacity</div>
                  <div className="font-bold text-xl">{capacity}</div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
