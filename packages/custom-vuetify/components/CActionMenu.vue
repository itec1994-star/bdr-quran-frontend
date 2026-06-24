<template>
	<v-menu bottom right nudge-bottom="40" :close-on-content-click="false">
		<template #activator="{ on, attrs }">
			<c-btn-icon :small="small" :color="color" v-bind="attrs" v-on="on">
				<v-icon :small="small">{{ icon }}</v-icon>
			</c-btn-icon>
		</template>
		<v-list dense :min-width="minWidth">
			<template v-if="isEdit">
				<v-list-item @click="$emit('edit')">
					<v-list-item-icon>
						<v-icon color="primary">mdi-pencil-outline</v-icon>
					</v-list-item-icon>
					<v-list-item-title>تعديل</v-list-item-title>
				</v-list-item>
			</template>

			<template v-if="isDelete">
				<v-list-item @click="$emit('delete')">
					<v-list-item-icon>
						<v-icon color="error">mdi-delete-outline</v-icon>
					</v-list-item-icon>
					<v-list-item-title>حذف</v-list-item-title>
				</v-list-item>
			</template>

			<slot></slot>
		</v-list>
	</v-menu>
</template>

<script>
	export default {
		props: {
			isEdit: Boolean,
			isDelete: Boolean,
			color: { type: String, default: 'primary' },
			small: { type: Boolean, default: false },
			icon: { type: String, default: 'mdi-dots-horizontal' },
			minWidth: { type: [String, Number], default: '125' }
		}
	}
</script>

<style></style>
