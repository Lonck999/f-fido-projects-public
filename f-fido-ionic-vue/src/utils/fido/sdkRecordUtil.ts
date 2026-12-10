import moment from 'moment'
import { doSdkRecording } from '@/api/api'
import { userNameStorage } from '@/utils/securestorage'

export const snedSdkRecord = async (sdkParam: any, errorCode: string| number, errorMsg: string, method: string) => {
  try {
    const date = new Date()
    const gmt8Time = date.toLocaleString('en-US', { timeZone: 'Asia/Taipei' })
    const currentTime = moment(gmt8Time).format('YYYYMMDDHHmmss')
    
    const params = {
      recordTime: currentTime,
      userId: await getUserName(),
      sdkParam: JSON.stringify(sdkParam),
      errorCode: errorCode,
      errorMsg: errorMsg,
      method: method
    }
    doSdkRecording(params)
  } catch (err) {
    console.error('snedSdkRecord error ', err);
  }
}

const getUserName = async () => {
  try {
    return await userNameStorage.getUserNameFromSecureStorage()
  } catch {
    return null
  }
}
