import React from "react";
import { IconType } from "react-icons";

type TechItem = [name: string, icon: IconType];

const Tech = ({ items }: { items: Array<TechItem> }) => (
  <ul className="flex flex-wrap gap-x-5 gap-y-2">
    {items.map(([name, Icon]) => (
      <li key={name} className="flex items-center gap-2 text-base font-semibold">
        <Icon aria-hidden="true" className="text-xl" />
        {name}
      </li>
    ))}
  </ul>
);

export default Tech;
