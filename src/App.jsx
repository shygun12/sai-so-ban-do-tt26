import React, { useState } from "react";

const SCALE_OPTIONS = [200, 500, 1000, 2000, 5000, 10000];

const AREA_RULES = {
  200: [
    { lo: 0, hi: 30, base: 0.23, per10: null },
    { lo: 30, hi: 100, base: 0.23, per10: 0.07 },
    { lo: 100, hi: 300, base: 0.72, per10: 0.05 },
    { lo: 300, hi: 500, base: 1.72, per10: 0.04 },
    { lo: 500, hi: 1000, base: 2.52, per10: 0.03 },
    { lo: 1000, hi: 2000, base: 4.02, per10: 0.02 },
    { lo: 2000, hi: Infinity, base: 6.02, per10: 0.01 },
  ],
  500: [
    { lo: 0, hi: 30, base: 0.25, per10: null },
    { lo: 30, hi: 100, base: 0.25, per10: 0.08 },
    { lo: 100, hi: 300, base: 0.81, per10: 0.05 },
    { lo: 300, hi: 500, base: 1.81, per10: 0.04 },
    { lo: 500, hi: 1000, base: 2.61, per10: 0.03 },
    { lo: 1000, hi: 2000, base: 4.11, per10: 0.02 },
    { lo: 2000, hi: Infinity, base: 6.11, per10: 0.01 },
  ],
  1000: [
    { lo: 0, hi: 40, base: 0.35, per10: null },
    { lo: 40, hi: 300, base: 0.35, per10: 0.08 },
    { lo: 300, hi: 1000, base: 2.43, per10: 0.05 },
    { lo: 1000, hi: 2000, base: 5.93, per10: 0.04 },
    { lo: 2000, hi: 5000, base: 9.93, per10: 0.03 },
    { lo: 5000, hi: 10000, base: 18.93, per10: 0.02 },
    { lo: 10000, hi: Infinity, base: 28.93, per10: 0.01 },
  ],
  2000: [
    { lo: 0, hi: 40, base: 0.4, per10: null },
    { lo: 40, hi: 300, base: 0.4, per10: 0.09 },
    { lo: 300, hi: 1000, base: 2.74, per10: 0.05 },
    { lo: 1000, hi: 2000, base: 6.24, per10: 0.04 },
    { lo: 2000, hi: 5000, base: 10.24, per10: 0.03 },
    { lo: 5000, hi: 10000, base: 19.24, per10: 0.02 },
    { lo: 10000, hi: Infinity, base: 29.24, per10: 0.01 },
  ],
  5000: [
    { lo: 0, hi: 50, base: 0.5, per10: null },
    { lo: 50, hi: 300, base: 0.5, per10: 0.09 },
    { lo: 300, hi: 1000, base: 2.84, per10: 0.05 },
    { lo: 1000, hi: 2000, base: 6.34, per10: 0.04 },
    { lo: 2000, hi: 5000, base: 10.34, per10: 0.03 },
    { lo: 5000, hi: 10000, base: 19.34, per10: 0.02 },
    { lo: 10000, hi: Infinity, base: 29.34, per10: 0.01 },
  ],
  10000: [
    { lo: 0, hi: 50, base: 0.5, per10: null },
    { lo: 50, hi: 300, base: 0.5, per10: 0.09 },
    { lo: 300, hi: 1000, base: 2.84, per10: 0.06 },
    { lo: 1000, hi: 2000, base: 7.04, per10: 0.05 },
    { lo: 2000, hi: 5000, base: 12.04, per10: 0.04 },
    { lo: 5000, hi: 10000, base: 24.04, per10: 0.03 },
    { lo: 10000, hi: Infinity, base: 39.04, per10: 0.02 },
  ],
};

const EDGE_RULES = {
  200: [
    { lo: 0, hi: 2.0, base: 1.5, per1: null },
    { lo: 2.0, hi: 8.0, base: 1.5, per1: 0.6 },
    { lo: 8.0, hi: 15.0, base: 5.1, per1: 0.25 },
    { lo: 15.0, hi: 30.0, base: 6.85, per1: 0.2 },
    { lo: 30.0, hi: 50.0, base: 9.85, per1: 0.15 },
    { lo: 50.0, hi: Infinity, base: 12.85, per1: 0.1 },
  ],
  500: [
    { lo: 0, hi: 3.0, base: 1.8, per1: null },
    { lo: 3.0, hi: 8.0, base: 1.8, per1: 0.65 },
    { lo: 8.0, hi: 15.0, base: 5.05, per1: 0.3 },
    { lo: 15.0, hi: 30.0, base: 7.15, per1: 0.25 },
    { lo: 30.0, hi: 50.0, base: 10.9, per1: 0.2 },
    { lo: 50.0, hi: Infinity, base: 14.9, per1: 0.1 },
  ],
  1000: [
    { lo: 0, hi: 3.5, base: 2.0, per1: null },
    { lo: 3.5, hi: 10.0, base: 2.0, per1: 0.7 },
    { lo: 10.0, hi: 30.0, base: 6.2, per1: 0.3 },
    { lo: 30.0, hi: 50.0, base: 12.2, per1: 0.25 },
    { lo: 50.0, hi: Infinity, base: 17.2, per1: 0.1 },
  ],
  2000: [
    { lo: 0, hi: 4.0, base: 3.0, per1: null },
    { lo: 4.0, hi: 10.0, base: 3.0, per1: 0.75 },
    { lo: 10.0, hi: 30.0, base: 7.5, per1: 0.35 },
    { lo: 30.0, hi: 50.0, base: 14.5, per1: 0.25 },
    { lo: 50.0, hi: Infinity, base: 19.5, per1: 0.1 },
  ],
  5000: [
    { lo: 0, hi: 5.0, base: 4.0, per1: null },
    { lo: 5.0, hi: 10.0, base: 4.0, per1: 0.8 },
    { lo: 10.0, hi: 30.0, base: 8.0, per1: 0.4 },
    { lo: 30.0, hi: 50.0, base: 16.0, per1: 0.35 },
    { lo: 50.0, hi: Infinity, base: 23.0, per1: 0.15 },
  ],
  10000: [
    { lo: 0, hi: 5.0, base: 4.0, per1: null },
    { lo: 5.0, hi: 10.0, base: 4.0, per1: 0.85 },
    { lo: 10.0, hi: 30.0, base: 8.25, per1: 0.45 },
    { lo: 30.0, hi: 50.0, base: 17.25, per1: 0.4 },
    { lo: 50.0, hi: Infinity, base: 25.25, per1: 0.2 },
  ],
};

