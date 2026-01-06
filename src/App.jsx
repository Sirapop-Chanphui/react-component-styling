import "./App.css";

function App() {
  const colorButton = {
    Primary : "button-primary",
    Secondary : "button-secondary"
  }

  const colorAlert = {
    red: "alert-red",
    orange: "alert-orange",
    yellow: "alert-yellow",
    green: "alert-green"
  }

  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <button className={colorButton["Primary"]}>Large</button>
        <button className={colorButton["Secondary"]}>Large</button>
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <div className={colorAlert["red"]}>
          <img src="src\assets\frown.svg"/>
          This is error alert box
        </div>
        <div className={colorAlert["orange"]}>
          <img src="src\assets\alert-triangle.svg"/>
          This is warnning alert box
        </div>
        <div className={colorAlert["yellow"]}>
          <img src="src\assets\alert-circle.svg"/>
          This is info alert box
        </div>
        <div className={colorAlert["green"]}>
          <img src="src\assets\check-circle.svg"/>
          This is success alert box
        </div>
      </div>
    </div>
  );
}

export default App;
