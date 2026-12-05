"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useMediaQuery } from "react-responsive";
import Snowfall from "react-snowfall";

export default function Winter() {
  const month = new Date().getMonth();
  const isWinter = month === 11 || month === 0 || month === 1;
  const isTablet = useMediaQuery({ query: "(max-width: 768px)" });

  if (!isWinter) return null;

  return (
    <>
      <Snowfall
        snowflakeCount={isTablet ? 25 : 90}
        style={{ position: "fixed", top: 0, left: 0, zIndex: 1 }}
      />
      <div className="fixed -bottom-[3px] right-2 z-[50] h-24 w-24 md:right-4 md:h-[150px] md:w-[150px]">
        <DotLottieReact
          src="/lottie/NHTxUhWEqM.lottie"
          loop
          autoplay
          className="h-full w-full"
        />
      </div>
    </>
  );
}
