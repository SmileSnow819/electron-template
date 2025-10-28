<template>
  <div class="layout">
    <Header></Header>
    <v-divider thickness="2px" opacity="1" class="divider"></v-divider>
    <div class="content">
      <router-view v-slot="{ Component }">
        <Transition>
          <component :is="Component" />
        </Transition>
      </router-view>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
:deep(.divider) {
  color: rgb(0, 0, 0);
}
.layout {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
}
.content {
  flex: 1;
}
:deep(.page) {
  height: 100%;
  width: 100%;
  display: flex;
}
//设置路由动画
.v-enter-active {
  animation: enter 0.3s linear !important;
  position: absolute !important;
  z-index: 1000;
}
.v-leave-active {
  animation: leave 0.3s linear !important;
  position: absolute !important;
  z-index: 1000;
}
@keyframes leave {
  0% {
    transform: translate(0%, 0%);
    opacity: 1;
  }
  100% {
    transform: translate(0%, 100%);
    opacity: 0;
  }
}
@keyframes enter {
  0% {
    transform: translate(0%, 100%);
    opacity: 0;
  }
  100% {
    transform: translate(0%, 0%);
    opacity: 1;
  }
}
</style>
