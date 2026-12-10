import { describe, expect, it, jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import React from "react";
import { Carousel } from "@/components/blocks/carousel";
import { InternalCarousel } from "@/components/blocks/internalCarousel";

// jest.mock calls are hoisted above the imports by babel-jest
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
}));
jest.mock("tinacms/dist/react", () => ({ tinaField: () => undefined }));
jest.mock("tinacms/dist/rich-text", () => ({ TinaMarkdown: () => null }));
jest.mock("@/components/contentLink", () => ({ contentLinkComponents: {} }));

const slides = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    label: `Slide ${index + 1}`,
    imgSrc: `/images/carousel/slide-${index + 1}.jpg`,
  }));

// react-responsive-carousel labels each indicator "slide item <n>", and the
// current one "Selected: slide item <n>".
const indicators = () => screen.queryAllByTitle(/slide item \d+$/);

describe("Carousel", () => {
  it("shows no indicator when there is only one slide", () => {
    render(<Carousel data={{ delay: 5, items: slides(1) }} />);

    expect(indicators()).toHaveLength(0);
  });

  it("shows one indicator per slide when there are several", () => {
    render(<Carousel data={{ delay: 5, items: slides(3) }} />);

    expect(indicators()).toHaveLength(3);
  });
});

describe("InternalCarousel", () => {
  it("shows no indicator when there is only one slide", () => {
    render(<InternalCarousel header="Client" items={slides(1)} />);

    expect(indicators()).toHaveLength(0);
  });

  it("shows one indicator per slide when there are several", () => {
    render(<InternalCarousel header="Client" items={slides(3)} />);

    expect(indicators()).toHaveLength(3);
  });
});
