<template>
  <div class="py-10">
    <h1 class="text-white text-3xl text-center font-bold pt-12 pb-16">
      اهلا بك في موقع اركان
    </h1>

    <div class="mx-10">
      <nuxt-link to="/qr">
        <button
          type="submit"
          class="block font-bold bg-white rounded-xl shadow-2xl w-full py-4 mb-8"
        >
          <span class="text-center text-slate-600 text-lg"> مسح رمز QR </span>
        </button>
      </nuxt-link>

      <nuxt-link to="/groups">
        <button
          type="submit"
          class="block font-bold bg-white rounded-xl shadow-xl w-full py-4"
        >
          <span class="text-center text-slate-600 text-lg">
            استعراض قائمة الطلاب
          </span>
        </button>
      </nuxt-link>
    </div>
  </div>
</template>

<script>
</script>
