const groupsColors = ['warning', 'info', 'primary', 'success', 'error']

const groupColor = (groupName, groups) => {
  const group = groups.find((g) => g?.value === groupName)

  const groupIndex = groups.indexOf(group)

  // return group colors based on mod of index
  return groupsColors[groupIndex % groupsColors.length]
}

const groupName = (groupName, groups) => {
  const group = groups.find((g) => g?.value === groupName)

  return group ? group.text : groupName
}

export default ({ app }, inject) => {
  inject('groupColor', groupColor)
  inject('groupName', groupName)
}
