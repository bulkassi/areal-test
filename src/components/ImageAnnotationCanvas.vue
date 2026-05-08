<script setup>
import { computed, reactive, ref } from 'vue'

const props = defineProps({
  image: { type: Object, required: true },
  annotations: { type: Array, default: () => [] },
  activeAnnotationId: { type: String, default: null },
})

const emit = defineEmits(['draw-complete', 'hover-annotation', 'leave-annotation'])

const imgRef = ref(null)
const zoom = ref(1)
const isCreationMode = ref(false)
const drawState = reactive({ active: false, start: { x: 0, y: 0 }, rect: null })
const naturalSize = reactive({ width: 0, height: 0 })

const MIN_ZOOM = 0.5
const MAX_ZOOM = 3
const ZOOM_STEP = 0.25
const MIN_DRAW_SIZE = 4

const wrapperStyle = computed(() => ({
  transform: `scale(${zoom.value})`,
  transformOrigin: 'top left',
}))

const tempStyle = computed(() =>
  drawState.rect
    ? {
        left: `${drawState.rect.x}px`,
        top: `${drawState.rect.y}px`,
        width: `${drawState.rect.w}px`,
        height: `${drawState.rect.h}px`,
      }
    : {},
)

const activeAnnotation = computed(() =>
  props.activeAnnotationId
    ? props.annotations.find((a) => a.id === props.activeAnnotationId)
    : null,
)

const tooltipStyle = computed(() => {
  if (!activeAnnotation.value?.x || !imgRef.value) return { display: 'none' }
  return {
    left: `${activeAnnotation.value.x * imgRef.value.clientWidth + 8}px`,
    top: `${activeAnnotation.value.y * imgRef.value.clientHeight + 8}px`,
  }
})

const getImageDimensions = () => {
  const w = imgRef.value?.clientWidth || 0
  const h = imgRef.value?.clientHeight || 0
  return w > 0 && h > 0 ? { w, h } : null
}

const getPointerPosition = (event) => {
  const rect = imgRef.value?.getBoundingClientRect()
  const dims = getImageDimensions()
  if (!rect || !dims) return null

  const x = (event.clientX - rect.left) / zoom.value
  const y = (event.clientY - rect.top) / zoom.value
  return {
    x: Math.max(0, Math.min(dims.w, x)),
    y: Math.max(0, Math.min(dims.h, y)),
  }
}

const buildRect = (start, current) => ({
  x: Math.min(start.x, current.x),
  y: Math.min(start.y, current.y),
  w: Math.abs(current.x - start.x),
  h: Math.abs(current.y - start.y),
})

const normalizeRect = (rect, dims) => ({
  x: rect.x / dims.w,
  y: rect.y / dims.h,
  width: rect.w / dims.w,
  height: rect.h / dims.h,
})

const annotationInfo = (annotation) => ({
  x: Math.round(annotation.x * naturalSize.width),
  y: Math.round(annotation.y * naturalSize.height),
  w: Math.round(annotation.width * naturalSize.width),
  h: Math.round(annotation.height * naturalSize.height),
})

const setZoom = (delta) => {
  zoom.value = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number((zoom.value + delta).toFixed(2))))
}

const startDraw = (event) => {
  if (event.button !== 0) return
  if (!isCreationMode.value) return
  const point = getPointerPosition(event)
  if (!point) return
  drawState.active = true
  drawState.start = point
  drawState.rect = buildRect(point, point)
}

const continueDraw = (event) => {
  if (!drawState.active) return
  const point = getPointerPosition(event)
  if (point) drawState.rect = buildRect(drawState.start, point)
}

const endDraw = () => {
  if (!drawState.active) return
  drawState.active = false

  if (!drawState.rect || (drawState.rect.w < MIN_DRAW_SIZE && drawState.rect.h < MIN_DRAW_SIZE)) {
    drawState.rect = null
    return
  }

  const dims = getImageDimensions()
  if (!dims) {
    drawState.rect = null
    return
  }

  emit('draw-complete', normalizeRect(drawState.rect, dims))
  drawState.rect = null
  isCreationMode.value = false
}
</script>

