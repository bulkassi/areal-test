<script setup>
import { computed, ref } from 'vue'
import PhotoUploadIcon from '@/assets/icons/PhotoUploadIcon.vue'
import ArrowBackIcon from '@/assets/icons/ArrowBackIcon.vue'
import FolderDeleteIcon from '@/assets/icons/FolderDeleteIcon.vue'
import FolderOpenIcon from '@/assets/icons/FolderOpenIcon.vue'

const props = defineProps({
  projectName: {
    type: String,
    default: null,
  },
  imageName: {
    type: String,
    default: null,
  },
  isAnnotationMode: {
    type: Boolean,
    default: false,
  },
  isUploading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['back', 'upload-images', 'delete-project'])

const fileInputRef = ref(null)

const displayText = computed(() => {
  if (props.isAnnotationMode && props.projectName && props.imageName) {
    return `${props.projectName} / ${props.imageName}`
  }
  return props.projectName || ''
})

function handleUploadClick() {
  fileInputRef.value?.click()
}

function handleFileSelect(event) {
  const files = Array.from(event.target.files || [])
  emit('upload-images', files)
  event.target.value = ''
}

function handleDeleteProject() {
  if (!props.projectName) return

  if (
    confirm(`Вы уверены, что хотите удалить проект "${props.projectName}" со всеми изображениями?`)
  ) {
    emit('delete-project')
  }
}

function handleBack() {
  emit('back')
}
</script>

<template>
  <div
    v-if="projectName"
    class="border-b border-gray-300 px-4 py-4 flex items-center justify-between gap-4"
  >
    <div class="flex items-center gap-6 min-w-0 flex-1">
      <!-- Кнопка "Назад" -->
      <button
        @click="handleBack"
        class="flex items-center gap-1 px-2 py-1 bg-white border border-gray-400 text-nowrap text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition flex-shrink-0"
        title="Вернуться в список"
      >
        <ArrowBackIcon class="size-5 fill-current" />
        Назад
      </button>

      <!-- Название проекта и изображения -->
      <h1 class="flex items-center gap-2 text-xl text-blue-500 min-w-0">
        <FolderOpenIcon class="size-6 fill-current" />
        <span class="truncate">{{ displayText }}</span>
      </h1>
    </div>

    <div v-if="!isAnnotationMode" class="flex gap-4 flex-shrink-0">
      <!-- Загрузка изображения -->
      <div>
        <button
          @click="handleUploadClick"
          :disabled="isUploading"
          class="flex items-center gap-2 px-3 py-1 bg-green-500 text-nowrap text-white rounded-md hover:bg-green-600 disabled:bg-gray-400 transition"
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

      <button
        @click="handleDeleteProject"
        class="flex items-center gap-2 px-3 py-1 bg-red-600 text-nowrap text-white rounded-md hover:bg-red-700 transition"
      >
        <FolderDeleteIcon class="size-5 fill-current" />
        Удалить проект
      </button>
    </div>
  </div>
</template>

<style scoped></style>
