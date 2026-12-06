"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type {
  BranchFilter,
  LiveDashboardPayload,
  PeriodFilter,
} from "@/lib/sheets-analytics";

export type SyncLogItem = {
  time: string;
  rows: string;
  duration: string;
  status: "Berhasil" | "Gagal";
};

type BranchContextValue = {
  branch: BranchFilter;
  period: PeriodFilter;
  setFilters: (nextBranch: BranchFilter, nextPeriod: PeriodFilter) => void;
  data: LiveDashboardPayload | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  syncLogs: SyncLogItem[];
};

const BranchContext = createContext<BranchContextValue | null>(null);

export const branchOptions: { value: BranchFilter; label: string }[] = [
  { value: "all", label: "Semua cabang" },
  { value: "malang", label: "Malang" },
  { value: "surabaya", label: "Surabaya" },
  { value: "batu", label: "Batu" },
];

export const periodOptions: { value: PeriodFilter; label: string }[] = [
  { value: "all", label: "Semua waktu" },
  { value: "7d", label: "7 hari terakhir" },
  { value: "30d", label: "30 hari terakhir" },
  { value: "90d", label: "90 hari terakhir" },
];

function nowTimeLabel() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}.${String(d.getMinutes()).padStart(2, "0")} WIB`;
}

export function BranchProvider({ children }: { children: React.ReactNode }) {
  const [branch, setBranch] = useState<BranchFilter>("all");
  const [period, setPeriod] = useState<PeriodFilter>("all");
  const [data, setData] = useState<LiveDashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [syncLogs, setSyncLogs] = useState<SyncLogItem[]>([]);

  const fetchLive = useCallback(
    async (
      targetBranch: BranchFilter,
      targetPeriod: PeriodFilter,
      isCancelled?: () => boolean
    ) => {
      const started = performance.now();

      try {
        const res = await fetch(
          `/api/sheets/data?branch=${encodeURIComponent(targetBranch)}&period=${encodeURIComponent(targetPeriod)}`,
          { cache: "no-store" }
        );
        const json = (await res.json()) as LiveDashboardPayload;
        if (isCancelled?.()) return;

        const sec = ((performance.now() - started) / 1000)
          .toFixed(1)
          .replace(".", ",");

        if (!res.ok) {
          throw new Error(json.error || `HTTP ${res.status}`);
        }

        setError(null);
        setData(json);
        if (json.configured) {
          setSyncLogs((prev) =>
            [
              {
                time: nowTimeLabel(),
                rows: `${json.totalSheetRows} respons`,
                duration: `${sec} dtk`,
                status: "Berhasil" as const,
              },
              ...prev,
            ].slice(0, 6)
          );
        }
      } catch (err) {
        if (isCancelled?.()) return;
        const msg =
          err instanceof Error ? err.message : "Gagal memuat data Google Sheets.";
        setError(msg);
        setSyncLogs((prev) =>
          [
            {
              time: nowTimeLabel(),
              rows: "0 respons",
              duration: "-",
              status: "Gagal" as const,
            },
            ...prev,
          ].slice(0, 6)
        );
      } finally {
        if (!isCancelled?.()) setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    let cancelled = false;
    const started = performance.now();

    fetch(
      `/api/sheets/data?branch=${encodeURIComponent(branch)}&period=${encodeURIComponent(period)}`,
      { cache: "no-store" }
    )
      .then(async (res) => {
        const json = (await res.json()) as LiveDashboardPayload;
        if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
        return json;
      })
      .then((json) => {
        if (cancelled) return;
        const sec = ((performance.now() - started) / 1000)
          .toFixed(1)
          .replace(".", ",");
        setError(null);
        setData(json);
        if (json.configured) {
          setSyncLogs((prev) =>
            [
              {
                time: nowTimeLabel(),
                rows: `${json.totalSheetRows} respons`,
                duration: `${sec} dtk`,
                status: "Berhasil" as const,
              },
              ...prev,
            ].slice(0, 6)
          );
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const msg =
          err instanceof Error ? err.message : "Gagal memuat data Google Sheets.";
        setError(msg);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [branch, period]);

  const setFilters = useCallback(
    (nextBranch: BranchFilter, nextPeriod: PeriodFilter) => {
      setLoading(true);
      setBranch(nextBranch);
      setPeriod(nextPeriod);
    },
    []
  );

  const refresh = useCallback(async () => {
    setLoading(true);
    await fetchLive(branch, period);
  }, [branch, period, fetchLive]);

  return (
    <BranchContext.Provider
      value={{
        branch,
        period,
        setFilters,
        data,
        loading,
        error,
        refresh,
        syncLogs,
      }}
    >
      {children}
    </BranchContext.Provider>
  );
}

export function useAdminBranch() {
  const ctx = useContext(BranchContext);
  if (!ctx) {
    throw new Error("useAdminBranch must be used within BranchProvider");
  }
  return ctx;
}
