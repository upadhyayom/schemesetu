"use client"; // This tells Next.js this page has interactive buttons

import { useState } from 'react';
import { schemes } from '../data/schemes'; // We import your database here


export default function Home() {
  // These are the "Memory" of the website
  const [searchTerm, setSearchTerm] = useState("");
  const [filterIndustry, setFilterIndustry] = useState("All");

  // This creates the list of industries automatically from your data
  const industries = ["All", ...new Set(schemes.map((s) => s.industry))];

  // This is the Search Logic: It checks if the name matches OR the industry matches
  const filteredSchemes = schemes.filter((scheme) => {
    const matchesSearch = scheme.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIndustry = filterIndustry === "All" || scheme.industry === filterIndustry;
    return matchesSearch && matchesIndustry;
  });

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans">
      
      {/* 1. The Header Section */}
      <div className="max-w-5xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-extrabold text-blue-700 mb-2">🇮🇳 SchemeSetu</h1>
        <p className="text-gray-600 text-lg">Find Government Loans & Grants in seconds.</p>
      </div>

      {/* 2. The Search & Filter Bar */}
      <div className="max-w-5xl mx-auto bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row gap-4 mb-8">
        {/* Search Input */}
        <input
          type="text"
          placeholder="Search... (e.g. Mudra, Farming, Tech)"
          className="flex-1 p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        {/* Dropdown Filter */}
        <select 
          className="p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 bg-white"
          value={filterIndustry}
          onChange={(e) => setFilterIndustry(e.target.value)}
        >
          {industries.map((ind) => (
            <option key={ind} value={ind}>{ind}</option>
          ))}
        </select>
      </div>

      {/* 3. The Results Grid */}
      <div className="max-w-5xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredSchemes.length > 0 ? (
          filteredSchemes.map((scheme) => (
            <div key={scheme.id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border-t-4 border-blue-500 flex flex-col">
              
              {/* Badges */}
              <div className="flex justify-between items-start mb-3">
                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded-full">
                  {scheme.industry}
                </span>
                <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full">
                  {scheme.type}
                </span>
              </div>

              {/* Title & Details */}
              <h2 className="text-lg font-bold text-gray-900 mb-2 leading-tight">{scheme.name}</h2>
              <p className="text-gray-600 text-sm mb-6 flex-grow">{scheme.benefit}</p>

              {/* Button */}
              <a 
                href={scheme.applyLink} 
                target="_blank" 
                className="w-full block text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                Apply Now →
              </a>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-10 text-gray-500">
            No schemes found. Try a different search.
          </div>
        )}
      </div>

    </div>
  );
}