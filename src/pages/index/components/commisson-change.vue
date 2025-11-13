<template>
  <div>
    <commission-change-popup ref="commissionChangePopupRef"></commission-change-popup>
  </div>
</template>
<script>
import CommissionChangePopup from './commission-change-popup.vue'
import { getWxStatus } from '../../../services/module/commssion'
import { gls } from '../../../utils/storage'
import { mapGetters } from 'vuex'

export default {
  name: 'CommissionChange',
  components: { CommissionChangePopup },
  data() {
    return {
      statusInfo: {}
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token'])
  },
  mounted() {
    if (gls('showCommissionChangeNotice') || !this.token) {
      return
    }
    this.getWxCommission()
  },
  methods: {
    async getWxCommission() {
      try {
        const {
          data: { data, errCode }
        } = await getWxStatus()
        if (!data?.able) return
        this.statusInfo = data?.info
        if (this.statusInfo?.subscribe_info?.step === 2 && this.statusInfo?.auth_status) {
          this.$refs.commissionChangePopupRef.onOpen(1)
        }
        if (this.statusInfo?.subscribe_info?.step === 1 && this.statusInfo?.auth_status) {
          this.$refs.commissionChangePopupRef.onOpen(2)
        }
        if (this.statusInfo?.subscribe_info?.step === 2 && !this.statusInfo?.auth_status) {
          this.$refs.commissionChangePopupRef.onOpen(3)
        }
      } catch (e) {
        console.log(e)
      }
    },
    getPopupStatus() {
      return this.$refs.commissionChangePopupRef.show ?? false
    },
    async setConfigOn() {
      try {
        const {
          data: { data, errCode }
        } = await getWxStatus()
        if (!data?.able) return
        if (
          this.statusInfo?.subscribe_info?.step === 1 &&
          this.statusInfo?.auth_status &&
          data?.info?.subscribe_info?.step === 2
        ) {
          this.$refs.commissionChangePopupRef.getKnow()
        }
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style scoped lang="scss"></style>
