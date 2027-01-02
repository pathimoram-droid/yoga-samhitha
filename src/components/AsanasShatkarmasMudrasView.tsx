import { useEffect, useMemo, useState } from 'react';
import { LayoutGrid, List, Search } from 'lucide-react';
import {
  ASANA_CATALOG,
  HASTA_MUDRAS_21,
  PRANAYAMAS_16,
  SHATKARMAS_6,
  SURYA_NAMASKARA_STEPS,
} from '../data/mudrasMantrasData';
import { LanguageCode, UI_STRINGS } from '../data/i18n';

export type PracticeSubTab = 'mudras' | 'asanas' | 'surya' | 'shatkarmas' | 'pranayamas';

interface AsanasShatkarmasMudrasViewProps {
  language: LanguageCode;
  initialSubTab?: PracticeSubTab;
  initialMudraId?: string;
  initialItemId?: string;
  onSelectSubTab?: (subTab: PracticeSubTab) => void;
}

export function AsanasShatkarmasMudrasView({
  language,
  initialSubTab,
  initialMudraId,
  initialItemId,
  onSelectSubTab,
}: AsanasShatkarmasMudrasViewProps) {
  const strings = UI_STRINGS[language];
  const [subTab, setSubTab] = useState<PracticeSubTab>(initialSubTab || 'mudras');
  const [mudraQuery, setMudraQuery] = useState('');
  const [mudraLayout, setMudraLayout] = useState<'cards' | 'table'>('cards');
  const [asanaGroup, setAsanaGroup] = useState<'All' | 'Standing' | 'Sitting' | 'Prone' | 'Supine'>('All');

  useEffect(() => {
    if (initialSubTab) {
      setSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  useEffect(() => {
    if (initialMudraId) {
      setSubTab('mudras');
      const hit = HASTA_MUDRAS_21.find((m) => m.id === initialMudraId);
      if (hit) {
        setMudraQuery(hit.name);
      }
    }
  }, [initialMudraId]);

  useEffect(() => {
    if (!initialItemId) return;
    if (subTab === 'asanas') setAsanaGroup('All');
    const timer = window.setTimeout(() => {
      document.getElementById(`practice-item-${initialItemId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [initialItemId, subTab]);

  const filteredMudras = useMemo(() => {
    const q = mudraQuery.trim().toLowerCase();
    if (!q) return HASTA_MUDRAS_21;
    return HASTA_MUDRAS_21.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.element.toLowerCase().includes(q) ||
        m.purpose.toLowerCase().includes(q) ||
        m.benefits.toLowerCase().includes(q) ||
        m.targetArea.toLowerCase().includes(q)
    );
  }, [mudraQuery]);

  const filteredAsanas = useMemo(() => {
    if (asanaGroup === 'All') return ASANA_CATALOG;
    return ASANA_CATALOG.filter((a) => a.group === asanaGroup);
  }, [asanaGroup]);

  return (
    <div className="space-y-8">
      <div className="border-b border-[#D4AF37]/60 pb-6">
        <div className="section-ribbon rounded-lg px-5 py-3.5 max-w-3xl">
          <p className="text-xs text-[#F6E3A1] mb-1 notranslate" translate="no">
            {strings.practicesEyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F2] leading-tight notranslate [text-shadow:0_2px_6px_rgba(0,0,0,0.45)]" translate="no">
            {strings.navPractices}
          </h2>
          <p className="text-sm text-[#FAF8F2]/90 mt-1.5 max-w-2xl leading-relaxed notranslate" translate="no">
            {strings.practicesIntro}
          </p>
        </div>

        {/* Sub-Tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-6">
          {[
            { id: 'asanas' as const, label: strings.subTabAsanas },
            { id: 'surya' as const, label: strings.subTabSurya },
            { id: 'shatkarmas' as const, label: strings.subTabShatkarmas },
            { id: 'pranayamas' as const, label: strings.subTabPranayamas },
            { id: 'mudras' as const, label: strings.subTabMudras },
          ].map((t) => {
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setSubTab(t.id);
                  onSelectSubTab?.(t.id);
                }}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer notranslate ${
                  active
                    ? 'bg-[#14452F] text-[#FAF8F2] border-[#14452F]'
                    : 'glass-card text-[#14452F] hover:bg-white/[0.94]'
                }`}
                translate="no"
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-Tab 1: 21 Hasta Mudras */}
      {subTab === 'mudras' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#14452F]/60 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={mudraQuery}
                onChange={(e) => setMudraQuery(e.target.value)}
                placeholder={strings.searchMudraPlaceholder}
                className="w-full glass-card rounded-md pl-9 pr-3 py-2 text-sm text-[#2A2018] focus:outline-none focus:ring-1 focus:ring-[#14452F]/50"
              />
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-[#F3EFE4] border border-[#D4AF37]/35 rounded-md self-start">
              <button
                type="button"
                onClick={() => setMudraLayout('cards')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer notranslate ${
                  mudraLayout === 'cards'
                    ? 'bg-[#14452F] text-[#FAF8F2]'
                    : 'text-[#14452F] hover:bg-white'
                }`}
                translate="no"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                {strings.cardsLabel}
              </button>
              <button
                type="button"
                onClick={() => setMudraLayout('table')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer notranslate ${
                  mudraLayout === 'table'
                    ? 'bg-[#14452F] text-[#FAF8F2]'
                    : 'text-[#14452F] hover:bg-white'
                }`}
                translate="no"
              >
                <List className="w-3.5 h-3.5" />
                {strings.tableLabel}
              </button>
            </div>
          </div>

          {mudraLayout === 'table' ? (
            <div className="overflow-x-auto glass-card rounded-md">
              <table className="w-full text-left border-collapse min-w-[920px]">
                <thead>
                  <tr className="bg-[#14452F] text-[#FAF8F2] text-xs">
                    <th className="py-3 px-4 font-semibold">#</th>
                    <th className="py-3 px-4 font-semibold">Mudra Name</th>
                    <th className="py-3 px-4 font-semibold">Element / Formation</th>
                    <th className="py-3 px-4 font-semibold">Purpose &amp; Benefits</th>
                    <th className="py-3 px-4 font-semibold">Pranayama &amp; Meditation</th>
                    <th className="py-3 px-4 font-semibold">Not Suitable</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D4AF37]/25 text-xs">
                  {filteredMudras.map((m) => (
                    <tr key={m.id} className="hover:bg-[#FAF8F2] align-top">
                      <td className="py-3 px-4 font-mono tabular-nums text-[#3B1E14]/65">
                        {String(m.index).padStart(2, '0')}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-[#14452F] text-sm">{m.name}</div>
                        <div className="text-[#3B1E14]/70">{m.sanskritName}</div>
                      </td>
                      <td className="py-3 px-4 text-[#2A2018]/85">
                        <div className="font-medium">{m.element}</div>
                        <div className="text-[#3B1E14]/70 mt-0.5">{m.fingerMapping}</div>
                      </td>
                      <td className="py-3 px-4 text-[#2A2018]/85 leading-relaxed">
                        <div>{m.purpose}</div>
                        <div className="text-[#3B1E14]/75 mt-1">{m.benefits}</div>
                      </td>
                      <td className="py-3 px-4 text-[#14452F]">
                        <div>{m.pranayama}</div>
                        <div className="text-[#3B1E14]/70 mt-0.5">{m.meditation}</div>
                      </td>
                      <td className="py-3 px-4 text-[#3B1E14]/85">{m.notSuitableFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMudras.map((m) => (
                <article
                  key={m.id}
                  id={`practice-item-${m.id}`}
                  className={`glass-card border rounded-md p-5 flex flex-col gap-3 ${
                    initialItemId === m.id ? 'border-[#14452F] ring-2 ring-[#D4AF37]/60' : 'border-[#D4AF37]/40'
                  }`}
                >
                  <div className="border-b border-[#D4AF37]/25 pb-2.5">
                    <div className="text-xs text-[#3B1E14]/65 flex items-center justify-between">
                      <span>
                        <span className="font-mono tabular-nums mr-1.5">
                          {String(m.index).padStart(2, '0')}
                        </span>
                        {m.sanskritName}
                      </span>
                      <span className="text-[#14452F] font-medium">{m.element}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#14452F] mt-0.5">
                      {m.name}
                    </h3>
                    <p className="text-xs text-[#3B1E14]">{m.meaning}</p>
                  </div>

                  <dl className="space-y-2 text-xs text-[#2A2018]/85 leading-relaxed flex-1">
                    <div>
                      <dt className="font-semibold text-[#3B1E14] inline notranslate" translate="no">{strings.techniqueLabel}: </dt>
                      <dd className="inline">{m.technique}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#14452F] inline notranslate" translate="no">{strings.purposeLabel}: </dt>
                      <dd className="inline">{m.purpose}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#14452F] inline notranslate" translate="no">{strings.benefitsLabel}: </dt>
                      <dd className="inline">{m.benefits}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#3B1E14] inline notranslate" translate="no">{strings.targetAreaLabel}: </dt>
                      <dd className="inline">{m.targetArea}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#2E7D32] inline notranslate" translate="no">{strings.suitableForLabel}: </dt>
                      <dd className="inline">{m.suitableFor}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#3B1E14] inline notranslate" translate="no">{strings.cautionLabel}: </dt>
                      <dd className="inline">{m.notSuitableFor}</dd>
                    </div>
                  </dl>

                  <div className="pt-2.5 border-t border-[#D4AF37]/20 text-[11px] text-[#14452F]">
                    <span className="font-semibold notranslate" translate="no">{strings.pairWithLabel}: </span>
                    {m.pranayama} · {m.meditation}
                  </div>
                </article>
              ))}
            </div>
          )}

          {filteredMudras.length === 0 && (
            <div className="py-12 text-center text-sm text-[#3B1E14]/70 border border-dashed border-[#D4AF37]/40 rounded-md">
              No mudras match "{mudraQuery}". Try clearing the search filter.
            </div>
          )}
        </div>
      )}

      {/* Sub-Tab 2: Core Asanas */}
      {subTab === 'asanas' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {(['All', 'Standing', 'Sitting', 'Prone', 'Supine'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setAsanaGroup(g)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                  asanaGroup === g
                    ? 'bg-[#14452F] text-[#FAF8F2] border-[#14452F]'
                    : 'glass-card text-[#14452F] hover:bg-white/[0.94]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredAsanas.map((a) => (
              <article
                key={a.id}
                id={`practice-item-${a.id}`}
                className={`glass-card border rounded-md p-6 space-y-3 ${
                  initialItemId === a.id ? 'border-[#14452F] ring-2 ring-[#D4AF37]/60' : 'border-[#D4AF37]/40'
                }`}
              >
                <div className="flex items-baseline justify-between gap-3 border-b border-[#D4AF37]/25 pb-2.5">
                  <div>
                    <div className="text-xs text-[#3B1E14]/65">{a.group} · {a.sanskritName}</div>
                    <h3 className="font-display text-2xl font-semibold text-[#14452F]">
                      {a.name}
                    </h3>
                  </div>
                  <span className="text-xs text-[#14452F] font-medium shrink-0">{a.focus}</span>
                </div>
                <ol className="text-sm text-[#2A2018]/85 list-decimal pl-5 space-y-1 leading-relaxed">
                  {a.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                <div className="pt-2 text-xs space-y-1 border-t border-[#D4AF37]/20">
                  <p className="text-[#14452F]"><strong className="notranslate" translate="no">{strings.benefitsLabel}:</strong> {a.benefit}</p>
                  <p className="text-[#3B1E14]"><strong className="notranslate" translate="no">{strings.cautionLabel}:</strong> {a.caution}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Sub-Tab 3: 12-Step Surya Namaskara */}
      {subTab === 'surya' && (
        <div className="space-y-4">
          <div className="glass-soft rounded-md px-5 py-3.5 text-sm text-[#2A2018]/85 notranslate" translate="no">
            {strings.suryaIntro}
          </div>
          <div className="overflow-x-auto glass-card rounded-md">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="bg-[#14452F] text-[#FAF8F2] text-xs">
                  <th className="py-3 px-4 font-semibold">Step</th>
                  <th className="py-3 px-4 font-semibold">Posture &amp; Sanskrit</th>
                  <th className="py-3 px-4 font-semibold">Breath</th>
                  <th className="py-3 px-4 font-semibold">Solar Mantra</th>
                  <th className="py-3 px-4 font-semibold">Beejakshara</th>
                  <th className="py-3 px-4 font-semibold">Chakra Focus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4AF37]/25 text-sm">
                {SURYA_NAMASKARA_STEPS.map((s) => (
                  <tr key={s.step} className="hover:bg-[#FAF8F2]">
                    <td className="py-3 px-4 font-mono tabular-nums text-[#3B1E14]/70">
                      {String(s.step).padStart(2, '0')}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-[#14452F]">{s.pose}</div>
                      <div className="text-xs text-[#3B1E14]/70">{s.sanskrit}</div>
                    </td>
                    <td className="py-3 px-4 text-xs font-medium text-[#2E7D32]">{s.breath}</td>
                    <td className="py-3 px-4 text-xs text-[#2A2018]/90">{s.solarMantra}</td>
                    <td className="py-3 px-4 text-xs font-semibold text-[#3B1E14]">{s.beejakshara}</td>
                    <td className="py-3 px-4 text-xs text-[#3B1E14]/80">{s.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Sub-Tab 4: 6 Shatkarmas */}
      {subTab === 'shatkarmas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SHATKARMAS_6.map((s) => (
            <article
              key={s.id}
              id={`practice-item-${s.id}`}
              className={`glass-card border rounded-md p-6 space-y-3 ${
                initialItemId === s.id ? 'border-[#14452F] ring-2 ring-[#D4AF37]/60' : 'border-[#D4AF37]/40'
              }`}
            >
              <div className="border-b border-[#D4AF37]/25 pb-2.5">
                <div className="text-xs text-[#3B1E14]/65">
                  <span className="font-mono tabular-nums mr-1.5">0{s.index}</span>
                  <span>{s.sanskrit} · {s.subtypes}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#14452F] mt-0.5">
                  {s.name}
                </h3>
                <p className="text-xs text-[#2E7D32] font-medium">{s.purpose}</p>
              </div>
              <p className="text-sm text-[#2A2018]/85 leading-relaxed">{s.procedureSummary}</p>
              <div className="text-xs text-[#3B1E14] bg-[#FAF8F2] border border-[#3B1E14]/20 rounded px-3.5 py-2.5">
                <strong className="notranslate" translate="no">{strings.safetyPrecautionsLabel}:</strong> {s.precautions}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Sub-Tab 5: 16 Pranayamas */}
      {subTab === 'pranayamas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRANAYAMAS_16.map((p) => (
            <article
              key={p.id}
              id={`practice-item-${p.id}`}
              className={`glass-card border rounded-md p-6 space-y-3 ${
                initialItemId === p.id ? 'border-[#14452F] ring-2 ring-[#D4AF37]/60' : 'border-[#D4AF37]/40'
              }`}
            >
              <div className="border-b border-[#D4AF37]/25 pb-2.5 flex items-baseline justify-between gap-3">
                <div>
                  <div className="text-xs text-[#3B1E14]/65">
                    <span className="font-mono tabular-nums mr-1.5">{String(p.index).padStart(2, '0')}</span>
                    <span>{p.sanskrit} · Ratio {p.ratio}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#14452F] mt-0.5">
                    {p.name}
                  </h3>
                </div>
                <span className="text-xs font-medium text-[#14452F] shrink-0">
                  {p.thermalEffect}
                </span>
              </div>
              <p className="text-sm text-[#2A2018]/85 leading-relaxed">
                <strong className="text-[#14452F] notranslate" translate="no">{strings.techniqueLabel}: </strong>
                {p.technique}
              </p>
              <p className="text-xs text-[#2E7D32] leading-relaxed">
                <strong className="notranslate" translate="no">{strings.benefitsLabel}: </strong>
                {p.benefits}
              </p>
              <div className="text-xs text-[#3B1E14] bg-[#FAF8F2] border border-[#3B1E14]/20 rounded px-3.5 py-2.5">
                <strong className="notranslate" translate="no">{strings.cautionLabel}:</strong> {p.cautions}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
