const initialState = {
  globalLoading: false,
};

export const loadingReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, globalLoading: action.payload };
    default:
      return state;
  }
};