function computeAreaTolerance(scale, S) {
  const rules = AREA_RULES[scale];
  if (!rules) return null;
  S = Number(S);
  for (let i = 0; i < rules.length; i++) {
    const { lo, hi, base, per10 } = rules[i];
    if ((lo < S && S <= hi) || (S === 0 && lo === 0)) {
      if (per10 === null) return base;
      const extra = ((S - lo) / 10) * per10;
      return Math.round((base + extra) * 1e6) / 1e6;
    }
  }
  return null;
}

function computeEdgeTolerance(scale, D) {
  const rules = EDGE_RULES[scale];
  if (!rules) return null;
  D = Number(D);
  for (let i = 0; i < rules.length; i++) {
    const { lo, hi, base, per1 } = rules[i];
    if ((lo < D && D <= hi) || (D === 0 && lo === 0)) {
      if (per1 === null) return base;
      const extra = (D - lo) * per1;
      return Math.round((base + extra) * 1e4) / 1e4;
    }
  }
  return null;
}

export default function App() {
  const [mode, setMode] = useState("area"); // 'area' or 'edge'
  const [scale, setScale] = useState(1000);
  const [value, setValue] = useState('');
  const [result, setResult] = useState(null);

  function onCompute() {
    const v = Number(value);
    if (isNaN(v) || v < 0) {
      setResult(null);
      return;
    }
    if (mode === "area") {
      const r = computeAreaTolerance(scale, v);
      setResult({ text: r === null ? 'Không xác định' : `${r} m²` });
    } else {
      const rCm = computeEdgeTolerance(scale, v);
      const rM = rCm !== null ? Math.round((rCm / 100) * 1e6) / 1e6 : null;
      setResult({ text: rCm === null ? 'Không xác định' : `${rCm} cm (${rM} m)` });
    }
  }

  function quickFillExample() {
    if (mode === "area") {
      setValue('1200');
      setScale(200);
    } else {
      setValue('12');
      setScale(1000);
    }
    setTimeout(onCompute, 50);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white p-6 flex items-start justify-center">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-semibold mb-3">Sai số bản đồ TT26</h1>
        <p className="text-sm text-slate-600 mb-4">Chọn chế độ, nhập giá trị, rồi nhấn <strong>Tính</strong>.</p>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <button onClick={() => setMode('area')} className={`py-2 rounded-lg ${mode === 'area' ? 'bg-indigo-600 text-white' : 'bg-slate-100'}`}>Diện tích (S)</button>
          <button onClick={() => setMode('edge')} className={`py-2 rounded-lg ${mode === 'edge' ? 'bg-indigo-600 text-white' : 'bg-slate-100'}`}>Chiều dài cạnh (D)</button>
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium text-slate-700">Tỷ lệ bản đồ</label>
          <select value={scale} onChange={(e) => setScale(Number(e.target.value))} className="mt-1 block w-full rounded-md border-gray-200 bg-white p-2">
            {SCALE_OPTIONS.map((s) => (<option key={s} value={s}>{`1:${s}`}</option>))}
          </select>
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium text-slate-700">Nhập {mode === 'area' ? 'S (m²)' : 'D (m)'}</label>
          <input type="number" min="0" step="any" value={value} onChange={(e) => setValue(e.target.value)} className="mt-1 block w-full rounded-md border-gray-200 bg-white p-2" />
        </div>

        <div className="flex gap-2 mb-4">
          <button onClick={onCompute} className="flex-1 py-2 rounded-lg bg-green-600 text-white">Tính</button>
          <button onClick={quickFillExample} className="py-2 px-3 rounded-lg bg-slate-100">Ví dụ</button>
          <button onClick={() => { setValue(''); setResult(null); }} className="py-2 px-3 rounded-lg bg-red-50">Xoá</button>
        </div>

        <div className="p-4 rounded-lg bg-slate-50 border">
          <h2 className="text-lg font-medium mb-2">Kết quả</h2>
          {result === null ? (<p className="text-slate-500">Chưa có kết quả — nhấn <strong>Tính</strong>.</p>) : (<div><p className="text-xl font-semibold">{result.text}</p><p className="text-sm text-slate-600 mt-1">Tỷ lệ: 1:{scale}</p></div>)}
        </div>

        <div className="text-xs text-slate-500 mt-4">
          Ghi chú: Ứng dụng dùng cận dưới làm giá trị nền rồi cộng thêm theo tỷ lệ (theo bảng TT26). Nếu cần nội suy khác, báo mình sẽ cập nhật.
        </div>

        <div className="mt-4 text-right text-sm">
          <span className="text-indigo-600">Phiên bản PWA — có thể thêm ra màn hình chính (Add to Home Screen).</span>
        </div>
      </div>
    </div>
  );
}
