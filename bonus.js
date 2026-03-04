/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = function (init) {
  if (init < -1000 || init > 1000) return;
  let newInit = init;
  return (obj = {
    increment: () => {
      return ++newInit;
    },
    decrement: () => {
      return --newInit;
    },
    reset: () => {
      newInit = init;
      return newInit;
    },
  });
};

/**
 * const counter = createCounter(5)
 * counter.increment(); // 6
 * counter.reset(); // 5
 * counter.decrement(); // 4
 */
