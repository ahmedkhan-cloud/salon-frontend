<script setup>
import axios from "axios";
import { onMounted, ref, watch } from "vue";
import AdminNavbar from "../components/AdminNavbar.vue";

const currentSlot = ref(null);
const recentlyBookedSlot = ref([]);
const TodaysSlot = ref([]);
const recentlyEndedSlot = ref([]);
const remainingTime = ref("");
const changed = ref(true);

const getCurrentSlot = async () => {
  const splitDate = new Date()
    .toLocaleDateString()
    .replace("/", "-")
    .replace("/", "-");
  const response = await axios.get(
    `https://salon-backend-v7of.onrender.com/api/slots/current-slot/${splitDate}/${
      new Date().toTimeString().split(":")[0]
    }:${new Date().toTimeString().split(":")[1]}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
  currentSlot.value = response.data.slot;
};
const getRecentlyEndedSlot = async () => {
  const splitDate = new Date()
    .toLocaleDateString()
    .replace("/", "-")
    .replace("/", "-");
  const recentlyEndedResponse = await axios.get(
    `https://salon-backend-v7of.onrender.com/api/slots/recently-ended/${splitDate}/${
      new Date().toTimeString().split(":")[0]
    }:${new Date().toTimeString().split(":")[1]}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
  recentlyEndedSlot.value = recentlyEndedResponse.data.recentlyEnded;

};
const getRecenlyBookedSlots = async () => {
  const recentSlotResponse = await axios.get(
    "https://salon-backend-v7of.onrender.com/api/slots/recently-booked",
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
  recentlyBookedSlot.value = recentSlotResponse.data.slots;
};
const getTodaysSlots = async () => {
  const splitDate = new Date()
    .toLocaleDateString()
    .replace("/", "-")
    .replace("/", "-");
  const todayResponse = await axios.get(
    `https://salon-backend-v7of.onrender.com/api/slots/today/${splitDate}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
  TodaysSlot.value = todayResponse.data.slotOnSelectDate;
};

onMounted(async () => {
  getCurrentSlot();
  getRecentlyEndedSlot();
  getRecenlyBookedSlots();
  getTodaysSlots();
});

watch(changed, () => {
  setTimeout(() => {
    getCurrentSlot();
    getRecentlyEndedSlot();
  }, 1500)
});

setInterval(() => {
  const currenttime = new Date().toLocaleTimeString();
  const minutes =
    currenttime.split(":")[1] >= 30
      ? 59 - currenttime.split(":")[1]
      : 29 - currenttime.split(":")[1];
  const seconds = 59 - currenttime.split(":")[2];
  remainingTime.value = `${minutes} minutes and ${seconds} seconds`;
  if (minutes == "0" && seconds == "0") {
    changed.value = !changed.value;
  }
}, 1000);
</script>

<template>
  <main
    class="bg-blue-100 w-full max-[1400px]:flex-col max-sm:px-[20px] gap-[12px] flex min-h-[100vh] pt-[110px] p-[30px]"
  >
    <AdminNavbar />
    <div
      class="flex gap-[12px] max-lg:flex-col max-[1400px]:w-full w-[calc(100%-350px)]"
    >
      <div class="max-lg:flex max-[800px]:flex-col max-lg:gap-[12px]">
        <div
          class="bg-blue-200 max-lg:w-full w-[400px] h-[250px] rounded-[13px] shadow-[0px_0px_5px_#00000066]"
        >
          <h1
            class="bg-blue-500 text-white text-[32px] max-sm:text-[24px] text-center rounded-t-[13px] py-[10px] font-semibold"
          >
            Ongoing Slot
          </h1>
          <div v-if="currentSlot !== null" class="px-[10px] py-[20px]">
            <h1 class="text-[24px]">
              {{
                currentSlot.bookedBy?.firstName +
                " " +
                currentSlot.bookedBy?.lastName
              }}
            </h1>
            <p>
              {{ currentSlot.bookedBy?.emailAddress }} |
              {{ currentSlot.bookedBy?.phoneNumber }}
            </p>
            <p class="italic">Service: {{ currentSlot.serviceRequired }}</p>
            <p>
              Booked at:
              {{ currentSlot.createdAt?.split("T")[0] }}
            </p>
            <p>Ends In: {{ remainingTime }}</p>
          </div>
          <div v-else class="text-center font-semibold text-[20px] py-[40px]">
            No Ongoing Slot
          </div>
        </div>
        <div
          class="bg-white w-[400px] max-lg:w-full max-lg:min-h-auto max-lg:mt-0 min-h-[calc(100vh-405px)] mt-[12px] rounded-[13px] shadow-[0px_0px_5px_#00000066]"
        >
          <h1
            class="bg-gray-200 text-[32px] max-sm:text-[24px] text-center rounded-t-[13px] py-[10px] font-semibold"
          >
            Recently Ended Slots
          </h1>
          <ul
            class="px-[10px] max-[400px]:px-[0px] flex flex-col overflow-scroll mt-[12px]"
          >
            <li
              v-for="item in recentlyEndedSlot"
              class="flex py-[10px] max-sm:flex-col max-sm:gap-[6px] px-[10px] justify-between border-[#00000033] border-b-[1px]"
            >
              <p>{{ item.bookedBy.firstName }}</p>
              <div class="flex gap-[8px] italic text-sm">
                <p>{{ item.date }},</p>
                <p>{{ item.startTime }}</p>
                <p>{{ " - " + item.serviceRequired }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div
        class="bg-white w-[100%] max-lg:min-h-auto min-h-[calc(100vh-190px)] rounded-[13px] shadow-[0px_0px_5px_#00000066]"
      >
        <h1
          class="bg-gray-200 text-[32px] max-sm:text-[24px] text-center rounded-t-[13px] py-[10px] font-semibold"
        >
          Today's Slots
        </h1>
        <ul
          class="px-[10px] max-[400px]:px-[0px] flex flex-col overflow-scroll mt-[12px]"
        >
          <li
            v-for="item in TodaysSlot"
            class="flex py-[10px] max-sm:flex-col max-sm:gap-[6px] px-[10px] justify-between border-[#00000033] border-b-[1px]"
          >
            <p>
              {{ item.bookedBy.firstName }}{{ " " + item.bookedBy.lastName }} |
              {{ item.bookedBy.emailAddress }}
            </p>
            <div class="flex gap-[8px] italic text-sm">
              <p>{{ item.date }},</p>
              <p>{{ item.startTime }}</p>
              <p>{{ " - " + item.serviceRequired }}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
    <div
      class="bg-white w-[360px] max-[1400px]:w-full max-[1400px]:min-h-auto min-h-[calc(100vh-190px)] rounded-[13px] shadow-[0px_0px_5px_#00000066]"
    >
      <h1
        class="bg-gray-200 text-[32px] max-sm:text-[24px] text-center rounded-t-[13px] py-[10px] font-semibold"
      >
        Recently Booked Slots
      </h1>
      <ul
        class="px-[10px] max-[400px]:px-[0px] flex flex-col overflow-scroll mt-[12px]"
      >
        <li
          v-for="item in recentlyBookedSlot"
          class="flex py-[10px] px-[10px] max-sm:flex-col max-sm:gap-[6px] items-center justify-between border-[#00000033] border-b-[1px]"
        >
          <p>{{ item.bookedBy.firstName }}</p>
          <div class="flex gap-[8px] italic text-sm">
            <p>{{ item.date }},</p>
            <p>{{ item.startTime }}</p>
            <p>{{ " - " + item.serviceRequired }}</p>
          </div>
        </li>
      </ul>
    </div>
  </main>
</template>
