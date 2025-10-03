import axios from "axios";

const getSlotOfThisDate = async (date) => {
  try {
    const response = await axios.get(
      `https://salon-backend-v7of.onrender.com/api/slots/${date}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    return response.data.slotOnSelectDate;
  } catch (err) {
    throw err;
  }
};
const createSlot = async (slotInfo) => {
  try {
    const response = await axios.post(
      `https://salon-backend-v7of.onrender.com/api/slots`,
      slotInfo,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    return response.data.status;
  } catch (err) {
    throw err;
  }
};

const getUserSlots = async () => {
  try {
    const response = await axios.get(
      'https://salon-backend-v7of.onrender.com/api/slots/user',
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    return response.data.userSlots;
  } catch (err) {
    throw err;
  }
};

const slotModule = {
  namespaced: true,
  state: {
    slots: [],
  },
  mutations: {
    UPDATE_STATE(state, slots) {
      state.slots = slots;
    },
  },
  actions: {
    async getSlots({ commit }, date) {
      try {
        const slotsInfo = await getSlotOfThisDate(date);
        return slotsInfo;
      } catch (error) {
        console.error("Error getting slot:", error);
        throw error;
      }
    },
    async createSlots({ commit }, slotInfo) {
      try {
        const status = await createSlot(slotInfo);
        return status;
      } catch (error) {
        console.error("Error creating slot:", error);
        throw error;
      }
    },
    async getUserSlots({ commit }) {
      try {
        const slotsInfo = await getUserSlots();
        return slotsInfo;
      } catch (error) {
        console.error("Error getting slot:", error);
        throw error;
      }
    },
  },
  getters: { slotsInfo: (state) => state.slots },
};

export default slotModule;
