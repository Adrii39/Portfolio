import React from 'react';

const Tag = ({ text, color = "bg-slate-800" }) => (
  <span className={`${color} text-white px-3 py-1 rounded-full text-xs font-bold mr-2 mb-2 inline-block shadow-sm`}>
    {text}
  </span>
);

export default Tag;