import React from "react";
import Lottie from "lottie-react";

interface LottieAnimationProps {
  animationData: any;
  width?: number | string;
  height?: number | string;
  loop?: boolean;
  autoplay?: boolean;
  className?: string;
  onComplete?: () => void;
  speed?: number;
  style?: React.CSSProperties;
}

const LottieAnimation: React.FC<LottieAnimationProps> = ({
  animationData,
  width = "100%",
  height = "100%",
  loop = true,
  autoplay = true,
  className = "",
  onComplete,
  speed = 1,
  style = {},
}) => {
  return (
    <div
      className={className}
      style={{
        width,
        height,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        ...style,
      }}
    >
      <Lottie
        animationData={animationData}
        loop={loop}
        autoplay={autoplay}
        onComplete={onComplete}
        style={{ width: "100%", height: "100%" }}
        speed={speed}
      />
    </div>
  );
};

export default LottieAnimation;
