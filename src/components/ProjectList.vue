<script setup>
import ProjectListItem from './ProjectListItem.vue'

const props = defineProps({
  projects: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['select-project', 'delete-project'])

function handleSelectProject(projectId) {
  emit('select-project', projectId)
}

function handleDeleteProject(projectId) {
  emit('delete-project', projectId)
}
</script>

<template>
  <ul class="flex flex-col gap-2">
    <ProjectListItem
      v-for="project in props.projects"
      :key="project.id"
      :project="project"
      @select="handleSelectProject"
      @delete="handleDeleteProject"
    />
  </ul>
</template>
