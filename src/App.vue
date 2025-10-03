<script setup>
import axios from "axios";
import { onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

onMounted(async () => {
  const response = await axios.get(
    "https://salon-backend-v7of.onrender.com/api/user/check-token",
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
  if (response.data.code === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("auth");
    localStorage.removeItem("role");
    router.push("/login");
  }
});
</script>

<template>
  <router-view></router-view>
</template>

<style scoped></style>
