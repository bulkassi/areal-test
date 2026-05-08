<script setup>
import ImageAnnotationListItem from './ImageAnnotationListItem.vue'

const props = defineProps({
  annotations: {
    type: Array,
    default: () => [],
  },
  activeAnnotationId: {
    type: String,
    default: null,
  },
})

const emit = defineEmits([
  'edit-annotation',
  'delete-annotation',
  'hover-annotation',
  'leave-annotation',
])
</script>

<template>
  <div
    class="w-full xl:w-80 h-full min-h-0 flex flex-col gap-4 border border-gray-400 rounded-md p-4 bg-white overflow-auto"
  >
    <h4 class="font-semibold text-blue-500 mb-2">Список аннотаций</h4>

    <div v-if="annotations.length === 0" class="text-gray-500">Нет аннотаций</div>

    <ul v-else class="flex flex-col gap-2">
      <ImageAnnotationListItem
        v-for="annotation in annotations"
        :key="annotation.id"
        :annotation="annotation"
        :is-active="annotation.id === activeAnnotationId"
        @edit="emit('edit-annotation', annotation)"
        @delete="emit('delete-annotation', annotation)"
        @hover="emit('hover-annotation', annotation.id)"
        @leave="emit('leave-annotation')"
      />
    </ul>
  </div>
</template>
