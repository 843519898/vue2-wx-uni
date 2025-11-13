export default {
  data() {
    return {
      _show_status_: false,
      _show_status_promise_: null,
      _show_status_promise_resolve_: null
    }
  },
  onShow() {
    this?._show_status_promise_resolve_?.()
    this._show_status_ = true
  },
  onHide() {
    this._show_status_ = false
    this._show_status_promise_ = new Promise((resolve) => {
      this._show_status_promise_resolve_ = resolve
    })
  }
}
