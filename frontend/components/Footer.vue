<template>
  <footer class="bg-[#1a080c] text-white border-t border-[#5A1C2A]/60 pt-16 pb-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#5A1C2A]/40">
        <!-- Brand Info -->
        <div class="space-y-4 md:col-span-1">
          <div class="flex items-center gap-3">
            <div
              class="relative w-10 h-10 rounded-full overflow-hidden bg-[#381018] border border-[#E5C378]/40 shadow-sm shrink-0 p-1.5 flex items-center justify-center"
            >
              <img
                src="/burgundylogov2.png"
                alt="Burgundy Suite Logo"
                class="w-full h-full object-contain"
              />
            </div>
            <div class="flex flex-col">
              <span class="font-serif tracking-wider text-white text-base font-bold uppercase">
                Burgundy Suite
              </span>
              <span class="text-[9px] tracking-widest text-[#E5C378]/70 uppercase">
                Boutique Haven & Spa
              </span>
            </div>
          </div>
          <p class="text-xs text-[#F5EFEB]/70 leading-relaxed">
            A private coastal haven in Emerald Bay where world-class hospitality, fine dining, and
            secluded architectural suites converge.
          </p>
          <div class="flex items-center gap-3 pt-2 text-[#E5C378]">
            <button
              type="button"
              title="Return to Home Sanctuary"
              aria-label="Return to Home Sanctuary"
              @click="scrollToSection('home')"
              class="cursor-pointer hover:text-white transition-colors"
            >
              <Globe class="w-4 h-4" />
            </button>
            <button
              type="button"
              title="Share Burgundy Suite"
              aria-label="Share Burgundy Suite"
              @click="handleShareLink"
              class="cursor-pointer hover:text-white transition-colors"
            >
              <Share2 class="w-4 h-4" />
            </button>
            <button
              type="button"
              title="Explore Suites & Villas"
              aria-label="Explore Suites & Villas"
              @click="scrollToSection('suites')"
              class="cursor-pointer hover:text-white transition-colors"
            >
              <Compass class="w-4 h-4" />
            </button>
            <span
              v-if="copiedToast"
              class="text-[10px] font-medium text-emerald-300 bg-emerald-950/70 border border-emerald-700/50 px-2 py-0.5 rounded-full"
            >
              Link copied
            </span>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="space-y-3">
          <h4 class="font-serif text-sm font-bold text-[#E5C378] uppercase tracking-wider">
            Navigation
          </h4>
          <ul class="space-y-2 text-xs text-[#F5EFEB]/75">
            <li>
              <a href="#home" @click.prevent="scrollToSection('home')" class="hover:text-[#E5C378] transition-colors cursor-pointer">Home Sanctuary</a>
            </li>
            <li>
              <a href="#haven" @click.prevent="scrollToSection('haven')" class="hover:text-[#E5C378] transition-colors cursor-pointer">The Haven & Estate</a>
            </li>
            <li>
              <a href="#suites" @click.prevent="scrollToSection('suites')" class="hover:text-[#E5C378] transition-colors cursor-pointer">Suites & Private Villas</a>
            </li>
            <li>
              <a href="#amenities" @click.prevent="scrollToSection('amenities')" class="hover:text-[#E5C378] transition-colors cursor-pointer">Curated Indulgences</a>
            </li>
            <li>
              <NuxtLink
                to="/staff"
                class="hover:text-zinc-200 transition-colors flex items-center gap-1.5"
              >
                <UserCheck class="w-3 h-3 text-zinc-300" />
                <span>Staff Portal</span>
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/admin"
                class="hover:text-[#E5C378] transition-colors flex items-center gap-1.5"
              >
                <ShieldCheck class="w-3 h-3 text-[#E5C378]" />
                <span>Admin Portal</span>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Suites Showcase -->
        <div class="space-y-3">
          <h4 class="font-serif text-sm font-bold text-[#E5C378] uppercase tracking-wider">
            Accommodations
          </h4>
          <ul class="space-y-2 text-xs text-[#F5EFEB]/75">
            <li>
              <button type="button" @click="scrollToSection('suites')" class="hover:text-[#E5C378] transition-colors cursor-pointer text-left">
                Deluxe Suite — From ₱18,500/nt
              </button>
            </li>
            <li>
              <button type="button" @click="scrollToSection('suites')" class="hover:text-[#E5C378] transition-colors cursor-pointer text-left">
                Executive King — From ₱28,000/nt
              </button>
            </li>
            <li>
              <button type="button" @click="scrollToSection('suites')" class="hover:text-[#E5C378] transition-colors cursor-pointer text-left">
                Presidential Suite — From ₱55,000/nt
              </button>
            </li>
            <li>
              <button type="button" @click="scrollToSection('suites')" class="hover:text-[#E5C378] transition-colors cursor-pointer text-left">
                Penthouse Haven — From ₱95,000/nt
              </button>
            </li>
            <li class="text-[11px] text-[#E5C378] pt-1">
              ★ 24/7 Butler & Helipad Transfer
            </li>
          </ul>
        </div>

        <!-- Contact & Concierge -->
        <div class="space-y-3">
          <h4 class="font-serif text-sm font-bold text-[#E5C378] uppercase tracking-wider">
            Concierge & Arrival
          </h4>
          <div class="space-y-2.5 text-xs text-[#F5EFEB]/75">
            <div class="flex items-start gap-2">
              <MapPin class="w-4 h-4 text-[#E5C378] shrink-0 mt-0.5" />
              <span>Burgundy Cliff, Emerald Bay Enclave, Sapphire Coast</span>
            </div>
            <div class="flex items-center gap-2">
              <Phone class="w-4 h-4 text-[#E5C378] shrink-0" />
              <a href="tel:+639178882874" class="hover:text-[#E5C378] transition-colors">
                +63 917 888 2874 / (02) 8555-BURG
              </a>
            </div>
            <div class="flex items-center gap-2">
              <Mail class="w-4 h-4 text-[#E5C378] shrink-0" />
              <a href="mailto:concierge@burgundysuite.com" class="hover:text-[#E5C378] transition-colors">
                concierge@burgundysuite.com
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Bar with Admin Portal Pill -->
      <div class="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
        <p>© 2026 Burgundy Suite & Resort. All rights reserved.</p>
        <div class="flex flex-wrap items-center gap-5">
          <button
            type="button"
            @click="activePolicy = 'privacy'"
            class="hover:text-white transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            @click="activePolicy = 'terms'"
            class="hover:text-white transition-colors cursor-pointer"
          >
            Terms of Hospitality
          </button>
          <button
            type="button"
            @click="activePolicy = 'protocols'"
            class="hover:text-white transition-colors cursor-pointer"
          >
            Concierge Protocols
          </button>
          <NuxtLink
            to="/staff"
            class="flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-500/40 text-zinc-300 hover:text-white hover:border-zinc-300 transition-all cursor-pointer shadow-xs"
          >
            <UserCheck class="w-3.5 h-3.5 text-zinc-300" />
            <span class="font-semibold text-[11px]">Staff Portal</span>
          </NuxtLink>
          <NuxtLink
            to="/admin"
            class="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2B0E14] border border-[#5A1C2A] text-[#E5C378] hover:text-white hover:border-[#E5C378] transition-all cursor-pointer shadow-xs"
          >
            <ShieldCheck class="w-3.5 h-3.5 text-[#E5C378]" />
            <span class="font-semibold text-[11px]">Admin Portal</span>
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Hospitality Policy & Protocol Modal -->
    <Teleport to="body">
      <Transition name="modal-backdrop">
        <div
          v-if="activePolicy"
          @click.self="activePolicy = null"
          class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
        >
          <div
            class="relative w-full max-w-2xl bg-[#2B0E14] border border-[#5A1C2A] text-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
          >
            <!-- Header -->
            <div class="px-6 py-5 bg-[#381018] border-b border-[#5A1C2A] flex items-center justify-between">
              <div>
                <span class="text-[10px] font-bold uppercase tracking-widest text-[#E5C378]">
                  Burgundy Suite & Resort • Guest Charter
                </span>
                <h3 class="font-serif text-xl font-bold text-white mt-0.5">
                  {{ currentPolicyDoc.title }}
                </h3>
              </div>
              <button
                type="button"
                @click="activePolicy = null"
                aria-label="Close policy modal"
                class="w-8 h-8 rounded-full bg-[#2B0E14] hover:bg-[#5A1C2A] text-white/80 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X class="w-4 h-4" />
              </button>
            </div>

            <!-- Document Switcher Tabs -->
            <div class="px-6 py-2.5 bg-[#240A10] border-b border-[#5A1C2A]/60 flex flex-wrap gap-2">
              <button
                v-for="tab in policyTabs"
                :key="tab.key"
                type="button"
                @click="activePolicy = tab.key"
                :class="[
                  'px-3.5 py-1.5 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer',
                  activePolicy === tab.key
                    ? 'bg-[#5A1C2A] text-[#E5C378] shadow-sm'
                    : 'text-white/60 hover:text-white',
                ]"
              >
                {{ tab.label }}
              </button>
            </div>

            <!-- Body -->
            <div class="p-6 space-y-4 overflow-y-auto text-xs sm:text-sm text-[#F5EFEB]/85 leading-relaxed">
              <p class="text-[#E5C378]/90 font-medium">
                {{ currentPolicyDoc.subtitle }}
              </p>
              <div
                v-for="(section, idx) in currentPolicyDoc.sections"
                :key="idx"
                class="p-4 rounded-2xl bg-[#381018]/70 border border-[#5A1C2A]/70 space-y-1.5"
              >
                <h4 class="font-serif font-bold text-white text-sm">
                  {{ section.heading }}
                </h4>
                <p class="text-xs text-[#F5EFEB]/75 leading-relaxed">
                  {{ section.body }}
                </p>
              </div>
            </div>

            <!-- Footer -->
            <div class="px-6 py-4 bg-[#240A10] border-t border-[#5A1C2A]/60 flex items-center justify-between">
              <span class="text-[11px] text-white/50">
                Questions? Contact concierge@burgundysuite.com
              </span>
              <button
                type="button"
                @click="activePolicy = null"
                class="px-5 py-2 rounded-xl bg-[#E5C378] text-[#2B0E14] text-xs font-bold uppercase tracking-wider hover:bg-[#D4AF37] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </footer>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { MapPin, Phone, Mail, Globe, Share2, Compass, ShieldCheck, UserCheck, X } from 'lucide-vue-next';

