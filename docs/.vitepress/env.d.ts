/// <reference types="vite/client" />

declare module '*.css' {
    const css: string;
    export default css;
}

declare module '*.scss' {
    const scss: string;
    export default scss;
}

declare module '*.less' {
    const less: string;
    export default less;
}

declare module '*.vue' {
    import type { DefineComponent } from 'vue';
    const component: DefineComponent<{}, {}, any>;
    export default component;
}
