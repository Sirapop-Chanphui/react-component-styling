// Start coding here

import { useEffect } from "react";

function Alert({ alertStyle, alertText }) {
  const baseStyle = {
    width: "650px",
    height: "76px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    fontSize: "20px",
    fontWeight: "700",
    color: "#444444",
    paddingLeft: "20px",
    gap: "20px",
  };


  const style = {
    error: { ...baseStyle, backgroundColor: "#F9C8C8", color: "#ed5050" },
    warning: { ...baseStyle, backgroundColor: "#F9D9C8", color: "#ea712d" },
    info: { ...baseStyle, backgroundColor: "#F9EBC8", color: "#f29811" },
    success: { ...baseStyle, backgroundColor: "#CEF7CD", color: "#14944f" },
  };

  //Feather Icons
  useEffect(() => {
    if (window.feather) {
      window.feather.replace();
    }
  }, []);

  const iconMap = {
    error: "frown",
    warning: "alert-triangle",
    info: "alert-circle",
    success: "check-circle",
  };

  return (
    <div style={style[alertStyle]}>
      <i data-feather={iconMap[alertStyle]} ></i>
      <span className="alert-components-text-section" >{`This is ${alertStyle} ${alertText}`}</span>
    </div>
  );
}

export default Alert;
