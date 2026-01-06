const Button = ({ type }) => {
  const getBackgroundColor = () => {
    switch (type) {
      case "primary":
        return "#074EE8";
      case "secondary":
        return "#07A4E8";
      case "error":
        return "#DE5753";
      case "success":
        return "#26B795";
      default:
        return "#074EE8";
    }
  };

  const styles = {
    padding: "12px 24px",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: 500,
    border: "none",
    color: "#fff",
    backgroundColor: getBackgroundColor(),
  };

  return (
    <button style={styles}>
      Large
    </button>
  );
};

export default Button;
