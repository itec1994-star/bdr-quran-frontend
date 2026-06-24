<template>
  <div>
    <client-only>
      <template #placeholder>
        <table-skeleton />
      </template>
      <v-data-table
        multi-sort
        v-bind="$props"
        :hide-default-header="hideHeader"
        :hide-default-footer="hideFooter"
        :items="data"
        mobile-breakpoint="1"
        :server-items-length="recordCount"
        v-on="$listeners"
      >
        <template #no-data> <empty-placeholder /> </template>

        <template
          v-for="slot in Object.keys($scopedSlots)"
          :slot="slot"
          slot-scope="scope"
        >
          <slot :name="slot" v-bind="scope" />
        </template>

        <template v-for="(_, name) in $slots" #[name]="data">
          <slot :name="name" v-bind="data" />
        </template>
      </v-data-table>
    </client-only>
  </div>
</template>

<script>
import { VDataTable } from 'vuetify/lib'
import { cloneDeep } from 'lodash'

export default {
  extends: VDataTable,

  props: {
    paginatedData: {
      type: Object,
      default: () => ({ data: [], record_count: 0 }),
    },
  },

  computed: {
    hideFooter() {
      // check if hide footer prop is passed in
      // or there is no items
      return this.$props.hideDefaultFooter || !this.recordCount > 0
    },

    hideHeader() {
      return !this.recordCount > 0 || this.$props.hideDefaultHeader
    },

    // translate headers text in data-tables
    // translateHeaders() {
    //   const headers = cloneDeep(this.$props.headers)
    //   return headers.map((el) => {
    //     el.text = this.$t(el.key)
    //     return el
    //   })
    // },

    clientSideData() {
      return this.items.length > 0
    },

    // check if items is an object ? -> server-side pagination
    // object structure: { data: [], record_count: 0 }

    // else if it's an array -> client side pagination

    // handle items:
    data() {
      return this.clientSideData ? this.items : this.paginatedData.data
    },

    // -1 is default value from vuetify to indicate that pagination is client-side
    recordCount() {
      return this.clientSideData
        ? this.items.length
        : this.paginatedData.record_count
    },
  },
}
</script>
