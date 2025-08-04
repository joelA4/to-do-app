<template>
    <div class="flex items-center justify-between bg-white text-black p-4 rounded shadow mb-2">
        <span :class="{ 'line-through text-gray-400': task.completed }">{{ task.title }}</span>
        <button class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
            Eliminar
        </button>
    </div>
</template>

<script setup>
    defineProps({
        task: {
            type: Object,
            required: true
        }
    })
    defineEmits(['delete'])
</script>