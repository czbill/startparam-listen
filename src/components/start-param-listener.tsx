"use client";

import { initDataStartParam, restoreInitData } from "@telegram-apps/sdk";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type StartParamValue = string | null;

type StartParamListenerProps = {
  onChange?: (next: StartParamValue, prev: StartParamValue) => void;
  children?: (startParam: StartParamValue) => ReactNode;
  pollIntervalMs?: number;
};

function readStartParamFromLocation(): StartParamValue {
  if (typeof window === "undefined") {
    return null;
  }

  const url = new URL(window.location.href);
  return (
    url.searchParams.get("tgWebAppStartParam") ??
    url.searchParams.get("startapp") ??
    null
  );
}

function readStartParam(): StartParamValue {
  try {
    restoreInitData();
    return initDataStartParam() ?? readStartParamFromLocation();
  } catch {
    return readStartParamFromLocation();
  }
}

export function StartParamListener({
  onChange,
  children,
  pollIntervalMs = 1500,
}: StartParamListenerProps) {
  const [startParam, setStartParam] = useState<StartParamValue>(null);
  const startParamRef = useRef<StartParamValue>(null);

  useEffect(() => {
    const syncStartParam = () => {
      const next = readStartParam();
      const prev = startParamRef.current;

      if (next === prev) {
        return;
      }

      startParamRef.current = next;
      setStartParam(next);
      onChange?.(next, prev);
    };

    syncStartParam();

    const unsub = initDataStartParam.sub((next) => {
      const nextValue = next ?? null;
      const prev = startParamRef.current;

      if (nextValue === prev) {
        return;
      }

      startParamRef.current = nextValue;
      setStartParam(nextValue);
      onChange?.(nextValue, prev);
    });

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        syncStartParam();
      }
    };

    window.addEventListener("focus", syncStartParam);
    window.addEventListener("popstate", syncStartParam);
    window.addEventListener("hashchange", syncStartParam);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        syncStartParam();
      }
    }, pollIntervalMs);

    return () => {
      unsub();
      window.removeEventListener("focus", syncStartParam);
      window.removeEventListener("popstate", syncStartParam);
      window.removeEventListener("hashchange", syncStartParam);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.clearInterval(timer);
    };
  }, [onChange, pollIntervalMs]);

  return <>{children?.(startParam) ?? null}</>;
}
