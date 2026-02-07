import { ref, watch } from 'vue'
import { defineStore } from 'pinia'

export const useCarritoStore = defineStore('carrito', () => {

  const carrito = ref(JSON.parse(localStorage.getItem('carrito')) || [])

  
  // Añadir
  const agregarAlCarrito = (carta) => {
    carrito.value.push(carta)
  }

  // Eliminar
  const borrarDelCarrito = (index) => {
    carrito.value.splice(index, 1)
  }

  watch(carrito, (state) => {
    localStorage.setItem('carrito', JSON.stringify(state))
  }, { deep: true })

  return { carrito, agregarAlCarrito, borrarDelCarrito }
})