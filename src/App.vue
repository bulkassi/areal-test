<script setup>
import { ref } from 'vue'
import TheHeader from './components/TheHeader.vue'
import TheSidebar from './components/TheSidebar.vue'
import ProjectDetail from './components/ProjectDetail.vue'
import { useProjects } from './stores/useProjects'

const { projects } = useProjects()
const currentProjectId = ref(null)

function selectProject(projectId) {
  currentProjectId.value = projectId
}

function backToList() {
  currentProjectId.value = null
}
</script>

<template>
  <TheHeader />
  <TheSidebar :projects="projects" @select-project="selectProject" />
  <main class="bg-gray-100 p-4">
    <ProjectDetail v-if="currentProjectId" :project-id="currentProjectId" @back="backToList" />
    <div class="flex justify-center text-gray-400" v-else>Выберите проект из списка слева</div>
  </main>
</template>

<style scoped></style>
