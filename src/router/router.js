import { createRouter, createWebHistory } from 'vue-router'

// 开启历史模式
const routerHistory = createWebHistory();

const router = createRouter({
    history: routerHistory,
    routes: [
        {
            path: '',
            component: () => import('../pages/Cover.vue'),
        },
        {
            path: '/home',
            component: () => import('../pages/Home.vue'),
            children: [

                {
                    path: '/home', component: () => import('../components/main.vue')
                },
                {
                    path: '/home/updatelog', component: () => import('../pages/UpdateLog.vue')
                },
                {
                    path: '/home/index', component: () => import('../pages/Index.vue')
                },

                {
                    path: '/home/littleJunBook', component: () => import('../pages/Little Jun Book.vue')
                },
                {
                    path: '/home/galgames/:id',
                    component: () => import('../pages/Gtalk.vue'),
                    props: true,
                },
                {
                    path: '/home/person/:userId',
                    component: () => import('../pages/Person.vue'),
                },
                {
                    path: '/home/editor/:id',
                    component: () => import('../pages/Editor.vue')
                },
                {
                    path: '/home/message',
                    component: () => import('../pages/GitolkMessage.vue')
                },
                {
                    path: '/home/follow',
                    component: () => import('../pages/Follow.vue')
                }
            ]
        },

    ]
})

export default router