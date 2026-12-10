import { Plugins } from '@capacitor/core'
import router from '@/router/index'
const { App } = Plugins

// ------ start ------
const handleMegaDeeplink = (url: string) => {

    router.push({
        name: 'MEGADeeplink',
        params: { url }
    })
}
// ------ end ------


const addDeepLinkListener = () => {
    App.addListener('appUrlOpen', (data) => {
        console.log('Listener : App opened with URL:', data)
        const url = data.url
        if (url) {
            handleMegaDeeplink(url)
        } else {
            router.push({ name: 'MEGAHome' })
        }

    })


}
export const urlHandler = (url: any) => {
    // 0.0 keycloak html encode 要自行先解析
    url = url.replace(new RegExp('&amp;', 'g'), '&')
    // 0. 確認要前往的頁面
    const domain = url.split('?')[0]
    const domainArray = domain.split('/')
    const page = domainArray[domainArray.length - 1]
    // 1. 用 ? 拆query
    const query = url.split('?')[1]
    //2.用 & 拆key-value
    const keyValues = query.split('&')
    console.log(keyValues)
    const deepLinkObj = {} as any
    keyValues.forEach((keyValues: string) => {
        // 3. 用 = 拆出 value
        const key = keyValues.split('=')[0]
        // content 可能會有藏'='字符的情況
        const value = keyValues.split(key + '=')[1]
        console.log(key, ' = ', value)

        deepLinkObj[key] = value
    })

    return {
        url: domain,
        page: page,
        query: deepLinkObj
    }
}

export { addDeepLinkListener }