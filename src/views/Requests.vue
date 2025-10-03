<script setup>
import AdminNavbar from "../components/AdminNavbar.vue";
import { onMounted, ref } from "vue";
import axios from "axios";

const selectedRequest = ref("");
const Requests = ref([]);

const requests = async () => {
  const response = await axios.get("https://salon-backend-v7of.onrender.com/api/requests", {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  Requests.value = response.data.requests;
  console.log(response.data.requests)
};
const handleDelete = async () => {
  const response = await axios.delete(`https://salon-backend-v7of.onrender.com/api/requests/${selectedRequest.value}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  alert('Request Deleted')
};
onMounted(() => {
  requests();
});

const formatedDate = (date) => {
const d = date.split('T')[0];
const t = date.split('T')[1].split(':');

return `${d}, ${t[0]}:${t[1]}`
};
</script>

<template>
  <main
    class="bg-blue-100 w-full gap-[12px] max-sm:px-[20px] flex flex-col min-h-[100vh] pt-[110px] p-[30px]"
  >
    <AdminNavbar />
    <section
      class="w-full bg-white h-[515px] max-sm:h-[400px] max-lg:w-full overflow-scroll rounded-[13px] shadow-[0px_0px_10px_#00000066] relative"
    >
      <ul
        class="px-[10px] max-[400px]:px-[0px] flex flex-col overflow-scroll mt-[12px]"
      >
        <li
          v-for="item in Requests"
          :class="[
            'border-[#00000033] cursor-pointer transition-all border-b-[1px] py-[10px] px-[10px]',
          ]"
          @click="selectedRequest = item._id"
        >
          <div class="flex justify-between max-lg:flex-col max-lg:gap-[6px]">
            <p>{{ item.user.firstName }} {{ item.user.lastName }} | {{ item.user.phoneNumber }} | {{ item.user.emailAddress }}</p>
            <p>{{ item.slot?.serviceRequired }} | {{ item.slot?.date }} | {{ item.slot?.startTime }}</p>
            <p>{{ item.request }}</p>
            <p>{{ formatedDate(item.requestAt) }}</p>
          </div>
          <div
            v-if="selectedRequest === item._id"
            class="mt-[12px]"
          >
          <p class="mb-[12px]">{{ item.additionalInfo }}</p>
            <button
            @click="handleDelete"
              class="text-[12px] cursor-pointer transition-all px-[8px] hover:bg-blue-500 hover:border-blue-900 hover:text-white py-[2px] border-[1px] rounded-[25px]"
            >
              Done
            </button>
          </div>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped></style>
