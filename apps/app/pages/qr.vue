<template>
  <div class="py-10">
    <h1 class="text-white text-3xl text-center font-bold pt-12 pb-16">
      امسح ال Qr Code !
    </h1>

    <div
      class="
        flex
        items-center
        justify-center
        flex-col
        bg-white
        mx-10
        p-10
        rounded-xl
        shadow-lg
      "
    >
      <div class="text-slate-400 text-lg text-center mb-8">
        اعط إذن للوصول الى كامير هاتفك .. ثم امسح الكود الخاص بالطالب
      </div>

      <qr-reader @decode="onDecode" />
    </div>

    <nuxt-link to="/" class="block text-white m-auto text-center py-6">
      العودة للصفحة الرئيسية
    </nuxt-link>
  </div>
</template>

<script>
import CircleBtn from "~/components/CircleBtn.vue";
import notificationSound from "~/assets/sounds/beep.wav";
import QrReader from "~/components/QrReader.vue";

export default {
  components: { CircleBtn, QrReader },

  data: () => ({
    notificationSound,
  }),

  methods: {
    async onDecode(id) {
      // should be read from qr code
      const userId = id;

      await this.playNotification();
      try {
        const user = await this.$axios.$get(`students/${userId}`);
        this.$store.commit("SET_USER", user);

        //  go to user Profie
        this.$router.push({
          path: `/profile/${userId}`,
        });
      } catch (error) {}
    },

    playNotification() {
      var audio = new Audio(this.notificationSound);
      audio.play();
    },
  },
};
</script>
