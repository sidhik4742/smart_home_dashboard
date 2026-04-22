import MQTTProvider from "./mqtt/mqttProvider";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <MQTTProvider>
      <Dashboard />
    </MQTTProvider>
  );
}
