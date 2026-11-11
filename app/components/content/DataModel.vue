<script setup lang="ts">
/**
 * A small entity diagram for a project's "Under the hood" section, used from markdown as
 * `::data-model` with an `entities` list. Hovering or focusing an entity lights up the
 * entities it relates to in either direction, and dims the rest.
 */
interface Entity {
  name: string
  /** A few key fields, written as they'd read in a sentence, not as column names */
  fields?: string[]
  /** Entities this one has many of */
  has?: string[]
  /** Entities this one has at most one of */
  hasOne?: string[]
  /** Entities linked both ways through a pivot table; list the pair on one side only */
  manyToMany?: string[]
}

const relations = [
  { key: 'has', label: 'Has many' },
  { key: 'hasOne', label: 'Has one' },
  { key: 'manyToMany', label: 'Many to many' }
] as const

/** Every entity this one points at, whatever the kind of relationship */
function linksOf(entity: Entity) {
  return [...(entity.has ?? []), ...(entity.hasOne ?? []), ...(entity.manyToMany ?? [])]
}

const props = defineProps<{
  entities: Entity[]
}>()

const active = ref<string | null>(null)

/** Names related to the active entity: what it points at, plus what points at it */
const related = computed(function findRelated() {
  const name = active.value
  if (!name) return new Set<string>()

  const owners = props.entities.filter((entity) => linksOf(entity).includes(name))
  const self = props.entities.find((entity) => entity.name === name)
  const children = self ? linksOf(self) : []
  return new Set([name, ...children, ...owners.map((entity) => entity.name)])
})

function stateOf(name: string) {
  if (!active.value) return 'idle'
  if (name === active.value) return 'active'
  return related.value.has(name) ? 'related' : 'dimmed'
}

function focus(name: string) {
  active.value = name
}

function blur(name: string) {
  if (active.value === name) active.value = null
}
</script>

<template>
  <figure class="my-8">
    <ul class="grid gap-3 sm:grid-cols-2 md:grid-cols-3" aria-label="Data model">
      <li
        v-for="entity in props.entities"
        :key="entity.name"
        tabindex="0"
        :data-state="stateOf(entity.name)"
        class="rounded-lg border border-default bg-elevated/40 p-4 transition duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary data-[state=active]:border-primary data-[state=active]:bg-primary/10 data-[state=dimmed]:opacity-40 data-[state=related]:border-primary/50 motion-reduce:transition-none"
        @mouseenter="focus(entity.name)"
        @mouseleave="blur(entity.name)"
        @focus="focus(entity.name)"
        @blur="blur(entity.name)"
      >
        <p class="flex items-center gap-2 font-mono text-sm font-semibold text-highlighted">
          <UIcon name="i-lucide-table-2" class="size-4 shrink-0 text-primary" />
          {{ entity.name }}
        </p>

        <ul v-if="entity.fields?.length" class="mt-2 space-y-1 text-sm text-muted">
          <li v-for="field in entity.fields" :key="field">{{ field }}</li>
        </ul>

        <template v-for="relation in relations" :key="relation.key">
          <p
            v-if="entity[relation.key]?.length"
            class="mt-3 flex flex-wrap items-center gap-1 text-xs"
          >
            <span class="text-dimmed">{{ relation.label }}</span>
            <UBadge
              v-for="target in entity[relation.key]"
              :key="target"
              :label="target"
              color="neutral"
              variant="outline"
              size="sm"
              class="font-mono"
            />
          </p>
        </template>
      </li>
    </ul>
    <figcaption class="mt-3 text-sm text-dimmed">
      Simplified to the main entities. Hover or tab to an entity to see what it connects to.
    </figcaption>
  </figure>
</template>
