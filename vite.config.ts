// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react-swc'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })

// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react-swc';
// import checker from 'vite-plugin-checker';

// export default defineConfig({
//   plugins: [react(), checker({ typescript: true, eslint: { lintCommand: 'eslint "./src/**/*.{ts,tsx}"' } })],
//   server: {
//     port: 3000,
//     host: '0.0.0.0',
//     watch: {
//       usePolling: true
//     }
//   }
// });

// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react-swc';
// import checker from 'vite-plugin-checker';

// export default defineConfig({
//   plugins: [
//     react(),
//     checker({
//       typescript: true,
//       eslint: {
//         lintCommand: 'eslint "./src/**/*.{ts,tsx,js,jsx}"'
//       }
//     })
//   ],
//   server: {
//     port: 3000,
//     host: '0.0.0.0',
//     watch: {
//       usePolling: true
//     }
//   }
// });


// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react-swc';
// import checker from 'vite-plugin-checker';
// // Удаляем импорт несуществующего плагина
// // import prettierOnSave from 'vite-plugin-prettier-on-save';

// export default defineConfig({
//   plugins: [
//     react(),
//     checker({
//       typescript: true,
//       eslint: {
//         lintCommand: 'eslint "./src/**/*.{ts,tsx,js,jsx}"'
//       }
//     })
//     // Удаляем использование несуществующего плагина
//     // prettierOnSave({
//     //   singleQuote: true,
//     //   semi: true,
//     //   jsxSingleQuote: true,
//     //   trailingComma: 'es5',
//     //   tabWidth: 2,
//     //   include: ['src/**/*.js', 'src/**/*.jsx', 'src/**/*.ts', 'src/**/*.tsx', 'src/**/*.json', 'src/**/*.css', 'src/**/*.md'],
//     // })
//   ],
//   server: {
//     port: 3000,
//     host: '0.0.0.0',
//     watch: {
//       usePolling: true
//     }
//   }
// });


import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import checker from 'vite-plugin-checker';

export default defineConfig({
  plugins: [
    react(),
    // checker({
    //   typescript: true,
    //   eslint: {
    //     lintCommand: 'eslint "./src/**/*.{ts,tsx,js,jsx}"'
    //   }
    // })
  ],
  resolve: {
    alias: {
      '@': '/src'
    }
  },
  css: {
    preprocessorOptions: {
      css: {
        additionalData: `@import "@/index.css";`
      }
    }
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
    watch: {
      usePolling: true
    }
  }
});

















