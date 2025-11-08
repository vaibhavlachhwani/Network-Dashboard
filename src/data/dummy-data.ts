import {
  DashboardData,
  ConnectionData,
  HistoryResponse,
  TrendData,
} from "@/types";

const generateBandwidthHistory = (points = 50): TrendData[] => {
  const history: TrendData[] = [];
  let lastAvg = Math.random() * 50 + 20;
  let lastMax = lastAvg + Math.random() * 30 + 10;

  for (let i = 0; i < points; i++) {
    const time = new Date(Date.now() - (points - i - 1) * 60000).toISOString();
    let nextAvg = lastAvg + (Math.random() - 0.5) * 10;
    if (nextAvg < 10) nextAvg = 10;
    if (nextAvg > 100) nextAvg = 100;

    let nextMax =
      nextAvg + (Math.random() * 20 + 10) * (1 + Math.sin(i / 10) / 2);
    if (nextMax > 150) nextMax = 150;
    if (nextMax < nextAvg) nextMax = nextAvg + 5;

    history.push({
      time,
      avgBandwidth: parseFloat(nextAvg.toFixed(2)),
      maxBandwidth: parseFloat(nextMax.toFixed(2)),
    });

    lastAvg = nextAvg;
    lastMax = nextMax;
  }
  return history;
};

export const dummyDashboardData: DashboardData & {
  bandwidthHistory: TrendData[];
} = {
  bandwidthMbps: 85.4,
  packetsPerSecond: 1200,
  averagePacketSizeBytes: 750,
  newConnectionsPerSecond: 15,
  resetsPerSecond: 2,
  protocolDistribution: {
    TCP: 60,
    UDP: 25,
    ICMP: 10,
    Other: 5,
  },
  topTalkers: [
    { ip: "192.168.1.10", bytes: 1200000 },
    { ip: "192.168.1.20", bytes: 950000 },
    { ip: "10.0.0.5", bytes: 800000 },
    { ip: "172.16.31.1", bytes: 750000 },
    { ip: "192.168.1.30", bytes: 600000 },
  ],
  topDestinations: [
    { ip: "8.8.8.8", bytes: 1500000 },
    { ip: "1.1.1.1", bytes: 1100000 },
    { ip: "208.67.222.222", bytes: 900000 },
    { ip: "8.8.4.4", bytes: 850000 },
    { ip: "208.67.220.220", bytes: 700000 },
  ],
  topServices: [
    { port: 443, bytes: 2500000 },
    { port: 80, bytes: 1800000 },
    { port: 53, bytes: 900000 },
    { port: 22, bytes: 600000 },
    { port: 3389, bytes: 450000 },
  ],
  bandwidthHistory: generateBandwidthHistory(),
};

export const dummyConnectionData: ConnectionData[] = Array.from(
  { length: 50 },
  (_, i) => {
    const srcIp = `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(
      Math.random() * 255
    )}`;
    const destIp = `${Math.floor(Math.random() * 255)}.${Math.floor(
      Math.random() * 255
    )}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
    return {
      connectionId: `conn-${i + 1}`,
      sourceIp: srcIp,
      sourcePort: Math.floor(Math.random() * 65535),
      destinationIp: destIp,
      destinationPort: [80, 443, 8080, 5222, 21, 22, 53][
        Math.floor(Math.random() * 7)
      ],
      protocol: ["TCP", "UDP"][Math.floor(Math.random() * 2)],
      bytes: Math.floor(Math.random() * 1000000),
      speedMbps: parseFloat((Math.random() * 10).toFixed(2)),
    };
  }
);

export const generateHistoryData = (
  start: Date,
  end: Date,
  points = 50
): HistoryResponse => {
  const trendData: TrendData[] = [];
  const diff = end.getTime() - start.getTime();
  const interval = diff / points;

  for (let i = 0; i < points; i++) {
    const time = new Date(start.getTime() + i * interval).toISOString();
    const avgBandwidth = Math.random() * 80 + 20; // Random avg bandwidth between 20 and 100
    const maxBandwidth = avgBandwidth + Math.random() * 40 + 10; // Random max bandwidth
    trendData.push({
      time,
      avgBandwidth: parseFloat(avgBandwidth.toFixed(2)),
      maxBandwidth: parseFloat(maxBandwidth.toFixed(2)),
    });
  }

  return {
    queryStart: start.toISOString(),
    queryEnd: end.toISOString(),
    trendData,
    protocolDistribution: {
      TCP: Math.random() * 70 + 10,
      UDP: Math.random() * 20 + 5,
      ICMP: Math.random() * 10,
      Other: Math.random() * 5,
    },
    topTalkers: Array.from({ length: 5 }, () => ({
      ip: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(
        Math.random() * 255
      )}`,
      bytes: Math.floor(Math.random() * 2000000),
    })),
    topDestinations: Array.from({ length: 5 }, () => ({
      ip: `${Math.floor(Math.random() * 255)}.${Math.floor(
        Math.random() * 255
      )}.${Math.floor(Math.random() * 255)}.${Math.floor(
        Math.random() * 255
      )}`,
      bytes: Math.floor(Math.random() * 3000000),
    })),
    topServices: Array.from({ length: 5 }, () => ({
      port: [80, 443, 8080, 5222, 21, 22, 53][Math.floor(Math.random() * 7)],
      bytes: Math.floor(Math.random() * 4000000),
    })),
  };
};
