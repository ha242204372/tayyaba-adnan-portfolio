import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {resolve} from 'node:path';
const project=resolve('.');
export default defineConfig({
 root:resolve(project,'src/hostinger'),mode:'hostinger',base:'./',publicDir:resolve(project,'public'),
 plugins:[react()],css:{postcss:project},
 resolve:{alias:[{find:'@/lib/portfolioStore',replacement:resolve(project,'src/hostinger/portfolioStore.js')},{find:'@',replacement:resolve(project,'src')}]},
 build:{outDir:resolve(project,'dist-hostinger'),emptyOutDir:true,sourcemap:false}
});