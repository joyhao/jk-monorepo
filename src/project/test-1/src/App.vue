<script setup lang="ts">
import jnMain from "@jn/main";
import { Http } from "@jn/api";
import _ from "lodash";
const http = Http("https://106.38.99.122:20445");

import { onMounted } from "vue";
onMounted(async () => {
  console.log(_.compact([0, 1, false, 2, "", 3]));

  const result = await http.post(
    "api/v1.0/frame/configuration/queryEncryptionConfig"
  );
  console.log(result);
});
</script>

<template>
  <h1 class="text-blue-300 underline">joykit</h1>

  <jnMain></jnMain>
</template>
