<template>
  <div class="container my-4">
    <div class="text-xl text-center font-bold mb-1">رمضان 2025</div>

    <div class="text-center text-lg text-slate-600 mb-4">
      أسئلة وأجوبة للتعرف أكثر على برنامج رمضان
    </div>

    <div
      tabindex="0"
      class="collapse collapse-plus bg-slate-200 border rounded-lg focus:outline-none !visible mb-2"
    >
      <div class="collapse-title text-lg font-medium">ما هي بنود البرنامج</div>

      <div class="collapse-content text-slate-600">
        <p>لدينا 4 أقسام رئيسية للبرنامج</p>

        <ul class="list-disc pr-8">
          <li>البرنامج العبادي</li>
          <li>هدف الجديد</li>
          <li>هدف المراجعة لمسابقة سرد</li>
          <li>الصيام الاكتروني</li>
        </ul>
      </div>
    </div>

    <div
      tabindex="0"
      class="collapse collapse-plus bg-slate-200 border rounded-lg focus:outline-none !visible mb-2"
    >
      <div class="collapse-title text-lg font-medium">
        ما هي النقاط الملونة وما دلالتها
      </div>

      <div class="collapse-content text-slate-600">
        <p>
          النقاط الملونة هي طريقة جديدة للدلالة على علامة كل قسم من أقسام
          البرنامج.
        </p>

        <ul class="list-disc pr-8 mb-2">
          <li class="text-success">الأخضر: سابق بالخيرات</li>
          <li class="text-warning">الأصفر: مقتصد</li>
          <li class="text-error">الأحمر: ظالم لنفسه</li>
        </ul>

        <p class="mb-2">
          كل برنامج مؤلف من 4 اقسام وبالتالي عند تعبئة البرنامج ستحصل على 4 نقاط
          ملونة بحسب نتيجة برنامجك في كل قسم
        </p>

        <p class="mb-2">
          سنتطرق لتفصيل كل قسم وطريقة الحصول على النقطة الخضراء في الأسئلة
          التالية
        </p>
      </div>
    </div>

    <div
      tabindex="0"
      class="collapse collapse-plus bg-slate-200 border rounded-lg focus:outline-none !visible mb-2"
    >
      <div class="collapse-title text-lg font-medium">
        تفاصيل البرنامج العبادي
      </div>

      <div class="collapse-content text-slate-600">
        <p>يمكنك الاطلاع على بنود البرنامج عند اضافة برنامج جديد</p>
        <p>علامة البرنامج تحسب من 100</p>

        <ul class="list-disc pr-8">
          <li class="text-success">أكثر من 80%: سابق بالخيرات</li>
          <li class="text-warning">بين 60% و 80%: مقتصد</li>
          <li class="text-error">أقل من 60%: ظالم لنفسه</li>
        </ul>
      </div>
    </div>

    <div
      tabindex="0"
      class="collapse collapse-plus bg-slate-200 border rounded-lg focus:outline-none !visible mb-2"
    >
      <div class="collapse-title text-lg font-medium">هدف الجديد</div>

      <div class="collapse-content text-slate-600">
        <p class="mb-2">يجب حفظ صفحة جديد يومياً على طريقة سلم الأبرار</p>

        <p class="mb-2">كل يوم عند تعبئة البرنامج ستدخل كم صفحة جديد حفظت</p>

        <p>وتقسم الألوان الخاصة بالبرنامج على أساس النتيجة التالية:</p>

        <ul class="list-disc pr-8">
          <li class="text-success">حققت الهدف: أخضر</li>
          <li class="text-warning">حققت 50% من الهدف: أصفر</li>
          <li class="text-error">أقل من 50%: أحمر</li>
        </ul>
      </div>
    </div>

    <div
      tabindex="0"
      class="collapse collapse-plus bg-slate-200 border rounded-lg focus:outline-none !visible mb-2"
    >
      <div class="collapse-title text-lg font-medium">هدف التكرار</div>

      <div class="collapse-content text-slate-600">
        <p class="mb-2">
          في البداية .. يجب تحديد عدد الصفحات التي تريد الدخول بها في مسابقة سرد
        </p>

        <p class="mb-2">كل يوم عند تعبئة البرنامج ستدخل كم صفحة راجعت</p>

        <p>وتقسم الألوان الخاصة بالبرنامج على أساس النتيجة التالية:</p>

        <ul class="list-disc pr-8">
          <li class="text-success">حققت الهدف: أخضر</li>
          <li class="text-warning">حققت 50% من الهدف: أصفر</li>
          <li class="text-error">أقل من 50%: أحمر</li>
        </ul>
      </div>
    </div>

    <div
      tabindex="0"
      class="collapse collapse-plus bg-slate-200 border rounded-lg focus:outline-none !visible mb-2"
    >
      <div class="collapse-title text-lg font-medium">الصيام الالكتروني</div>

      <div class="collapse-content text-slate-600">
        <p class="mb-2">
          المطلوب هو
          <span class="mx-1 text-success">يوم كامل بدون أي أفطار</span> لتحقيق
          علامة الصيام الالكتروني
        </p>

        <p class="mb-2">
          كل ربع ساعة افطار ستنقص
          <span class="mx-1 text-error">علامتين</span> من علامة البرنامج
        </p>
      </div>
    </div>

    <div class="flex justify-center">
      <nuxt-link
        class="btn btn-primary px-8"
        :to="`/profile/${user.id}/ramadan`"
      >
        العودة
      </nuxt-link>
    </div>
  </div>
</template>

<script>
export default {
  computed: {
    user() {
      return this.$store.state.user || {};
    },
  },
};
</script>

<style lang="scss">
.faq {
  @apply collapse bg-slate-200 rounded-lg focus:outline-none;

  &-title {
    @apply collapse-title text-lg font-medium;
  }

  &-content {
    @apply collapse-content;
  }
}
</style>
