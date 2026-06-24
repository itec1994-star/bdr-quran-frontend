<template>
  <div class="min-h-screen">
    <div
      class="bg-slate-100 fixed transition-all w-full z-20 top-0 py-4"
      :class="offsetTop ? 'shadow-md' : ''"
    >
      <div class="px-6 flex items-center w-full gap-x-5">
        <div class="flex-grow text-slate-800 text-2xl font-bold">
          إضافة برنامج صلة لـ {{ user.name }}
        </div>

        <div class="relative">
          <img class="w-16" src="~/assets/images/sila/diamond.png" />

          <div
            class="bg-slate-100 transition-transform duration-300 absolute inset-0 z-10"
            :style="`transform: translateY(-${activeNumber}%)`"
          />

          <div
            class="absolute inset-0 z-30 font-bold text-white text-center leading-1 text-4xl mt-1 drop-shadow-xl"
          >
            {{ activeNumber | number("0,0") }}
          </div>
        </div>
      </div>
    </div>

    <div class="mx-6 mt-28" ref="content">
      <div
        class="border border-dashed border-primary p-3 rounded-lg text-primary bg-primary-light mb-8"
      >
        اضغط على السنة لتفعيلها. في حال كانت سنة صلاة .. فكل كبسة تزيد العدد
        بمقدار 1
      </div>

      <template v-if="isFriday">
        <div class="text-2xl text-slate-800 mb-2">سنن يوم الجمعة</div>

        <div class="grid grid-cols-3 gap-8">
          <sila-tap-btn
            v-for="sila in jumaaList"
            :key="sila.id"
            :sila="sila"
            :active="!!silaFields[sila.key]"
            @click="onSilaItemClicked(sila)"
          />
        </div>

        <div class="border-2 border-dashed border-slate-300 my-8" />
      </template>

      <div class="grid grid-cols-3 gap-8">
        <sila-tap-btn
          v-for="sila in silaList"
          :key="sila.id"
          :sila="sila"
          :active="silaFields[sila.key]"
          @click="onSilaItemClicked(sila)"
        />
      </div>

      <tailwind-input
        type="date"
        placeholder="ادخل التاريخ"
        class="mt-6"
        v-model="silaFields.date"
      />

      <button
        class="block-btn text-white font-bold shadow-lg mb-3"
        :class="loading ? 'bg-gray-400' : 'bg-primary'"
        :disabled="loading"
        @click="addSila"
      >
        حفظ التغييرات
      </button>

      <button
        class="block-btn bg-slate-300 text-slate-500 font-bold mb-6"
        @click="$router.push(`/profile/${user.id}/sila`)"
      >
        الغاء
      </button>
    </div>
  </div>
</template>

<script>
import { debounce } from "lodash";
import CreateBtn from "~/components/Tailwind/CreateBtn.vue";

