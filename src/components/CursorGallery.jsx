import { v4 as uuid } from "uuid";
import AdjustThreshold from "./AdjustThreshold";
import { photos } from "../data/images";
import { useEffect, useRef, useState } from "react";

import style from "./CursorGallery.module.css";
function CursorGallery() {
  const [nextImage, setNextImage] = useState(0);
  const [placedImages, setPlacedImages] = useState([]);
  const [position, setPosition] = useState([]);
  const [threshold, setThreshold] = useState(80);
  function DecThreshold() {
    setThreshold((prevState) => {
      let decrementAmount;
      if (prevState > 140) {
        decrementAmount = 60;
      } else if (prevState > 80) {
        decrementAmount = 60;
      } else if (prevState > 40) {
        decrementAmount = 40;
      } else if (prevState > 20) {
        decrementAmount = 20;
      } else {
        decrementAmount = 0;
      }
      const threshDecrement = Math.max(prevState - decrementAmount, 20);

      return threshDecrement;
    });
  }
  function IncThreshold() {
    setThreshold((prevState) => {
      let incrementAmount;
      if (prevState === 20) {
        incrementAmount = 20;
      } else if (prevState === 40) {
        incrementAmount = 40;
      } else if (prevState === 80) {
        incrementAmount = 60;
      } else if (prevState === 140) {
        incrementAmount = 60;
      } else {
        incrementAmount = 0;
      }
      const threshIncrement = Math.min(prevState + incrementAmount, 200);
      return threshIncrement;
    });
  }
  const lastPosition = useRef({ x: 0, y: 0 });

  function handlePosition(e) {
    const currentX = e.x;
    const currentY = e.y;
    const distanceX = Math.abs(currentX - lastPosition.current.x);
    const distanceY = Math.abs(currentY - lastPosition.current.y);

    if (distanceX > threshold || distanceY > threshold) {
      setPosition({ x: currentX, y: currentY });
      lastPosition.current = { x: currentX, y: currentY };
      const nextImageSrc = photos[nextImage].src;

      setPlacedImages((prevState) => {
        const newImage = {
          id: uuid(),
          src: nextImageSrc,
          x: currentX,
          y: currentY,
        };

        let maxLength;
        if (threshold <= 20) {
          maxLength = 15;
        } else if (threshold <= 40) {
          maxLength = 10;
        } else {
          maxLength = 6;
        }
        const newArray = [...prevState, newImage];

        while (newArray.length > maxLength) {
          newArray.shift();
        }
        return newArray;
      });
      setNextImage((prevState) => (prevState + 1) % photos.length);
    }
  }
  useEffect(() => {
    document.addEventListener("mousemove", handlePosition);
    return function () {
      document.removeEventListener("mousemove", handlePosition);
    };
  }, [threshold, nextImage]);

  return (
    <div>
      <div className={style.galleryContainer}>
        {placedImages.map((image, index) => (
          <img
            key={image.id}
            src={image.src}
            className={style.placedImage}
            style={{
              zIndex: index,
              transform: `translate(-50%, -50%) translate(${image.x}px, ${image.y}px)`,
            }}
          />
        ))}
      </div>
      <div>
        {
          <AdjustThreshold
            threshold={threshold}
            DecThreshold={DecThreshold}
            IncThreshold={IncThreshold}
          />
        }
      </div>
    </div>
  );
}

export default CursorGallery;
