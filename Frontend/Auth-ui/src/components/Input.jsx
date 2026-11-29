import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const Input = ({ icon: Icon, label, type, id, className = "", ...props }) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  const [visible, setVisible] = useState(false);
  const password = type === "password";
  return (
    <div className="field">
      <label htmlFor={inputId}>{label || props.placeholder}</label>
      <div className="field-control">
        {Icon && <Icon className="field-icon" size={17} aria-hidden="true" />}
        <input {...props} id={inputId} type={password && visible ? "text" : type} className={`text-input ${password ? "password-input" : ""} ${className}`} />
        {password && <button type="button" className="password-toggle" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"} aria-pressed={visible}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button>}
      </div>
    </div>
  );
};
export default Input;
