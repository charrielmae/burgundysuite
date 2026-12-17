<template>
  <Teleport to="body">
    <Transition name="modal-backdrop">
      <div
        v-if="isOpen"
        @click.self="$emit('close')"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md"
      >
        <div
          class="modal-card relative w-full max-w-xl bg-[#2B0E14] border border-[#5A1C2A] text-white rounded-3xl shadow-2xl overflow-hidden flex flex-col my-8"
        >
          <!-- Top Header -->
          <div class="px-6 py-5 bg-[#381018] border-b border-[#5A1C2A] flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <BookmarkCheck class="w-5 h-5 text-[#E5C378]" />
              <div>
                <h3 class="font-serif text-lg font-bold text-white tracking-wide">
                  Guest Booking Verification & Check-Out
                </h3>
                <p class="text-[11px] text-white/60">
                  Verify your suite reservation or complete check-out with your registered email.
                </p>
              </div>
            </div>
            <button
              type="button"
              @click="$emit('close')"
              class="w-8 h-8 rounded-full bg-[#2B0E14] hover:bg-[#5A1C2A] text-white/80 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <!-- Content -->
          <div class="p-6 space-y-6">
            <form @submit.prevent="handleSearch" class="space-y-3">
              <div class="flex items-center justify-between">
                <label class="text-xs font-bold uppercase tracking-wider text-[#E5C378] block">
                  Your Booking Email Address
                </label>
                <span class="text-[10px] text-white/50">No password required</span>
              </div>
              <div class="flex gap-2">
                <input
                  type="email"
                  required
                  v-model="email"
                  placeholder="e.g. yourname@gmail.com"
                  class="flex-1 px-4 py-2.5 rounded-xl bg-[#381018] border border-[#5A1C2A] text-white text-sm focus:outline-none focus:border-[#E5C378]"
                />
                <button
                  type="submit"
                  :disabled="loading"
                  class="px-5 py-2.5 rounded-xl bg-[#E5C378] text-[#2B0E14] text-xs font-bold uppercase tracking-wider hover:bg-[#D4AF37] transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Search class="w-4 h-4" />
                  <span>{{ loading ? 'Verifying...' : 'Verify' }}</span>
                </button>
              </div>
            </form>

            <div
              v-if="error"
              class="p-3 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-200 text-xs"
            >
              {{ error }}
            </div>

            <!-- Results List -->
            <div v-if="bookings" class="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
              <div class="flex items-center justify-between border-b border-[#5A1C2A] pb-2 text-xs text-white/70">
                <span>Found {{ bookings.length }} Reservation(s)</span>
              </div>

              <div v-if="bookings.length === 0" class="text-center py-8 text-white/50 text-xs">
                No active or past reservations found for this email address.
              </div>

              <div
                v-else
                v-for="b in bookings"
                :key="b.booking_id"
                class="p-4 rounded-2xl bg-[#381018] border border-[#5A1C2A] space-y-3"
              >
                <div class="flex justify-between items-start gap-3">
                  <div>
                    <span class="font-mono text-xs text-[#E5C378] font-bold">
                      #BSR-2026-{{ b.booking_id }}
                    </span>
                    <h4 class="font-serif font-bold text-base text-white mt-0.5">
                      {{ b.room_type?.room_type || 'Luxury Suite' }} — Room #{{ b.room?.room_number }}
                    </h4>
                  </div>
                  <span
                    :class="[
                      'text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0',
                      b.booking_status === 'checked-in'
                        ? 'bg-[#5A1C2A] text-[#E5C378] border border-[#E5C378]/40'
                        : b.booking_status === 'completed'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                        : 'bg-zinc-800 text-zinc-300',
                    ]"
                  >
                    {{ b.booking_status }}
                  </span>
                </div>

                <div class="grid grid-cols-2 gap-2 text-xs text-white/70 pt-2 border-t border-[#5A1C2A]/60">
                  <div>
                    <span class="block text-[10px] text-white/40 uppercase">Check-In</span>
                    <span>{{ b.check_in_date }}</span>
                  </div>
                  <div>
                    <span class="block text-[10px] text-white/40 uppercase">Check-Out</span>
                    <span>{{ b.check_out_date }}</span>
                  </div>
                </div>

                <div class="flex flex-wrap justify-between items-center gap-3 pt-2.5 border-t border-[#5A1C2A]/60 text-xs">
                  <div>
                    <span class="text-white/60 mr-1.5">Total Paid:</span>
                    <span class="font-bold text-sm text-[#E5C378]">
                      ₱{{ Number(b.total_amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                    </span>
                  </div>

                  <!-- Active Stay: Cancel Booking & Guest Check-Out Actions -->
                  <div
                    v-if="b.booking_status === 'checked-in' || b.booking_status === 'pending'"
                    class="flex flex-wrap items-center gap-2"
                  >
                    <button
                      type="button"
                      :disabled="cancellingId === b.booking_id || checkingOutId === b.booking_id"
                      @click="handleCancelBooking(b)"
                      class="px-3.5 py-2 rounded-full bg-rose-950/70 hover:bg-rose-900 text-rose-200 border border-rose-500/40 text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
                    >
                      <XCircle class="w-3.5 h-3.5" />
                      <span>{{ cancellingId === b.booking_id ? 'Cancelling...' : 'Cancel Booking' }}</span>
                    </button>

                    <button
                      v-if="b.booking_status === 'checked-in'"
                      type="button"
                      :disabled="checkingOutId === b.booking_id || cancellingId === b.booking_id"
                      @click="handleGuestCheckout(b)"
                      class="px-4 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C378] text-[#2B0E14] text-[11px] font-bold uppercase tracking-wider hover:shadow-lg transition-all cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
                    >
                      <LogOut class="w-3.5 h-3.5" />
                      <span>{{ checkingOutId === b.booking_id ? 'Checking Out...' : 'Check Out Now' }}</span>
                    </button>
                  </div>
                  <button
                    v-else-if="b.booking_status === 'completed' && !isBookingReviewed(b.booking_id)"
                    type="button"
                    @click="$emit('open-cancel', b)"
                    class="px-3.5 py-1.5 rounded-full bg-[#240A10] border border-[#E5C378]/40 text-[#E5C378] hover:bg-[#5A1C2A] text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <X class="w-3.5 h-3.5" />
                    <span>Cancel Booking</span>
                  </button>

                  <!-- Completed Stay: Allow leaving review if not yet reviewed -->
                  <button
                    v-else-if="b.booking_status === 'completed' && !isBookingReviewed(b.booking_id)"
                    type="button"
                    @click="$emit('open-review', b)"
                    class="px-3.5 py-1.5 rounded-full bg-[#240A10] border border-[#E5C378]/40 text-[#E5C378] hover:bg-[#5A1C2A] text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <MessageSquareHeart class="w-3.5 h-3.5" />
                    <span>Leave Feedback</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { X, Search, BookmarkCheck, LogOut, MessageSquareHeart, XCircle } from 'lucide-vue-next';
import { useApi } from '../composables/useApi';

const props = defineProps<{
  isOpen: boolean;
  initialEmail?: string;
  reviewedBookingIds?: number[];
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'checkout-complete', booking: any): void;
  (e: 'booking-cancelled', booking: any): void;
  (e: 'open-review', booking: any): void;
  (e: 'verified-email', email: string): void;
}>();

const { request } = useApi();
const email = ref('');
const bookings = ref<any[] | null>(null);
const loading = ref(false);
const checkingOutId = ref<number | null>(null);
const cancellingId = ref<number | null>(null);
const error = ref<string | null>(null);

const isBookingReviewed = (bookingId: number) => {
  return (props.reviewedBookingIds || []).includes(Number(bookingId));
};

const handleSearch = async () => {
  if (!email.value.trim()) return;
  loading.value = true;
  error.value = null;

  try {
    const cleanEmail = email.value.trim();
    const res = await request<{ success: boolean; data: any[] }>(
      `/api/bookings?email=${encodeURIComponent(cleanEmail)}`
    );
    bookings.value = (res.data || []).slice().sort((a, b) => Number(b.booking_id || 0) - Number(a.booking_id || 0));
    if (typeof window !== 'undefined' && bookings.value.length > 0) {
      localStorage.setItem('burgundy_last_booking_email', cleanEmail);
      emit('verified-email', cleanEmail);
    }
  } catch (err) {
    error.value = (err as Error).message;
  } finally {
    loading.value = false;
  }
};

const handleGuestCheckout = async (booking: any) => {
  checkingOutId.value = booking.booking_id;
  error.value = null;

  try {
    const res = await request<{ success: boolean; message: string }>(
      `/api/bookings/${booking.booking_id}/checkout`,
      { method: 'POST' }
    );
    if (res.success) {
      booking.booking_status = 'completed';
      emit('checkout-complete', { ...booking, booking_status: 'completed' });
    }
  } catch (err) {
    error.value = (err as Error).message;
  } finally {
    checkingOutId.value = null;
  }
};

const handleCancelBooking = async (booking: any) => {
  cancellingId.value = booking.booking_id;
  error.value = null;

  try {
    const res = await request<{ success: boolean; message: string }>(
      `/api/bookings/${booking.booking_id}/cancel`,
      { method: 'POST' }
    );
    if (res.success) {
      booking.booking_status = 'cancelled';
      emit('booking-cancelled', { ...booking, booking_status: 'cancelled' });
    }
  } catch (err) {
    error.value = (err as Error).message;
  } finally {
    cancellingId.value = null;
  }
};

watch(
  () => props.isOpen,
  (open) => {
    if (open) {
      error.value = null;
      const savedEmail =
        props.initialEmail ||
        (typeof window !== 'undefined' ? localStorage.getItem('burgundy_last_booking_email') || '' : '');
      if (savedEmail && !email.value) {
        email.value = savedEmail;
      }
      if (email.value.trim()) {
        handleSearch();
      }
    }
  }
);
</script>
