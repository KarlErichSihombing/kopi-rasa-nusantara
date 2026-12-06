"use client";

import { createContext, useContext, useState } from "react";
import { adminBranchData, type AdminBranchSlug, type BranchAdminData } from "@/data/admin-panel";

type BranchContextValue = {
  branch: AdminBranchSlug;
  setBranch: (slug: AdminBranchSlug) => void;
  data: BranchAdminData;
};

const BranchContext = createContext<BranchContextValue | null>(null);

export function BranchProvider({ children }: { children: React.ReactNode }) {
  const [branch, setBranch] = useState<AdminBranchSlug>("malang");

  return (
    <BranchContext.Provider
      value={{
        branch,
        setBranch,
        data: adminBranchData[branch],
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
