<template>
	<c-btn v-bind="Object.assign(createProps, $props)" @click="$emit('click')">
		<v-icon :left="!$vuetify.breakpoint.xs">mdi-check</v-icon>
		<slot v-if="!$vuetify.breakpoint.xs" name="default" />
	</c-btn>
</template>

<script>
	export default {
		props: {
			loading: { type: Boolean, default: false },
			type: { type: String, default: 'submit' },
			light: { type: Boolean, default: false }
		},

		computed: {
			createProps() {
				return {
					color: 'primary',
					tile: true,
					fab: this.$vuetify.breakpoint.xs,
					type: this.type,
					loading: this.loading
				  }
			}
		}
	}
</script>

<style></style>
