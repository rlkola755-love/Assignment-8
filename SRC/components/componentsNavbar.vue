<template>
  <nav>
    <router-link to="/">Home</router-link> |
    <router-link to="/about">About</router-link> |
    <router-link to="/product/1">Product 1</router-link>
  </nav>
</template>

<style scoped>
nav {
  background: #f3e8e2;
  padding: 1rem;
  text-align: center;
}
a {
  margin: 0 10px;
  text-decoration: none;
  font-weight: bold;
  color: #333;
}
a.router-link-active {
  color: #b56576;
}
</style>
