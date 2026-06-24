<template>
	<v-text-field v-bind="$props" v-on="$listeners" placeholder="ابحث...">
		<!-- pass through scoped slots -->
		<template v-for="(_, name) in $scopedSlots" #[name]="data">
			<slot :name="name" v-bind="data" />
		</template>

		<!-- pass through normal slots -->
		<template v-for="(_, name) in $slots" #[name]>
			<slot :name="name" />
		</template>
	</v-text-field>
</template>
<script>
	import { VTextField } from 'vuetify/lib'

	export default {
		extends: VTextField,

		mixins: [
			{
				props: {
					filled: { default: true },
					placeholder: { default: 'search_placeholder' },
					hideDetails: { default: true },
					prependInnerIcon: { default: 'mdi-magnify' }
				}
			}
		]
	}
</script>
