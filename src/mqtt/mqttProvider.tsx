import { useEffect } from "react";
import client from "./mqttClient";
import { useDeviceStore } from "../store/useDeviceStore";
import type { IDevice } from "../types/device";

export default function MQTTProvider({ children }: { children: React.ReactNode }) {
  const { setDevices, updateDevice } = useDeviceStore();

  useEffect(() => {
    const handleConnect = () => {
      console.log("MQTT connected!");
      client.subscribe(["/LIST:POST", "/STATUS:POST"]);
      client.publish("/LIST:GET", "");
    };

    const handleMessage = (topic: string, message: Buffer) => {
      try {
        const messageString = message.toString().trim();
        if (!messageString) {
          console.log(`Empty message from ${topic}, skipping`);
          return;
        }

        const data = JSON.parse(messageString);
        console.log("Received message on topic:", topic, "with data:", data);

        switch (topic) {
          case "/LIST:POST":
            if (Array.isArray(data.devices)) {
              console.log("Setting devices array:", data.devices.length, "devices");
              setDevices(data.devices as IDevice[]);
            } else if (data.id) {
              console.log("Updating single device:", data.id);
              updateDevice(data);
            } else {
              console.log("Unexpected LIST:POST payload:", data);
            }
            break;

          case "/STATUS:POST":
            if (data.id) {
              console.log("Status update for device:", data.id);
              updateDevice(data);
            } else {
              console.log("Unexpected STATUS:POST payload:", data);
            }
            break;

          default:
            console.log(`Unhandled topic: ${topic}`);
            break;
        }
      } catch (error) {
        console.error(`Failed to parse message from ${topic}:`, message.toString(), error);
      }
    };

    const handleError = (error: any) => {
      console.error("MQTT connection error:", error);
    };

    const handleOffline = () => {
      console.log("MQTT offline");
    };

    const handleReconnect = () => {
      console.log("MQTT reconnecting...");
    };

    // Add event listeners
    client.on("connect", handleConnect);
    client.on("message", handleMessage);
    client.on("error", handleError);
    client.on("offline", handleOffline);
    client.on("reconnect", handleReconnect);

    return () => {
      // Clean up event listeners
      client.off("connect", handleConnect);
      client.off("message", handleMessage);
      client.off("error", handleError);
      client.off("offline", handleOffline);
      client.off("reconnect", handleReconnect);
      console.log("MQTT listeners removed");

    };
  }, [setDevices, updateDevice]);

  return <>{children}</>;
}
