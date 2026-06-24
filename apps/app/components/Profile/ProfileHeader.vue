<template>
  <div class="bg-white rounded-xl shadow-lg p-6 mb-4">
    <div class="flex items-center gap-x-5">
      <img
        class="rounded-xl w-20 h-20 shadow-xl bg-transparent object-cover"
        :src="`${$config.websiteUrl}${profileData.image}`"
        :alt="profileData.name"
      />

      <div class="flex-grow">
        <div class="text-2xl text-slate-800 font-extrabold mb-1">
          {{ profileData.name }}
        </div>
        <div class="text-slate-600">
          {{ groupName }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProfileHeader',
  
  props: {
    profileData: {
      type: Object,
      required: true,
    },
    groupName: {
      type: String,
      default: '',
    },
  },
};
</script>

