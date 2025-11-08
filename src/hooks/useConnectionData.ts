import { useState } from "react";
import { dummyConnectionData } from "@/data/dummy-data";
import type { ConnectionData } from "@/types";

export const useConnectionData = () => {
  const [connectionData] = useState<ConnectionData[]>(dummyConnectionData);
  const [isConnected] = useState(true);

  // useEffect(() => {
  //   const client = new Client({
  //     brokerURL: SOCKET_URL,
  //     reconnectDelay: 5000,

  //     onConnect: () => {
  //       setIsConnected(true);

  //       client.subscribe(CONNECTION_TOPIC, (message) => {
  //         try {
  //           const payload = JSON.parse(message.body);
  //           setConnectionData(payload);
  //         } catch (error) {
  //           console.error(Date.now(), "Error parsing message body : ", error);
  //         }
  //       });
  //     },

  //     onStompError: (frame) => {
  //       setIsConnected(false);
  //       console.error("Error occured : ", frame.body);
  //     },

  //     onDisconnect: () => {
  //       setIsConnected(false);
  //     },
  //   });

  //   client.activate();

  //   return () => {
  //     client.deactivate();
  //   };
  // }, []);

  return { connectionData, isConnected };
};
