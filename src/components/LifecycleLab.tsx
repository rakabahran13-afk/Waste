import React, { useState } from 'react';
import { ArrowRight, AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import { LIFECYCLE_MATERIALS } from '../data/wasteItems';

export const LifecycleLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(LIFECYCLE_MATERIALS[0].id);
  const [collectionRate, setCollectionRate] = useState<number>(68);
  const [contaminationRate, setContaminationRate] = useState<number>(10);
  const [renewableGrid, setRenewableGrid] = useState<number>(35);
  const [photoFailed, setPhotoFailed] = useState<boolean>(false);

  const material =
    LIFECYCLE_MATERIALS.find((m) => m.id === selectedId) || LIFECYCLE_MATERIALS[0];

  // Calculate effective recovery for 1,000 kg (1 metric ton) of material
  const batchRejected = contaminationRate > 20;
  const effectiveRecoveryPct = batchRejected
    ? 0
    : Math.max(0, Math.round(collectionRate * (1 - contaminationRate / 100)));
  const recoveredKg = Math.round((effectiveRecoveryPct / 100) * 1000);
  const landfilledKg = 1000 - recoveredKg;

  // Energy & CO2e for 1,000 kg
  const gridFactor = 1 - (renewableGrid / 100) * 0.55;
  const linearCo2Kg = Math.round(1000 * material.virginCo2Kg * gridFactor);
  const circularCo2Kg = Math.round(
    (recoveredKg * material.recycledCo2Kg + landfilledKg * material.virginCo2Kg) * gridFactor
  );
  const co2SavedKg = Math.max(0, linearCo2Kg - circularCo2Kg);
  const co2ReductionPct = linearCo2Kg > 0 ? Math.round((co2SavedKg / linearCo2Kg) * 100) : 0;

  const linearEnergyMwh = ((1000 * material.virginEnergyKwh) / 1000).toFixed(1);
  const circularEnergyMwh = (
    (recoveredKg * material.recycledEnergyKwh + landfilledKg * material.virginEnergyKwh) /
    1000
  ).toFixed(1);

  const resetDefaults = () => {
    setCollectionRate(68);
    setContaminationRate(10);
    setRenewableGrid(35);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white border border-[#DCE3DF] rounded-2xl overflow-hidden">
        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-center">
          <div className="text-xs font-medium text-emerald-800">
            Interactive Life Cycle Assessment (LCA)
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#16221D] mt-1 text-balance">
            Compare Linear vs. Circular Material Flows
          </h1>
          <p className="text-sm sm:text-[15px] text-[#4A5D54] mt-2 leading-relaxed max-w-2xl">
            Select a material stream below and adjust city collection rates, contamination levels,
            and clean grid electricity. Observe why contamination above 20% forces real recovery
            facilities to reject entire loads to landfill.
          </p>

          {/* Material Selector Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-5">
            {LIFECYCLE_MATERIALS.map((m) => {
              const active = m.id === selectedId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedId(m.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#16221D] text-white border-[#16221D]'
                      : 'bg-[#F8FAF9] text-[#4A5D54] border-[#DCE3DF] hover:text-[#16221D]'
                  }`}
                >
                  {m.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 bg-[#F4F6F5] min-h-[180px]">
          {!photoFailed ? (
            <img
              src="/src/assets/images/circular_economy_materials_1796708636518.jpg"
              alt="Sorted aluminum cans, clear glass jars, corrugated cardboard, rich compost, and circuit boards"
              referrerPolicy="no-referrer"
              onError={() => setPhotoFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-center text-xs text-[#4A5D54]">
              Material Stream Reference
            </div>
          )}
        </div>
      </div>

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone: Interactive Visual Stage (60-70%) */}
        <div className="lg:col-span-7 bg-white border border-[#DCE3DF] rounded-2xl p-6 sm:p-8 space-y-7">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E6ECE8]">
            <div>
              <div className="text-xs font-mono text-[#4A5D54]">
                {material.loopType} · Max Loops: {material.maxLoops}
              </div>
              <h2 className="text-xl font-bold text-[#16221D] mt-0.5">
                1,000 kg (1 Metric Ton) Simulation Output
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {batchRejected ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-red-700">
                  <AlertTriangle className="w-4 h-4" />
                  <span>▲ REJECTED AT MRF (&gt;20% CONTAMINATION)</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>● NOMINAL RECOVERY</span>
                </span>
              )}
            </div>
          </div>

          {/* Mass Split Flow Bar */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-emerald-800 font-mono tabular-nums">
                Recovered into Circular Loop: {recoveredKg} kg ({effectiveRecoveryPct}%)
              </span>
              <span className="text-slate-600 font-mono tabular-nums">
                Sent to Landfill: {landfilledKg} kg ({100 - effectiveRecoveryPct}%)
              </span>
            </div>
            <div className="w-full h-5 bg-slate-200 rounded-lg overflow-hidden flex">
              <div
                className="h-full bg-emerald-600 transition-all duration-200"
                style={{ width: `${effectiveRecoveryPct}%` }}
              />
              <div
                className="h-full bg-slate-400 transition-all duration-200"
                style={{ width: `${100 - effectiveRecoveryPct}%` }}
              />
            </div>
          </div>

          {/* Energy & Carbon Comparison Bars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="p-5 rounded-xl bg-[#F8FAF9] border border-[#E6ECE8] space-y-3">
              <div className="text-xs font-semibold text-[#4A5D54]">
                Carbon Footprint (per 1,000 kg)
              </div>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#4A5D54]">100% Virgin Linear</span>
                    <span className="font-mono font-semibold tabular-nums text-[#16221D]">
                      {linearCo2Kg.toLocaleString()} kg CO2e
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-500 w-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-emerald-800 font-medium">Your Circular Mix</span>
                    <span className="font-mono font-semibold tabular-nums text-emerald-800">
                      {circularCo2Kg.toLocaleString()} kg CO2e
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 transition-all duration-200"
                      style={{
                        width: `${
                          linearCo2Kg > 0 ? Math.round((circularCo2Kg / linearCo2Kg) * 100) : 100
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="text-xs font-mono font-semibold text-emerald-700 pt-1 tabular-nums">
                Net Savings: {co2SavedKg.toLocaleString()} kg CO2e ({co2ReductionPct}% reduction)
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#F8FAF9] border border-[#E6ECE8] space-y-3">
              <div className="text-xs font-semibold text-[#4A5D54]">
                Process Electricity Demand
              </div>
              <div className="flex items-baseline justify-between pt-1">
                <div>
                  <div className="text-xs text-[#4A5D54]">Linear Virgin</div>
                  <div className="text-xl font-bold font-mono tabular-nums text-[#16221D]">
                    {linearEnergyMwh} MWh
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#4A5D54]" />
                <div className="text-right">
                  <div className="text-xs text-sky-800 font-medium">Simulated Mix</div>
                  <div className="text-xl font-bold font-mono tabular-nums text-sky-700">
                    {circularEnergyMwh} MWh
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#4A5D54] leading-snug">
                Baseline {material.unitLabel}: {material.virginEnergyKwh} kWh virgin vs.{' '}
                {material.recycledEnergyKwh} kWh recycled.
              </p>
            </div>
          </div>

          {/* Pathway Comparison */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl border border-[#DCE3DF] bg-white">
              <div className="text-xs font-bold text-slate-700 mb-2.5">
                Linear Pathway (Take-Make-Waste)
              </div>
              <ol className="space-y-2 text-xs text-[#4A5D54]">
                {material.stepsLinear.map((step, idx) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-500">0{idx + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40">
              <div className="text-xs font-bold text-emerald-900 mb-2.5">
                Circular Pathway ({material.loopType})
              </div>
              <ol className="space-y-2 text-xs text-emerald-950">
                {material.stepsCircular.map((step, idx) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-emerald-700">0{idx + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Right Zone: Control & Concept Deck */}
        <div className="lg:col-span-5 bg-white border border-[#DCE3DF] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-lg font-bold text-[#16221D]">System Parameters</h3>
            <button
              type="button"
              onClick={resetDefaults}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A5D54] hover:text-[#16221D] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="collection-slider" className="font-medium text-[#16221D]">
                  City Collection Rate
                </label>
                <span className="font-mono font-semibold tabular-nums text-emerald-800">
                  {collectionRate}%
                </span>
              </div>
              <input
                id="collection-slider"
                type="range"
                min={0}
                max={100}
                value={collectionRate}
                onChange={(e) => setCollectionRate(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#4A5D54] mt-1">
                <span>0% (All Landfill)</span>
                <span>50%</span>
                <span>100% Capture</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="contamination-slider" className="font-medium text-[#16221D]">
                  Wishcycling & Contamination Rate
                </label>
                <span
                  className={`font-mono font-semibold tabular-nums ${
                    contaminationRate > 20 ? 'text-red-700' : 'text-amber-700'
                  }`}
                >
                  {contaminationRate}%
                </span>
              </div>
              <input
                id="contamination-slider"
                type="range"
                min={0}
                max={35}
                value={contaminationRate}
                onChange={(e) => setContaminationRate(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#4A5D54] mt-1">
                <span>0% Pure</span>
                <span>20% Rejection Cutoff</span>
                <span>35% Spoiled</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="grid-slider" className="font-medium text-[#16221D]">
                  Renewable Electricity Grid Share
                </label>
                <span className="font-mono font-semibold tabular-nums text-sky-700">
                  {renewableGrid}%
                </span>
              </div>
              <input
                id="grid-slider"
                type="range"
                min={0}
                max={100}
                value={renewableGrid}
                onChange={(e) => setRenewableGrid(Number(e.target.value))}
                className="w-full accent-sky-700 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#4A5D54] mt-1">
                <span>0% Fossil Grid</span>
                <span>50%</span>
                <span>100% Clean Grid</span>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[#E6ECE8] space-y-2">
            <div className="text-xs font-semibold text-emerald-800">
              Grade 10 Material Science Takeaway
            </div>
            <p className="text-sm text-[#4A5D54] leading-relaxed">{material.grade10Takeaway}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
