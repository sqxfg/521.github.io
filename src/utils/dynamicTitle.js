import store from '@/store'
import defaultSettings from '@/settings'
import useSettingsStore from '@/store/modules/settings'

/**
 * 动态修改标题
 */
export function useDynamicTitle() {
  const settingsStore = useSettingsStore();
  // 根据 hostname 判断基础标题
  const isXyl = window.location.hostname.indexOf("xlfwoa") !== -1;
  const baseTitle = isXyl ? "智能心理云平台" : defaultSettings.title;
  
  if (settingsStore.dynamicTitle) {
    document.title = settingsStore.title + ' - ' + baseTitle;
  } else {
    document.title = baseTitle;
  }
}