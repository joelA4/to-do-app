
<template>
    <div class="w-full max-w-md">
        <TaskItem
            v-for="task in tasks"
            :key="task.id"
            :task="task"
            @delete="deleteTask"
        />
    </div>
</template>

<script setup>
    import { ref } from 'vue'
    import TaskItem from './TaskItem.vue';

    // 🧪 Datos simulados
    const tasks = ref([
        {id: 1, title: 'Aprender Vue', completed: false },
        {id: 2, title: 'Conectar Backend', completed: true },
        {id: 3, title: 'Estilizar con tailwind', completed: false }
        ])

    function deleteTask(id) {
        task.value = task.value.filter(task => task.id !== id)
    }
</script>