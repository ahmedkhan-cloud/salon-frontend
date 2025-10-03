<script setup>
import AdminNavbar from "../components/AdminNavbar.vue";
import "vue-good-table-next/dist/vue-good-table-next.css";
import { VueGoodTable } from "vue-good-table-next";
import { onMounted, ref } from "vue";
import axios from "axios";
import EditRow from "../components/EditRow.vue";
import DeleteRow from "../components/DeleteRow.vue";

const columns = ref([
  {
    label: "First Name",
    field: `bookedBy.firstName`,
    sortable: false,
    filterOptions: {
      enabled: true,
    },
  },
  {
    label: "Last Name",
    field: `bookedBy.lastName`,
    sortable: false,
    filterOptions: {
      enabled: true,
    },
  },
  {
    label: "Email",
    field: "bookedBy.emailAddress",
    sortable: false,
    filterOptions: {
      enabled: true,
    },
  },
  {
    label: "Phone Number",
    field: "bookedBy.phoneNumber",
    sortable: false,
    filterOptions: {
      enabled: true,
    },
  },
  {
    label: "Gender",
    field: "bookedBy.gender",
    sortable: false,
    filterOptions: {
      enabled: true,
      filterDropdownItems: ["Male", "Female"],
    },
  },
  {
    label: "Date",
    field: "date",
    sortable: false,
    filterOptions: {
      enabled: true,
    },
  },
  {
    label: "Time",
    field: "startTime",
    sortable: false,
    filterOptions: {
      enabled: true,
      filterDropdownItems: [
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
      ],
    },
  },
  {
    label: "Service",
    field: "serviceRequired",
    sortable: false,
    filterOptions: {
      enabled: true,
      filterDropdownItems: ["Hair Cut", "Beard Cut", "Facial", "Massage"],
    },
  },
  {
    label: "Booked On",
    field: "createdAt",
    sortable: false,
    filterOptions: {
      enabled: true,
      trigger: "enter",
    },
  },
]);
const rows = ref([]);
const selectedRow = ref("");
const editDetails = ref(false);
const deleteDetails = ref(false);

const slotsByUser = async () => {
  const response = await axios.get(
    "https://salon-backend-v7of.onrender.com/api/slots/all-slots",
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
  rows.value = response.data.slots;
};
onMounted(() => {
  slotsByUser();
});

const onRowClick = (params) => {
  selectedRow.value = params.row;
};

const formatedDate = (date) => {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();

  return `${year}-${month}-${day}`;
};

const closeModal = () => {
  slotsByUser();
  editDetails.value = false;
  deleteDetails.value = false;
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
      <vue-good-table
        class="rounded-[13px] min-w-[1250px]"
        :columns="columns"
        :rows="rows"
        max-height="500px"
        :pagination-options="{
          enabled: true,
          mode: 'records',
          perPage: 7,
        }"
        @row-Click="onRowClick"
      >
        <template #table-row="props">
          <span
            v-if="
              props.row === selectedRow && props.column.field !== 'createdAt'
            "
          >
            <span class="text-[blue]">
              {{ props.formattedRow[props.column.field] }}
            </span>
          </span>
          <span
            v-else-if="
              props.column.field == 'createdAt' && props.row === selectedRow
            "
          >
            <span class="text-[blue]">{{
              formatedDate(props.row.createdAt)
            }}</span>
          </span>
          <span
            v-else-if="
              props.column.field == 'createdAt' && props.row !== selectedRow
            "
          >
            <span>{{ formatedDate(props.row.createdAt) }}</span>
          </span>
        </template>
      </vue-good-table>
    </section>
    <aside
      class="flex max-xl:flex-row max-xl:flex-wrap gap-[40px] max-[800px]:gap-[20px]"
    >
      <div
        v-if="selectedRow !== ''"
        class="max-sm:w-[70px] max-sm:flex max-sm:h-[70px] max-sm:items-center max-sm:justify-center w-[210px] max-md:px-[12px] max-md:py-[8px] max-[800px]:w-[30%] font-semibold border-[2px] px-[30px] py-[20px] flex flex-col items-center gap-[12px] rounded-[13px] bg-blue-200 border-blue-300 cursor-pointer hover:bg-blue-400 transition-all"
        @click="editDetails = true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="40px"
          viewBox="0 -960 960 960"
          width="40px"
          fill="#000000"
        >
          <path
            d="M186.67-120q-27 0-46.84-19.83Q120-159.67 120-186.67v-586.66q0-27 19.83-46.84Q159.67-840 186.67-840h389L509-773.33H186.67v586.66h586.66v-324.66L840-578v391.33q0 27-19.83 46.84Q800.33-120 773.33-120H186.67ZM480-480ZM360-360v-170l377-377q10-10 22.33-14.67 12.34-4.66 24.67-4.66 12.67 0 25.04 5 12.38 5 22.63 15l74 75q9.4 9.97 14.53 22.02 5.13 12.05 5.13 24.51 0 12.47-4.83 24.97-4.83 12.5-14.83 22.5L530-360H360Zm499-424.67-74.67-74.66L859-784.67Zm-432.33 358H502l246-246L710-710l-38.33-37.33-245 244.33v76.33ZM710-710l-38.33-37.33L710-710l38 37.33L710-710Z"
          />
        </svg>
        <p class="max-sm:hidden">Edit Slot Details</p>
      </div>
      <button
        @click="deleteDetails = true"
        v-if="selectedRow !== ''"
        class="cursor-pointer max-sm:w-[70px] max-sm:h-[70px] max-sm:flex items-center justify-center max-md:px-[12px] max-md:py-[8px] w-[210px] max-[800px]:w-[30%] text-[20px] font-semibold border-[red] border-[2px] hover:bg-[red] hover:text-[white] transition-all py-[12px] text-[red] rounded-[13px]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="40px"
          class="hidden max-sm:block"
          viewBox="0 -960 960 960"
          width="40px"
          fill="red"
        >
          <path
            d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"
          />
        </svg>
        <p class="max-sm:hidden">Delete Slot</p>
      </button>
    </aside>
  </main>
  <EditRow @close-modal="closeModal" v-if="editDetails" :data="selectedRow" />
  <DeleteRow
    @close-modal="closeModal"
    v-if="deleteDetails"
    :id="selectedRow._id"
  />
</template>

<style scoped></style>
