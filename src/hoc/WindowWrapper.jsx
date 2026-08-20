import { useGSAP } from "@gsap/react";
import useWindowStore from "@store/window.store";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useLayoutEffect, useRef } from "react";

const WindowWrapper = (Component, windowKey) => {
  const Wrapped = (props) => {
    const { focusWindow, windows } = useWindowStore();
    const { isOpen, zIndex } = windows[windowKey];
    const ref = useRef(null);
    // handle opening and closing of windows using isOpen
    useGSAP(() => {
      const element = ref.current;
      if (!element || !isOpen) return;
      element.style.display = "block";
      // Opening animation
      gsap.fromTo(
        element,
        { scale: 0.67, opacity: 0, y: 50 },
        { scale: 1, opacity: 1, y: 0, duration: 0.25, ease: "power3.out" },
      );
    }, [isOpen]);
    // draggable functionality
    useGSAP(() => {
      const el = ref.current;
      if (!el) return;
      const [instance] = Draggable.create(el, {
        onPress: () => focusWindow(windowKey),
      });
      return () => instance.kill();
    }, []);
    useLayoutEffect(() => {
      const currentElement = ref.current;

      if (!currentElement) return;
      currentElement.style.display = isOpen ? "block" : "none";
    }, [isOpen]);
    // Wrap window components with hoc wrapper
    return (
      <section
        id={windowKey}
        ref={ref}
        style={{ zIndex: zIndex }}
        className="absolute"
      >
        <Component {...props} />
      </section>
    );
  };
  // identify each window being wrapped
  Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || "Component"})`;
  return Wrapped;
};

export default WindowWrapper;
