
import { useEffect } from "react";
import { FluidType } from "./ui/fluid-type";
import "../styles/loader.css";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete();
    }, 10000);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <main className="brina-loader">
<FluidType
  lines={["BRINA"]}
  colors={[
    "#063D2E",
    "#35D99A",
    "#3B211C",
    "#E5F5C8",
  ]}
  spill={0.28}
  linger={1.8}
  swirl={1.4}
  aberration={65}
  outline="rgba(220,255,239,0.5)"
  className="brina-loader__type"
/>
    </main>
  );
}
