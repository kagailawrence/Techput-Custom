"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { useCallback, useEffect, useRef, useState } from "react";
import "swiper/css/navigation";
import "swiper/css";
import Image from "next/image";

import { usePreviewSlider } from "@/app/context/PreviewSliderContext";
import { useAppSelector } from "@/redux/store";

const PreviewSliderModal = () => {
  const { closePreviewModal, isModalPreviewOpen, activeIndex } =
    usePreviewSlider();

  const data = useAppSelector((state) => state.productDetailsReducer.value);
  const previews = data?.imgs?.previews || [];
  const thumbnails = data?.imgs?.thumbnails || [];
  const images = previews.length >= thumbnails.length ? previews : thumbnails;

  const targetIndex =
    activeIndex >= 0 && activeIndex < images.length ? activeIndex : 0;

  const [currentIndex, setCurrentIndex] = useState(targetIndex);
  const sliderRef = useRef<any>(null);

  useEffect(() => {
    if (isModalPreviewOpen) {
      setCurrentIndex(targetIndex);
      if (sliderRef.current?.swiper) {
        sliderRef.current.swiper.update();
        sliderRef.current.swiper.slideTo(targetIndex, 0);
      }
    }
  }, [isModalPreviewOpen, targetIndex, data?.id]);

  const handlePrev = useCallback(() => {
    if (!sliderRef.current?.swiper) return;
    sliderRef.current.swiper.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    if (!sliderRef.current?.swiper) return;
    sliderRef.current.swiper.slideNext();
  }, []);

  const handleSelectSlide = useCallback((idx: number) => {
    setCurrentIndex(idx);
    if (sliderRef.current?.swiper) {
      sliderRef.current.swiper.slideTo(idx);
    }
  }, []);

  useEffect(() => {
    if (!isModalPreviewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePreviewModal();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalPreviewOpen, closePreviewModal, handlePrev, handleNext]);

  if (!isModalPreviewOpen) return null;

  return (
    <div className="preview-slider fixed inset-0 w-full h-screen z-999999 flex flex-col justify-center items-center bg-[#000000F2] px-4 py-6">
      <button
        onClick={() => closePreviewModal()}
        aria-label="button for close modal"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 ease-in duration-150 text-white z-20"
      >
        <svg
          className="fill-current"
          width="28"
          height="28"
          viewBox="0 0 26 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M14.3108 13L19.2291 8.08167C19.5866 7.72417 19.5866 7.12833 19.2291 6.77083C19.0543 6.59895 18.8189 6.50262 18.5737 6.50262C18.3285 6.50262 18.0932 6.59895 17.9183 6.77083L13 11.6892L8.08164 6.77083C7.90679 6.59895 7.67142 6.50262 7.42623 6.50262C7.18104 6.50262 6.94566 6.59895 6.77081 6.77083C6.41331 7.12833 6.41331 7.72417 6.77081 8.08167L11.6891 13L6.77081 17.9183C6.41331 18.2758 6.41331 18.8717 6.77081 19.2292C7.12831 19.5867 7.72414 19.5867 8.08164 19.2292L13 14.3108L17.9183 19.2292C18.2758 19.5867 18.8716 19.5867 19.2291 19.2292C19.5866 18.8717 19.5866 18.2758 19.2291 17.9183L14.3108 13Z"
            fill=""
          />
        </svg>
      </button>

      {images.length > 1 && (
        <>
          <div className="absolute top-5 left-1/2 -translate-x-1/2 text-white/80 text-sm font-medium z-20">
            {currentIndex + 1} / {images.length}
          </div>

          <button
            aria-label="previous image"
            className="rotate-180 absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 cursor-pointer z-20 transition"
            onClick={handlePrev}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 26 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M14.5918 5.92548C14.9091 5.60817 15.4236 5.60817 15.7409 5.92548L22.2409 12.4255C22.5582 12.7428 22.5582 13.2572 22.2409 13.5745L15.7409 20.0745C15.4236 20.3918 14.9091 20.3918 14.5918 20.0745C14.2745 19.7572 14.2745 19.2428 14.5918 18.9255L19.7048 13.8125H4.33301C3.88428 13.8125 3.52051 13.4487 3.52051 13C3.52051 12.5513 3.88428 12.1875 4.33301 12.1875H19.7048L14.5918 7.07452C14.2745 6.75722 14.2745 6.24278 14.5918 5.92548Z"
                fill="#FDFDFD"
              />
            </svg>
          </button>

          <button
            aria-label="next image"
            className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 cursor-pointer z-20 transition"
            onClick={handleNext}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 26 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M14.5918 5.92548C14.9091 5.60817 15.4236 5.60817 15.7409 5.92548L22.2409 12.4255C22.5582 12.7428 22.5582 13.2572 22.2409 13.5745L15.7409 20.0745C15.4236 20.3918 14.9091 20.3918 14.5918 20.0745C14.2745 19.7572 14.2745 19.2428 14.5918 18.9255L19.7048 13.8125H4.33301C3.88428 13.8125 3.52051 13.4487 3.52051 13C3.52051 12.5513 3.88428 12.1875 4.33301 12.1875H19.7048L14.5918 7.07452C14.2745 6.75722 14.2745 6.24278 14.5918 5.92548Z"
                fill="#FDFDFD"
              />
            </svg>
          </button>
        </>
      )}

      <div className="w-full max-w-4xl">
        <Swiper
          ref={sliderRef}
          initialSlide={targetIndex}
          slidesPerView={1}
          spaceBetween={20}
          onSlideChange={(swiper) => setCurrentIndex(swiper.activeIndex)}
        >
          {images.map((imgSrc, idx) => (
            <SwiperSlide key={`${data?.id ?? "product"}-${idx}`}>
              <div className="flex justify-center items-center">
                <Image
                  src={imgSrc}
                  alt={data?.title || "product image"}
                  width={550}
                  height={550}
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {images.length > 1 && (
        <div className="flex items-center justify-center gap-3 mt-5 overflow-x-auto max-w-full px-2 z-20">
          {images.map((imgSrc, idx) => (
            <button
              key={`thumb-${data?.id ?? "product"}-${idx}`}
              onClick={() => handleSelectSlide(idx)}
              aria-label={`view image ${idx + 1}`}
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-md overflow-hidden bg-white/10 border-2 flex items-center justify-center shrink-0 transition ${
                currentIndex === idx
                  ? "border-blue scale-105"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={thumbnails[idx] || imgSrc}
                alt={`${data?.title || "product"} thumbnail ${idx + 1}`}
                width={64}
                height={64}
                className="w-full h-full object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default PreviewSliderModal;
