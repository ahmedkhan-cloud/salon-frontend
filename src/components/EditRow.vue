<script setup>
import axios from "axios";
import { defineProps, defineEmits, ref, onMounted } from "vue";
import { useStore } from "vuex";

const rowData = defineProps({
  data: Object,
});

const emit = defineEmits(["close-modal"]);

const id = ref(rowData.data._id);
const time = ref(rowData.data.startTime);
const service = ref(rowData.data.serviceRequired);
const date = ref(rowData.data.date);

const formatedDate = (date) => {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();

  return `${day}-${month}-${year}`;
};
const handleSubmit = async () => {
  const data = {
    startTime: time.value,
    date: formatedDate(date.value),
    serviceRequired: service.value,
  };
  const response = await axios.put(
    `https://salon-backend-v7of.onrender.com/api/slots/${id.value}`,
    data,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
  console.log(response);
  setTimeout(() => {
    emit("close-modal");
  }, 500);
};
</script>

<template>
  <section
    class="fixed z-[9999] flex items-center justify-center w-full h-[100vh] top-0 left-0 bg-[#000000A1]"
  >
    <div
      class="w-[500px] max-sm:w-full max-sm:h-full max-sm:rounded-[0px] h-[330px] bg-white p-[30px] rounded-[13px]"
    >
      <div class="flex justify-between items-center mb-[20px]">
        <h1 class="text-[20px]">Edit Slots's Details</h1>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="24px"
          viewBox="0 -960 960 960"
          class="cursor-pointer"
          @click="$emit('close-modal')"
          width="24px"
          fill="#000000"
        >
          <path
            d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"
          />
        </svg>
      </div>
      <form action="" class="flex flex-col gap-[24px]">
        <label for="" class="flex gap-[12px]">
          <p class="w-[150px]">Date</p>
          :
          <input
            type="date"
            v-model="date"
            class="border-b-[1px] w-full placeholder:italic focus:outline-0"
          />
        </label>
        <label for="" class="flex gap-[12px]">
          <p class="w-[150px]">Start Time</p>
          :
          <select
            name="size"
            v-model="time"
            class="border-b-[1px] w-full placeholder:italic focus:outline-0"
            id="size"
          >
            <option value="09:00">09:00</option>
            <option value="09:30">09:30</option>
            <option value="10:00">10:00</option>
            <option value="10:30">10:30</option>
            <option value="11:00">11:00</option>
            <option value="11:30">11:30</option>
            <option value="12:00">12:00</option>
            <option value="12:30">12:30</option>
            <option value="13:00">13:00</option>
            <option value="13:30">13:30</option>
            <option value="14:00">14:00</option>
            <option value="14:30">14:30</option>
            <option value="15:00">15:00</option>
            <option value="15:30">15:30</option>
            <option value="16:00">16:00</option>
            <option value="16:30">16:30</option>
            <option value="17:00">17:00</option>
            <option value="17:30">17:30</option>
          </select>
        </label>
        <label for="" class="flex gap-[12px]">
          <p class="w-[150px]">Service</p>
          :
          <select
            name="category"
            v-model="service"
            class="border-b-[1px] w-full placeholder:italic focus:outline-0"
            id="category"
          >
            <option value="Hair Cut">Hair Cut</option>
            <option value="Beard Cut">Beard Cut</option>
            <option value="Facial">Facial</option>
            <option value="Massage">Massage</option>
          </select>
        </label>
        <button
          @click.prevent="handleSubmit"
          class="mt-[29px] max-sm:absolute max-sm:w-[calc(100%-60px)] max-sm:bottom-[50px] max-sm:bg-green-600 max-sm:text-[white] border-green-600 hover:bg-green-600 hover:text-[white] transition-all py-[12px] text-green-600 border-[2px] cursor-pointer font-semibold rounded-[7px]"
        >
          Update Details
        </button>
      </form>
    </div>
  </section>
</template>
