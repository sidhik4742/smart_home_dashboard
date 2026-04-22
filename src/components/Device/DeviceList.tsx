import { useDeviceStore } from "../../store/useDeviceStore";
import DeviceCard from "./DeviceCard";

export default function DeviceList() {
  const devices = useDeviceStore((state) => state.devices);

  return (
    <div>
      {devices.map((d) => (
        <DeviceCard key={d.id} device={d} />
      ))}
    </div>
  );
}