type PolicyKey = 'privacy' | 'terms' | 'protocols';

const route = useRoute();
const router = useRouter();

const activePolicy = ref<PolicyKey | null>(null);
const copiedToast = ref(false);

const policyTabs: Array<{ key: PolicyKey; label: string }> = [
  { key: 'privacy', label: 'Privacy Policy' },
  { key: 'terms', label: 'Terms of Hospitality' },
  { key: 'protocols', label: 'Concierge Protocols' },
];

const POLICY_DOCS: Record<
  PolicyKey,
  {
    title: string;
    subtitle: string;
    sections: Array<{ heading: string; body: string }>;
  }
> = {
  privacy: {
    title: 'Privacy & Guest Discretion Policy',
    subtitle:
      'Burgundy Suite & Resort upholds strict confidentiality and data stewardship for every guest reservation and private arrival.',
    sections: [
      {
        heading: '1. Reservation & Identity Protection',
        body: 'Guest names, contact details, and stay itineraries are encrypted in transit and stored strictly for suite allocation, billing verification, and personalized butler service.',
      },
      {
        heading: '2. Zero Third-Party Marketing Disclosure',
        body: 'We never sell or syndicate guest records. Private arrival manifests, including helipad and chauffeured transfers, are restricted to authorized hospitality leadership.',
      },
      {
        heading: '3. Verified Post-Stay Feedback',
        body: 'Guest reviews are linked exclusively to verified completed reservations to preserve authenticity while respecting guest privacy preferences.',
      },
    ],
  },
  terms: {
    title: 'Terms of Hospitality & Stay',
    subtitle:
      'Designed to guarantee serenity, architectural preservation, and seamless check-in across all suites and private villas.',
    sections: [
      {
        heading: '1. Check-In, Check-Out & Atomic Suite Allocation',
        body: 'Standard check-in begins at 2:00 PM and check-out concludes at 12:00 PM. Priority early arrival and late departure are arranged through our 24/7 Front Desk subject to suite availability.',
      },
      {
        heading: '2. Reservation Amendments & Cancellations',
        body: 'Flexible modifications or cancellations may be requested prior to check-in via the My Bookings portal or directly through our Sales & Reservations specialists.',
      },
      {
        heading: '3. Sanctuary Etiquette',
        body: 'To preserve coastal tranquility across Emerald Bay, private events and extra-capacity visitors are accommodated exclusively in designated Penthouse and Villa sanctuaries.',
      },
    ],
  },
  protocols: {
    title: '24/7 Concierge & Arrival Protocols',
    subtitle:
      'Bespoke arrival coordination, culinary reservations, and butler dispatch tailored before you step onto Emerald Bay.',
    sections: [
      {
        heading: '1. Helipad & Coastal Chauffeur Transfers',
        body: 'Penthouse Haven and Presidential Suite reservations include coordinated VIP transfers. Share flight or arrival details at least 12 hours prior to landing.',
      },
      {
        heading: '2. Dedicated Butler & Spa Scheduling',
        body: 'Private hydrotherapy sessions, artisanal tea/coffee tastings, and oceanfront canopy dining are reserved on demand through your suite concierge console.',
      },
      {
        heading: '3. Rapid Front Desk Assistance',
        body: 'Our on-duty Front Desk and Management officers monitor live guest requests continuously at +63 917 888 2874 and concierge@burgundysuite.com.',
      },
    ],
  },
};

const currentPolicyDoc = computed(() => {
  return POLICY_DOCS[activePolicy.value || 'privacy'];
});

const handleShareLink = async () => {
  if (typeof window === 'undefined') return;
  const shareUrl = window.location.origin;
  try {
    if (navigator.share) {
      await navigator.share({
        title: 'Burgundy Suite — Boutique Haven & Spa',
        text: 'Discover secluded coastal suites and world-class hospitality at Burgundy Suite.',
        url: shareUrl,
      });
      return;
    }
  } catch {
    // User dismissed native share sheet or browser fell back to clipboard
  }

  try {
    await navigator.clipboard.writeText(shareUrl);
    copiedToast.value = true;
    setTimeout(() => {
      copiedToast.value = false;
    }, 2500);
  } catch {}
};

const scrollToSection = (id: string) => {
  if (route.path !== '/') {
    router.push({ path: '/', hash: `#${id}` });
    return;
  }

  const el = document.getElementById(id);
  if (el) {
    const navbarHeight = 80;
    const elementPosition = el.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });

    if (history.pushState) {
      history.pushState(null, '', `#${id}`);
    }
  }
};
</script>
