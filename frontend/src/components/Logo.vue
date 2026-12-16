<template>
  <span
    class="tw-inline-flex tw-items-center tw-gap-1 tw-align-middle tw-font-bold tw-leading-none tw-tracking-tight tw-text-primary"
    :class="large ? 'tw-text-4xl' : 'tw-text-xl sm:tw-text-2xl'"
  >
    <img src="/blossom.svg" alt="" class="tw-size-[1.1em]" />
    timeful
  </span>
</template>

<script>
export default {
  name: "Logo",

  props: {
    large: Boolean,
  },
}
</script>
