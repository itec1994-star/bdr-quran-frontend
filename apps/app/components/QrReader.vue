<template>
  <div class="w-64 h-96 border-angle rounded-xl">
    <div class="p-4 flex items-center justify-center w-full h-full">
      <img v-if="loading === true" src="~/assets/images/qr-code.svg" />
      <client-only>
        <qrcode-stream
          class="rounded-lg h-full w-full"
          :class="loading & 'hidden'"
          @init="onInit"
          @decode="$emit('decode', $event)"
        ></qrcode-stream>
      </client-only>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    loading: true,
  }),

  methods: {
    async onInit(promise) {
      this.loading = true;
      try {
        await promise;
      } catch (error) {
        console.error(error);
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style>
.border-angle {
  background: linear-gradient(to right, #009ef7 4px, transparent 4px) 0 0,
    linear-gradient(to right, #009ef7 4px, transparent 4px) 0 100%,
    linear-gradient(to left, #009ef7 4px, transparent 4px) 100% 0,
    linear-gradient(to left, #009ef7 4px, transparent 4px) 100% 100%,
    linear-gradient(to bottom, #009ef7 4px, transparent 4px) 0 0,
    linear-gradient(to bottom, #009ef7 4px, transparent 4px) 100% 0,
    linear-gradient(to top, #009ef7 4px, transparent 4px) 0 100%,
    linear-gradient(to top, #009ef7 4px, transparent 4px) 100% 100%;

  background-repeat: no-repeat;
  background-size: 30px 30px;
}
</style>
