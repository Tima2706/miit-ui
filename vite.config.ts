import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  plugins: [
    vue(),
    dts({ 
      exclude: ['vite.config.ts', 'vite.config.*'],
     rollupTypes: false
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'MiitUI',
      fileName: 'miit-ui',
    },
    rollupOptions: {
      external: ['vue', 'naive-ui'],
      output: {
        // Глобальные переменные для использования в браузере (через script tag)
        globals: {
          vue: 'Vue',
          'naive-ui': 'naive',
        },
      },
    },
  },
});