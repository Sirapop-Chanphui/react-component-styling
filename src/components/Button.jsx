// Start coding here

function Button({ buttonStyle, buttonText }) {
  const baseStyle = {
    width: "171.19px",
    height: "50px",
    padding: "16px",
    color: "white",
  };

  const style = {
    primary: { ...baseStyle, backgroundColor: "#074EE8" },

    secondary: { ...baseStyle, backgroundColor: "#07A4E8" },
  };
  return <button style={style[buttonStyle]}>{buttonText}</button>;
}

export default Button;
