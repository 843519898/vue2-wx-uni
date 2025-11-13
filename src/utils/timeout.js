export default function (t) {
  return new Promise(function (resolve, reject) {
    setTimeout(resolve, t)
  })
}
