<template>
  <main class="min-h-screen bg-[#2B0E14] text-[#F5EFEB]">
    <Navbar
      @open-booking="openReservationModal"
      @open-my-bookings="isMyBookingsModalOpen = true"
    />

    <GuestCheckoutReminderBanner
      :active-bookings="guestActiveBookings"
      @open-my-bookings="isMyBookingsModalOpen = true"
    />

    <Hero
      :room-types="roomTypes"
      @search="handleHeroSearch"
    />

    <HavenOverview />

    <SuitesSection
      :room-types="roomTypes"
      :availability-map="availabilityMap"
      @book-suite="openReservationModal"
    />

    <AmenitiesSection />

    <ReviewsSection
      :reviews="reviews"
      :summary="reviewSummary"
      :room-types="roomTypes"
      @review-submitted="fetchReviews"
    />

    <Footer />

    <!-- Post-Checkout Guest Review Pop-Up Modal (Only appears after a booked guest checks out) -->
    <AutoReviewPopupModal
      :is-open="isReviewModalOpen"
      :room-types="roomTypes"
      :booking="checkoutReviewBooking"
      @close="closeReviewModal"
      @review-submitted="handleReviewSubmitted"
    />

    <!-- Room Availability Modal (Check room availability without reserving) -->
    <AvailabilityModal
      :is-open="isAvailabilityModalOpen"
      :room-types="roomTypes"
      :initial-room-type-id="selectedSuiteTypeId"
      :initial-check-in="heroCheckIn"
      :initial-check-out="heroCheckOut"
      @close="isAvailabilityModalOpen = false"
      @book-suite="handleProceedToBook"
    />

    <!-- Reservation Modal -->
    <ReservationModal
      :is-open="isReservationModalOpen"
      :room-types="roomTypes"
      :initial-room-type-id="selectedSuiteTypeId"
      :initial-check-in="heroCheckIn"
      :initial-check-out="heroCheckOut"
      @close="isReservationModalOpen = false"
      @booking-success="handleBookingSuccess"
      @manage-booking="handleOpenManageBooking"
    />

    <!-- Guest Verify Booking & Check-Out Modal -->
    <VerifyBookingModal
      :is-open="isMyBookingsModalOpen"
      :initial-email="lastBookedEmail"
      :reviewed-booking-ids="reviewedBookingIds"
      @close="isMyBookingsModalOpen = false"
      @checkout-complete="handleGuestCheckoutComplete"
      @booking-cancelled="handleGuestBookingCancelled"
      @open-review="openCheckoutReviewModal"
      @verified-email="handleVerifiedGuestEmail"
    />
  </main>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useApi } from '../composables/useApi';
import ReviewsSection from '../components/ReviewsSection.vue';
import AutoReviewPopupModal from '../components/AutoReviewPopupModal.vue';
import GuestCheckoutReminderBanner from '../components/GuestCheckoutReminderBanner.vue';

