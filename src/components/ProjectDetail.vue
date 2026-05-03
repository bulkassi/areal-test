<script setup>
import { computed, ref } from 'vue'
import ProjectImageList from './ProjectImageList.vue'
import { useProjects } from '@/stores/useProjects'
import PhotoUploadIcon from '@/assets/icons/PhotoUploadIcon.vue'
import ArrowBackIcon from '@/assets/icons/ArrowBackIcon.vue'
import FolderDeleteIcon from '@/assets/icons/FolderDeleteIcon.vue'
import FolderOpenIcon from '@/assets/icons/FolderOpenIcon.vue'

const props = defineProps({
  projectId: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['back'])

const { getProject, addImages, deleteProject } = useProjects()
const fileInputRef = ref(null)
const isUploading = ref(false)

const project = computed(() => getProject(props.projectId))

async function handleFileSelect(event) {
  const files = Array.from(event.target.files || [])
  if (files.length === 0) return

  isUploading.value = true
  try {
    await addImages(props.projectId, files)
  } catch (error) {
    console.error('Error uploading images:', error)
  } finally {
    isUploading.value = false
    if (fileInputRef.value) {
      fileInputRef.value.value = ''
    }
  }
}

function handleUploadClick() {
  fileInputRef.value?.click()
}

function handleDeleteProject() {
  if (
    confirm(
      `Вы уверены, что хотите удалить проект "${project.value?.name}" со всеми изображениями?`,
    )
  ) {
    deleteProject(props.projectId)
    emit('back')
  }
}

function handleBack() {
  emit('back')
}
</script>

<template>
  <div v-if="project" class="h-full flex flex-col">
    <!-- Хедер -->
    <div class="border-b border-gray-300 px-4 pb-4 flex items-center justify-between gap-4">
      <div class="flex items-center gap-6">
        <!-- Кнопка назад -->
        <button
          @click="handleBack"
          class="flex items-center gap-1 px-2 py-1 bg-white border border-gray-400 text-nowrap text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition"
          title="Вернуться в список"
        >
          <ArrowBackIcon class="size-5 fill-current" />
          Назад
        </button>

        <!-- Название проекта -->
        <h1 class="flex items-center gap-2 text-2xl text-blue-500">
          <FolderOpenIcon class="size-6 fill-current" />
          {{ project.name }}
        </h1>
      </div>

      <!-- Кнопки управления -->
      <div class="flex gap-4">
        <!-- Загрузка фотографий -->
        <div class="mb-8">
          <button
            @click="handleUploadClick"
            :disabled="isUploading"
            class="flex items-center gap-2 px-2 py-1 bg-green-500 text-nowrap text-white rounded-md hover:bg-green-600 disabled:bg-gray-400 transition"
          >
            <PhotoUploadIcon class="size-5 fill-current" />
            {{ isUploading ? 'Загрузка...' : 'Загрузить изображения' }}
          </button>
          <input
            ref="fileInputRef"
            type="file"
            multiple
            accept="image/*"
            @change="handleFileSelect"
            class="hidden"
          />
        </div>

        <!-- Удалить проект -->
        <button
          @click="handleDeleteProject"
          class="flex items-center gap-2 px-2 py-1 bg-red-600 text-nowrap text-white rounded-md hover:bg-red-700 transition"
        >
          <FolderDeleteIcon class="size-5 fill-current" />
          Удалить проект
        </button>
      </div>
    </div>

    <div class="flex-1 overflow-auto p-6">
      <!-- Сетка миниатюр  -->
      <ProjectImageList :images="project.images" :project-id="props.projectId" />

      <!-- Если в проекте нет фото -->
      <div v-if="project.images.length === 0" class="text-center py-12">
        <p class="text-gray-400 text-lg">Нет изображений. Загрузите первое изображение.</p>
      </div>
    </div>
  </div>
</template>
