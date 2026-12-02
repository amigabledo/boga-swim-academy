import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

import { cloudflare } from "@cloudflare/vite-plugin";

function inlineMainCssPlugin(): Plugin {
  return {
    name: 'inline-main-css',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const bundle = ctx.bundle;
        if (!bundle) return html;
        return html.replace(
          /<link\s+rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/g,
          (match, cssFile: string) => {
            const asset = bundle[cssFile];
            if (asset && asset.type === 'asset' && typeof asset.source === 'string') {
              delete bundle[cssFile];
              return `<style>${asset.source.replace(/<\/style/gi, '<\\/style')}</style>`;
            }
            return match;
          }
        );
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), cloudflare(), inlineMainCssPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});