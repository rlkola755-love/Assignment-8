<template>
  <section>
    <h1>Product {{ id }}</h1>
    <p>This page dynamically loads product details based on route ID.</p>
  </section>
</template>

<script>
export default {
  props: ['id']
};
</script>

<style scoped>
section { text-align: center; margin-top: 2rem; }
h1 { color: #355070; }
</style>
