"use client";

import { useMemo, useState } from "react";
import {
  StartParamListener,
  type StartParamValue,
} from "@/components/start-param-listener";

type ChangeRecord = {
  value: StartParamValue;
  time: string;
};

export function StartParamDemo() {
  const [history, setHistory] = useState<ChangeRecord[]>([]);

  const latest = useMemo(() => history[0] ?? null, [history]);

  return (
    <StartParamListener
      onChange={(next) => {
        const now = new Date().toLocaleTimeString();
        setHistory((prev) => [{ value: next, time: now }, ...prev].slice(0, 10));
      }}
    >
      {(startParam) => (
        <section className="w-full max-w-2xl rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h1 className="text-xl font-semibold text-zinc-900">
            Telegram startapp listener demo
          </h1>
          <p className="mt-2 text-sm text-zinc-600">
            Open this mini app with different startapp values and watch updates
            without manual refresh.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                Current start param
              </p>
              <p className="mt-2 break-all font-mono text-sm text-zinc-900">
                {startParam ?? "(null)"}
              </p>
            </div>

            <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                Last changed at
              </p>
              <p className="mt-2 font-mono text-sm text-zinc-900">
                {latest?.time ?? "-"}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-zinc-200 p-4">
            <p className="text-sm font-medium text-zinc-900">Change history</p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-700">
              {history.length === 0 ? (
                <li className="text-zinc-500">No startapp changes detected yet.</li>
              ) : (
                history.map((record, index) => (
                  <li
                    key={`${record.time}-${record.value ?? "null"}-${index}`}
                    className="flex items-center justify-between gap-4 rounded-md bg-zinc-50 px-3 py-2"
                  >
                    <span className="font-mono break-all">
                      {record.value ?? "(null)"}
                    </span>
                    <span className="text-zinc-500">{record.time}</span>
                  </li>
                ))
              )}
            </ul>
          </div>
        </section>
      )}
    </StartParamListener>
  );
}
