<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useCarritoStore } from './stores/carrito'

const store = useCarritoStore()
</script>

<template>
  <div class="min-h-screen bg-gray-950 font-sans text-gray-100">
    
    <header class="bg-gray-900 border-b border-purple-900 sticky top-0 z-50 shadow-md">
      <div class="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        
        <div class="flex items-center gap-2 select-none">
          <span class="text-2xl">🔮</span>
          <h1 class="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Magic Shop
          </h1>
        </div>
        
        <nav class="flex gap-4">
          <RouterLink 
            to="/" 
            class="px-4 py-2 rounded-lg transition-colors hover:bg-gray-800"
            active-class="bg-purple-900/40 text-purple-300 font-bold"
          >
            Catálogo
          </RouterLink>
          
          <RouterLink 
            to="/carrito" 
            class="px-4 py-2 rounded-lg transition-colors hover:bg-gray-800 flex items-center gap-2"
            active-class="bg-purple-900/40 text-purple-300 font-bold"
          >
            <span>🛒</span>
            <span v-if="store.carrito.length > 0" class="bg-purple-600 text-white text-xs px-2 py-0.5 rounded-full font-bold">
              {{ store.carrito.length }}
            </span>
          </RouterLink>
        </nav>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 py-8">
      <RouterView />
    </main>

  </div>
</template>