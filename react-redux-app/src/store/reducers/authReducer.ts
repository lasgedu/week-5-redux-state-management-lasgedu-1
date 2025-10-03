import { LOGIN, LOGOUT, AuthAction } from "../actions/authActions";

export interface AuthState {
  isAuthenticated: boolean;
  username: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  username: null,
};

export const authReducer = (state = initialState, action: AuthAction): AuthState => {
  switch (action.type) {
    case LOGIN:
      return { isAuthenticated: true, username: action.payload };
    case LOGOUT:
      return { isAuthenticated: false, username: null };
    default:
      return state;
  }
};