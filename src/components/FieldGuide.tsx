import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { BINS, WASTE_ITEMS, BinId } from '../data/wasteItems';
import { ItemIllustration } from './ItemIllustration';

export const FieldGuide: React.FC = () => {
  const [filterBin, setFilterBin] = useState<BinId | 'all'>('all');
  const [query, setQuery] = useState<string>('');

  const filteredItems = WASTE_ITEMS.filter((item) => {
    const matchesBin = filterBin === 'all' || item.correctBin === filterBin;
    const q = query.trim().toLowerCase();
    const matchesSearch =
      q.length === 0 ||
      item.name.toLowerCase().includes(q) ||
      item.material.toLowerCase().includes(q) ||
      item.resinOrCode.toLowerCase().includes(q) ||
      item.scienceFact.toLowerCase().includes(q);
    return matchesBin && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#DCE3DF] rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-emerald-800">
              Reference Encyclopedia · {WASTE_ITEMS.length} Materials Cataloged
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#16221D] mt-1">
              Material & Contamination Field Guide
            </h1>
            <p className="text-sm text-[#4A5D54] mt-1 max-w-2xl">
              Search any item to inspect its polymer or fiber composition, sorting destination, and
              the most common wishcycling myth.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#4A5D54] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search PET, lithium, pizza..."
              aria-label="Search material field guide"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F8FAF9] border border-[#DCE3DF] rounded-xl text-[#16221D] placeholder:text-[#6E8077] focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>

        {/* Segmented Filter Controls */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EFF3F1] rounded-xl w-fit">
          <button
            type="button"
            onClick={() => setFilterBin('all')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filterBin === 'all'
                ? 'bg-white text-[#16221D] shadow-xs'
                : 'text-[#4A5D54] hover:text-[#16221D]'
            }`}
          >
            All Streams ({WASTE_ITEMS.length})
          </button>
          {BINS.map((bin) => {
            const count = WASTE_ITEMS.filter((i) => i.correctBin === bin.id).length;
            return (
              <button
                key={bin.id}
                type="button"
                onClick={() => setFilterBin(bin.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filterBin === bin.id
                    ? 'bg-white text-[#16221D] shadow-xs'
                    : 'text-[#4A5D54] hover:text-[#16221D]'
                }`}
              >
                {bin.shortLabel} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="bg-white border border-[#DCE3DF] rounded-2xl p-10 text-center">
          <p className="text-base font-semibold text-[#16221D]">No matching materials found</p>
          <p className="text-sm text-[#4A5D54] mt-1">
            Try clearing your search term or switching back to All Streams.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredItems.map((item) => {
            const bin = BINS.find((b) => b.id === item.correctBin)!;
            return (
              <article
                key={item.id}
                className="bg-white border border-[#DCE3DF] rounded-2xl p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-xl bg-[#F8FAF9] border border-[#DCE3DF] flex items-center justify-center shrink-0">
                    <ItemIllustration kind={item.illustrationKey} className="w-13 h-13" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5D54]">
                      <span className="font-mono font-semibold" style={{ color: bin.accentHex }}>
                        {bin.shortLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{item.resinOrCode}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {item.co2eSavedKg.toFixed(2)} kg CO2e
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-[#16221D] mt-1">{item.name}</h2>
                    <div className="text-xs text-[#4A5D54]">{item.material}</div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-[#E6ECE8] text-sm">
                  <p className="text-[#16221D] leading-relaxed">{item.scienceFact}</p>
                  <p className="text-xs text-[#4A5D54] leading-relaxed">
                    <span className="font-semibold text-[#16221D]">Common Myth: </span>
                    {item.commonMyth}
                  </p>
                  {item.prep && (
                    <p className="text-xs font-medium text-amber-800">
                      Prep Step Required: {item.prep.actionLabel} before recycling.
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
