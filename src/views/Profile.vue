<script setup>
import { onMounted, ref } from "vue";
import * as yup from "yup";
import { useField, useForm } from "vee-validate";
import { useStore } from "vuex";
import Navbar from "../components/Navbar.vue";
import "vue-good-table-next/dist/vue-good-table-next.css";
import { VueGoodTable } from "vue-good-table-next";

const store = useStore();

const user = yup.object({
  firstName: yup.string().required("required*"),
  lastName: yup.string().required("required*"),
  dateOfBirth: yup.string().required("required*"),
  gender: yup.string().required("required*"),
  phoneNumber: yup
    .string()
    .required("required*")
    .min(9, "Invalid Phone Number"),
  emailAddress: yup.string().email("Invalid Email").required("required*"),
});

const { handleSubmit, errors } = useForm({
  validationSchema: user,
});

const { value: firstName } = useField("firstName");
const { value: lastName } = useField("lastName");
const { value: dateOfBirth } = useField("dateOfBirth");
const { value: gender } = useField("gender");
const { value: phoneNumber } = useField("phoneNumber");
const { value: emailAddress } = useField("emailAddress");
const editable = ref(false);
const slots = ref([]);
const columns = ref([]);
const rows = ref([]);

const onSubmit = handleSubmit(async (values) => {
  try {
    const status = await store.dispatch("user/updateUser", values);
    editable.value = false;
    console.log(status);
    getUser();
  } catch (err) {
    console.log(err.response?.data.message);
  }
});

const formatedDate = (date) => {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();

  return `${year}-${month}-${day}`;
};

const getUser = async () => {
  await store.dispatch("user/getUser");
  firstName.value = store.getters["user/userInfo"].firstName;
  lastName.value = store.getters["user/userInfo"].lastName;
  dateOfBirth.value = formatedDate(store.getters["user/userInfo"].dateOfBirth);
  gender.value = store.getters["user/userInfo"].gender;
  emailAddress.value = store.getters["user/userInfo"].emailAddress;
  phoneNumber.value = store.getters["user/userInfo"].phoneNumber;
};

const slotsByUser = async () => {
  slots.value = await store.dispatch("slots/getUserSlots");
  const value = Object.keys(slots.value["0"]["slotsBooked"]["0"]);
  rows.value = slots.value[0]["slotsBooked"];
  columns.value = [
    {
      label: "Date",
      field: "date",
      sortable: false,
    },
    {
      label: "Time",
      field: "startTime",
      sortable: false,
    },
    {
      label: "Service",
      field: "serviceRequired",
      sortable: false,
    },
    {
      label: "Booked At",
      field: "createdAt",
      sortable: false,
    },
  ];
};
onMounted(() => {
  getUser();
  slotsByUser();
});
</script>

