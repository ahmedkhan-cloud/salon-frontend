<script setup>
import { onMounted, ref, watch } from "vue";
import { useStore } from "vuex/dist/vuex.cjs.js";
import Navbar from "../components/Navbar.vue";
import axios from "axios";

const store = useStore();
const date = ref("");
const selectedSlot = ref("");
const selectedService = ref("");
const selectedForChanges = ref();
const request = ref("");
const additionalInfo = ref("");
const bookedSlotsOnThisDay = ref([]);
const slots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
];
const services = ["Hair Cut", "Beard Cut", "Facial", "Massage"];

const formatedDate = (date) => {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();

  return `${day}-${month}-${year}`;
};

const handleCreateSlot = async () => {
  const status = await store.dispatch("slots/createSlots", {
    date: formatedDate(date.value),
    startTime: selectedSlot.value,
    serviceRequired: selectedService.value,
  });

  if (status === "success") {
    date.value = null;
    selectedService.value = "";
    selectedSlot.value = "";
    bookedSlotsOnThisDay.value = await store.dispatch(
      "slots/getSlots",
      formatedDate(date.value)
    );
    const value = await store.dispatch("slots/getUserSlots");
    mySlots.value = value[0]["slotsBooked"];
    alert("Your slots is booked successfully");
  } else {
    alert("Error booking slots, please try different slot or try again later");
  }
};

watch(date, async () => {
  bookedSlotsOnThisDay.value = await store.dispatch(
    "slots/getSlots",
    formatedDate(date.value)
  );
  selectedService.value = "";
  selectedSlot.value = "";
});

const mySlots = ref([]);
onMounted(async () => {
  const value = await store.dispatch("slots/getUserSlots");
  mySlots.value = value[0];
});

