import { create } from "zustand";
import type { IDevice } from "../types/device";

interface DeviceState {
  devices: IDevice[];
  setDevices: (devices: IDevice[]) => void;
  updateDevice: (device: IDevice) => void;
}

export const useDeviceStore = create<DeviceState>((set) => ({
  devices: [],
  setDevices: (devices) => set({ devices }),
  updateDevice: (payload) =>
    set((state) => {
      const idx = state.devices.findIndex(d => d.id === payload.id);
      if (idx !== -1) {
        const updated = [...state.devices];
        updated[idx] = { ...updated[idx], ...payload };
        return { devices: updated };
      }
      return { devices: [...state.devices, payload] };
    }),
}));
