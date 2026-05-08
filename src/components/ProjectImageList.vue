<script setup>
import ProjectImageListItem from './ProjectImageListItem.vue'

const props = defineProps({
  images: {
    type: Array,
    default: () => [],
  },
  projectId: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['image-deleted', 'annotate'])

function handleImageDeleted() {
  emit('image-deleted')
}
</script>

<template>
  <div class="grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(240px,1fr))]">
    <ProjectImageListItem
      v-for="image in images"
      :key="image.id"
      :image="image"
      :project-id="projectId"
      @delete="handleImageDeleted"
      @annotate="(payload) => emit('annotate', payload)"
    />
  </div>
</template>
