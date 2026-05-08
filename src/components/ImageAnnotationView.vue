<script setup>
import ImageAnnotationCanvas from './ImageAnnotationCanvas.vue'
import ImageAnnotationList from './ImageAnnotationList.vue'

const props = defineProps({
  image: {
    type: Object,
    required: true,
  },
  annotations: {
    type: Array,
    required: true,
  },
  activeAnnotationId: {
    type: String,
    default: null,
  },
})

const emit = defineEmits([
  'draw-complete',
  'edit-annotation',
  'delete-annotation',
  'hover-annotation',
  'leave-annotation',
])
</script>

<template>
  <div
    class="flex-1 min-h-[60vh] min-w-[50vw] overflow-auto flex flex-col xl:flex-row items-stretch gap-4"
  >
    <!-- Canvas -->
    <ImageAnnotationCanvas
      :image="image"
      :annotations="annotations"
      :active-annotation-id="activeAnnotationId"
      @draw-complete="(rect) => emit('draw-complete', rect)"
      @hover-annotation="(annotationId) => emit('hover-annotation', annotationId)"
      @leave-annotation="emit('leave-annotation')"
      class="flex-1 min-h-0"
    />

    <!-- List -->
    <ImageAnnotationList
      :annotations="annotations"
      :active-annotation-id="activeAnnotationId"
      @edit-annotation="(annotation) => emit('edit-annotation', annotation)"
      @delete-annotation="(annotation) => emit('delete-annotation', annotation)"
      @hover-annotation="(annotationId) => emit('hover-annotation', annotationId)"
      @leave-annotation="emit('leave-annotation')"
    />
  </div>
</template>

<style scoped></style>