import notificationSound from "~/assets/sounds/success.mp3";
export default {
  components: { CreateBtn },
  data: () => ({
    jumaaList: [
      {
        id: 26,
        type: "boolean",
        key: "jumaa_tabkeer",
        name: "التبكير إلى المسجد",
      },

      {
        id: 27,
        type: "boolean",
        key: "jumaa_kahef",
        name: "سورة الكهف",
      },

      {
        id: 28,
        type: "boolean",
        key: "jumaa_ightisal",
        name: "الغسل والتطيب",
      },

      {
        id: 29,
        type: "boolean",
        key: "jumaa_salah_nabi",
        name: "صلاة على النبي",
      },
    ],

    silaList: [
      {
        id: 1,
        type: "boolean",
        key: "isbagh_wodoo",
        name: "سنن الوضوء",
      },
      {
        id: 2,
        type: "number",
        key: "iqam_salah",
        name: "إقامة الصلاة",
      },
      {
        id: 3,
        type: "number",
        key: "doaa_tawajoh",
        name: "دعاء التوجه",
      },
      {
        id: 4,
        type: "number",
        key: "ayat_kursi",
        name: "آية الكرسي",
      },
      {
        id: 5,
        type: "number",
        key: "athkar_salah",
        name: "33 دبر كل صلاة",
      },
      {
        id: 6,
        type: "number",
        key: "salah_in_time",
        name: "الصلاة على وقتها",
      },
      {
        id: 7,
        type: "number",
        key: "salah_in_mubah",
        name: "الصلاة ضمن الوقت المباح",
      },
      {
        id: 8,
        type: "boolean",
        key: "bir_parents",
        name: "بر الوالدين",
      },
      {
        id: 9,
        type: "boolean",
        key: "qadaa_hajat_alakh",
        name: "قضاء حاجة اخيك",
      },
      {
        id: 10,
        type: "boolean",
        key: "tawasul_parents",
        name: "التواصل مع الاهل والاخوة",
      },
      {
        id: 11,
        type: "boolean",
        key: "keep_in_wodoo",
        name: "البقاء على وضوء",
      },
      { id: 12, type: "boolean", key: "mukuth", name: "المكوث" },
      {
        id: 13,
        type: "boolean",
        key: "tahleel",
        name: "100 تهليل",
      },
      {
        id: 14,
        type: "boolean",
        key: "taridat",
        name: "طاردات الشيطان",
      },
      {
        id: 15,
        type: "boolean",
        key: "basmalah",
        name: "البسملة",
      },
      {
        id: 16,
        type: "boolean",
        key: "drink_sitting",
        name: "الشرب جالسا",
      },
      {
        id: 17,
        type: "boolean",
        key: "sleep_sunan",
        name: "سنن النوم",
      },
      {
        id: 18,
        type: "boolean",
        key: "doaa_abi_dardaa",
        name: "دعاءالحماية",
      },
      { id: 19, type: "boolean", key: "salam", name: "السلام" },
      {
        id: 20,
        type: "boolean",
        key: "ibtisama",
        name: "الابتسامة",
      },
      { id: 21, type: "boolean", key: "thanks", name: "الشكر" },
      {
        id: 22,
        type: "boolean",
        key: "aafat_lisan",
        name: "تجنب آقات اللسان",
      },
      {
        id: 23,
        type: "boolean",
        key: "aadab_tarik",
        name: "آداب الطريق",
      },
      { id: 24, type: "boolean", key: "siwak", name: "السواك" },
      {
        id: 25,
        type: "boolean",
        key: "istishfaa",
        name: "استشفاع",
      },
    ],

    loading: false,

    silaFields: {
      tawasul_parents: false,
      siwak: false,
      iqam_salah: 0,
      doaa_abi_dardaa: false,
      athkar_salah: 0,
      aafat_lisan: false,
      salah_in_mubah: 0,
      salah_in_time: 0,
      qadaa_hajat_alakh: false,
      ibtisama: false,
      drink_sitting: false,
      mukuth: false,
      ayat_kursi: 0,
      thanks: false,
      doaa_tawajoh: 0,
      salam: false,
      istishfaa: false,
      aadab_tarik: false,
      isbagh_wodoo: false,
      basmalah: false,
      keep_in_wodoo: false,
      bir_parents: false,
      tahleel: false,
      sleep_sunan: false,
      taridat: false,

      jumaa_tabkeer: false,
      jumaa_kahef: false,
      jumaa_ightisal: false,
      jumaa_salah_nabi: false,

      date: new Date().toISOString().substring(0, 10),
    },

    editMode: false,
    id: "create",

    offsetTop: false,
    notificationSound,
  }),

  async fetch() {
    this.id = this.$route.params.sila_id;
    this.editMode = this.id !== "create";

    if (this.editMode) {
      this.silaFields = await this.$axios.$get(`/sila-programs/${this.id}`);
    }
  },

  computed: {
    user() {
      return this.$store.state.user || {};
    },

    activeNumber() {
      let points = 0;

      this.silaList.forEach((item) => {
        if (item.type === "boolean") points += this.silaFields[item.key] * 4;
        else if (item.type === "number")
          points += (this.silaFields[item.key] / 5) * 4;
      });

      this.jumaaList.forEach((item) => {
        points += this.silaFields[item.key] || 0;
      });

      return points;
    },

    isFriday() {
      return new Date(this.silaFields.date).getDay() === 5;
    },
  },

  mounted() {
    this.$parent.$refs["profile-container"].addEventListener(
      "scroll",
      this.handleScroll
    );
  },

  destroyed() {
    this.$parent.$refs["profile-container"]?.removeEventListener(
      "scroll",
      this.handleScroll
    );
  },

  methods: {
    handleScroll: debounce(function () {
      this.offsetTop = this.$refs.content?.getBoundingClientRect().top < 112;
    }, 100),

    onSilaItemClicked(sila) {
      switch (sila.type) {
        case "boolean":
          this.silaFields[sila.key] = !this.silaFields[sila.key];
          break;

        case "number":
          this.silaFields[sila.key] = (this.silaFields[sila.key] + 1) % 6;
          break;

        default:
          break;
      }

      if (this.silaFields[sila.key]) this.playNotification();
    },

    playNotification() {
      var audio = new Audio(this.notificationSound);
      audio.play();
    },

    async addSila() {
      this.loading = true;
      try {
        const method = this.silaFields.id ? "$put" : "$post";

        const id = this.silaFields.id || "";

        this.silaFields.student_id = this.user.id;

        await this.$axios[method](`sila-programs/${id}`, this.silaFields);

        const action = this.editMode ? "تعديل" : "إضافة";

        this.$store.commit(
          "SHOW_SUCCESS_MESSAGE",
          `تم ${action} برنامج صلة بنجاح`
        );

        this.$router.push(`/profile/${this.user.id}/sila`);
      } catch (error) {}
      this.loading = false;
    },
  },
};
</script>

<style></style>
