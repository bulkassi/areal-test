<script setup>
import DeleteIcon from '@/assets/icons/DeleteIcon.vue'
import { useProjects } from '@/stores/useProjects'

const props = defineProps({
  image: {
    type: Object,
    required: true,
  },
  projectId: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['delete'])

const { deleteImage } = useProjects()

function handleDelete() {
  if (confirm(`Удалить изображение "${props.image.name}"?`)) {
    deleteImage(props.projectId, props.image.id)
    emit('delete')
  }
}
</script>

<template>
  <div class="bg-white border border-solid border-gray-300 rounded-lg p-4 flex flex-col gap-2">
    <div class="mb-4">
      <img :src="image.url" :alt="image.name" class="w-full h-48 object-cover rounded-lg" />
    </div>
    <div class="flex justify-between items-center">
      <h2 class="text-sm font-semibold text-gray-700 truncate">{{ image.name }}</h2>
    </div>
    <button
      @click="handleDelete"
      class="p-1 bg-red-600 text-white rounded-full hover:bg-red-700 transition self-end flex items-center justify-center text-sm"
      title="Удалить изображение"
    >
      <DeleteIcon class="size-5 fill-current" />
    </button>
  </div>
</template>
