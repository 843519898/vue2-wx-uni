module.exports = function (source, map) {
  let { query, request } = this
  let { baseUrl } = query
  let fileId = request.split('?').slice(-1)[0]
  let a = fileId.substr(0, 1)
  let b = fileId.substr(1, 1)
  let c = fileId.substr(2, 10)
  return `module.exports = "${baseUrl}/${a}/${b}/${c}"`
}
