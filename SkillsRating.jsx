import React from "react";

export function SkillsRating({ skill, value, onChange, name }) {
  return (
    <div style={{marginBottom:12}}>
      <label style={{display:'block', fontWeight:700, marginBottom:6}}>{skill}</label>
      <input
        type="range"
        min="0"
        max="10"
        step="1"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{width:'100%'}}
      />
      <div style={{textAlign:'right', color:'#333', fontWeight:700}}>{value}</div>
      <input type="hidden" name={name} value={value} />
    </div>
  );
}
export default SkillsRating;
