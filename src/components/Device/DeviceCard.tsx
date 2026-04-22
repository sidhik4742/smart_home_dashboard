import type { IDevice } from "../../types/device";
import { useMqtt } from "../../hooks/useMqtt";
import "./DeviceCard.css";
import { use, useEffect, useState } from "react";

function getStatusBadgeClass(status?: string) {
  if (status === "online") return "device-card__badge device-card__badge--online";
  if (status === "offline") return "device-card__badge device-card__badge--offline";
  return "device-card__badge device-card__badge--unknown";
}

export default function DeviceCard({ device }: { device: IDevice }) {
  const { rangeSend, onOffSend } = useMqtt();
  const statusText = device.status || "unknown";
  const brightness = device.brightness ?? device.brightness ?? 0;
  const sliderData = brightness <= 1 ? brightness : brightness / 100;

  const [sliderValue, setSliderValue] = useState(sliderData);

    const handleBrightnessChange = (value: string) => {
    // update slider value immediately for better UX
    const newValue = parseFloat(value);
    setSliderValue(newValue);
  };

  const updateBrightness = (e: React.MouseEvent<HTMLInputElement>, id: string) => {    
    const value = parseFloat((e.target as HTMLInputElement).value);
    rangeSend(id, value);
  };
  
  return (
    <article className="device-card">
      <div className="device-card__header">
        <div>
          <h3 className="device-card__title">{device.name || device.id}</h3>
          <p className="device-card__subtitle">Device ID: {device.id}</p>
        </div>

        <span className={getStatusBadgeClass(statusText)}>{statusText}</span>
      </div>

      <div className="device-card__meta">
        <div>
          <strong>Brightness:</strong> {Math.round(sliderValue * 100)}%
        </div>
      </div>

      <div className="device-card__actions">
        <button
          type="button"
          className="device-card__button device-card__button--on"
          onClick={() => onOffSend(device.id, 1)}
        >
          Turn On
        </button>
        <button
          type="button"
          className="device-card__button device-card__button--off"
          onClick={() => onOffSend(device.id, 0)}
        >
          Turn Off
        </button>
      </div>

      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={sliderValue}
        className="device-card__slider"
        onChange={(e) => handleBrightnessChange(e.target.value)}
        onMouseUp={(e) => updateBrightness(e, device.id)}
        aria-label={`Set brightness for ${device.name || device.id}`}
      />
    </article>
  );
}
