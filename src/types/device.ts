

export interface maintenance {
  createdAt: string;
  updatedAt: string;
  lastSeen?: string;
}

export interface IDevice {
  id: string;
  name: string;
  type: string;
  room?: string;

  state: boolean;
  brightness?: number;
  status: 'online' | 'offline';

  meta?: {
    icon: string;
    manufacturer: string;
    model: string;
  };
  capabilities?: {
    on_off: boolean;
    brightness: boolean;
    temperature: boolean;
  };
  config?: {
    default_state: boolean;
    auto_off: number | null;
  };
  maintenance: maintenance;
}
