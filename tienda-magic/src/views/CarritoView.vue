<script setup>
import { computed } from 'vue'
import { useCarritoStore } from '../stores/carrito'

const store = useCarritoStore()

// Calculamos el total
const precioTotal = computed(() => {
  return store.carrito.reduce((total, item) => {
    return total + (item.prices.eur ? parseFloat(item.prices.eur) : 0)
  }, 0).toFixed(2)
})

// Función para eliminar (conectada a la store)
const eliminar = (index) => {
  store.borrarDelCarrito(index)
}
</script>

<template>
  <div class="max-w-3xl mx-auto">
    <h2 class="text-3xl font-bold mb-8 text-purple-300 border-b border-gray-700 pb-4">Tu Carrito de Compra</h2>

    <div v-if="store.carrito.length === 0" class="text-center py-20 bg-gray-900 rounded-xl border border-gray-800">
      <p class="text-xl text-gray-400">Tu carrito está vacío.</p>
    </div>

    <div v-else class="flex flex-col gap-4">
      <div v-for="(item, index) in store.carrito" :key="index" 
           class="flex items-center gap-4 bg-gray-900 p-4 rounded-lg border border-gray-800 shadow-sm">
        
        <img :src="item.image_uris?.small" :alt="item.name" class="w-16 rounded shadow-sm" />
        
        <div class="flex-1">
          <h3 class="font-bold text-lg text-white">{{ item.printed_name || item.name }}</h3>
          <p class="text-sm text-gray-400">{{ item.set_name }}</p>
        </div>

        <div class="font-bold text-teal-400 text-xl">
          {{ item.prices.eur }} €
        </div>

        <button 
          @click="eliminar(index)"
          class="bg-red-900/50 hover:bg-red-600 text-red-200 hover:text-white px-3 py-2 rounded-lg text-sm transition-colors border border-red-800"
        >
          Eliminar
        </button>
      </div>

      <div class="mt-8 text-right bg-gray-800 p-6 rounded-xl border border-gray-700">
        <span class="text-gray-400 text-lg mr-4">Total a pagar:</span>
        <span class="text-4xl font-bold text-white">{{ precioTotal }} €</span>
      </div>
    </div>
  </div>
</template>