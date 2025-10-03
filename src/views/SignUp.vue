<script setup>
import { ref } from "vue";
import * as yup from "yup";
import { useField, useForm } from "vee-validate";
import { useStore } from "vuex";
import { useRouter } from "vue-router";

const activeStep = ref("step-1");
const store = useStore();
const router = useRouter();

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
  password: yup.string().required("required*"),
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
const { value: password } = useField("password");
const error = ref("");
const visible = ref("password");

const onSubmit = handleSubmit(async (values) => {
  try {
    const status = await store.dispatch("user/createUser", values);
    if (status === 201) {
      router.push("/login");
    }
  } catch (err) {
    error.value = err.response.data.message;
  }
});
</script>

<template>
  <main
    class="flex min-h-[100vh] max-sm:px-[20px] bg-blue-100 justify-center py-[40px] items-center"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      height="400px"
      viewBox="0 -960 960 960"
      class="absolute max-sm:hidden top-[180px] rotate-[-130deg] left-[50px]"
      width="400px"
      fill="white"
    >
      <path
        d="M782-114 481-415 364-298q11 17 13.5 33t2.5 35q0 64-43 107T230-80q-64 0-107-43T80-230q0-64 43-107t107-43q18 0 35.5 5t36.5 15l116-116-118-118q-17 8-34.5 11t-35.5 3q-64 0-107-43T80-730q0-64 43-107t107-43q64 0 107 43t43 107q0 19-2.5 36T367-662l514 514v34h-99ZM599-527l-66-66 249-249h99v33L599-527ZM230-640q38 0 64-26t26-64q0-38-26-64t-64-26q-38 0-64 26t-26 64q0 38 26 64t64 26Zm253 183q8 0 13.5-5.5T502-476q0-8-5.5-13.5T483-495q-8 0-13.5 5.5T464-476q0 8 5.5 13.5T483-457ZM230-140q38 0 64-26t26-64q0-38-26-64t-64-26q-38 0-64 26t-26 64q0 38 26 64t64 26Z"
      />
    </svg>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      height="300px"
      viewBox="0 -960 960 960"
      class="absolute max-sm:hidden top-[50px] right-[150px]"
      width="300px"
      fill="white"
    >
      <path
        d="M660-40q-8.5 0-14.25-5.75T640-60q0-8.5 5.75-14.25T660-80h140v-60H660q-8.5 0-14.25-5.75T640-160q0-8.5 5.75-14.25T660-180h140v-60H660q-8.5 0-14.25-5.75T640-260q0-8.5 5.75-14.25T660-280h140v-60H660q-8.5 0-14.25-5.75T640-360q0-8.5 5.75-14.25T660-380h140v-60H660q-8.5 0-14.25-5.75T640-460q0-8.5 5.75-14.25T660-480h140v-60H660q-8.5 0-14.25-5.75T640-560q0-8.5 5.75-14.25T660-580h160q24.75 0 42.38 17.62Q880-544.75 880-520v420q0 24.75-17.62 42.37Q844.75-40 820-40H660ZM319.82-340Q394-340 447-410.87t53-169Q500-678 447.18-749q-52.83-71-127-71Q246-820 193-749.13t-53 169Q140-482 192.82-411q52.83 71 127 71ZM320-40q-39 0-63.5-29T237-136l17-155q-76-27-125-106.5T80-580q0-125 70-212.5T320-880q100 0 170 87.5T560-580q0 103-49.5 182.5T385-291l18 155q5 38-19.5 67T320-40Z"
      />
    </svg>
    <form
      action=""
      @submit.prevent="onSubmit"
      class="flex relative bg-white px-[20px] py-[30px] shadow-[0px_0px_10px_#00000066] rounded-[13px] flex-col w-[400px] h-[460px] z-[5]"
    >
      <h1 class="text-[24px] font-semibold text-center mb-[32px]">SignUp</h1>
      <div v-if="activeStep === 'step-1'" class="flex gap-[24px] flex-col">
        <div class="relative">
          <span
            class="text-[10px] absolute top-[-7px] bg-white px-[4px] left-[8px] italic"
            >First Name</span
          >
          <input
            placeholder="Enter your first name"
            class="border-[1px] w-full px-[12px] py-[7px] rounded-[5px] placeholder:italic focus:outline-black"
            type="text"
            v-model="firstName"
          />
          <span
            class="text-[12px] italic text-[red] absolute top-[-9px] bg-white px-[4px] right-[8px]"
          >
            {{ errors.firstName }}</span
          >
        </div>
        <div class="relative">
          <span
            class="text-[10px] absolute top-[-7px] bg-white px-[4px] left-[8px] italic"
            >Last Name</span
          >
          <input
            placeholder="Enter your last name"
            class="border-[1px] w-full px-[12px] py-[7px] rounded-[5px] placeholder:italic focus:outline-black"
            v-model="lastName"
            type="text"
          />
          <span
            class="text-[12px] italic text-[red] absolute top-[-9px] bg-white px-[4px] right-[8px]"
          >
            {{ errors.lastName }}</span
          >
        </div>
        <div class="relative">
          <span
            class="text-[10px] absolute top-[-7px] bg-white px-[4px] left-[8px] italic"
            >Date of Birth</span
          >
          <input
            type="date"
            class="border-[1px] placeholder:italic focus:outline-black w-full px-[12px] py-[7px] rounded-[5px] placeholder:italic focus:outline-black"
            v-model="dateOfBirth"
            name=""
            id=""
          />
          <span
            class="text-[12px] italic text-[red] absolute top-[-9px] bg-white px-[4px] right-[8px]"
          >
            {{ errors.dateOfBirth }}</span
          >
        </div>
        <div class="relative">
          <span
            class="text-[10px] absolute top-[-7px] bg-white px-[4px] left-[8px] italic"
            >Gender</span
          >
          <select
            name=""
            class="border-[1px] placeholder:italic focus:outline-black w-full px-[12px] py-[7px] rounded-[5px] placeholder:italic focus:outline-black"
            v-model="gender"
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
      </div>
      <div v-else class="flex gap-[24px] flex-col">
        <div class="relative">
          <span
            class="text-[10px] absolute top-[-7px] bg-white px-[4px] left-[8px] italic"
            >Phone Number</span
          >
          <input
            v-model="phoneNumber"
            placeholder="Enter your phone number"
            min="11111111"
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
        <div class="relative">
          <span
            class="text-[10px] absolute top-[-7px] bg-white px-[4px] left-[8px] italic"
            >Email</span
          >
          <input
            type="email"
            v-model="emailAddress"
            class="border-[1px] w-full px-[12px] py-[7px] rounded-[5px] placeholder:italic focus:outline-black"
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
        <div class="relative">
          <span
            class="text-[10px] absolute top-[-7px] bg-white px-[4px] left-[8px] italic"
            >Password</span
          >
          <input
            :type="visible"
            placeholder="Enter password"
            v-model="password"
            class="border-[1px] w-full placeholder:italic focus:outline-black px-[12px] py-[7px] rounded-[5px]"
            name=""
            id=""
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            v-if="visible === 'text'"
            @click="visible = 'password'"
            viewBox="0 -960 960 960"
            class="absolute top-[9px] cursor-pointer right-[10px] opacity-60"
            width="24px"
            fill="black"
          >
            <path
              d="m644-428-58-58q9-47-27-88t-93-32l-58-58q17-8 34.5-12t37.5-4q75 0 127.5 52.5T660-500q0 20-4 37.5T644-428Zm128 126-58-56q38-29 67.5-63.5T832-500q-50-101-143.5-160.5T480-720q-29 0-57 4t-55 12l-62-62q41-17 84-25.5t90-8.5q151 0 269 83.5T920-500q-23 59-60.5 109.5T772-302Zm20 246L624-222q-35 11-70.5 16.5T480-200q-151 0-269-83.5T40-500q21-53 53-98.5t73-81.5L56-792l56-56 736 736-56 56ZM222-624q-29 26-53 57t-41 67q50 101 143.5 160.5T480-280q20 0 39-2.5t39-5.5l-36-38q-11 3-21 4.5t-21 1.5q-75 0-127.5-52.5T300-500q0-11 1.5-21t4.5-21l-84-82Zm319 93Zm-151 75Z"
            />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            v-else
            @click="visible = 'text'"
            class="absolute top-[9px] cursor-pointer right-[10px] opacity-60"
            fill="black"
          >
            <path
              d="M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z"
            />
          </svg>
          <span
            class="text-[12px] italic text-[red] absolute top-[-9px] bg-white px-[4px] right-[8px]"
          >
            {{ errors.password }}
          </span>
        </div>
        <span
          v-if="error != ''"
          class="text-[12px] italic text-[red] absolute bottom-[120px]"
          >{{ error }}.<router-link to="/login" class="underline">
            Click here to visit login page</router-link
          ></span
        >
        <span
          v-if="
            errors.firstName ||
            errors.lastName ||
            errors.dateOfBirth ||
            errors.gender ||
            errors.phoneNumber ||
            errors.emailAddress ||
            errors.password
          "
          class="text-[12px] italic text-[red] absolute bottom-[170px]"
          >Please enter data in all the fields</span
        >
      </div>
      <div
        class="flex absolute left-[calc(50%-15px)] bottom-[92px] justify-center items-center gap-[4px]"
      >
        <div
          @click="activeStep = 'step-1'"
          :class="[
            'bg-black cursor-pointer rounded-[13px] transition-all',
            activeStep === 'step-1' ? 'big' : 'small',
          ]"
        ></div>
        <div
          @click="activeStep = 'step-2'"
          :class="[
            'bg-black cursor-pointer rounded-[13px] transition-all',
            activeStep === 'step-2' ? 'big' : 'small',
          ]"
        ></div>
      </div>
      <button
        v-if="activeStep === 'step-1'"
        @click="activeStep = 'step-2'"
        class="border-[1px] py-[12px] mt-[60px] rounded-[7px] cursor-pointer text-blue-600 border-blue-600 hover:bg-blue-600 hover:text-[white] transition-all"
      >
        Next
      </button>
      <button
        v-else
        type="submit"
        class="border-[1px] py-[12px] mt-[123px] rounded-[7px] cursor-pointer text-green-600 border-green-600 hover:bg-green-600 hover:text-[white] transition-all"
      >
        Submit
      </button>
    </form>
  </main>
</template>

<style scoped>
.big {
  width: 10px;
  height: 10px;
  opacity: 0.8;
}
.small {
  width: 7px;
  height: 7px;
  opacity: 0.3;
}
</style>
