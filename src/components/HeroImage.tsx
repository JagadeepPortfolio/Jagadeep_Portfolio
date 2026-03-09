import { useEffect, useRef } from "react";
import { useLoading } from "../context/LoadingProvider";
import { setProgress } from "./Loading";

const HeroImage = () => {
  const imgRef = useRef<HTMLImageElement>(null);
  const { setLoading } = useLoading();

  useEffect(() => {
    const progress = setProgress((value) => setLoading(value));

    const img = new Image();
    img.src = "/images/jagadeep-hero.jpeg";
    img.onload = () => {
      progress.loaded().then(() => {
        setTimeout(() => {
          const container = document.querySelector(".character-container");
          container?.classList.add("character-loaded");
        }, 2500);
      });
    };
    img.onerror = () => {
      progress.clear();
    };
  }, []);

  return (
    <div className="character-container">
      <div className="character-model hero-image-wrapper">
        <div className="character-rim"></div>
        <div className="hero-image">
          <img
            ref={imgRef}
            src="/images/jagadeep-hero.jpeg"
            alt="Jagadeep Surakarp"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroImage;
