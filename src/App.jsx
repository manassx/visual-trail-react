import CursorGallery from "./components/CursorGallery";
import { useState } from "react";
import "./App.css";
function App() {
  return (
    <>
      <CursorGallery />
      <div className="mobile-message">
        <p>This experience is optimized for desktop.</p>
      </div>
    </>
  );
}

export default App;
