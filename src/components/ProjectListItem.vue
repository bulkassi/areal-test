<script setup>
import FolderIcon from '@/assets/icons/FolderIcon.vue'

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['select', 'delete'])

function handleSelect() {
  emit('select', props.project.id)
}
</script>

<template>
  <li class="flex items-center gap-2">
    <button
      @click="handleSelect"
      class="flex-1 flex items-center gap-x-2 px-3 py-1 rounded-sm text-gray-500 hover:text-gray-700 bg-white hover:bg-gray-200 transition"
    >
      <FolderIcon class="size-4 fill-current" />
      {{ props.project.name }}
    </button>
  </li>
</template>
