export default env => ({
	enableAchievements: env.ENABLE_ACHIEVEMENTS || false,
	enableRamadan: env.ENABLE_RAMADAN || false,
	enableBlackRepeats: env.ENABLE_BLACK_REPEATS || false,
	maintenanceMode: env.MAINTENANCE_MODE || false,
	hasTruthAccess: env.HAS_TRUTH_ACCESS || ['aasem', 'omar', 'motaa', 'mahmoud']
})
