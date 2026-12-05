import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function Winter() {
  const month = new Date().getMonth();
  const isWinter = month === 11 || month === 0 || month === 1;

  if (isWinter)
    return (
      <div className="fixed -bottom-[3px] right-2 z-50 h-24 w-24 md:right-4 md:h-[150px] md:w-[150px]">
        <DotLottieReact
          src="/lottie/NHTxUhWEqM.lottie"
          loop
          autoplay
          className="h-full w-full"
        />
      </div>
    );
}
