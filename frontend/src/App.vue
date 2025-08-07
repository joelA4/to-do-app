<script setup>
import { ref } from 'vue';

// Lista reactiva de tareas
const tasks = ref([])

// Tarea nueva que el usuario esta escribiendo
const newTask = ref('')

// Funcion para agregar una nueva tarea
function addTask(){
   if (newTask.value.trim() !== '') {
    tasks.value.push({ id: Date.now(), text: newTask.value, completed: false })
    newTask.value = ''
   }
}

// Funcion para eliminar una tarea por id
function deleteTask(id) {
  tasks.value = tasks.value.filter(task => task.id !== id)
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center px-4">
    <div class="w-full max-w-md bg-white/10 backdrop-blur-md p-6 rounded-lg shadow-lg">
      <h1 class="text-2xl font-bold mb-4 text-center">Hola, To-Do list App📃</h1>
      
      <!-- Formulario de nueva tarea -->
      <div class="flex space-x-3 mb-4">
        <input 
          v-model="newTask"
          @keyup.enter="addTask"
          type="text"
          placeholder="Escribe una tarea...✏️✏️"
          class="flex-1 px-4 rounded bg-white/20 placeholder-gray-500 text-white focus:outline-none focus:ring-white/50"
        />
        <button 
        @click="addTask"
        class="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-r text-white font-semibold">
          Agregar
        </button>
      </div>

      <!-- Lista de tareas -->
      <ul>
        <li 
        v-for="task in tasks"
        :key="task.id"
        class="flex justify-between items-center gap-2 bg-white bg-opacity-20 p-2 mb-2 rounded text-black"
        >
        <input type="checkbox" v-model="task.completed" />
        <span :class="{'line-trhough text-gray-500': task.completed }">{{ task.text }}</span>
        <button
        @click="deleteTask(task.id)"
        class="text-red-300 hover:text-red-500"
        >
          Eliminar
        </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
</style>