const DEFAULT_SUITES = [
  {
    room_type_id: 1,
    room_type: 'Deluxe Suite',
    room_capacity: 2,
    rate_per_night: 250,
    description: 'Spacious coastal retreat with ocean view balcony and plush king bedding.',
    image_url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    badge: 'Up to 2 Guests',
    features: ['Balcony with Sea Breeze', 'En-suite Rain Shower', 'Artisanal Mini Bar'],
  },
  {
    room_type_id: 2,
    room_type: 'Executive King',
    room_capacity: 3,
    rate_per_night: 420,
    description: 'Designed for business and leisure, offering dedicated workspace and hydro tub.',
    image_url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    badge: 'Up to 3 Guests',
    features: ['Deep Hydro Soak Tub', 'Executive Work Station', 'Dedicated High-Speed WiFi'],
  },
  {
    room_type_id: 3,
    room_type: 'Presidential Suite',
    room_capacity: 4,
    rate_per_night: 750,
    description: 'Expansive private suite with personal butler, living lounge, and ocean plunge pool.',
    image_url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    badge: 'Up to 4 Guests',
    features: ['Private Butler Service', 'Infinity Edge Plunge Pool', 'Grand Living Salon'],
  },
  {
    room_type_id: 4,
    room_type: 'Penthouse Haven',
    room_capacity: 6,
    rate_per_night: 1200,
    description: 'Top-floor 360-degree panorama, private elevator access, and helipad transfer.',
    image_url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
    badge: 'Up to 6 Guests',
    features: ['Direct Helipad Transfer', 'Private Elevator Keycard', '360° Glass Ocean View'],
  },
  {
    room_type_id: 5,
    room_type: 'Oceanview Sunset Villa',
    room_capacity: 4,
    rate_per_night: 550,
    description: 'Secluded seaside villa with private infinity plunge pool, oceanview sunset deck, and butler service.',
    image_url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    badge: 'Up to 4 Guests',
    features: ['Private Plunge Pool', 'Panoramic Sunset Deck', '24/7 Butler Service'],
  },
  {
    room_type_id: 6,
    room_type: 'Family Suite',
    room_capacity: 10,
    rate_per_night: 3200,
    description: 'Spacious coastal retreat with ocean view balcony and plush king bedding.',
    image_url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    badge: 'Up to 10 Guests',
    features: ['Balcony with Sea Breeze', 'En-suite Rain Shower', 'Artisanal Mini Bar'],
  },
  {
    room_type_id: 7,
    room_type: 'Royal Emerald Penthouse',
    room_capacity: 8,
    rate_per_night: 4500,
    description: 'Ultra-exclusive 360-degree top-floor penthouse with private helicopter charter and infinity ocean plunge pool.',
    image_url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
    badge: 'Up to 8 Guests',
    features: ['Helipad VIP Transfer', 'Private Infinity Plunge Pool', 'Personal Dedicated Butler'],
  },
  {
    room_type_id: 8,
    room_type: 'Sapphire Ocean Villa',
    room_capacity: 4,
    rate_per_night: 750,
    description: 'Exclusive ocean villa with infinity plunge pool and sunset panorama.',
    image_url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
    badge: 'Up to 4 Guests',
    features: ['Private Lagoon Access', 'Sunken Lounge', 'Designer King Suite'],
  },
];

const { request } = useApi();

const roomTypes = ref<any[]>(DEFAULT_SUITES);
const availabilityMap = ref<Record<number, any>>({});
const reviews = ref<any[]>([]);
const reviewSummary = ref<any>({});
const isAvailabilityModalOpen = ref(false);
const isReservationModalOpen = ref(false);
const isMyBookingsModalOpen = ref(false);
const isReviewModalOpen = ref(false);
const checkoutReviewBooking = ref<any | null>(null);
const lastBookedEmail = ref<string>('');
const reviewedBookingIds = ref<number[]>([]);
const guestActiveBookings = ref<any[]>([]);
const selectedSuiteTypeId = ref<number>(1);
const heroCheckIn = ref<string>('');
const heroCheckOut = ref<string>('');

let pollTimer: ReturnType<typeof setInterval> | null = null;

const ACTIVE_BOOKINGS_KEY = 'burgundy_guest_active_bookings';
const PROMPTED_BOOKINGS_KEY = 'burgundy_prompted_review_bookings';
const REVIEWED_BOOKINGS_KEY = 'burgundy_reviewed_bookings';

const readNumberList = (key: string): number[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(Number).filter(Boolean) : [];
  } catch {
    return [];
  }
};

const writeNumberList = (key: string, ids: number[]) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(Array.from(new Set(ids))));
  } catch {}
};

