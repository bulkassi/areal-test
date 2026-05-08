<script setup>
import { ref } from 'vue'
import TheHeader from './components/TheHeader.vue'
import TheSidebar from './components/TheSidebar.vue'
import MainWorkspace from './components/MainWorkspace.vue'
import TheToolbar from './components/TheToolbar.vue'
import { useProjects } from './stores/useProjects'

const { projects, getProject, addImages, deleteProject } = useProjects()
const currentProjectId = ref(null)
const currentImageId = ref(null)
const isUploading = ref(false)

function selectProject(projectId) {
  currentProjectId.value = projectId
  currentImageId.value = null
}

function openAnnotation(payload) {
  currentProjectId.value = payload.projectId
  currentImageId.value = payload.imageId
}

function backToList() {
  if (currentImageId.value) {
    currentImageId.value = null
    return
  }

  currentProjectId.value = null
}

function getCurrentProject() {
  if (!currentProjectId.value) return null
  return getProject(currentProjectId.value)
}

function getCurrentImage() {
  const project = getCurrentProject()
  if (!project || !currentImageId.value) return null
  return project.images.find((img) => img.id === currentImageId.value) || null
}

async function handleUploadImages(files) {
  if (files.length === 0 || !currentProjectId.value) return

  isUploading.value = true
  try {
    await addImages(currentProjectId.value, files)
  } catch (error) {
    console.error('Error uploading images:', error)
  } finally {
    isUploading.value = false
  }
}

function handleDeleteProject() {
  const project = getCurrentProject()
  if (!project) return

  deleteProject(project.id)
  backToList()
}
</script>

<template>
  <TheHeader />
  <TheSidebar :projects="projects" @select-project="selectProject" />
  <main class="bg-gray-100 p-4 flex-1 min-h-0">
    <TheToolbar
      :project-name="getCurrentProject()?.name || null"
      :image-name="getCurrentImage()?.name || null"
      :is-annotation-mode="Boolean(currentImageId)"
      :is-uploading="isUploading"
      @back="backToList"
      @upload-images="handleUploadImages"
      @delete-project="handleDeleteProject"
    />
    <MainWorkspace
      :project-id="currentProjectId"
      :image-id="currentImageId"
      @back="backToList"
      @annotate="openAnnotation"
    />
  </main>
</template>

<style scoped></style>
