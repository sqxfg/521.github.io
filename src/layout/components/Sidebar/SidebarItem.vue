<template>
  <div v-if="!item.hidden">
    <template
      v-if="
        hasOneShowingChild(item.children, item) &&
        item.redirect != 'noRedirect' &&
        (!onlyOneChild.children || onlyOneChild.noShowingChildren) &&
        !item.alwaysShow
      "
    >
      <app-link
        v-if="onlyOneChild.meta"
        :to="resolvePath(onlyOneChild.path, onlyOneChild.query)"
      >
        <el-menu-item
          :index="resolvePath(onlyOneChild.path)"
          :class="{ 'submenu-title-noDropdown': !isNest }"
        >
          <!-- <svg-icon :icon-class="onlyOneChild.meta.icon || (item.meta && item.meta.icon)"/> resolvePath(onlyOneChild.path, onlyOneChild.query)-->
          <template #title>
            <!-- <span
              v-if="!onlyOneChild.meta.isClass"
              class="circlebox d111"
            ></span> -->

            <span
              class="menu-title d111"
              :title="hasTitle(onlyOneChild.meta.title)"
              >{{ onlyOneChild.meta.title }}</span
            >
          </template>
        </el-menu-item>
      </app-link>
    </template>

    <el-sub-menu
      v-else
      ref="subMenu"
      class="custom-el-sub-menu"
      :index="resolvePath(item.path)"
      popper-append-to-body
    >
      <template v-if="item.meta" #title>
        <!-- <svg-icon :icon-class="item.meta && item.meta.icon" /> -->
        <span class="menu-title c12" :title="hasTitle(item.meta.title)">{{
          item.meta.title
        }}</span>
      </template>
      <template v-for="(child, i) in item.children" :key="child.path + i">
        <sidebar-item
          :is-nest="true"
          :item="child"
          :base-path="resolvePath(child.path)"
          class="nest-menu ddd"
          :class="resolvePath(child.path)"
        />
      </template>
    </el-sub-menu>
  </div>
</template>

<script setup>
import { isExternal } from "@/utils/validate";
import AppLink from "./Link";
import { getNormalPath } from "@/utils/ruoyi";
const props = defineProps({
  // route object
  item: {
    type: Object,
    required: true,
  },
  isNest: {
    type: Boolean,
    default: false,
  },
  basePath: {
    type: String,
    default: "",
  },
});
const onlyOneChild = ref({});
function hasOneShowingChild(children = [], parent) {
  if (!children) {
    children = [];
  }
  const showingChildren = children.filter((item) => {
    if (item.hidden) {
      return false;
    } else {
      // Temp set(will be used if only has one showing child)
      onlyOneChild.value = item;
      //   if (onlyOneChild.value && onlyOneChild.value.alwaysShow) {
      //     for (let i = 0; i < onlyOneChild.value.children.length; i++) {
      //       onlyOneChild.value.children[i].meta.isClass = true;
      //     }
      //   }

      return true;
    }
  });

  // When there is only one child router, the child router is displayed by default
  if (showingChildren.length === 1) {
    return true;
  }

  // Show parent if there are no child router to display
  if (showingChildren.length === 0) {
    onlyOneChild.value = { ...parent, path: "", noShowingChildren: true };

    return true;
  }
  return false;
}
function resolvePath(routePath, routeQuery) {
  if (isExternal(routePath)) {
    return routePath;
  }
  if (isExternal(props.basePath)) {
    return props.basePath;
  }
  if (routeQuery) {
    let query = JSON.parse(routeQuery);
    return {
      path: getNormalPath(props.basePath + "/" + routePath),
      query: query,
    };
  }
  return getNormalPath(props.basePath + "/" + routePath);
}

function hasTitle(title) {
  if (title.length > 5) {
    return title;
  } else {
    return "";
  }
}
</script>
<style>
.ddd .el-sub-menu__title {
  display: flex;
  /* justify-content: center; */
  /* margin-left: -15px; */
  padding-left: calc(
    var(--el-menu-base-level-padding) + var(--el-menu-level) *
      var(--el-menu-level-padding)
  ) !important;
}
.ddd .el-sub-menu {
  /* padding-left:calc(var(--el-menu-base-level-padding) + var(--el-menu-level) * var(--el-menu-level-padding))!important; */
  padding-left: 15px !important;
}
.ddd .el-menu-item {
  padding: 15px !important;
}
/* .circlebox {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  position: absolute;
  left: 10px;
  top: calc(50% - 4px);
  border: 2px solid #333;
}
.ddd .is-active .circlebox {
  background-color: #3794fe;
  border: 1px solid #3794fe;
} */
</style>
