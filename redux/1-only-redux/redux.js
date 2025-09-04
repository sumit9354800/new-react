const redux = require('redux');

const INITIAL_VALUE = {
  counter: 0,
}

const reducer = (state = INITIAL_VALUE, action) => {
  let newState = state;
  if (action.type === 'INCREMENT') {
    newState = { counter: state.counter + 1 };
  } else if(action.type === 'DICRIMENT'){
    newState = {counter: state.counter - 1}
  } else if(action.type === 'ADDITION'){
    newState = {counter: state.counter + action.payload.number}
  }
  return newState;
}

const store = redux.createStore(reducer);

const subscribe = () => {
  const state = store.getState();
  console.log(state);
}
// console.log(store)

store.subscribe(subscribe);
store.dispatch({ type: 'INCREMENT' }); 
store.dispatch({ type: 'INCREMENT' });
store.dispatch({ type: 'INCREMENT' });
store.dispatch({ type: 'ADDITION', payload:{number: 10} });

// console.log(store);