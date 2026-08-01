import React, { useState } from 'react';
import { Lightbulb, Loader } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const Validate = () => {
  const [formData, setFormData] = useState({ idea: '', industry: '', targetMarket: '' });
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post('/validate/idea', formData);
      setReport(response.data.data);
      toast.success('Idea validated successfully!');
    } catch (error) {
      toast.error('Failed to validate idea');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
            <Lightbulb className="w-10 h-10 text-yellow-500" />
            Validate Your Startup Idea
          </h1>
          <p className="text-gray-600 text-lg">Get AI-powered analysis in minutes</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Idea</label>
                <textarea
                  name="idea"
                  value={formData.idea}
                  onChange={handleChange}
                  placeholder="Describe your startup idea..."
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
                <input
                  type="text"
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  placeholder="e.g., Healthcare, FinTech"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Target Market</label>
                <input
                  type="text"
                  name="targetMarket"
                  value={formData.targetMarket}
                  onChange={handleChange}
                  placeholder="e.g., B2B, Startups"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (<><Loader className="w-5 h-5 animate-spin" /> Analyzing...</>) : 'Validate Idea'}
              </button>
            </form>
          </div>

          {report && (
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Validation Report</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-gray-600 uppercase">Idea Score</h3>
                  <p className="text-3xl font-bold text-indigo-600">{report.analysis.ideaScore}/10</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-600 uppercase">Market Size</h3>
                  <p className="text-lg text-gray-800">{report.analysis.marketSize}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-600 uppercase">Timeline</h3>
                  <p className="text-lg text-gray-800">{report.analysis.timeToMarket}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-600 uppercase">Recommended Funding</h3>
                  <p className="text-lg text-gray-800">{report.analysis.fundingEstimate}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Validate;
