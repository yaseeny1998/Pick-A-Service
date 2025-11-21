import React, { useState } from 'react';
import { Bot, Send, Loader2, AlertCircle } from 'lucide-react';
import { getCleaningConsultation } from '../services/geminiService';

export const AiConsultation: React.FC = () => {
  const [buildingType, setBuildingType] = useState('Commercial');
  const [floors, setFloors] = useState<number>(1);
  const [serviceType, setServiceType] = useState('Glass Cleaning');
  const [message, setMessage] = useState('');
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setAdvice(null);

    try {
      const result = await getCleaningConsultation({
        buildingType,
        floors,
        serviceType,
        message
      });
      setAdvice(result);
    } catch (err) {
      setError('Unable to get consultation at this moment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="consultation" className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
          <div className="bg-slate-900 px-6 py-8 sm:px-10">
            <div className="flex items-center gap-4">
              <div className="bg-brand-500 p-2 rounded-lg">
                <Bot className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">AI Cleaning Consultant</h2>
                <p className="text-brand-200 mt-1">
                  Get a preliminary strategy and advice for your building instantly.
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-6 sm:p-10">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
              
              <div className="sm:col-span-1">
                <label htmlFor="buildingType" className="block text-sm font-medium text-slate-700">Building Type</label>
                <select
                  id="buildingType"
                  value={buildingType}
                  onChange={(e) => setBuildingType(e.target.value)}
                  className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm p-3 border"
                >
                  <option>Commercial</option>
                  <option>Residential</option>
                  <option>Industrial</option>
                  <option>Educational</option>
                </select>
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="floors" className="block text-sm font-medium text-slate-700">Number of Floors</label>
                <input
                  type="number"
                  id="floors"
                  min="1"
                  max="100"
                  value={floors}
                  onChange={(e) => setFloors(parseInt(e.target.value))}
                  className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm p-2.5 border"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="serviceType" className="block text-sm font-medium text-slate-700">Service Required</label>
                <select
                  id="serviceType"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm p-3 border"
                >
                  <option>Glass Cleaning</option>
                  <option>Facade Cleaning</option>
                  <option>Pressure Washing</option>
                  <option>Full Building Maintenance</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="block text-sm font-medium text-slate-700">Additional Details</label>
                <textarea
                  id="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm p-3 border"
                  placeholder="e.g. Specific stains, accessibility issues..."
                />
              </div>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin h-5 w-5 mr-2" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5 mr-2" />
                      Get Expert Advice
                    </>
                  )}
                </button>
              </div>
            </form>

            {error && (
                <div className="mt-6 p-4 bg-red-50 rounded-md flex items-start gap-3 text-red-700">
                    <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                    <p>{error}</p>
                </div>
            )}

            {advice && (
              <div className="mt-8 bg-brand-50 rounded-xl p-6 border border-brand-100 animate-fade-in">
                <h3 className="text-lg font-bold text-brand-900 mb-3">Consultation Result</h3>
                <div className="prose prose-brand text-slate-700 text-sm whitespace-pre-line">
                  {advice}
                </div>
                <div className="mt-4 pt-4 border-t border-brand-200 text-xs text-brand-600 font-medium">
                    * This is an AI-generated estimation. Please contact us for a binding quote.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
