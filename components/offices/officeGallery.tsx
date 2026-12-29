"use client";

import { CarouselDots } from "@/components/blocks/v3/shared/carouselDots";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import Image from "next/image";
import type { ReactNode } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

export type GalleryItem = {
  label?: string | null;
  imgSrc?: string | null;
};

const arrowButton = cn(
  "flex size-11 items-center justify-center rounded-full border-0.75 border-stroke-weak bg-white text-foreground shadow-sm transition-colors duration-300 motion-reduce:transition-none",
  "hover:border-brand hover:text-brand dark:border-hairline dark:bg-sswCard dark:hover:border-brand",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
  "disabled:pointer-events-none disabled:opacity-40"
);

const ArrowButton = ({
  direction,
  children,
}: {
  direction: "prev" | "next";
  children: ReactNode;
}) => {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } =
    useCarousel();
  const isPrev = direction === "prev";

  return (
    <button
      type="button"
      onClick={isPrev ? scrollPrev : scrollNext}
      disabled={isPrev ? !canScrollPrev : !canScrollNext}
      aria-label={isPrev ? "Previous photo" : "Next photo"}
      className={arrowButton}
    >
      {children}
    </button>
  );
};

// The photos field holds a Carousel block; on the office page it becomes a
// single row of photo cards that scrolls left and right, with arrow buttons,
// dots, drag/swipe and the keyboard arrows (from the shared carousel).
export const OfficeGallery = ({ items }: { items?: GalleryItem[] | null }) => {
  const photos = (items ?? []).filter((item) => item?.imgSrc);
  if (photos.length === 0) return null;

  return (
    <Carousel
      opts={{ align: "start", loop: false, containScroll: "keepSnaps" }}
      autoplay={false}
      aria-label="Office photos"
    >
      <CarouselContent className="-ml-4">
        {photos.map((photo, index) => (
          <CarouselItem
            key={`${photo.imgSrc}-${index}`}
            className="basis-4/5 pl-4 sm:basis-1/2"
          >
            <div className="relative aspect-4/3 overflow-hidden rounded-card border-0.75 border-stroke-weak dark:border-hairline">
              <Image
                src={photo.imgSrc}
                alt={photo.label ?? ""}
                fill
                sizes="(min-width: 1024px) 450px, (min-width: 640px) 50vw, 80vw"
                className="!my-0 object-cover"
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      <div className="mt-6 flex items-center justify-between gap-4">
        <CarouselDots count={photos.length} className="mt-0 justify-start" />
        <div className="flex gap-2">
          <ArrowButton direction="prev">
            <FiArrowLeft aria-hidden className="size-5" />
          </ArrowButton>
          <ArrowButton direction="next">
            <FiArrowRight aria-hidden className="size-5" />
          </ArrowButton>
        </div>
      </div>
    </Carousel>
  );
};
