<template>
  <section id="amenities" class="py-24 bg-[#2B0E14] text-white relative overflow-hidden scroll-mt-20 transition-all duration-500">
    <!-- Background Glow -->
    <div
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#5A1C2A]/20 blur-[140px] pointer-events-none"
    />

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <span class="text-xs font-bold tracking-[0.25em] text-[#E5C378] uppercase block mb-3">
          Curated Indulgences
        </span>
        <h2 class="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-4">
          World-Class Amenities Designed for Tranquility
        </h2>
        <p class="text-sm sm:text-base text-[#F5EFEB]/75 font-light leading-relaxed">
          Every moment at Burgundy Suite is sculpted with uncompromising attention to detail,
          wellness, and sensory delight.
        </p>
      </div>

      <!-- 3 Dark Maroon Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="amenity in AMENITIES"
          :key="amenity.id"
          class="group rounded-2xl bg-[#381018] border border-[#5A1C2A] overflow-hidden hover:border-[#E5C378]/50 transition-all duration-300 shadow-xl flex flex-col justify-between"
        >
          <!-- Photo Top -->
          <div class="relative aspect-[16/10] overflow-hidden">
            <img
              :src="amenity.image"
              :alt="amenity.title"
              :class="[
                'w-full h-full object-cover transition-transform duration-700 group-hover:scale-105',
                amenity.imagePosition || 'object-center',
              ]"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[#381018] via-transparent to-transparent" />
            <div
              class="absolute top-4 left-4 w-10 h-10 rounded-full bg-[#2B0E14]/85 border border-[#E5C378]/40 flex items-center justify-center text-[#E5C378]"
            >
              <component :is="amenity.icon" class="w-5 h-5" />
            </div>
          </div>

          <!-- Content Body -->
          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <span class="text-[11px] font-semibold text-[#E5C378] tracking-widest uppercase block mb-1">
                {{ amenity.subtitle }}
              </span>
              <h3 class="font-serif text-2xl font-bold text-white mb-3">
                {{ amenity.title }}
              </h3>
              <p class="text-xs sm:text-sm text-[#F5EFEB]/80 leading-relaxed mb-6 font-light">
                {{ amenity.description }}
              </p>
            </div>

            <!-- Tags -->
            <div class="flex flex-wrap gap-2 pt-4 border-t border-[#5A1C2A]/60">
              <span
                v-for="(tag, i) in amenity.tags"
                :key="i"
                class="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-[#2B0E14] text-[#E5C378] border border-[#5A1C2A]"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Extra Perks Banner -->
      <div
        class="mt-14 p-6 sm:p-8 rounded-2xl bg-[#381018]/60 border border-[#5A1C2A] grid grid-cols-1 sm:grid-cols-3 gap-6 text-center"
      >
        <div class="flex flex-col items-center">
          <Wine class="w-6 h-6 text-[#E5C378] mb-2" />
          <h4 class="font-bold text-sm text-white">Private Wine Cellar</h4>
          <p class="text-xs text-[#F5EFEB]/70 mt-1">Over 1,200 curated labels</p>
        </div>
        <div class="flex flex-col items-center">
          <Compass class="w-6 h-6 text-[#E5C378] mb-2" />
          <h4 class="font-bold text-sm text-white">Yacht Charters</h4>
          <p class="text-xs text-[#F5EFEB]/70 mt-1">Direct from resort marina</p>
        </div>
        <div class="flex flex-col items-center">
          <ShieldCheck class="w-6 h-6 text-[#E5C378] mb-2" />
          <h4 class="font-bold text-sm text-white">VIP Seclusion</h4>
          <p class="text-xs text-[#F5EFEB]/70 mt-1">24/7 Gated security & privacy</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Sparkles, Coffee, Waves, Wine, Compass, ShieldCheck } from 'lucide-vue-next';

const AMENITIES = [
  {
    id: 'spa',
    title: 'Artisan Spa & Bath Sanctuary',
    subtitle: 'Bespoke Bath & Botanical Rituals',
    description:
      'Unwind in warm timber-and-stone bath sanctuaries featuring sculpted vessel basins, organic botanical elixirs, fresh floral arrangements, and plush spa linens.',
    icon: Sparkles,
    image: '/haven/haven-2.jpg',
    imagePosition: 'object-center',
    tags: ['Botanical Elixirs', 'Sculpted Bath Vanity', 'Plush Spa Linens'],
  },
  {
    id: 'refreshments',
    title: 'In-Suite Tea & Coffee Bar',
    subtitle: 'Complimentary Suite Refreshments',
    description:
      'Savor quiet mornings and evening wind-downs with a complimentary marble-top hospitality tray stocked with fine teas, aromatic coffee, and chilled spring water.',
    icon: Coffee,
    image: '/haven/haven-3.jpg',
    imagePosition: 'object-[50%_60%]',
    tags: ['Fine Tea Selection', 'In-Suite Brew Bar', 'Complimentary Water'],
  },
  {
    id: 'terrace',
    title: 'Oceanfront Canopy Terrace',
    subtitle: 'Private Sunset Deck & Lagoon View',
    description:
      'Step directly from sheer-draped canopy bedding onto your private timber terrace, where woven loungers frame uninterrupted golden sunsets across Emerald Bay.',
    icon: Waves,
    image: '/haven/haven-4.jpg',
    imagePosition: 'object-center',
    tags: ['Private Sunset Deck', 'Canopy Sanctuary', 'Lagoon Horizon'],
  },
];
</script>
