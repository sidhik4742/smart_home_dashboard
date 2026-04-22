import client from "../mqtt/mqttClient";

export const useMqtt = () => {
  const rangeSend = (id: string, value: number) => {
    client.publish("/TD/RANGE", JSON.stringify({
      id,
      brightness: Math.round(value * 100)
    }));
  };

  const onOffSend = (id: string, state: number) => {
    const topic = state === 1 ? "/TD/ON" : "/TD/OFF";
    client.publish(topic, JSON.stringify({ id, state }));
  }

  return { rangeSend, onOffSend };
};
