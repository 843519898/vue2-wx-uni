module.exports = function () {
  // #ifdef H5
  // return process.env.VUE_APP_MODE === 'prod' ? 'release' : 'trial'
  return 'release'
  // #endif
  // eslint-disable-next-line no-unreachable
  return __wxConfig?.envVersion ?? 'trial'
}
