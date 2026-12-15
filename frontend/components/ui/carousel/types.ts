export interface CarouselApi {
  scrollSnapList: () => number[];
  selectedScrollSnap: () => number;
  scrollPrev: () => void;
  scrollNext: () => void;
  scrollTo: (index: number) => void;
  canScrollPrev: () => boolean;
  canScrollNext: () => boolean;
  on: (event: 'select', callback: () => void) => void;
  off: (event: 'select', callback: () => void) => void;
}
