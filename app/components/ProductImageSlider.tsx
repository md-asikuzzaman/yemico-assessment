"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

interface ProductImageSliderProps {
  images: string[];
  productName: string;
}

const ProductImageSlider = ({
  images,
  productName,
}: ProductImageSliderProps) => {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <div className="relative overflow-hidden rounded-md bg-white">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        loop={images.length > 1}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        className="product-swiper aspect-4/3 w-full"
      >
        {images.map((image, index) => (
          <SwiperSlide key={`${image}-${index}`}>
            <div className="relative h-full w-full">
              <Image
                src={image}
                alt={`${productName} ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-contain p-4"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Previous Button */}
      <button
        type="button"
        onClick={() => swiperRef.current?.slidePrev()}
        aria-label="Previous image"
        className="absolute left-3 top-1/2 z-10 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-card-bg text-foreground shadow-sm transition hover:opacity-80 cursor-pointer"
      >
        <ChevronLeft className="size-5" />
      </button>

      {/* Next Button */}
      <button
        type="button"
        onClick={() => swiperRef.current?.slideNext()}
        aria-label="Next image"
        className="absolute right-3 top-1/2 z-10 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-card-bg text-foreground shadow-sm transition hover:opacity-80 cursor-pointer"
      >
        <ChevronRight className="size-5" />
      </button>
    </div>
  );
};

export default ProductImageSlider;
