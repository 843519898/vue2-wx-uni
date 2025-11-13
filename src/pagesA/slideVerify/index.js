let gid = 0
let contextStore = {}

function getContextId() {
  gid++
  return gid
}
export default function openCaptcha(host, appid, callback) {
  let contextId = getContextId()
  contextStore[contextId] = { host, appid, callback }
  uni.navigateTo({
    url: `/pagesA/slideVerify/index?id=${contextId}`
  })
}

export function getContext(id) {
  return contextStore[id]
}

export function removeContext(id) {
  return delete contextStore[id]
}