const handleSubmitRequest = async () => {
  const response = await axios.post(
    "https://salon-backend-v7of.onrender.com/api/requests",
    {
      slot: selectedForChanges.value,
      request: request.value,
      additionalInfo: additionalInfo.value,
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
  console.log(response);
  request.value = "";
  alert("We have received your request. We will get back to you soon.");
};

const upcommingSlotsInOrder = (date, time) => {
  const date2 = new Date().toISOString().split("T")[0];
  const date1 = `${date.split("-")[2]}-${date.split("-")[1]}-${
    date.split("-")[0]
  }`;
  const currentTime = new Date().toLocaleTimeString().split(":");
  return (
    date1 > date2 ||
    (date1 === date2 && time > `${currentTime[0]}:${currentTime[1]}`)
  );
};
</script>

<template>
  <Navbar />
  <main
    class="min-h-[100vh] px-[30px] max-sm:px-[20px] max-lg:flex-col pt-[20px] pb-[30px] flex gap-[402px] max-sm:gap-[20px] max-md:gap-[320px] max-xl:gap-[370px] w-full bg-blue-100"
  >
    <VDatePicker
      :min-date="new Date(new Date().setDate(new Date().getDate() + 1))"
      class="scale-[2.45] left-[182px] max-md:scale-[2] max-sm:scale-[1] max-sm:top-[0px] max-sm:left-[0px] max-md:top-[120px] max-md:left-[130px] top-[175px]"
      v-model="date"
      trim-weeks
    />
    <div
      v-if="date != '' && date > new Date(Date.now())"
      class="flex gap-[12px] z-[5] max-lg:absolute max-md:w-[calc(100%-40px)] left-[50%] max-lg:translate-x-[-50%]"
    >
      <div
        class="bg-white max-lg:shadow-[0px_0px_50px_#00000066] relative h-[587px] max-lg:w-full max-xl:w-[350px] w-[450px] rounded-[20px] border-[1px] border-[#cbd5e1]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="32px"
          viewBox="0 -960 960 960"
          @click="date = ''"
          class="hidden max-lg:block absolute top-[20px] right-[20px] cursor-pointer"
          width="32px"
          fill="black"
        >
          <path
            d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"
          />
        </svg>
        <h1
          class="bg-gray-200 text-[32px] text-center rounded-t-[19px] py-[10px] font-semibold"
        >
          Select Slot
        </h1>
        <p class="text-center mt-[12px] text-[20px] font-semibold">
          {{ formatedDate(date) }}
        </p>
        <div class="flex relative gap-[8px] flex-wrap px-[30px] mt-[22px]">
          <div
            v-for="slot in slots"
            :key="slot"
            @click="selectedSlot = slot"
            :class="[
              'text-[14px] text-center w-[124.1px] max-xl:w-[90px] max-lg:w-[30%] border-[1px] rounded-[7px] py-[6px] border-[green] text-[green] hover:text-white hover:bg-[green] transition-all cursor-pointer',
              selectedSlot === slot ? 'bg-[green] text-white' : '',
              bookedSlotsOnThisDay.some(
                (bookedSlot) => bookedSlot.startTime == slot
              )
                ? 'slotAlreadyBooked'
                : '',
            ]"
          >
            {{ slot }}
          </div>
        </div>
        <div class="flex flex-wrap px-[30px] gap-[8px] mt-[20px]">
          <div
            v-if="selectedSlot != ''"
            v-for="service in services"
            @click="selectedService = service"
            :class="[
              'text-[18px] text-center w-[190px] max-xl:w-[140px] max-lg:w-[46%] border-[1px] rounded-[7px] py-[6px] border-blue-600 text-blue-600 hover:text-white hover:bg-blue-600 transition-all cursor-pointer',
              selectedService === service ? 'bg-blue-600 text-white' : '',
            ]"
          >
            {{ service }}
          </div>
        </div>
        <button
          @click="handleCreateSlot"
          v-if="selectedService !== ''"
          class="border-[1px] absolute left-[30px] bottom-[20px] border-[green] text-[green] mt-[28px] hover:text-white hover:bg-[green] transition-all cursor-pointer rounded-[7px] w-[calc(100%-60px)] h-[45px] rounded"
        >
          Book Slot
        </button>
      </div>
    </div>
    <div
      class="h-[587px] max-lg:static w-[330px] max-lg:w-full rounded-[20px] pb-[20px] overflow-scroll border-[1px] border-[#cbd5e1] absolute right-[30px] bg-white"
    >
      <h1
        class="bg-gray-200 text-[24px] text-center rounded-t-[19px] py-[16px] font-semibold"
      >
        My Upcoming Slot
      </h1>
      <ul
        class="px-[10px] max-[400px]:px-[0px] flex flex-col overflow-scroll mt-[12px]"
      >
        <li v-for="item in mySlots['slotsBooked']">
          <div
            :class="[
              'border-[#00000033] cursor-pointer transition-all overflow-y-hidden border-b-[1px] py-[10px] px-[10px]',
              selectedForChanges === item._id ? ' h-[72.5px]' : ' h-[45px]',
            ]"
            @click="selectedForChanges = item._id"
            v-if="upcommingSlotsInOrder(item?.date, item?.startTime)"
          >
            <div class="flex justify-between">
              <div class="flex w-[150px] gap-[8px] italic text-sm">
                <p>{{ item.date }},</p>
                <p>{{ item.startTime }}</p>
              </div>
              <p>{{ item.serviceRequired }}</p>
            </div>
            <div
              v-if="
                selectedForChanges === item._id &&
                upcommingSlotsInOrder(item?.date, item?.startTime)
              "
              class="flex justify-between mt-[4px]"
            >
              <button
                @click="request = 'Reschedule'"
                class="text-[12px] cursor-pointer transition-all px-[8px] hover:bg-blue-500 hover:border-blue-900 hover:text-white py-[2px] border-[1px] rounded-[25px]"
              >
                Request Reschedule
              </button>
              <button
                @click="request = 'Cancelation'"
                class="text-[12px] cursor-pointer transition-all px-[8px] hover:bg-red-500 hover:border-red-900 hover:text-white py-[2px] border-[1px] rounded-[25px]"
              >
                Request Cancelation
              </button>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </main>
  <section
    v-if="request !== ''"
    class="fixed flex z-[99999] items-center justify-center w-full h-[100vh] top-0 left-0 bg-[#000000A1]"
  >
    <div
      class="w-[600px] max-sm:w-full max-sm:h-full max-sm:rounded-[0px] relative h-[350px] bg-white p-[30px] rounded-[13px]"
    >
      <div class="flex justify-between items-center mb-[20px]">
        <h1 class="text-[20px]"></h1>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="24px"
          viewBox="0 -960 960 960"
          class="cursor-pointer"
          @click="request = ''"
          width="24px"
          fill="#000000"
        >
          <path
            d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"
          />
        </svg>
      </div>
      <h1 class="text-[28px] max-sm:px-0">Request {{ request }}:</h1>
      <textarea
        name=""
        placeholder="Additional Information"
        class="w-full resize-none px-[16px] py-[8px] rounded-[7px] h-[100px] mt-[20px] border-[1px]"
        id=""
        v-model="additionalInfo"
      ></textarea>
      <button
        @click="handleSubmitRequest"
        class="w-[150px] mt-[32px] cursor-pointer transition-all py-[12px] hover:bg-black hover:border-black hover:text-white border-[1px] rounded-[7px]"
      >
        Submit
      </button>
    </div>
  </section>
</template>

<style scoped>
.slotAlreadyBooked {
  border-color: red !important;
  color: white;
  background: red;
  pointer-events: none;
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
