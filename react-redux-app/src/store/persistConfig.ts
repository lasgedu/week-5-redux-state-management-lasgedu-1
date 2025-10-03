import { PersistConfig } from "redux-persist";
import { CounterState } from "./reducers/counterReducer";

export const persistConfig: PersistConfig<CounterState> = {
  key: "root",
  storage: localStorage,
};