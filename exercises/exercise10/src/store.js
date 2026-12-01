import { legacy_createStore as createStore } from 'redux';

// 0 - State
const initialState = {
    count: 0
};

// 2 - Reducer
const reducer = (state = initialState, action) => {
    switch (action.type) {
        case 'INCREMENT':
            return { count: state.count + 1 };

        case 'DECREMENT':
            return { count: state.count - 1 };

        case 'RESET':
            return { count: 0 };

        default:
            return state;
    }
};

// 1 - Store
const store = createStore(reducer);

// 5 - Subscribe
store.subscribe(() => {
    console.log(store.getState());
});

export default store;