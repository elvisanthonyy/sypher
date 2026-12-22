import React from "react";
import Icon from "./Icon";
import { useState } from "react";

interface ChildProps {
  handleInputChange: (index, value) => void;
  index: number;
  spec: string;
  setIsAnySpecEmpty: React.Dispatch<React.SetStateAction<boolean>>;
  setSpecifications: React.Dispatch<React.SetStateAction<string[]>>;
  setDeleted: React.Dispatch<React.SetStateAction<Object>>;
}

//for adding, editing and deleting specification
const SpecComponent = ({
  handleInputChange,
  index,
  spec,
  setIsAnySpecEmpty,
  setSpecifications,
  setDeleted,
}: ChildProps) => {
  const [isEnabled, setIsEnabled] = useState(false);
  return (
    <li
      key={index}
      className={`text-[14px] px-2 transition-all ease-in-out duration-800 ${isEnabled && "border border-[#c7c7c7]"} w-full flex justify-between items-center flex bg-[#F0F0F0] py-1 rounded-[12px] gap-2 text-text`}
    >
      <div className="w-[90%] flex items-start">
        <span className="h-1.5 mr-2 aspect-square rounded-full"></span>

        <input
          disabled={!isEnabled}
          type="text"
          className="outline-0 w-full truncate"
          value={spec}
          onChange={(e) => {
            setIsAnySpecEmpty(false);
            handleInputChange(index, e.target.value);
          }}
        />
      </div>
      <div className="flex gap-2 items-center">
        {" "}
        <span
          className={`${isEnabled ? "" : "bg-text"} cursor-pointer p-2 rounded-full`}
          onClick={() => (isEnabled ? setIsEnabled(false) : setIsEnabled(true))}
        >
          <Icon
            src={isEnabled ? "/icons/tick.svg" : "/icons/edit-icon.svg"}
            alt="edit icon"
            size={isEnabled ? 24 : 16}
          />
        </span>
        <span
          className="bg-[#F0F0F0] cursor-pointer p-2 rounded-full"
          onClick={() => {
            //set the deleted variable to recently deleted specification
            setDeleted((prev) => ({
              ...prev,
              spec: spec,
            }));
            setDeleted((prev) => ({
              ...prev,
              index: index,
            }));
            setTimeout(() => {
              setDeleted((prev) => ({
                ...prev,
                spec: "",
              }));
            }, 5000);
            setSpecifications((prev) => prev.filter((_, i) => i !== index));
          }}
        >
          <Icon src="/icons/main-delete.svg" alt="delete icon" size={18} />
        </span>
      </div>
    </li>
  );
};

export default SpecComponent;
