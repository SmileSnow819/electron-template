<template>
  <v-app class="app">
    <v-main>
      <RouterView> </RouterView>
    </v-main>
  </v-app>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.app {
  user-select: none;
  width: 100vw;
  height: 100vh;
  // background-color: rgb(161, 111, 237);
}
:deep(.flex-center) {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
