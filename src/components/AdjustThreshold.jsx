import React, { useState } from "react";
import style from "./AdjustThreshold.module.css";
function AdjustThreshold({ threshold, DecThreshold, IncThreshold }) {
  return (
    <>
      <div className={style.about}>
        <a href="https://www.instagram.com/manas.sx/" target="_blank">
          manas.
        </a>
        <div>
          Threshold:{" "}
          <button onClick={DecThreshold} className={style.adjustBtn}>
            -
          </button>
          {threshold}{" "}
          <button onClick={IncThreshold} className={style.adjustBtn}>
            +
          </button>
        </div>
        <span>saxenamanas04@gmail.com</span>
      </div>
    </>
  );
}

export default AdjustThreshold;
