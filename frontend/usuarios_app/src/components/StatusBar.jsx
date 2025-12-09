import { IoWifi, IoBatteryFull, IoCellular } from "react-icons/io5";

function StatusBar() {
  return (
    <div className="status-bar">
      <div className="status-bar-time">9:41</div>
      <div className="status-bar-icons">
        <IoCellular />
        <IoWifi />
        <IoBatteryFull />
      </div>
    </div>
  );
}

export default StatusBar;