importScripts('engine.js?v=sliding-now-1', 'computer.js?v=1.16.3');

self.onmessage = ({ data: { game, level } }) => {
  self.postMessage(FiveComputer.chooseMove(game, level));
};
