import { debounce } from '@/utils/tools'
import { clone } from 'ramda'
export default {
  data() {
    return {
      isInputFocus: false,
      isSearch: false,
      keywordEdit: '',
      searchInputStyle: {
        borderRadius: '60rpx',
        height: '60rpx',
        background: '#f9f9f9',
        paddingLeft: '72rpx',
        border: 'none',
        fontSize: '28rpx'
      }
    }
  },
  methods: {
    clearInputSearch() {
      this.keywordEdit = ''
      setTimeout(() => {
        this.isInputFocus = true
      }, 700)
    },
    onResetData() {
      this.keywordEdit = ''
    },
    openSearch(field) {
      this.keywordEdit = clone(this[field])
      this.isSearch = true
      this.$nextTick(() => {
        this.isInputFocus = true
      })
    },
    confirm: debounce(function () {
      this.keyWord = this.keywordEdit
      this.isSearch = false
      this.isInputFocus = false
    }, 500),
    closeSearch() {
      this.isSearch = false
      this.isInputFocus = false
    }
  }
}
