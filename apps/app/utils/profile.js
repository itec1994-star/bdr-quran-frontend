/**
 * Get CSS class for ranking based on position
 * @param {number} rank - The ranking position
 * @param {string} type - Type of ranking ('system' or 'group')
 * @returns {string} CSS classes for the rank card
 */
export function getRankClass(rank, type = 'system') {
  if (rank === 1) {
    return 'bg-gradient-to-br from-amber-300 to-amber-500 text-white';
  } else if (rank === 2) {
    return 'bg-gradient-to-br from-slate-300 to-slate-500 text-white';
  } else if (rank === 3) {
    return 'bg-gradient-to-br from-orange-400 to-orange-600 text-white';
  }
  
  if (type === 'group') {
    return 'bg-gradient-to-br from-success to-primary text-white';
  }
  
  return 'bg-gradient-to-br from-primary to-accent text-white';
}

/**
 * Pluralize points in Arabic
 * @param {number} number - The number of points
 * @returns {string} Pluralized Arabic word for points
 */
export function pluralizePoints(number) {
  if (number === 0) {
    return 'نقاط';
  } else if (number === 1) {
    return 'نقطة واحدة';
  } else if (number === 2) {
    return 'نقطتان';
  } else if (number >= 3 && number <= 10) {
    return 'نقاط';
  } else if (number >= 11 && number <= 99) {
    return 'نقطة';
  } else {
    return 'نقطة';
  }
}

/**
 * Get today's date in ISO format (YYYY-MM-DD)
 * @returns {string} Today's date
 */
export function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

