import Vue from "vue";

// plugins/myPlugin.js
export default ({ store, $config }, inject) => {
  inject("canAddRecord", () => {
    const permissions = store.getters["permissions"];

    return permissions.includes("can_add_records");
  });

  inject("getMethod", (method) => {
    switch (method) {
      case "l":
        return { label: "تسميع", value: "l" };
      case "o":
        return { label: "اونلاين", value: "o" };
      case "p":
        return { label: "في الصلاة", value: "p" };
      case "s":
        return { label: "مراجعة فردية", value: "s" };
      case "h":
        return { label: "تسميع للأهل", value: "h" };
    }
  });

  const ramadanDays = [
    { text: "السبت - 1 رمضان", value: "2025-03-01" },
    { text: "الأحد - 2 رمضان", value: "2025-03-02" },
    { text: "الاثنين - 3 رمضان", value: "2025-03-03" },
    { text: "الثلاثاء - 4 رمضان", value: "2025-03-04" },
    { text: "الأربعاء - 5 رمضان", value: "2025-03-05" },
    { text: "الخميس - 6 رمضان", value: "2025-03-06" },
    { text: "الجمعة - 7 رمضان", value: "2025-03-07" },
    { text: "السبت - 8 رمضان", value: "2025-03-08" },
    { text: "الأحد - 9 رمضان", value: "2025-03-09" },
    { text: "الاثنين - 10 رمضان", value: "2025-03-10" },
    { text: "الثلاثاء - 11 رمضان", value: "2025-03-11" },
    { text: "الأربعاء - 12 رمضان", value: "2025-03-12" },
    { text: "الخميس - 13 رمضان", value: "2025-03-13" },
    { text: "الجمعة - 14 رمضان", value: "2025-03-14" },
    { text: "السبت - 15 رمضان", value: "2025-03-15" },
    { text: "الأحد - 16 رمضان", value: "2025-03-16" },
    { text: "الاثنين - 17 رمضان", value: "2025-03-17" },
    { text: "الثلاثاء - 18 رمضان", value: "2025-03-18" },
    { text: "الأربعاء - 19 رمضان", value: "2025-03-19" },
    { text: "الخميس - 20 رمضان", value: "2025-03-20" },
    { text: "الجمعة - 21 رمضان", value: "2025-03-21" },
    { text: "السبت - 22 رمضان", value: "2025-03-22" },
    { text: "الأحد - 23 رمضان", value: "2025-03-23" },
    { text: "الاثنين - 24 رمضان", value: "2025-03-24" },
    { text: "الثلاثاء - 25 رمضان", value: "2025-03-25" },
    { text: "الأربعاء - 26 رمضان", value: "2025-03-26" },
    { text: "الخميس - 27 رمضان", value: "2025-03-27" },
    { text: "الجمعة - 28 رمضان", value: "2025-03-28" },
    { text: "السبت - 29 رمضان", value: "2025-03-29" },
    { text: "الأحد - 30 رمضان", value: "2025-03-30" },
  ];

  inject("ramadanDays", Vue.observable(ramadanDays));

  inject(
    "dateRamadan",
    (date) => ramadanDays.find((d) => d.value === date)?.text
  );

  inject("isGR", Vue.observable($config.websiteUrl.includes("gr")));

  inject(
    "SalahNabiForms",
    Vue.observable([
      "السر الساري",
      "عدد ورق الأشجار",
      "صلاة قوة ومدد",
      "الصلوات الابراهيمية",
      "غير ذلك",
    ])
  );
};