<template>
  <div class="flex h-full min-h-0 flex-col gap-3">
    <div class="flex flex-col gap-2">
      <div class="flex gap-2">
        <button
          @click="() => setZoom(-ZOOM_STEP)"
          class="px-3 py-1 rounded-sm text-gray-500 hover:text-red-700 bg-white hover:bg-red-200 border border-gray-400 transition"
          title="Уменьшить"
        >
          -
        </button>
        <button
          @click="() => setZoom(1 - zoom)"
          class="px-3 py-1 rounded-sm text-gray-500 bg-white hover:bg-gray-200 border border-gray-400 transition"
          title="Сбросить до 100%"
        >
          {{ Math.round(zoom * 100) }}%
        </button>
        <button
          @click="() => setZoom(ZOOM_STEP)"
          class="px-3 py-1 rounded-sm text-gray-500 hover:text-green-700 bg-white hover:bg-green-200 border border-gray-400 transition"
          title="Увеличить"
        >
          +
        </button>
        <button
          @click="isCreationMode = !isCreationMode"
          :class="[
            'px-3 py-1 rounded-sm border border-gray-400 transition',
            isCreationMode
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'text-gray-500 bg-white hover:bg-gray-200',
          ]"
          title="Режим создания аннотации"
        >
          Создать аннотацию
        </button>
      </div>
      <p v-if="isCreationMode" class="text-gray-500 text-sm">
        Зажмите ЛКМ на холсте, потяните для создания прямоугольника и отпустите
      </p>
    </div>

    <!-- Контейнер холста -->
    <div class="flex-1 min-h-0 overflow-hidden">
      <div
        class="relative w-fit max-w-full max-h-full bg-white border border-gray-400 overflow-auto bg-gray-100"
      >
        <div
          class="relative inline-block w-fit h-fit"
          :style="wrapperStyle"
          @mousedown.prevent="startDraw"
          @mousemove.prevent="continueDraw"
          @mouseup.prevent="endDraw"
          @mouseleave="endDraw"
        >
          <img
            ref="imgRef"
            :src="image.url"
            :alt="image.name"
            class="block max-w-full h-auto select-none"
            draggable="false"
            @load="
              () => {
                naturalSize.width = imgRef.naturalWidth
                naturalSize.height = imgRef.naturalHeight
              }
            "
          />

          <!-- Аннотации -->
          <div class="absolute inset-0 pointer-events-none">
            <div
              v-for="annotation in annotations"
              :key="annotation.id"
              class="absolute border-2 pointer-events-auto transition-colors"
              :class="
                annotation.id === activeAnnotationId
                  ? 'border-amber-500 bg-amber-400/20'
                  : 'border-red-500 bg-red-500/10'
              "
              :style="{
                left: `${annotation.x * 100}%`,
                top: `${annotation.y * 100}%`,
                width: `${annotation.width * 100}%`,
                height: `${annotation.height * 100}%`,
              }"
              @mouseenter="!isCreationMode && emit('hover-annotation', annotation.id)"
              @mouseleave="!isCreationMode && emit('leave-annotation')"
            ></div>

            <!-- Рамка для рисования -->
            <div
              v-if="drawState.active && drawState.rect"
              class="absolute border-2 border-blue-500 bg-blue-500/10"
              :style="tempStyle"
            ></div>

            <!-- Подсказка при наведении на аннотацию -->
            <div
              v-if="activeAnnotation"
              class="absolute bg-white border p-2 text-sm rounded shadow-sm pointer-events-none"
              :style="tooltipStyle"
            >
              <div class="font-semibold">{{ activeAnnotation.class || 'Без класса' }}</div>
              <div>
                x: {{ annotationInfo(activeAnnotation).x }}, y:
                {{ annotationInfo(activeAnnotation).y }}
              </div>
              <div>
                w: {{ annotationInfo(activeAnnotation).w }}, h:
                {{ annotationInfo(activeAnnotation).h }}
              </div>
            </div>
          </div>

          <div class="absolute inset-0 pointer-events-none cursor-crosshair"></div>
        </div>
      </div>
    </div>
  </div>
</template>
