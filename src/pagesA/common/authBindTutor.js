import { authBindTutorV2 } from '@/services/module/material'
import { gls, rls } from '@/utils/storage'

export function authBindTutor(params) {
  try {
    if (gls('partner_scene')) {
      authBindTutorV2({ id: gls('partner_scene') })
      rls('partner_scene')
    }
  } catch (e) {
    console.log(e)
  }
}
