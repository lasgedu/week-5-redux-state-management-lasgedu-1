import { INCREMENT, DECREMENT, RESET, SET_VALUE, CounterAction } from "../actions/counterActions";

export interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

export const counterReducer = (state = initialState, action: CounterAction): CounterState => {
  switch (action.type) {
    case INCREMENT:
      return { value: state.value + 1 };
    case DECREMENT:
      return { value: state.value - 1 };
    case RESET:
      return { value: 0 };
    case SET_VALUE:
      return { value: action.payload };
    default:
      return state;
  }
};