<template>
  <Navbar />
  <main
    class="flex min-h-[calc(100vh-104px)] max-sm:px-[20px] max-lg:flex-col-reverse max-lg:py-[50px] px-[30px] gap-[72px] bg-blue-100 justify-between items-center"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      height="300px"
      viewBox="0 -960 960 960"
      class="absolute top-[50px] right-[150px]"
      width="300px"
      fill="white"
    >
      <path
        d="M660-40q-8.5 0-14.25-5.75T640-60q0-8.5 5.75-14.25T660-80h140v-60H660q-8.5 0-14.25-5.75T640-160q0-8.5 5.75-14.25T660-180h140v-60H660q-8.5 0-14.25-5.75T640-260q0-8.5 5.75-14.25T660-280h140v-60H660q-8.5 0-14.25-5.75T640-360q0-8.5 5.75-14.25T660-380h140v-60H660q-8.5 0-14.25-5.75T640-460q0-8.5 5.75-14.25T660-480h140v-60H660q-8.5 0-14.25-5.75T640-560q0-8.5 5.75-14.25T660-580h160q24.75 0 42.38 17.62Q880-544.75 880-520v420q0 24.75-17.62 42.37Q844.75-40 820-40H660ZM319.82-340Q394-340 447-410.87t53-169Q500-678 447.18-749q-52.83-71-127-71Q246-820 193-749.13t-53 169Q140-482 192.82-411q52.83 71 127 71ZM320-40q-39 0-63.5-29T237-136l17-155q-76-27-125-106.5T80-580q0-125 70-212.5T320-880q100 0 170 87.5T560-580q0 103-49.5 182.5T385-291l18 155q5 38-19.5 67T320-40Z"
      />
    </svg>
    <section
      class="w-full bg-white h-[500px] max-lg:w-full overflow-hidden rounded-[13px] shadow-[0px_0px_10px_#00000066] relative"
    >
      <vue-good-table
        class="rounded-[13px]"
        :columns="columns"
        :rows="rows"
        max-height="500px"
        compactMode
      >
        <template #table-row="props">
          <span v-if="props.column.field == 'createdAt'">
            <span>{{ formatedDate(props.row.createdAt) }}</span>
          </span>
          <span v-else>
            {{ props.formattedRow[props.column.field] }}
          </span>
        </template>
      </vue-good-table>
    </section>
    <form
      action=""
      @submit.prevent=""
      class="flex relative max-lg:w-full bg-white px-[20px] py-[30px] shadow-[0px_0px_10px_#00000066] rounded-[13px] flex-col w-[450px] h-[500px] z-[5]"
    >
      <img
        src="https://www.vectorstock.com/royalty-free-vector/male-user-icon-vector-8865469"
        alt=""
        srcset=""
      />
      <div class="flex justify-between items-center mb-[32px]">
        <h1 class="text-[24px] font-semibold">User's Profile</h1>
        <button
          v-if="editable === false"
          @click="editable = true"
          class="border-[green] text-[green] border-[1px] text-[12px] px-[6px] py-[2px] rounded-[4px] cursor-pointer hover:text-white hover:bg-[green] transition-all"
        >
          Edit profile
        </button>
        <button
          v-else
          @click="onSubmit"
          class="border-[green] text-[green] border-[1px] text-[12px] px-[6px] py-[2px] rounded-[4px] cursor-pointer hover:text-white hover:bg-[green] transition-all"
        >
          Update profile
        </button>
      </div>
      <div class="flex gap-[24px] flex-col">
        <div class="relative w-full">
          <span
            class="text-[10px] absolute top-[-7px] bg-white px-[4px] left-[8px] italic z-[2]"
            >First Name</span
          >
          <input
            placeholder="Enter your first name"
            class="border-[1px] w-full px-[12px] py-[7px] rounded-[5px] placeholder:italic focus:outline-black"
            type="text"
            :disabled="!editable"
            v-model="firstName"
          />
          <span
            class="text-[12px] italic text-[red] absolute top-[-9px] bg-white px-[4px] right-[8px]"
          >
            {{ errors.firstName }}</span
          >
        </div>
        <div class="relative w-full">
          <span
            class="text-[10px] absolute top-[-7px] bg-white px-[4px] left-[8px] italic z-[2]"
            >Last Name</span
          >
          <input
            placeholder="Enter your last name"
            class="border-[1px] w-full px-[12px] py-[7px] rounded-[5px] placeholder:italic focus:outline-black"
            v-model="lastName"
            :disabled="!editable"
            type="text"
          />
          <span
            class="text-[12px] italic text-[red] absolute top-[-9px] bg-white px-[4px] right-[8px]"
          >
            {{ errors.lastName }}</span
          >
        </div>
        <div class="relative w-full">
          <span
            class="text-[10px] absolute top-[-7px] bg-white px-[4px] left-[8px] italic z-[2]"
            >Date of Birth</span
          >
          <input
            type="date"
            class="border-[1px] placeholder:italic focus:outline-black w-full px-[12px] py-[7px] rounded-[5px] placeholder:italic focus:outline-black"
            v-model="dateOfBirth"
            :disabled="!editable"
            name=""
            id=""
          />
          <span
            class="text-[12px] italic text-[red] absolute top-[-9px] bg-white px-[4px] right-[8px]"
          >
            {{ errors.dateOfBirth }}</span
          >
        </div>
        <div class="relative w-full">
          <span
            class="text-[10px] absolute top-[-7px] bg-white px-[4px] left-[8px] italic z-[2]"
            >Gender</span
          >
          <select
            name=""
            class="border-[1px] placeholder:italic focus:outline-black w-full px-[12px] py-[7px] rounded-[5px] placeholder:italic focus:outline-black"
            v-model="gender"
            :disabled="!editable"
            id=""
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <span
            class="text-[12px] italic text-[red] absolute top-[-9px] bg-white px-[4px] right-[8px]"
          >
            {{ errors.gender }}</span
          >
        </div>
        <div class="relative w-full">
          <span
            class="text-[10px] absolute top-[-7px] bg-white px-[4px] left-[8px] italic z-[2]"
            >Phone Number</span
          >
          <input
            v-model="phoneNumber"
            placeholder="Enter your phone number"
            min="11111111"
            :disabled="!editable"
            minlength="9"
            class="border-[1px] w-full placeholder:italic focus:outline-black pl-[48px] py-[7px] rounded-[5px]"
            type="number"
          />
          <p class="absolute bottom-[8px] left-[10px]">+91</p>
          <span
            class="text-[12px] italic text-[red] absolute top-[-9px] bg-white px-[4px] right-[8px]"
          >
            {{ errors.phoneNumber }}</span
          >
        </div>
        <div class="relative w-full">
          <span
            class="text-[10px] absolute top-[-7px] bg-white px-[4px] left-[8px] italic z-[2]"
            >Email</span
          >
          <input
            type="email"
            v-model="emailAddress"
            class="border-[1px] w-full px-[12px] py-[7px] rounded-[5px] placeholder:italic focus:outline-black"
            :disabled="!editable"
            placeholder="Enter your email"
            name=""
            id=""
          />
          <span
            class="text-[12px] italic text-[red] absolute top-[-9px] bg-white px-[4px] right-[8px]"
          >
            {{ errors.emailAddress }}</span
          >
        </div>
      </div>
    </form>
  </main>
</template>

<style scoped>
input:disabled,
select:disabled {
  opacity: 0.6;
}
</style>
