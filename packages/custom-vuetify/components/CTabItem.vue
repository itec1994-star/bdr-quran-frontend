<script>
import { VTabItem } from 'vuetify/lib'

export default {
  extends: VTabItem,

  props: {
    transition: { type: String, default: 'fade' },
    reverseTransition: { type: String, default: 'fade' },
  },
}
</script>
