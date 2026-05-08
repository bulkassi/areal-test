<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useProjects } from '@/stores/useProjects'
import ProjectImageList from './ProjectImageList.vue'
import ImageAnnotationView from './ImageAnnotationView.vue'

const props = defineProps({
  projectId: {
    type: String,
    default: null,
  },
  imageId: {
    type: String,
    default: null,
  },
})

const emit = defineEmits(['back', 'annotate'])

const {
  getProject,
  getAnnotations,
  addAnnotation,
  updateAnnotation,
  deleteAnnotation,
  setAnnotations,
} = useProjects()

const annotations = ref([])
const activeAnnotationId = ref(null)

const project = computed(() => (props.projectId ? getProject(props.projectId) : null))
const selectedImage = computed(() => {
  if (!project.value || !props.imageId) return null
  return project.value.images.find((image) => image.id === props.imageId) || null
})
const isAnnotationMode = computed(() => Boolean(selectedImage.value))

function loadAnnotations() {
  if (!project.value || !selectedImage.value) {
    annotations.value = []
    return
  }

  annotations.value = getAnnotations(project.value.id, selectedImage.value.id) || []
}

function handleAnnotate(payload) {
  emit('annotate', payload)
}

function handleDrawComplete(rect) {
  const className = prompt('Класс для аннотации:')
  if (className === null || !project.value || !selectedImage.value) return

  addAnnotation(project.value.id, selectedImage.value.id, {
    ...rect,
    class: className.trim(),
    createdAt: new Date().toISOString(),
  })

  loadAnnotations()
}

function handleEditAnnotation(annotation) {
  if (!project.value || !selectedImage.value) return

  const className = prompt('Новый класс:', annotation.class)
  if (className === null) return

  updateAnnotation(project.value.id, selectedImage.value.id, {
    ...annotation,
    class: className.trim(),
  })

  loadAnnotations()
}

function handleDeleteAnnotation(annotation) {
  if (!project.value || !selectedImage.value) return

  if (!confirm('Удалить аннотацию?')) return

  deleteAnnotation(project.value.id, selectedImage.value.id, annotation.id)
  loadAnnotations()
}

function handleHoverAnnotation(annotationId) {
  activeAnnotationId.value = annotationId
}

function clearHoverAnnotation() {
  activeAnnotationId.value = null
}

watch(
  () => [props.projectId, props.imageId],
  () => {
    activeAnnotationId.value = null
    loadAnnotations()
  },
  { immediate: true },
)

onMounted(() => {
  loadAnnotations()
})
</script>

<template>
  <div class="flex-1 bg-gray-100 overflow-auto">
    <div v-if="!project" class="flex justify-center items-center min-h-full text-gray-400 p-8">
      Выберите проект из списка слева
    </div>

    <div v-else class="h-full flex flex-col p-6">
      <div v-if="!isAnnotationMode" class="flex-1 overflow-auto">
        <div v-if="project.images.length === 0" class="text-center py-12">
          <p class="text-gray-400 text-lg">Нет изображений. Загрузите первое изображение.</p>
        </div>
        <ProjectImageList
          v-else
          :images="project.images"
          :project-id="project.id"
          @annotate="handleAnnotate"
        />
      </div>

      <ImageAnnotationView
        v-else
        :image="selectedImage"
        :annotations="annotations"
        :active-annotation-id="activeAnnotationId"
        @draw-complete="handleDrawComplete"
        @edit-annotation="handleEditAnnotation"
        @delete-annotation="handleDeleteAnnotation"
        @hover-annotation="handleHoverAnnotation"
        @leave-annotation="clearHoverAnnotation"
      />
    </div>
  </div>
</template>
