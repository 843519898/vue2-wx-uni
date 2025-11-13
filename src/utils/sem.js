export const jumpSource = {
  value: null,
  used: false
}
export function checkSEM(option) {
  const jumpSourceValue = option?.query?.jumpSource
  if (jumpSourceValue) {
    jumpSource.value = jumpSourceValue
    jumpSource.used = false
  }
}
