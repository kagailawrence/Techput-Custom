import React from "react";
import Image from "next/image";

const PreLoader = () => {
  return (
    <div className="fixed left-0 top-0 z-999999 flex h-screen w-screen items-center justify-center bg-white">
      <Image
        src="/images/logo/techput-logo.png"
        alt="Techput Solutions LTD"
        width={400}
        height={104}
        className="h-24 sm:h-32 w-auto object-contain animate-logo-zoom"
        priority
      />
    </div>
  );
};

export default PreLoader;
