import useWindowStore from "@store/window.store";
import { X } from "lucide-react";

const WindowControls = ({ target }) => {
  const { closeWindow } = useWindowStore();
  return (
    <div id="window-controls">
      <div className="close group" onClick={() => closeWindow(target)}>
        <X className="size-3.5 text-black group-hover:visible invisible" />
      </div>
    </div>
  );
};

export default WindowControls;
