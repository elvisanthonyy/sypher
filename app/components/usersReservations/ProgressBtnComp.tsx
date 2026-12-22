"use client";
import Image from "next/image";

interface ChildProps {
  label: string;
  iconUrl?: string;
  colour?: string;
  textColor?: string;
}

const ProgressBtnComp = ({ label, iconUrl, colour, textColor }: ChildProps) => {
  const mainColour = `border-[${colour}]`;
  return (
    <div
      className={`text-[12px] ${label === "pending" && "!text-[#F1B50E]"} flex items-center gap-2 font-medium px-[24px] h-[26px] rounded-[32px]`}
      style={{ backgroundColor: `${colour}10`, color: colour }}
    >
      {label}
    </div>
  );
};

export default ProgressBtnComp;
