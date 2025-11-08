import { useState, useEffect } from "react";
import { dummyDashboardData } from "@/data/dummy-data";
import type { DashboardData } from "@/types";
import { TrendData } from "@/types";

export const useDashboardData = () => {
  const [dashboardData, setDashboardData] = useState<
    (DashboardData & { bandwidthHistory: TrendData[] }) | null
  >(dummyDashboardData);
  const [isConnected] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setDashboardData((prevData) => {
        if (!prevData) return prevData;

        const newBandwidth = Math.random() * 100 + 20;
        const newPackets = Math.floor(Math.random() * 500 + 1000);
        const newConnections = Math.floor(Math.random() * 10 + 5);

        const newHistoryPoint: TrendData = {
          time: new Date().toISOString(),
          avgBandwidth: newBandwidth,
          maxBandwidth: newBandwidth + Math.random() * 30 + 10,
        };

        const newBandwidthHistory = [
          ...prevData.bandwidthHistory.slice(1),
          newHistoryPoint,
        ];

        return {
          ...prevData,
          bandwidthMbps: parseFloat(newBandwidth.toFixed(2)),
          packetsPerSecond: newPackets,
          newConnectionsPerSecond: newConnections,
          bandwidthHistory: newBandwidthHistory,
        };
      });
    }, 1000); // Update every second

    return () => clearInterval(interval);
  }, []);

  return { dashboardData, isConnected };
};
