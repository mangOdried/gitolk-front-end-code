import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '',
            name: 'Cover',
            component: () => import('../pages/Cover.vue'),
        },
        {
            path: '/home',
            component: () => import('../pages/Home.vue'),
            children: [
                {
                    path: '',
                    name: 'Main',
                    component: () => import('../components/main.vue'),
                },
                {
                    path: 'updatelog',
                    name: 'UpdateLog',
                    component: () => import('../pages/UpdateLog.vue'),
                },
                {
                    path: 'index',
                    name: 'Index',
                    component: () => import('../pages/Index.vue'),
                },
                {
                    path: 'littleJunBook',
                    name: 'LittleJunBook',
                    component: () => import('../pages/LittleJunBook.vue'),
                },
                {
                    path: 'galgames/:id',
                    name: 'Gtalk',
                    component: () => import('../pages/Gtalk.vue'),
                    props: true,
                },
                {
                    path: 'person/:userId',
                    name: 'Person',
                    component: () => import('../pages/Person.vue'),
                },
                {
                    path: 'editor/:id',
                    name: 'Editor',
                    component: () => import('../pages/Editor.vue'),
                },
                {
                    path: 'message',
                    name: 'Message',
                    component: () => import('../pages/GitolkMessage.vue'),
                },
                {
                    path: 'follow',
                    name: 'Follow',
                    component: () => import('../pages/Follow.vue'),
                },
            ],
        },
    ],
})

export default router
