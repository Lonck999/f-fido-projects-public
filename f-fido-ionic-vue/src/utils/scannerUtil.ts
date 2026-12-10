
import { Plugins } from '@capacitor/core'
const { BarcodeScanner } = Plugins


const startScan = async () => {
    document.body.style.background = 'none'

    BarcodeScanner.hideBackground() // make background of WebView transparent
    const result = await BarcodeScanner.startScan() // start scanning and wait for a result

    // if the result has content
    if (result.hasContent) {
        return result
    }
}

const stopScan = () => {
    BarcodeScanner.showBackground()
    BarcodeScanner.stopScan()
}

const checkPermission = async () => {
    // check or request permission
    const status = await BarcodeScanner.checkPermission({ force: true })

    if (status.granted) {
      // the user granted permission
      return true
    }

    return false
}

const openFlashight = () => {
    BarcodeScanner.enableTorch()
}

const closeFlashight = () => {
    BarcodeScanner.disableTorch()
}

export { startScan, stopScan, checkPermission, openFlashight, closeFlashight }