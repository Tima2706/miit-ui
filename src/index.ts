import type { Component } from 'vue';

const components: Record<string, Component> = {
    Button: () => import('./components/Buttons/Button.vue'),
};

export default components;
export type { Component };