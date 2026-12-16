import Vue from "vue"
import Vuetify from "vuetify/lib"
import tailwind from "../../tailwind.config"

Vue.use(Vuetify)

export default new Vuetify({
  theme: {
    themes: {
      light: {
        primary: tailwind.theme.colors.primary,
        secondary: tailwind.theme.colors.magenta,
        accent: tailwind.theme.colors.sakura,
        success: tailwind.theme.colors["dark-stem"],
        info: tailwind.theme.colors.blue,
        warning: tailwind.theme.colors.orange,
        error: tailwind.theme.colors.red,
      },
    },
  },
  breakpoint: {
    thresholds: {
      xs: 640,
      sm: 768,
      md: 1024,
      lg: 1280,
    },
    scrollBarWidth: 0,
  },
})
