<template>
  <Teleport to="body">
    <Transition name="modal-backdrop">
      <div
        v-if="isOpen && booking"
        @click.self="$emit('close')"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-md"
      >
        <div
          class="modal-card relative w-full max-w-lg bg-[#2B0E14] border border-[#E5C378]/40 text-white rounded-3xl shadow-2xl overflow-hidden my-8"
        >
          <!-- Header -->
          <div class="px-6 py-5 bg-[#381018] border-b border-[#5A1C2A] flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-full bg-[#240A10] border border-[#E5C378]/50 flex items-center justify-center text-[#E5C378]">
                <MessageSquareHeart class="w-4 h-4" />
              </div>
              <div>
                <h3 class="font-serif text-lg font-bold text-white tracking-wide">
                  Thank You for Staying With Us
                </h3>
                <p class="text-[11px] text-[#E5C378] tracking-wider uppercase font-semibold">
                  Check-Out Feedback • #BSR-2026-{{ booking.booking_id }}
                </p>
              </div>
            </div>
            <button
              type="button"
              @click="$emit('close')"
              aria-label="Close review popup"
              class="w-8 h-8 rounded-full bg-[#2B0E14] hover:bg-[#5A1C2A] text-white/75 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <!-- Body -->
          <div class="p-6 space-y-5">
            <div
              v-if="submitSuccess"
              class="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-xs font-semibold text-center space-y-2"
            >
              <p>{{ submitSuccess }}</p>
              <button
                type="button"
                @click="$emit('close')"
                class="px-4 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-bold uppercase tracking-wider cursor-pointer"
              >
                Done
              </button>
            </div>

            <form v-else @submit.prevent="handleSubmit" class="space-y-4">
              <div v-if="submitError" class="p-3 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs">
                {{ submitError }}
              </div>

              <div class="p-3.5 rounded-2xl bg-[#240A10] border border-[#5A1C2A] flex items-center justify-between text-xs">
                <div>
                  <span class="text-[10px] uppercase tracking-wider text-white/50 block">Checked-Out Guest</span>
                  <span class="font-semibold text-white">{{ form.guest_name }}</span>
                </div>
                <div class="text-right">
                  <span class="text-[10px] uppercase tracking-wider text-white/50 block">Suite</span>
                  <span class="font-semibold text-[#E5C378]">{{ suiteLabel }}</span>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label class="block text-[10px] font-bold uppercase tracking-wider text-[#E5C378] mb-1">Your Name</label>
                  <input
                    v-model="form.guest_name"
                    type="text"
                    required
                    placeholder="Your full name"
                    class="w-full px-3.5 py-2 rounded-xl bg-[#240A10] border border-[#5A1C2A] text-white text-sm focus:outline-none focus:border-[#E5C378]"
                  />
                </div>
                <div>
                  <label class="block text-[10px] font-bold uppercase tracking-wider text-[#E5C378] mb-1">Focus</label>
                  <select
                    v-model="form.target_type"
                    class="w-full px-3.5 py-2 rounded-xl bg-[#240A10] border border-[#5A1C2A] text-white text-sm focus:outline-none focus:border-[#E5C378]"
                  >
                    <option value="both">Room & Service</option>
                    <option value="room">Room & Suite</option>
                    <option value="service">Hospitality Service</option>
                  </select>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div class="p-3 rounded-xl bg-[#240A10] border border-[#5A1C2A] flex flex-col items-center gap-1.5">
                  <span class="text-[10px] font-bold uppercase tracking-wider text-white/75">Room Rating</span>
                  <div class="flex items-center gap-1">
                    <button
                      v-for="n in 5"
                      :key="'pr-' + n"
                      type="button"
                      @click="form.room_rating = n"
                      class="cursor-pointer p-0.5"
                    >
                      <Star
                        :class="[
                          'w-4 h-4 transition-colors',
                          n <= form.room_rating ? 'text-[#E5C378] fill-[#E5C378]' : 'text-white/25',
                        ]"
                      />
                    </button>
                  </div>
                </div>

                <div class="p-3 rounded-xl bg-[#240A10] border border-[#5A1C2A] flex flex-col items-center gap-1.5">
                  <span class="text-[10px] font-bold uppercase tracking-wider text-white/75">Service Rating</span>
                  <div class="flex items-center gap-1">
                    <button
                      v-for="n in 5"
                      :key="'ps-' + n"
                      type="button"
                      @click="form.service_rating = n"
                      class="cursor-pointer p-0.5"
                    >
                      <Star
                        :class="[
                          'w-4 h-4 transition-colors',
                          n <= form.service_rating ? 'text-emerald-400 fill-emerald-400' : 'text-white/25',
                        ]"
                      />
                    </button>
                  </div>
                </div>
              </div>

              <div :data-invalid="commentInvalid ? '' : undefined" class="space-y-1.5">
                <label
                  for="textarea-invalid"
                  :class="[
                    'block text-[10px] font-bold uppercase tracking-wider',
                    commentInvalid ? 'text-rose-400' : 'text-[#E5C378]',
                  ]"
                >
                  Your Review
                </label>
                <textarea
                  id="textarea-invalid"
                  v-model="form.comment"
                  rows="3"
                  :aria-invalid="commentInvalid ? 'true' : undefined"
                  @input="commentTouched = true"
                  placeholder="Type your message here."
                  :class="[
                    'w-full px-3.5 py-2.5 rounded-xl bg-[#240A10] border text-white text-sm focus:outline-none transition-colors',
                    commentInvalid
                      ? 'border-rose-500 ring-1 ring-rose-500/40 focus:border-rose-400'
                      : 'border-[#5A1C2A] focus:border-[#E5C378]',
                  ]"
                />
                <p v-if="commentInvalid" class="text-[11px] text-rose-400 font-medium">
                  Please enter a valid message.
                </p>
              </div>

              <div class="flex items-center justify-between pt-2">
                <button
                  type="button"
                  @click="$emit('close')"
                  class="text-xs text-white/60 hover:text-white transition-colors cursor-pointer"
                >
                  Skip Feedback
                </button>
                <button
                  type="submit"
                  :disabled="submitting"
                  class="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#D4AF37] to-[#E5C378] text-[#2B0E14] hover:shadow-lg transition-all cursor-pointer disabled:opacity-50"
                >
                  {{ submitting ? 'Sending...' : 'Send Review' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, reactive, watch, computed } from 'vue';
import { X, Star, MessageSquareHeart } from 'lucide-vue-next';
import { useApi } from '../composables/useApi';

const props = defineProps<{
  isOpen: boolean;
  roomTypes: any[];
  booking?: any | null;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'review-submitted', bookingId?: number, createdReview?: any): void;
}>();

