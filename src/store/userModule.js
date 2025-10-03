import axios from "axios";

const signUp = async (userInfo) => {
  try {
    const response = await axios.post(
      "https://salon-backend-v7of.onrender.com/api/user/signup",
      userInfo
    );

    return response.status;
  } catch (err) {
    throw err;
  }
};
const getUserInfo = async () => {
  try {
    const response = await axios.get("https://salon-backend-v7of.onrender.com/api/user", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    return response.data.userInfo;
  } catch (err) {
    throw err;
  }
};
const loginViaEmail = async (userInfo) => {
  try {
    const response = await axios.post(
      "https://salon-backend-v7of.onrender.com/api/user/login/email",
      userInfo
    );
    localStorage.setItem("token", response.data.token);
    localStorage.setItem("role", response.data.role);
    localStorage.setItem("auth", true);
    return response.data;
  } catch (err) {
    throw err;
  }
};
const loginViaPhoneNumber = async (userInfo) => {
  try {
    const response = await axios.post(
      "https://salon-backend-v7of.onrender.com/api/user/login/phone-number",
      userInfo
    );

    localStorage.setItem("token", response.data.token);
    localStorage.setItem("role", response.data.role);
    localStorage.setItem("auth", true);
    return response.data;
  } catch (err) {
    throw err;
  }
};
const editProfile = async (userInfo) => {
  try {
    const response = await axios.put(
      "https://salon-backend-v7of.onrender.com/api/user",
      userInfo,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    return response.data.userInfo;
  } catch (err) {
    throw err;
  }
};

const userModule = {
  namespaced: true,
  state: {
    user: "",
  },
  mutations: {
    UPDATE_STATE(state, userInfo) {
      state.user = userInfo;
    },
  },
  actions: {
    async createUser({ dispatch }, userInfo) {
      try {
        const statusCode = await signUp(userInfo);
        return statusCode;
      } catch (error) {
        console.error("Error creating user:", error);
        throw error;
      }
    },
    async loginViaEmail({ dispatch }, userInfo) {
      try {
        const data = await loginViaEmail(userInfo);
        await dispatch("getUser", userInfo);
        return data;
      } catch (error) {
        console.error("Error creating user:", error);
        throw error;
      }
    },
    async loginViaPhoneNumber({ dispatch }, userInfo) {
      try {
        const data = await loginViaPhoneNumber(userInfo);
        await dispatch("getUser", userInfo);
        return data;
      } catch (error) {
        console.error("Error creating user:", error);
        throw error;
      }
    },
    async getUser({ commit }) {
      try {
        const userInfo = await getUserInfo();
        await commit("UPDATE_STATE", userInfo);
      } catch (error) {
        console.error("Error getting user:", error);
        throw error;
      }
    },
    async updateUser({ commit }, userInfo) {
      try {
        const user = await editProfile(userInfo);
        await commit("UPDATE_STATE", user);
        return user;
      } catch (error) {
        console.error("Error update user:", error);
        throw error;
      }
    },
  },
  getters: { userInfo: (state) => state.user },
};

export default userModule;
