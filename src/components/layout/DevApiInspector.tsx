'use client';

import React, { useState, useEffect } from 'react';

interface DiagnosticLog {
  id: string;
  timestamp: string;
  endpoint: string;
  method: string;
  status: number;
  durationMs: number;
  source: string;
}

interface DiagnosticResponse {
  status: string;
  requestStats: {
    totalRequests: number;
    successfulRequests: number;
    averageDurationMs: number;
  };
  recentRequests: DiagnosticLog[];
}

export function DevApiInspector() {
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState<DiagnosticResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [lastClientFetchStatus, setLastClientFetchStatus] = useState<string | null>(null);

  // In production, do not render anything
  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  const loadDiagnostics = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/cms/diagnostics');
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (err) {
      console.error('Failed to load diagnostics:', err);
    } finally {
      setLoading(false);
    }
  };

  const triggerBrowserNetworkCall = async () => {
    try {
      setLastClientFetchStatus('Fetching...');
      const res = await fetch('/api/cms/posts?lang=en');
      if (res.ok) {
        setLastClientFetchStatus('200 OK — Visible in DevTools Network tab!');
        // Refresh server diagnostics list
        loadDiagnostics();
      } else {
        setLastClientFetchStatus(`HTTP ${res.status}`);
      }
    } catch {
      setLastClientFetchStatus('Failed to fetch');
    }
  };

  return (
    <aside
      aria-label="Development CMS API Diagnostics"
      className="fixed bottom-4 right-4 z-50 font-sans text-xs"
    >
      {!isOpen ? (
        <button
          onClick={() => {
            setIsOpen(true);
            loadDiagnostics();
          }}
          className="flex items-center gap-2 rounded-full bg-slate-900/90 px-3.5 py-2 text-white shadow-xl backdrop-blur-md transition hover:bg-slate-800 border border-slate-700/60"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
          </span>
          <span className="font-semibold tracking-wide">CMS Network: Server-Side</span>
        </button>
      ) : (
        <div className="w-96 rounded-2xl border border-slate-700/70 bg-slate-950/95 p-4 text-slate-200 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              <h2 className="font-semibold text-slate-100 text-sm">CMS API Live Inspector</h2>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded p-1 text-slate-400 hover:text-white hover:bg-slate-800"
            >
              ✕
            </button>
          </div>

          <div className="mt-3 rounded-lg bg-emerald-950/40 border border-emerald-800/40 p-2.5 text-[11px] leading-relaxed text-emerald-200">
            <strong>Why are CMS calls in terminal, not DevTools?</strong>
            <p className="mt-1 text-emerald-300/90">
              Next.js Server Components execute fetches inside <strong>Node.js on the server</strong> to protect your API key. DevTools only tracks requests initiated directly by browser JavaScript.
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              onClick={triggerBrowserNetworkCall}
              className="flex-1 rounded-lg bg-blue-600 px-3 py-1.5 font-medium text-white transition hover:bg-blue-500 active:scale-95"
            >
              Trigger DevTools Fetch
            </button>
            <button
              onClick={loadDiagnostics}
              className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>

          {lastClientFetchStatus && (
            <div className="mt-2 text-center text-[11px] font-medium text-blue-400">
              {lastClientFetchStatus}
            </div>
          )}

          <div className="mt-3">
            <div className="mb-1.5 flex items-center justify-between text-[11px] text-slate-400">
              <span>Recent Server CMS Requests</span>
              <span>Total: {data?.requestStats?.totalRequests ?? '...'}</span>
            </div>
            <div className="max-h-48 overflow-y-auto rounded-lg border border-slate-800 bg-slate-900/60 p-1.5">
              {data?.recentRequests && data.recentRequests.length > 0 ? (
                data.recentRequests.slice(0, 6).map((req) => (
                  <div
                    key={req.id}
                    className="flex items-center justify-between border-b border-slate-800/60 py-1.5 px-2 last:border-b-0 text-[11px]"
                  >
                    <div className="truncate pr-2">
                      <span className="font-mono text-emerald-400 font-semibold mr-1.5">
                        {req.method}
                      </span>
                      <span className="text-slate-300 truncate" title={req.endpoint}>
                        {req.endpoint}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="rounded bg-slate-800 px-1 py-0.5 font-mono text-[10px] text-slate-400">
                        {req.durationMs}ms
                      </span>
                      <span
                        className={`font-semibold ${
                          req.status === 200 ? 'text-emerald-400' : 'text-amber-400'
                        }`}
                      >
                        {req.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-4 text-center text-slate-500 text-[11px]">
                  Click Refresh to load server requests
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
