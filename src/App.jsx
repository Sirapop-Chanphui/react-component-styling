import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button buttonStyle="primary" buttonText="Large" />
        <Button buttonStyle="secondary" buttonText="Large" />
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert alertStyle="error" alertText="alert box"/>
        <Alert alertStyle="warning" alertText="alert box"/>
        <Alert alertStyle="info" alertText="alert box"/>
        <Alert alertStyle="success" alertText="alert box"/>
      </div>
    </div>
  );
}

export default App;
