module.exports = {
	apps: [
		{
			name: 'DEV evally admin',
			exec_mode: 'cluster',
			instances: 1,
			script: './node_modules/nuxt/bin/nuxt.js',
			args: 'start ./apps/admin',
			env: {
				PORT: 3220
			}
		},
		{
			name: 'DEV evally app',
			exec_mode: 'cluster',
			instances: 1,
			script: './node_modules/nuxt/bin/nuxt.js',
			args: 'start ./apps/app',
			env: {
				PORT: 3210
			}
		}
	]
}
