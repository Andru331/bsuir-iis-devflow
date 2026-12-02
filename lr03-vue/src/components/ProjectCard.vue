<script>
export default {
  props: {
    title: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String, required: true },
    alt: { type: String, required: true },
    heading: { type: String, required: true },
  },
};
</script>

<template>
  <article class="project-card">
    <img class="project-img" :src="imageUrl" :alt="alt" width="520" height="300">
    <div class="project-body">
      <span class="category">{{ category }}</span>
      <component :is="heading">{{ title }}</component>
      <p>{{ description }}</p>
    </div>
  </article>
</template>

<style scoped>
article { min-width: 0; }
</style>
