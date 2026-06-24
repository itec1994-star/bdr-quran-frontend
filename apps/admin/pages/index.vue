<template>
  <div>
    <v-alert type="info" text>
      في حال لم تقم باختيار مجموعة بعد .. يرجى اختيار المجموعة التي تريد استعراض
      البيانات الخاصة بها من خلال القائمة الموجودة في الأعلى
    </v-alert>

    <v-row justify="center" align="center">
      <v-col cols="12" md="6" xl="3">
        <v-card class="border-platinum border-dashed" nuxt to="/students">
          <v-card-text class="d-flex align-center platinum--text py-4">
            <v-icon color="platinum" class="display-5">
              mdi-account-group-outline
            </v-icon>
            <div class="text-h6 ms-5">استعراض الطلاب</div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6" xl="3">
        <v-card class="border-success border-dashed" nuxt to="/hifz">
          <v-card-text class="d-flex align-center success--text py-4">
            <v-icon color="success" class="display-5">
              mdi-book-open-page-variant-outline
            </v-icon>
            <div class="text-h6 ms-5">انتاج الحفظ</div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6" xl="3">
        <v-card class="border-primary border-dashed" nuxt to="/repeats">
          <v-card-text class="d-flex align-center primary--text py-4">
            <v-icon color="primary" class="display-5">
              mdi-file-sync-outline
            </v-icon>
            <div class="text-h6 ms-5">التكرار</div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6" xl="3">
        <v-card class="border-warning border-dashed" nuxt to="/ramadan">
          <v-card-text class="d-flex align-center warning--text py-4">
            <v-icon color="warning" class="display-5">
              mdi-weather-night
            </v-icon>
            <div class="text-h6 ms-5">رمضان</div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  name: 'IndexPage',

  head() {
    return {
      title: 'الصفحة الرئيسية'
    }
  }
}
</script>
