<script>
export default {
  props: { modelValue: { type: String, required: true } },
  emits: ['update:modelValue'],
  computed: {
    query: {
      get() { return this.modelValue; },
      set(value) { this.$emit('update:modelValue', value); },
    },
  },
};
</script>

<template>
  <div class="filter">
    <label for="project-filter">Поиск проектов</label>
    <input id="project-filter" v-model="query" class="filter-input" type="search" placeholder="Например, Signal">
  </div>
</template>

<style scoped>
.filter { display: grid; gap: .3rem; min-width: min(100%, 16rem); }
label { font-weight: 650; }
</style>
