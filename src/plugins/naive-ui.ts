import { App } from 'vue'
import {
  create,
  NButton,
  NInput,
  NSelect,
  NDialog,
  NModal,
  NMessageProvider,
  NConfigProvider,
  NDropdown,
  NForm,
  NFormItem,
  NCollapse,
  NCollapseItem,
  NLayout,
  NLayoutSider,
  NLayoutContent,
  NLayoutHeader,
  NMenu,
  NIcon,
  NAvatar,
  NCard,
  NSpace,
  NDivider
} from 'naive-ui'

export default {
  install(app: App) {
    const naive = create({
      components: [
        NButton,
        NInput,
        NSelect,
        NDialog,
        NModal,
        NMessageProvider,
        NConfigProvider,
        NDropdown,
        NForm,
        NFormItem,
        NCollapse,
        NCollapseItem,
        NLayout,
        NLayoutSider,
        NLayoutContent,
        NLayoutHeader,
        NMenu,
        NIcon,
        NAvatar,
        NCard,
        NSpace,
        NDivider
      ]
    })

    app.use(naive)
  }
}
