<template>
  <div>
    <v-btn variant="text" class="menu-btn" @click="minimizeWindow">
      <v-icon icon="mdi-window-minimize"></v-icon>
    </v-btn>
    <v-btn variant="text" class="menu-btn" @click="maximizeWindow">
      <v-icon icon="mdi-dock-window"></v-icon>
    </v-btn>
    <v-btn variant="text" class="menu-btn" @click="closeWindow">
      <v-icon icon="mdi-window-close"></v-icon>
    </v-btn>
  </div>
</template>

<script setup lang="ts">
import {
  closeWindow,
  minimizeWindow,
  maximizeWindow
} from '@renderer/utils/icpRender/window'
</script>

<style scoped lang="scss">
.menu-btn {
  font-size: 12px;
  height: auto;
  color: white;
}
:deep(.v-btn--size-default) {
  padding: 8px;
  min-width: auto;
}
:deep(.v-btn--density-default) {
  min-width: auto;
}
</style>
