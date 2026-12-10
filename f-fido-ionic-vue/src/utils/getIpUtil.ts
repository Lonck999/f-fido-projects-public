declare let networkinterface: any

export const getIp = async () => {
  try {
    const ip = await new Promise<string>((resolve, reject) => {
      networkinterface.getIPAddress(
        (info: { ip: any }) => {
          resolve(info.ip) 
        },
        (error: any) => {
          console.error(error)
          reject(error)
        }
      )
    })
    return ip
  } catch (error) {
    return '127.0.0.1'
  }
}