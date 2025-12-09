import { useEffect, useRef } from "react";
import p5 from "p5";
import mySketch from "../sketches/sketch"; // path to your sketch

const RocketGame: React.FC = () => {
  const sketchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sketchRef.current) return;

    const p5Instance = new p5(mySketch, sketchRef.current);

    // Cleanup on unmount
    return () => {
      p5Instance.remove();
    };
  }, []);

  return <div ref={sketchRef} style={{ width: "100%", height: "100vh" }} />;
};

export default RocketGame;