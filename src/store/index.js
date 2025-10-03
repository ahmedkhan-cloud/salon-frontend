import { createStore } from "vuex";
import userModule from "./userModule";
import slotModule from "./slotModule";

export default createStore({
  modules: {
    user: userModule,
    slots: slotModule,
  },
});