const checkTrackedBookingsForCheckout = async () => {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(ACTIVE_BOOKINGS_KEY);
    const tracked: any[] = raw ? JSON.parse(raw) : [];
    const savedEmail = (lastBookedEmail.value || localStorage.getItem('burgundy_last_booking_email') || '').trim();

    const fetchedMap = new Map<number, any>();

    if (savedEmail) {
      const emailRes = await request<{ success: boolean; data: any[] }>(
        `/api/bookings?email=${encodeURIComponent(savedEmail)}`
      ).catch(() => null);
      if (emailRes?.success && Array.isArray(emailRes.data)) {
        for (const b of emailRes.data) {
          if (b?.booking_id) fetchedMap.set(Number(b.booking_id), b);
        }
      }
    }

    if (Array.isArray(tracked)) {
      for (const item of tracked) {
        const bId = Number(item?.booking_id);
        if (!bId || fetchedMap.has(bId)) continue;
        const res = await request<{ success: boolean; data: any[] }>(`/api/bookings?id=${bId}`).catch(() => null);
        const liveBooking = Array.isArray(res?.data)
          ? res.data.find((b) => Number(b.booking_id) === bId)
          : null;
        if (liveBooking) fetchedMap.set(bId, liveBooking);
      }
    }

    const allGuestBookings = Array.from(fetchedMap.values());
    guestActiveBookings.value = allGuestBookings.filter((b) => b.booking_status === 'checked-in');

    if (isReviewModalOpen.value || allGuestBookings.length === 0) return;

    const prompted = readNumberList(PROMPTED_BOOKINGS_KEY);
    const reviewed = readNumberList(REVIEWED_BOOKINGS_KEY);

    // Only auto-prompt for bookings tracked during this guest's stay/session
    const trackedIds = new Set<number>(
      Array.isArray(tracked) ? tracked.map((t) => Number(t?.booking_id)).filter(Boolean) : []
    );

    for (const liveBooking of allGuestBookings) {
      const bId = Number(liveBooking.booking_id);
      if (!bId || !trackedIds.has(bId) || prompted.includes(bId) || reviewed.includes(bId)) continue;

      if (liveBooking.booking_status === 'completed') {
        writeNumberList(PROMPTED_BOOKINGS_KEY, [...prompted, bId]);
        openCheckoutReviewModal(liveBooking);
        break;
      }
    }
  } catch {}
};

const fetchRoomTypes = async () => {
  try {
    const res = await request<{ success: boolean; data: any[] }>('/api/room-types');
    if (res.success && res.data && res.data.length > 0) {
      roomTypes.value = res.data;
    }
  } catch (err) {
    console.error('Failed to load room types, retaining curated suites:', err);
  }
};

const fetchAvailability = async () => {
  try {
    const res = await request<{ success: boolean; data: { results: any[] } }>('/api/rooms/availability');
    if (res.success && Array.isArray(res.data?.results)) {
      const map: Record<number, any> = {};
      for (const r of res.data.results) {
        map[r.room_type_id] = r;
      }
      availabilityMap.value = map;
    }
  } catch {}
};

const fetchReviews = async () => {
  try {
    const res = await request<{ success: boolean; data: any[]; summary: any }>('/api/reviews');
    if (res.success) {
      reviews.value = res.data || [];
      reviewSummary.value = res.summary || {};
    }
  } catch {}
};

const refreshAll = () => {
  fetchRoomTypes();
  fetchAvailability();
  fetchReviews();
};

const handleVisibility = () => {
  if (document.visibilityState === 'visible') {
    refreshAll();
  }
};

onMounted(() => {
  if (typeof window !== 'undefined') {
    lastBookedEmail.value = localStorage.getItem('burgundy_last_booking_email') || '';
    reviewedBookingIds.value = readNumberList(REVIEWED_BOOKINGS_KEY);
  }

  refreshAll();
  checkTrackedBookingsForCheckout();

  pollTimer = setInterval(() => {
    if (document.visibilityState === 'visible') {
      fetchAvailability();
      fetchReviews();
      checkTrackedBookingsForCheckout();
    }
  }, 10000);
  document.addEventListener('visibilitychange', handleVisibility);
});

onBeforeUnmount(() => {
  if (pollTimer) clearInterval(pollTimer);
  document.removeEventListener('visibilitychange', handleVisibility);
});

const openCheckoutReviewModal = (booking: any) => {
  if (!booking) return;
  const bId = Number(booking.booking_id);
  if (bId) {
    const prompted = readNumberList(PROMPTED_BOOKINGS_KEY);
    writeNumberList(PROMPTED_BOOKINGS_KEY, [...prompted, bId]);
  }
  isMyBookingsModalOpen.value = false;
  isReservationModalOpen.value = false;
  checkoutReviewBooking.value = booking;
  isReviewModalOpen.value = true;
};

