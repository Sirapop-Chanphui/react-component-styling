import errorIcon from "../assets/error.svg";
import warningIcon from "../assets/warning.svg";
import infoIcon from "../assets/info.svg";
import successIcon from "../assets/success.svg";

const Alert = ({ type }) => {
  const getBackgroundColor = () => {
    switch (type) {
      case "error":
        return "#F9C8C8";
      case "warning":
        return "#F9D9C8";
      case "info":
        return "#F9EBC8";
      case "success":
        return "#CEF7CD";
      default:
        return "#F9C8C8";
    }
  };

  const getBorderColor = () => {
    switch (type) {
      case "error":
        return "#f5c6cb";
      case "warning":
        return "#ffeaa7";
      case "info":
        return "#ffeaa7";
      case "success":
        return "#c3e6cb";
      default:
        return "#f5c6cb";
    }
  };

  const styles = {
    padding: "12px 16px",
    borderRadius: "5px",
    border: "1px solid",
    borderColor: getBorderColor(),
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "16px",
    color: "#333",
    marginBottom: "12px",
    backgroundColor: getBackgroundColor(),
  };

  const getIcon = () => {
    switch (type) {
      case "error":
        return errorIcon;
      case "warning":
        return warningIcon;
      case "info":
        return infoIcon;
      case "success":
        return successIcon;
    }
  };

  const getMessage = () => {
    switch (type) {
      case "error":
        return "This is error alert box";
      case "warning":
        return "This is warning alert box";
      case "info":
        return "This is info alert box";
      case "success":
        return "This is success alert box";
    }
  };

  return (
    <div style={styles}>
      <img src={getIcon()} alt="alert icon" />
      <span>{getMessage()}</span>
    </div>
  );
};

export default Alert;
