import { type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home',
    component: () => import('@renderer/page/Layout.vue'),
    children: [
      {
        path: 'home',
        name: 'home',
        component: () => import('@renderer/page/Home.vue')
      }
    ]
  }
]
export { routes }
