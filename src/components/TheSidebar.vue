<script setup>
import { ref } from 'vue'
import ProjectList from './ProjectList.vue'
import { useProjects } from '@/stores/useProjects'
import CreateFolderIcon from '@/assets/icons/CreateFolderIcon.vue'

const props = defineProps({
  projects: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['select-project'])

const { createProject, deleteProject } = useProjects()
const projectName = ref('')

function handleSelectProject(projectId) {
  emit('select-project', projectId)
}

function handleCreateProject() {
  createProject(projectName.value)
  projectName.value = ''
}

function handleDeleteProject(projectId) {
  deleteProject(projectId)
}
</script>

<template>
  <aside class="w-64 flex flex-col gap-6 p-6 border-r border-gray-300 overflow-y-auto">
    <h1 class="text-2xl text-blue-500 font-semibold">Проекты</h1>
    <div class="flex flex-col gap-2">
      <h2 class="text-md text-gray-400 font-medium">Список проектов</h2>
      <ProjectList
        :projects="props.projects"
        @select-project="handleSelectProject"
        @delete-project="handleDeleteProject"
      />
    </div>

    <div class="flex flex-col gap-2">
      <h2 class="text-md text-gray-400 font-medium">Создание проекта</h2>
      <form class="flex flex-col gap-2" @submit.prevent="handleCreateProject">
        <input
          class="border border-gray-400 px-2 rounded-md"
          v-model="projectName"
          type="text"
          placeholder="Название проекта"
        />
        <button
          class="flex justify-center items-center gap-2 px-2 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 active:bg-blue-700 transition-colors"
          type="submit"
        >
          <CreateFolderIcon class="size-5 fill-current" />
          Создать проект
        </button>
      </form>
    </div>
  </aside>
</template>
