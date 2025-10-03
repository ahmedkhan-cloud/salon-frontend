<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("auth");
  localStorage.removeItem("role");
  router.push("/login");
};
</script>

<template>
  <nav
    class="flex px-[30px] fixed top-0 z-[9999] left-[50%] translate-x-[-50%] flex-end max-sm:px-[20px] items-center shadow-[0px_0px_10px_#00000033] w-full h-[84px] bg-white justify-between"
  >
    <router-link to="/admin" class="font-semibold"> Dashboard </router-link>
    <div class="flex gap-[32px] max-[400px]:gap-[8px] items-center">
      <router-link class="max-sm:text-[12px]" to="/all-slots"> All Slots </router-link>
      <router-link class="max-sm:text-[12px]" to="/requests"> Requests </router-link>
      <button
        @click="handleLogout"
        class="border-[red] max-sm:px-[8px] cursor-pointer text-[red] px-[12px] py-[6px] border-[1px] rounded-[4px] hover:bg-[red] hover:text-[white] transition-all"
      >
        Logout
      </button>
    </div>
  </nav>
</template>
