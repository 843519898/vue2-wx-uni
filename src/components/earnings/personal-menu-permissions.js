// 角色备注
// douke_empower 抖客管理员
// team_admin 团队管理员
// team_flag 是否开通团队
// team_personal 个人团队
// team_group_leader 团队组长

import { mapState, mapGetters } from 'vuex'
export default {
  computed: {
    ...mapState({
      userInfo: (state) => state.user.info,
      userTeamInfo: (state) => state.user.userTeamInfo
    }),
    userRoleList() {
      let roleList = []
      // 抖客管理员
      if (this.userInfo?.douke_empower == 2) {
        roleList.push('douke_empower')
      }
      // 是否加入团队了
      if (this.userTeamInfo?.flag) {
        roleList.push('team_flag')
      } else {
        roleList.push('team_personal')
      }
      // 是否是团队管理员
      if (this.userTeamInfo?.if_admin) {
        roleList.push('team_admin')
      }
      // 是否时团队组长
      if (this.userTeamInfo?.if_group_leader) {
        roleList.push('team_group_leader')
      }

      return roleList
    },
    isTeam() {
      return this.userTeamInfo.flag
    },
    isTeamPersonal() {
      return this.userRoleList.includes('team_personal')
    }
  },
  methods: {
    getRoleList(list, roleFieldName = 'role') {
      let filList = list.filter((item) => {
        if (item[roleFieldName]) {
          let currentRoleList = item[roleFieldName]
          let intersectionList = currentRoleList.filter((value) => this.userRoleList.includes(value))
          // 两个数组有交集，显示菜单
          if (intersectionList.length > 0) return true
          return false
        } else {
          return true
        }
      })
      return filList
    }
  }
}
