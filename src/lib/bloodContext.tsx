import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

import { initialInventory, initialRequests } from "./bloodStore";
import type { BloodGroup, BloodRequest, InventoryItem } from "./bloodStore";

interface BloodStoreValue {
  inventory: InventoryItem[];
  requests: BloodRequest[];
  totalUnits: number;
  lowStock: InventoryItem[];
  expiringSoon: number;
  pendingRequests: BloodRequest[];
  notice: string | null;
  setNotice: (message: string | null) => void;
  clearNotice: () => void;
  addDonation: (group: BloodGroup) => void;
  issueRequest: (id: string) => void;
}

const BloodContext = createContext<BloodStoreValue | null>(null);

export function BloodProvider({ children }: { children: ReactNode }) {
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
  const [requests, setRequests] = useState<BloodRequest[]>(initialRequests);
  const [notice, setNotice] = useState<string | null>(null);

  const addDonation = (group: BloodGroup) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.group === group ? { ...item, units: item.units + 1 } : item
      )
    );
    setNotice(`1 unit of ${group} added to inventory.`);
  };

  const issueRequest = (id: string) => {
    const request = requests.find((item) => item.id === id);
    if (!request || request.status === "Issued") return;

    const available = inventory.find((item) => item.group === request.group);
    if (!available || available.units < request.units) {
      setNotice(`Not enough ${request.group} units in stock to issue ${request.id}.`);
      return;
    }

    setInventory((prev) =>
      prev.map((item) =>
        item.group === request.group
          ? { ...item, units: item.units - request.units }
          : item
      )
    );
    setRequests((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "Issued" } : item))
    );
    setNotice(`${request.units} unit(s) of ${request.group} issued to ${request.patient}.`);
  };

  const value = useMemo<BloodStoreValue>(() => {
    const totalUnits = inventory.reduce((sum, item) => sum + item.units, 0);
    const lowStock = inventory.filter((item) => item.units < item.minStock);
    const expiringSoon = inventory.reduce((sum, item) => sum + item.expiringSoon, 0);
    const pendingRequests = requests.filter((request) => request.status !== "Issued");

    return {
      inventory,
      requests,
      totalUnits,
      lowStock,
      expiringSoon,
      pendingRequests,
      notice,
      setNotice,
      clearNotice: () => setNotice(null),
      addDonation,
      issueRequest,
    };
  }, [inventory, requests, notice]);

  return <BloodContext.Provider value={value}>{children}</BloodContext.Provider>;
}

export function useBloodStore(): BloodStoreValue {
  const context = useContext(BloodContext);
  if (!context) {
    throw new Error("useBloodStore must be used within a BloodProvider");
  }
  return context;
}
