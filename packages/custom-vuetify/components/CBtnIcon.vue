<template>
	<v-btn v-bind="$props" v-on="$listeners">
		<template #default>
			<slot name="default" />
		</template>
	</v-btn>
</template>

<script>
	import { VBtn } from 'vuetify/lib'
	export default {
		extends: VBtn,

		mixins: [
			{
				props: {
					elevation: { default: 0 },
					tile: { default: true },
					icon: { default: true },
					color: { default: 'primary' },
					outlined: { default: false }
				}
			}
		]
	}
</script>

<style></style>
