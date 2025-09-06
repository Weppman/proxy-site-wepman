import React from "react";
import './Select.css';

export const Select = ({ children, value, onValueChange, className = "" }) => {
  return (
    <select
      value={value}
      onChange={(e) => onValueChange(e.target.value)}
      className={`select ${className}`}
    >
      {children}
    </select>
  );
};

export const SelectTrigger = ({ children, className = "" }) => {
  return <div className={`select-trigger ${className}`}>{children}</div>;
};

export const SelectContent = ({ children, className = "" }) => {
  return <div className={`select-content ${className}`}>{children}</div>;
};

export const SelectItem = ({ value, children }) => {
  return <option value={value}>{children}</option>;
};

export const SelectValue = ({ placeholder }) => {
  return <>{placeholder}</>;
};
