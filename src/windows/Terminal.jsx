import { WindowControls } from "@components";
import { techStack } from "@constants";
import WindowWrapper from "@hoc/WindowWrapper";
import { Check, Flag } from "lucide-react";

const Terminal = () => {
  return (
    <>
      {/* Window title and controls */}
      <div id="window-header">
        <p>
          <WindowControls target="terminal" />
        </p>
        <h2>Tech Stack</h2>
      </div>
      {/* mock terminal text */}
      <div className="techstack">
        <p>
          <span className="font-bold">@david %</span>
          show tech stack
        </p>
        {/* Table headers */}
        <div className="label">
          <p className="w-32">Category</p>
          <p>Technologies</p>
        </div>
        {/* Tech stack list */}
        <ul className="content">
          {techStack.map(({ category, items }) => (
            <li key={category} className="flex items-center">
              <Check className="check" size={20} />
              <h3>{category}</h3>
              <ul>
                {items.map((item, index) => (
                  <li key={index}>
                    {item}
                    {index < items.length - 1 ? ", " : ""}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        {/* footnote */}
        <div className="footnote">
          <p>
            <Check size={20} /> {techStack.length} of {techStack.length} stacks
            loaded successfully(100%)
          </p>
          <p className="text-black">
            <Flag size={15} fill="black" />
            Render Time: 25ms
          </p>
        </div>
      </div>
    </>
  );
};

const TerminalWindow = WindowWrapper(Terminal, "terminal");

export default TerminalWindow;
