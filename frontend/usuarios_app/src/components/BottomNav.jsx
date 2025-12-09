import { IoBookOutline, IoRocketOutline, IoPersonOutline, IoSettingsOutline } from "react-icons/io5";

function BottomNav() {
  return (
    <nav className="bottom-nav">
      <button className="nav-item inactive">
        <IoBookOutline />
      </button>
      <button className="nav-item inactive">
        <IoRocketOutline />
      </button>
      <button className="nav-item">
        <IoPersonOutline />
      </button>
      <button className="nav-item inactive">
        <IoSettingsOutline />
      </button>
    </nav>
  );
}

export default BottomNav;