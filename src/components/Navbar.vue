<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex/dist/vuex.cjs.js";

const store = useStore();
const router = useRouter();
const user = ref();

onMounted(async () => {
  await store.dispatch("user/getUser");
  user.value = await store.getters["user/userInfo"];
});

const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("auth");
  localStorage.removeItem("role");
  router.push("/login");
};
</script>

<template>
  <nav
    class="flex px-[30px] max-sm:px-[20px] z-[9999] relative items-center shadow-[0px_0px_10px_#00000033] w-full h-[104px] bg-white justify-between"
  >
    <router-link to="/">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        height="32px"
        viewBox="0 -960 960 960"
        width="32px"
        fill="black"
      >
        <path
          d="M760-120 480-400l-94 94q8 15 11 32t3 34q0 66-47 113T240-80q-66 0-113-47T80-240q0-66 47-113t113-47q17 0 34 3t32 11l94-94-94-94q-15 8-32 11t-34 3q-66 0-113-47T80-720q0-66 47-113t113-47q66 0 113 47t47 113q0 17-3 34t-11 32l494 494v40H760ZM600-520l-80-80 240-240h120v40L600-520ZM240-640q33 0 56.5-23.5T320-720q0-33-23.5-56.5T240-800q-33 0-56.5 23.5T160-720q0 33 23.5 56.5T240-640Zm240 180q8 0 14-6t6-14q0-8-6-14t-14-6q-8 0-14 6t-6 14q0 8 6 14t14 6ZM240-160q33 0 56.5-23.5T320-240q0-33-23.5-56.5T240-320q-33 0-56.5 23.5T160-240q0 33 23.5 56.5T240-160Z"
        />
      </svg>
    </router-link>
    <div class="flex gap-[32px] max-sm:gap-[12px] items-center">
      <router-link to="/profile">
        <p>
          {{ user?.firstName }}
        </p>
      </router-link>
      <button
        @click="handleLogout"
        class="border-[red] cursor-pointer text-[red] px-[12px] py-[6px] border-[1px] rounded-[4px] hover:bg-[red] hover:text-[white] transition-all"
      >
        Logout
      </button>
    </div>
  </nav>
</template>
