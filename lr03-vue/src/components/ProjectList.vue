<script>
import FilterInput from './FilterInput.vue';
import ProjectCard from './ProjectCard.vue';

export default {
  components: { FilterInput, ProjectCard },
  props: {
    projects: { type: Array, required: true },
    featured: { type: Boolean, default: false },
  },
  data() { return { query: '' }; },
  computed: {
    filteredProjects() {
      const term = this.query.trim().toLocaleLowerCase('ru');
      return this.projects.filter(({ title, category, description }) =>
        `${title} ${category} ${description}`.toLocaleLowerCase('ru').includes(term));
    },
  },
};
</script>

<template>
  <section :class="{ 'page-section': !featured }" aria-labelledby="projects-title">
    <div class="section-head">
      <div>
        <h2 v-if="featured" id="projects-title">Избранные проекты</h2>
        <template v-else>
          <h1 id="projects-title" class="page-title">Проекты</h1>
          <p>Поиск по названию, категории и описанию.</p>
        </template>
      </div>
      <FilterInput v-model="query" />
    </div>
    <p v-if="!projects.length" role="status">Проектов пока нет.</p>
    <p v-else-if="!filteredProjects.length" role="status">По вашему запросу ничего не найдено.</p>
    <div v-else class="project-grid">
      <ProjectCard v-for="project in filteredProjects" :key="project.id" v-bind="project" :heading="featured ? 'h3' : 'h2'" />
    </div>
  </section>
</template>

<style scoped>
#projects-title { margin-bottom: .12rem; }
</style>
