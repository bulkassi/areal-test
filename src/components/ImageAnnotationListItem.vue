<script setup>
import EditIcon from '@/assets/icons/EditIcon.vue'
import DeleteIcon from '@/assets/icons/DeleteIcon.vue'

const props = defineProps({
  annotation: {
    type: Object,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['edit', 'delete', 'hover', 'leave'])
</script>

<template>
  <li
    class="flex-1 flex justify-between items-center gap-x-2 px-3 py-2 rounded-sm text-gray-500 hover:text-amber-700 bg-gray-200 hover:bg-amber-100 transition"
    @mouseenter="emit('hover')"
    @mouseleave="emit('leave')"
  >
    <div>
      <div class="font-medium">{{ annotation.class || 'Без класса' }}</div>
    </div>

    <div class="flex flex-row gap-2">
      <button
        @click="emit('edit')"
        class="p-1 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition flex items-center justify-center text-sm"
        title="Изменить класс"
      >
        <EditIcon class="size-5 fill-current" />
      </button>
      <button
        class="p-1 bg-red-600 text-white rounded-full hover:bg-red-700 transition flex items-center justify-center text-sm"
        @click="emit('delete')"
        title="Удалить"
      >
        <DeleteIcon class="size-5 fill-current" />
      </button>
    </div>
  </li>
</template>

<style scoped></style>