const { request } = useApi();
const submitting = ref(false);
const submitSuccess = ref<string | null>(null);
const submitError = ref<string | null>(null);
const commentTouched = ref(false);
const submitAttempted = ref(false);

const commentInvalid = computed(() => {
  return (submitAttempted.value || commentTouched.value) && form.comment.trim().length < 3;
});

const form = reactive({
  booking_id: null as number | null,
  guest_name: '',
  guest_email: '',
  room_type_id: null as number | null,
  target_type: 'both' as 'room' | 'service' | 'both',
  room_rating: 5,
  service_rating: 5,
  comment: '',
});

const suiteLabel = computed(() => {
  if (props.booking?.room_type?.room_type) return props.booking.room_type.room_type;
  const match = props.roomTypes.find((r) => Number(r.room_type_id) === Number(form.room_type_id));
  return match?.room_type || 'Luxury Suite';
});

watch(
  () => [props.isOpen, props.booking],
  ([open, b]) => {
    if (open && b) {
      submitSuccess.value = null;
      submitError.value = null;
      form.booking_id = Number(b.booking_id) || null;
      const fullName = `${b.guest?.first_name || ''} ${b.guest?.last_name || ''}`.trim();
      form.guest_name = fullName || b.guest_name || 'Guest';
      form.guest_email = b.guest?.email_address || b.guest_email || 'guest@burgundysuite.com';
      form.room_type_id =
        Number(b.room_type?.room_type_id || b.room?.room_type_id || b.room_type_id) || null;
      form.target_type = 'both';
      form.room_rating = 5;
      form.service_rating = 5;
      form.comment = '';
      commentTouched.value = false;
      submitAttempted.value = false;
    }
  },
  { immediate: true }
);

const handleSubmit = async () => {
  submitAttempted.value = true;
  if (form.comment.trim().length < 3) {
    return;
  }
  submitting.value = true;
  submitSuccess.value = null;
  submitError.value = null;

  try {
    const payload = {
      ...form,
      guest_name: form.guest_name.trim() || 'Verified Guest',
      guest_email: (form.guest_email || '').trim() || 'guest@burgundysuite.com',
      room_type: suiteLabel.value,
    };
    const res = await request<{ success: boolean; message: string; data?: any }>('/api/reviews', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    if (res.success) {
      submitSuccess.value = res.message || 'Thank you! Your post-stay review is now live across Burgundy Suite.';
      form.comment = '';
      emit('review-submitted', form.booking_id ?? undefined, res.data);
    }
  } catch (err: any) {
    submitError.value = err?.message || 'Could not submit review. Please try again.';
  } finally {
    submitting.value = false;
  }
};
</script>
