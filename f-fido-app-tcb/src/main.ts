import { createApp } from "vue";
import VueDOMPurifyHTML from "vue-dompurify-html";
import App from "./App.vue";
import router from "./router";

const app = createApp(App).use(router).use(VueDOMPurifyHTML);

// import styles from "./assets/styles/tcb.scss";
import("./assets/styles/tcbTheme");

router.isReady().then(async () => {
  app.mount("#app");
});
