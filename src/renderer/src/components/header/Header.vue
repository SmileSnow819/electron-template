<template>
  <header class="header flex-center">
    <!-- <v-avatar size="24px" class="logo" @click="$router.push('/')">
      <v-img :src="logo"></v-img>
    </v-avatar> -->
    <div class="drag-space"></div>
    <Menu></Menu>
  </header>
</template>

<script setup lang="ts">
import Menu from './header/Menu.vue'
</script>

<style scoped lang="scss">
.header {
  height: 36px;
  background-color: rgb(24, 24, 24);
}
.drag-space {
  flex: 1;
  height: 100%;
  //让这块区域可以拖拽
  -webkit-app-region: drag;
}
.logo {
  margin: 0 8px;
  cursor: pointer;
}
</style>
