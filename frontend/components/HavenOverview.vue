<template>
  <section id="haven" class="py-24 bg-[#FBF5F5] text-[#1C1917] relative overflow-hidden scroll-mt-20 transition-all duration-500">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
        <!-- Left Column: Editorial & Story -->
        <div class="md:col-span-5 lg:col-span-5 flex flex-col items-start">
          <!-- Location Pill -->
          <div
            class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#5A1C2A]/10 border border-[#5A1C2A]/20 text-[#5A1C2A] text-xs font-bold tracking-widest uppercase mb-6"
          >
            <MapPin class="w-3.5 h-3.5 text-[#5A1C2A]" />
            <span>Prime District • Emerald Bay</span>
          </div>

          <!-- Headline -->
          <h2 class="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2B0E14] leading-[1.2] mb-6">
            A Private Haven Nestled Between Cliffside & Crystal Waters
          </h2>

          <!-- Paragraphs -->
          <p class="text-sm sm:text-base text-[#5C4047] leading-relaxed mb-4">
            Situated in the prestigious coastal enclave of
            <strong class="text-[#2B0E14] font-semibold">Burgundy Cliff, Emerald Bay</strong>, our estate
            combines absolute privacy with sweeping panoramic views of the sea and surrounding verdant
            hills.
          </p>
          <p class="text-sm sm:text-base text-[#5C4047] leading-relaxed mb-8">
            Whether you are looking for a peaceful getaway, a romantic retreat, or an executive
            sanctuary, Burgundy Suite offers unparalleled seclusion just 20 minutes from the
            international airport, backed by 24/7 dedicated concierge service.
          </p>

          <!-- 3 Quick Stat Cards -->
          <div class="grid grid-cols-3 gap-3 sm:gap-4 w-full pt-4">
            <div
              class="flex flex-col items-center text-center p-3 sm:p-4 rounded-xl bg-white border border-[#5A1C2A]/10 shadow-sm hover:shadow-md transition-shadow"
            >
              <Plane class="w-5 h-5 text-[#5A1C2A] mb-2" />
              <span class="font-bold text-xs sm:text-sm text-[#2B0E14]">20 Mins</span>
              <span class="text-[10px] text-[#5C4047] mt-0.5">From Int'l Airport</span>
            </div>

            <div
              class="flex flex-col items-center text-center p-3 sm:p-4 rounded-xl bg-white border border-[#5A1C2A]/10 shadow-sm hover:shadow-md transition-shadow"
            >
              <Waves class="w-5 h-5 text-[#5A1C2A] mb-2" />
              <span class="font-bold text-xs sm:text-sm text-[#2B0E14]">Private Beach</span>
              <span class="text-[10px] text-[#5C4047] mt-0.5">Exclusive Ocean Front</span>
            </div>

            <div
              class="flex flex-col items-center text-center p-3 sm:p-4 rounded-xl bg-white border border-[#5A1C2A]/10 shadow-sm hover:shadow-md transition-shadow"
            >
              <BellRing class="w-5 h-5 text-[#5A1C2A] mb-2" />
              <span class="font-bold text-xs sm:text-sm text-[#2B0E14]">Butler Service</span>
              <span class="text-[10px] text-[#5C4047] mt-0.5">24/7 Personalized</span>
            </div>
          </div>
        </div>

        <!-- Right Column: Interactive Carousel Positioned on the Right Side -->
        <div class="md:col-span-7 lg:col-span-7 flex flex-col items-center md:items-end justify-center px-11 sm:px-13">
          <div class="w-full max-w-[20rem] sm:max-w-lg lg:max-w-xl xl:max-w-2xl mx-auto md:ml-auto md:mr-0">
            <Carousel @init-api="setApi" class="w-full">
              <CarouselContent>
                <CarouselItem v-for="(slide, index) in havenSlides" :key="index">
                  <div
                    class="m-1 rounded-3xl border border-[#5A1C2A]/15 bg-white p-3 sm:p-4 shadow-md transition-all duration-300 hover:bg-gray-200 hover:border-gray-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div class="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl">
                      <img
                        :src="slide.src"
                        :alt="slide.alt"
                        class="w-full h-full object-cover"
                      />
                      <div
                        class="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none"
                      />
                      <span
                        class="absolute bottom-3.5 left-3.5 right-3.5 text-xs sm:text-sm font-serif font-medium text-white/95 tracking-wide drop-shadow"
                      >
                        {{ slide.alt }}
                      </span>
                    </div>
                  </div>
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>

            <div class="py-2.5 text-center text-sm font-medium text-[#5C4047]">
              Slide {{ current }} of {{ count }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { Plane, Waves, BellRing, MapPin } from 'lucide-vue-next';
import Carousel from './ui/carousel/Carousel.vue';
import CarouselContent from './ui/carousel/CarouselContent.vue';
import CarouselItem from './ui/carousel/CarouselItem.vue';
import CarouselPrevious from './ui/carousel/CarouselPrevious.vue';
import CarouselNext from './ui/carousel/CarouselNext.vue';
import type { CarouselApi } from './ui/carousel/types';

const havenSlides = [
  {
    src: '/haven/haven-1.jpg?v=2',
    alt: 'Grand Family Lounge & Loft Suite',
  },
  {
    src: '/haven/haven-2.jpg',
    alt: 'Warm Spa Vanity & Bath Sanctuary',
  },
  {
    src: '/haven/haven-3.jpg',
    alt: 'Complimentary Tea & Refreshment Bar',
  },
  {
    src: '/haven/haven-4.jpg',
    alt: 'Oceanfront Canopy Suite at Sunset',
  },
];

const api = ref<CarouselApi>();
const current = ref(1);
const count = ref(havenSlides.length);

const setApi = (val: CarouselApi) => {
  api.value = val;
};

watch(api, (carouselApi) => {
  if (!carouselApi) return;

  count.value = carouselApi.scrollSnapList().length;
  current.value = carouselApi.selectedScrollSnap() + 1;

  carouselApi.on('select', () => {
    current.value = carouselApi.selectedScrollSnap() + 1;
  });
});
</script>
