<script setup>
import { ref, onMounted } from 'vue'
import CartaMagic from '../components/CartaMagic.vue'

const cartas = ref([])
const cargando = ref(true)

const obtenerCartas = async () => {
  try {
    const response = await fetch('https://api.scryfall.com/cards/search?q=set:ltr+lang:es+has:image')
    const data = await response.json()
    cartas.value = data.data 
  } catch (error) {
    console.error(error)
  } finally {
    cargando.value = false
  }
}

onMounted(() => {
  obtenerCartas()
})
</script>

<template>
  <div>
    <h2 class="text-3xl font-bold mb-8 text-center text-purple-300">Catálogo de Cartas</h2>
    
    <div v-if="cargando" class="text-center text-xl text-gray-500 mt-10">
      Cargando hechizos... ✨
    </div>

    <div v-else class="flex flex-wrap justify-center gap-6">
      <CartaMagic 
        v-for="carta in cartas" 
        :key="carta.id" 
        :datosCarta="carta"
      />
    </div>
  </div>
</template>