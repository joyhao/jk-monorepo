<script setup lang="ts">
const msg = "hello jk";
</script>

<template>
  <h1 class="text-red-300 underline">hello</h1>

  <h2 class="text-3xl font-bold underline shadow-xl bg-red-400 text-red-300">
    Hello world 111!
  </h2>
  <h1>{{ msg }}</h1>
</template>

<style lang="scss" scoped>
h1 {
  color: var(--vv-text-active-color);
  font-size: var(--vv-text-size);
}
</style>
