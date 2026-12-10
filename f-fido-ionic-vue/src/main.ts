import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { checkAppInstalledStatus } from './utils/securestorage'
import VueDOMPurifyHTML from 'vue-dompurify-html'

const app = createApp(App).use(router)

import('./assets/styles/megaTheme')
app.use(VueDOMPurifyHTML)


router.isReady().then(async () => {
  await checkAppInstalledStatus()
  app.mount('#app')
})


