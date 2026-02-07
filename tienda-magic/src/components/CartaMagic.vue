<script setup>
import { useCarritoStore } from '../stores/carrito'

defineProps({
  datosCarta: Object
})

const store = useCarritoStore()
</script>

<template>
  <div class="w-64 bg-gray-900 border border-gray-700 rounded-xl p-4 flex flex-col gap-4 shadow-lg hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-2">
    
    <div class="relative w-full aspect-[23/32] overflow-hidden rounded-lg bg-gray-800">
      <img 
        v-if="datosCarta.image_uris"
        :src="datosCarta.image_uris.normal" 
        :alt="datosCarta.name" 
        class="w-full h-full object-cover"
      />
      <div v-else class="w-full h-full flex items-center justify-center text-gray-500 text-sm">
        Sin Imagen
      </div>
    </div>
    
    <div class="flex-1 text-center">
      <h3 class="text-white font-bold text-lg leading-tight line-clamp-2">
        {{ datosCarta.printed_name || datosCarta.name }}
      </h3>
      <p class="text-gray-400 text-xs mt-1 uppercase tracking-wide">{{ datosCarta.set_name }}</p>
    </div>
    
    <div class="flex flex-col gap-3">
      <p class="text-center text-xl font-bold" 
         :class="datosCarta.prices.eur ? 'text-teal-400' : 'text-red-400'">
        {{ datosCarta.prices.eur ? datosCarta.prices.eur + ' €' : 'Sin Stock' }}
      </p>

      <button 
        @click="store.agregarAlCarrito(datosCarta)"
        :disabled="!datosCarta.prices.eur"
        class="w-full py-2 px-4 rounded-lg font-bold text-white transition-colors
               bg-purple-600 hover:bg-purple-500 active:bg-purple-700
               disabled:bg-gray-800 disabled:text-gray-500 disabled:border disabled:border-gray-700"
      >
        {{ datosCarta.prices.eur ? 'Añadir al Carrito' : 'Agotado' }}
      </button>
    </div>

  </div>
</template>