  <template>
  <v-app>
    <c-snackbar v-model="snackbar" :color="snackType">
      {{ message }}
    </c-snackbar>

    <v-fade-transition>
      <div v-if="!loaded" class="initial-loader">
        <dots-loader></dots-loader>
      </div>
    </v-fade-transition>

    <slot />
  </v-app>
</template>

<script>
import { createHelpers } from 'vuex-map-fields'

// two way binding for vuex data
const { mapFields } = createHelpers({
  getterType: 'getField',
  mutationType: 'updateField'
})

export default {
  data: () => ({
    loaded: false
  }),

  computed: {
    ...mapFields(['snackbar', 'snackType', 'message'])
  },

  mounted() {
    this.loaded = true
  }
}
</script>

<style scoped>
.initial-loader {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  z-index: 9999;
  background: linear-gradient(90deg, #ffffff, #f3f6f9);
  display: flex;
  align-items: center;
  justify-content: center;
}
.custom-loader {
  position: relative;
  width: 2em;
  height: 2em;
  border: 3px solid #3cefff;
  overflow: hidden;
  animation: spin 3s ease infinite;
}
.custom-loader::before {
  content: '';
  position: absolute;
  top: -3px;
  left: -3px;
  width: 2em;
  height: 2em;
  background-color: hsla(185, 100%, 62%, 0.75);
  transform-origin: center bottom;
  transform: scaleY(1);
  animation: fill 3s linear infinite;
}

@keyframes spin {
  50%,
  100% {
    transform: rotate(360deg);
  }
}

@keyframes fill {
  25%,
  50% {
    transform: scaleY(0);
  }
  100% {
    transform: scaleY(1);
  }
}
</style>
