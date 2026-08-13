import React from 'react';

interface StimulusProps {
  type?: string;
  data?: any;
  text?: string;
}

export const StimulusRenderer: React.FC<StimulusProps> = ({ type, data, text }) => {
  if (!type && !data && !text) return null;

  // Filter out redundant explanatory text like "Gambar/Rajah menunjukkan..."
  const cleanText = text
    ? text.replace(/^(Rajah|Gambar|Muka jam|Pola|Piktograf)\s+menunjukkan\s+[^.]*\.?\s*/i, '').trim()
    : '';

  return (
    <div className="my-5 p-4 sm:p-6 bg-gradient-to-b from-amber-50 to-orange-50/50 border-2 border-amber-200/80 rounded-3xl flex flex-col items-center justify-center text-center shadow-sm relative overflow-hidden">
      {/* Small Header Badge for Picture */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-200/60 text-amber-900 rounded-full text-[11px] font-extrabold uppercase tracking-wider mb-3">
        <span>🖼️</span> Gambar Soalan
      </div>

      {/* 1. OBJECTS COUNT PICTURE */}
      {(type === 'objects_count' || type === 'counting') && (
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 my-2 w-full max-w-lg">
          {/* Group A */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-amber-200 flex-1 min-w-[140px] flex flex-col items-center">
            {data?.labelA && <p className="text-xs font-bold text-amber-900 mb-2">{data.labelA}</p>}
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 justify-items-center">
              {Array.from({ length: Math.min(data?.countA || 0, 30) }).map((_, i) => (
                <span key={`a-${i}`} className="text-3xl transition-transform hover:scale-125 duration-150 drop-shadow-sm">
                  {data?.objectType === 'apple' ? '🍎' :
                   data?.objectType === 'star' ? '⭐' :
                   data?.objectType === 'car' ? '🚗' :
                   data?.objectType === 'fish' ? '🐟' :
                   data?.objectType === 'flower' ? '🌸' :
                   data?.objectType === 'ball' ? '⚽' :
                   data?.objectType === 'pencil' ? '✏️' : '🔴'}
                </span>
              ))}
            </div>
            <p className="text-[11px] font-extrabold text-amber-700 bg-amber-50 px-3 py-0.5 rounded-full mt-3 border border-amber-200">
              {data?.countA || 0} unit
            </p>
          </div>

          {/* Plus Separator if Group B exists */}
          {data?.countB !== undefined && (
            <div className="w-10 h-10 rounded-full bg-amber-500 text-white font-black text-xl flex items-center justify-center shadow-md border-2 border-white shrink-0">
              +
            </div>
          )}

          {/* Group B */}
          {data?.countB !== undefined && (
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-amber-200 flex-1 min-w-[140px] flex flex-col items-center">
              {data?.labelB && <p className="text-xs font-bold text-amber-900 mb-2">{data.labelB}</p>}
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 justify-items-center">
                {Array.from({ length: Math.min(data?.countB || 0, 30) }).map((_, i) => (
                  <span key={`b-${i}`} className="text-3xl transition-transform hover:scale-125 duration-150 drop-shadow-sm">
                    {data?.objectType === 'apple' ? '🍏' :
                     data?.objectType === 'star' ? '🌟' :
                     data?.objectType === 'car' ? '🚙' :
                     data?.objectType === 'fish' ? '🐠' :
                     data?.objectType === 'flower' ? '🌺' :
                     data?.objectType === 'ball' ? '🏀' :
                     data?.objectType === 'pencil' ? '🖍️' : '🔵'}
                  </span>
                ))}
              </div>
              <p className="text-[11px] font-extrabold text-amber-700 bg-amber-50 px-3 py-0.5 rounded-full mt-3 border border-amber-200">
                {data?.countB || 0} unit
              </p>
            </div>
          )}
        </div>
      )}

      {/* 2. ANALOG CLOCK PICTURE */}
      {type === 'clock' && (
        <div className="my-2 flex flex-col items-center">
          <div className="relative w-40 h-40 bg-white rounded-full border-8 border-indigo-600 shadow-lg flex items-center justify-center">
            {/* Hour Numbers */}
            {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num) => {
              const angle = (num * 30 - 90) * (Math.PI / 180);
              const x = 50 + 37 * Math.cos(angle);
              const y = 50 + 37 * Math.sin(angle);
              return (
                <span
                  key={num}
                  className="absolute text-xs font-black text-indigo-950"
                  style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
                >
                  {num}
                </span>
              );
            })}
            {/* Minute Ticks */}
            {Array.from({ length: 60 }).map((_, i) => {
              if (i % 5 === 0) return null;
              const angle = (i * 6 - 90) * (Math.PI / 180);
              const x = 50 + 44 * Math.cos(angle);
              const y = 50 + 44 * Math.sin(angle);
              return (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-gray-300 rounded-full"
                  style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
                />
              );
            })}
            {/* Center Pin */}
            <div className="w-3.5 h-3.5 bg-red-600 rounded-full z-30 border-2 border-white shadow"></div>

            {/* Hour Hand (Blue) */}
            {(() => {
              const hour = data?.hour || 3;
              const minute = data?.minute || 0;
              const hourAngle = (hour % 12) * 30 + (minute / 60) * 30 - 90;
              return (
                <div
                  className="absolute h-1.5 bg-indigo-900 rounded-full z-10 origin-left shadow-sm"
                  style={{
                    width: '32px',
                    left: '50%',
                    top: '50%',
                    transform: `rotate(${hourAngle}deg)`
                  }}
                />
              );
            })()}

            {/* Minute Hand (Red) */}
            {(() => {
              const minute = data?.minute || 0;
              const minAngle = minute * 6 - 90;
              return (
                <div
                  className="absolute h-1 bg-red-600 rounded-full z-20 origin-left shadow-sm"
                  style={{
                    width: '45px',
                    left: '50%',
                    top: '50%',
                    transform: `rotate(${minAngle}deg)`
                  }}
                />
              );
            })()}
          </div>
          <p className="text-xs font-bold text-indigo-900 mt-3 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
            Muka Jam Analog
          </p>
        </div>
      )}

      {/* 3. MALAYSIAN COINS & BANKNOTES PICTURE */}
      {(type === 'coins' || type === 'money') && (
        <div className="flex flex-wrap justify-center items-center gap-3 my-2 max-w-md">
          {/* Coins */}
          {(data?.coins || [20, 20, 10]).map((coinVal: number, idx: number) => (
            <div
              key={`c-${idx}`}
              className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 via-amber-200 to-amber-500 border-2 border-amber-700 shadow-md flex flex-col items-center justify-center font-black text-amber-950 transform hover:scale-110 transition-transform"
            >
              <span className="text-[9px] uppercase font-bold text-amber-800">Sen</span>
              <span className="text-base leading-none">{coinVal}</span>
            </div>
          ))}

          {/* Banknotes */}
          {(data?.notes || []).map((noteVal: number, idx: number) => (
            <div
              key={`n-${idx}`}
              className={`w-32 h-18 rounded-xl border-2 shadow-md flex flex-col justify-between p-2 font-black transform hover:scale-105 transition-transform ${
                noteVal === 1
                  ? 'bg-blue-100 border-blue-500 text-blue-900'
                  : noteVal === 5
                  ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                  : 'bg-red-100 border-red-500 text-red-900'
              }`}
            >
              <div className="flex justify-between items-center text-[9px] font-bold tracking-tighter opacity-80">
                <span>BANK NEGARA MALAYSIA</span>
                <span>RM</span>
              </div>
              <div className="text-xl text-center font-black">RM {noteVal}</div>
              <div className="text-[8px] font-bold text-right opacity-75">RINGGIT MALAYSIA</div>
            </div>
          ))}
        </div>
      )}

      {/* 4. NUMBER LINE PICTURE */}
      {type === 'number_line' && (
        <div className="w-full max-w-md my-2 p-4 bg-white rounded-2xl border-2 border-amber-300 shadow-sm overflow-x-auto">
          <div className="flex items-center justify-between min-w-[300px] relative pt-6 pb-2 px-3">
            <div className="absolute top-1/2 left-0 right-0 h-1.5 bg-amber-400 -translate-y-1/2 z-0 rounded-full" />
            {(data?.numbers || [10, 20, 30, '?', 50]).map((num: any, idx: number) => (
              <div key={idx} className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center font-black text-sm border-2 shadow-md transition-transform hover:scale-110 ${
                    num === '?' || num === '__'
                      ? 'bg-amber-400 border-amber-600 text-amber-950 animate-pulse ring-4 ring-amber-200'
                      : 'bg-white border-amber-500 text-amber-900'
                  }`}
                >
                  {num}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. BASE-10 BLOCKS PICTURE (PULUH & SA) */}
      {(type === 'blocks' || type === 'tens_ones') && (
        <div className="flex flex-wrap justify-center items-end gap-6 my-2 bg-white p-4 rounded-2xl border-2 border-amber-200 shadow-sm">
          {/* Tens Rods */}
          <div className="flex gap-2 items-end">
            {Array.from({ length: Math.min(data?.tens || Math.floor((data?.number || 8) / 10) || 1, 9) }).map((_, i) => (
              <div key={`tens-${i}`} className="flex flex-col border-2 border-indigo-600 rounded bg-indigo-500 overflow-hidden shadow-sm">
                {Array.from({ length: 10 }).map((_, j) => (
                  <div key={j} className="w-4 h-3.5 border-b border-indigo-400 bg-indigo-500" />
                ))}
              </div>
            ))}
            <p className="text-[11px] font-bold text-indigo-900 ml-1">
              {data?.tens || Math.floor((data?.number || 8) / 10) || 1} Puluh
            </p>
          </div>

          {/* Ones Cubes */}
          <div className="flex flex-wrap gap-1.5 items-end max-w-[120px]">
            {Array.from({ length: Math.min(data?.ones || (data?.number || 8) % 10 || 5, 9) }).map((_, i) => (
              <div key={`ones-${i}`} className="w-4 h-4 bg-amber-400 border-2 border-amber-600 rounded shadow-sm" />
            ))}
            <p className="text-[11px] font-bold text-amber-900 ml-1 w-full">
              {data?.ones || (data?.number || 8) % 10 || 5} Sa
            </p>
          </div>
        </div>
      )}

      {/* 6. GEOMETRIC SHAPES PICTURE (2D & 3D) */}
      {type === 'shapes' && (
        <div className="flex justify-center items-center gap-4 my-2">
          <div className="p-5 bg-white rounded-3xl border-2 border-indigo-200 shadow-sm flex flex-col items-center">
            {data?.shapeName === 'segi empat sama' || data?.shapeName === 'square' ? (
              <div className="w-24 h-24 bg-gradient-to-tr from-indigo-500 to-indigo-400 rounded-lg border-2 border-indigo-700 shadow-md" />
            ) : data?.shapeName === 'segitiga' || data?.shapeName === 'triangle' ? (
              <div className="w-0 h-0 border-l-[45px] border-l-transparent border-r-[45px] border-r-transparent border-b-[80px] border-b-emerald-500 drop-shadow-md" />
            ) : data?.shapeName === 'bulatan' || data?.shapeName === 'circle' ? (
              <div className="w-24 h-24 bg-gradient-to-tr from-rose-500 to-pink-400 rounded-full border-2 border-rose-700 shadow-md" />
            ) : data?.shapeName === 'kubus' || data?.type === '3d' ? (
              <div className="w-24 h-24 bg-gradient-to-tr from-amber-300 via-amber-200 to-amber-400 border-4 border-amber-600 rounded-xl flex flex-col items-center justify-center font-black text-amber-950 shadow-lg">
                <span className="text-2xl">🧊</span>
                <span className="text-xs uppercase tracking-wider">{data?.shapeName || 'Bentuk 3D'}</span>
              </div>
            ) : (
              <div className="w-24 h-24 bg-gradient-to-tr from-cyan-400 to-blue-500 rounded-2xl border-2 border-cyan-700 flex items-center justify-center font-black text-white text-base shadow-md">
                {data?.shapeName || 'Bentuk'}
              </div>
            )}
            <p className="text-xs font-black text-indigo-950 mt-3 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
              {data?.shapeName || 'Bentuk Matematik'}
            </p>
          </div>
        </div>
      )}

      {/* 7. FRACTIONS PICTURE */}
      {type === 'fractions' && (
        <div className="my-2 bg-white p-5 rounded-3xl border-2 border-amber-300 shadow-sm flex flex-col items-center">
          <div className="relative w-32 h-32 rounded-full border-4 border-amber-600 overflow-hidden bg-gray-100 flex items-center justify-center shadow-inner">
            {/* Slice 1 */}
            <div className="absolute top-0 left-0 w-1/2 h-full bg-amber-400 border-r-2 border-amber-600" />
            {/* Slice 2 if quarter */}
            {data?.fraction === 'satu perempat' && (
              <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gray-100 border-b-2 border-amber-600" />
            )}
            {/* Center dividing line */}
            <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-amber-700" />
            <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-amber-700" />
          </div>
          <p className="text-xs font-bold text-amber-900 mt-3 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
            Gambar Pecahan: {data?.fraction || '1/2'}
          </p>
        </div>
      )}

      {/* 8. PICTOGRAPH PICTURE */}
      {type === 'pictograph' && data && (
        <div className="w-full max-w-sm my-2 bg-white rounded-2xl border-2 border-amber-300 p-4 shadow-sm text-left">
          <p className="text-xs font-black text-amber-950 text-center mb-3 bg-amber-100/70 py-1 rounded-lg border border-amber-200">
            {data.title || 'Piktograf Data'}
          </p>
          <div className="space-y-2.5">
            {(data.rows || [
              { label: 'Epal', count: 4, icon: '🍎' },
              { label: 'Pisang', count: 3, icon: '🍌' },
              { label: 'Oren', count: 5, icon: '🍊' }
            ]).map((row: any, i: number) => (
              <div key={i} className="flex items-center justify-between border-b border-amber-100 pb-1.5">
                <span className="text-xs font-bold text-gray-800 w-20">{row.label}:</span>
                <div className="flex gap-1.5 flex-wrap">
                  {Array.from({ length: row.count }).map((_, j) => (
                    <span key={j} className="text-xl hover:scale-125 transition-transform">{row.icon}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-gray-500 font-semibold italic text-center mt-3">
            Petunjuk: 1 gambar = 1 unit
          </p>
        </div>
      )}

      {/* 9. IMAGE URL / ILLUSTRATION PICTURE */}
      {(type === 'image' || data?.imageUrl) && (
        <div className="my-2 rounded-2xl overflow-hidden border-2 border-amber-300 shadow-md max-w-md">
          <img
            src={data?.imageUrl || 'https://picsum.photos/seed/math-year1/400/250'}
            alt="Visual Soalan"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-cover"
          />
        </div>
      )}

      {/* CLEAN QUESTION CAPTION (IF ANY) */}
      {cleanText && (
        <p className="text-xs font-bold text-amber-900 leading-relaxed mt-2 max-w-md">
          {cleanText}
        </p>
      )}
    </div>
  );
};
