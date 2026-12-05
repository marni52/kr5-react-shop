// Имитация отправки заявки. Backend пока нет, поэтому ответ приходит
// через setTimeout. Потом здесь будет fetch('/api/orders', { method: 'POST' }).
const FAKE_DELAY = 800;

export function sendOrder(orderData) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.table(orderData);
      resolve({ orderId: Math.floor(1000 + Math.random() * 9000) });
    }, FAKE_DELAY);
  });
}
