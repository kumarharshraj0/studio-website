import path from "path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiUrl = env.VITE_API_URL || 'http://localhost:5000';

  return {
    server: {
      proxy: {
        '/api': {
          target: apiUrl,
          changeOrigin: true,
        }
      }
    },
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },

    build: {
      cssMinify: 'lightningcss',
      minify: 'terser',
      rollupOptions: {
        output: {
          manualChunks: {
            // Core dependencies
            'vendor': [
              'react',
              'react-dom',
              'react-router-dom',
              '@reduxjs/toolkit',
              'react-redux',
              'axios'
            ],
            
            // Home page essentials only
            'shopping-home': [
              './src/components/shopping-view/layout',
              './src/components/shopping-view/hero-banner',
              './src/components/shopping-view/offers-slider',
              './src/components/shopping-view/collections-slider',
              './src/components/shopping-view/featured-products-grid',
              './src/components/shopping-view/floating-support',
              './src/components/shopping-view/premium-marquee',
              './src/components/shopping-view/product-tile'
            ],
            
            // Below-fold components
            'shopping-below-fold': [
              './src/components/shopping-view/trust-signals',
              './src/components/shopping-view/shop-by-occasion',
              './src/components/shopping-view/newsletter',
              './src/components/shopping-view/testimonials',
              './src/components/shopping-view/faq'
            ],
            
            // Cart & Checkout
            'shopping-cart': [
              './src/pages/shopping-view/cart',
              './src/pages/shopping-view/checkout',
              './src/components/shopping-view/product-details'
            ],
            
            // Product Listing
            'shopping-listing': [
              './src/pages/shopping-view/listing',
              './src/pages/shopping-view/search',
              './src/components/shopping-view/product-grid'
            ],
            
            // Account Pages
            'shopping-account': [
              './src/pages/shopping-view/account',
              './src/pages/shopping-view/order-status',
              './src/pages/shopping-view/wishlist'
            ],
            
            // Utility Pages
            'shopping-utility': [
              './src/pages/shopping-view/shipping-delivery',
              './src/pages/shopping-view/returns-exchanges',
              './src/pages/shopping-view/contact-us',
              './src/pages/shopping-view/privacy-policy',
              './src/pages/shopping-view/payment-success'
            ],
            
            // Auth (separate from main app)
            'auth': [
              './src/components/auth/layout',
              './src/pages/auth/login',
              './src/pages/auth/register'
            ],
            
            // Admin (completely separate)
            'admin': [
              './src/components/admin-view/layout',
              './src/pages/admin-view/dashboard',
              './src/pages/admin-view/products',
              './src/pages/admin-view/orders',
              './src/pages/admin-view/features',
              './src/pages/admin-view/taxonomy'
            ]
          }
        },
      },
      chunkSizeWarningLimit: 1000,
      terserOptions: {
        compress: {
          drop_console: true,
        },
      },
    },
  };
});