const closeReviewModal = () => {
  isReviewModalOpen.value = false;
  checkoutReviewBooking.value = null;
};

const handleReviewSubmitted = async (bookingId?: number, createdReview?: any) => {
  if (bookingId) {
    const next = Array.from(new Set([...reviewedBookingIds.value, Number(bookingId)]));
    reviewedBookingIds.value = next;
    writeNumberList(REVIEWED_BOOKINGS_KEY, next);
  }
  if (createdReview && createdReview.comment) {
    const deduped = reviews.value.filter(
      (r) => Number(r.review_id) !== Number(createdReview.review_id)
    );
    reviews.value = [createdReview, ...deduped];
    reviewSummary.value = {
      ...reviewSummary.value,
      total_count: reviews.value.length,
    };
  }
  await fetchReviews();
};

const handleVerifiedGuestEmail = (verifiedEmail: string) => {
  if (verifiedEmail) {
    lastBookedEmail.value = verifiedEmail;
    checkTrackedBookingsForCheckout();
  }
};

const openReservationModal = (suiteTypeId?: number) => {
  if (suiteTypeId) {
    selectedSuiteTypeId.value = suiteTypeId;
  }
  isReservationModalOpen.value = true;
};

const handleHeroSearch = (checkIn: string, checkOut: string, roomTypeId?: number) => {
  heroCheckIn.value = checkIn;
  heroCheckOut.value = checkOut;
  if (roomTypeId) {
    selectedSuiteTypeId.value = roomTypeId;
  }
  // Check room availability without initiating a booking reservation
  isAvailabilityModalOpen.value = true;
};

const handleProceedToBook = (suiteTypeId: number, checkIn: string, checkOut: string) => {
  selectedSuiteTypeId.value = suiteTypeId;
  heroCheckIn.value = checkIn;
  heroCheckOut.value = checkOut;
  isAvailabilityModalOpen.value = false;
  isReservationModalOpen.value = true;
};

const handleBookingSuccess = (booking?: any) => {
  if (booking && typeof window !== 'undefined') {
    const guestEmail = booking.guest?.email_address || '';
    if (guestEmail) {
      lastBookedEmail.value = guestEmail;
      localStorage.setItem('burgundy_last_booking_email', guestEmail);
    }
    try {
      const raw = localStorage.getItem(ACTIVE_BOOKINGS_KEY);
      const existing: any[] = raw ? JSON.parse(raw) : [];
      const filtered = Array.isArray(existing)
        ? existing.filter((b) => Number(b?.booking_id) !== Number(booking.booking_id))
        : [];
      filtered.unshift({
        booking_id: booking.booking_id,
        guest: booking.guest,
        room: booking.room,
        room_type: booking.room_type,
      });
      localStorage.setItem(ACTIVE_BOOKINGS_KEY, JSON.stringify(filtered.slice(0, 10)));
    } catch {}
  }
  fetchRoomTypes();
  fetchAvailability();
  checkTrackedBookingsForCheckout();
};

const handleOpenManageBooking = (guestEmail?: string) => {
  if (guestEmail) {
    lastBookedEmail.value = guestEmail;
    if (typeof window !== 'undefined') {
      localStorage.setItem('burgundy_last_booking_email', guestEmail);
    }
  }
  isReservationModalOpen.value = false;
  isMyBookingsModalOpen.value = true;
};

const handleGuestCheckoutComplete = (checkedOutBooking: any) => {
  guestActiveBookings.value = guestActiveBookings.value.filter(
    (b) => Number(b.booking_id) !== Number(checkedOutBooking?.booking_id)
  );
  fetchRoomTypes();
  fetchAvailability();
  openCheckoutReviewModal(checkedOutBooking);
};

const handleGuestBookingCancelled = (cancelledBooking: any) => {
  guestActiveBookings.value = guestActiveBookings.value.filter(
    (b) => Number(b.booking_id) !== Number(cancelledBooking?.booking_id)
  );
  fetchRoomTypes();
  fetchAvailability();
};
</script>
