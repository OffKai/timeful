<template>
  <span
    v-if="type === 'timeful'"
    class="tw-inline-flex tw-items-center tw-gap-1 tw-align-middle tw-font-bold tw-leading-none tw-tracking-tight tw-text-primary"
    :class="large ? 'tw-text-4xl' : 'tw-text-xl sm:tw-text-2xl'"
  >
    <img src="/blossom.svg" alt="" class="tw-size-[1.1em]" />
    timeful
  </span>
  <v-img
    v-else
    :alt="type === 'betterwhen2meet' ? 'Betterwhen2meet Logo' : 'Timeful Logo'"
    class="shrink tw-cursor-pointer"
    contain
    src="@/assets/april_fools_logo.png"
    transition="fade-transition"
    :width="isPhone ? 200 : 300"
  />
</template>

<script>
import { isPhone } from "@/utils"

export default {
  name: "Logo",

  props: {
    large: Boolean,
    type: { type: String, default: "timeful" },
  },

  computed: {
    isPhone() {
      return isPhone(this.$vuetify)
    },
  },
}
</script>
