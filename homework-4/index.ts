type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  isUrgent: boolean;
}

function calculateOrder(order: Order) {
  const subTotal = order.price * order.quantity;
  const deliveryCost = order.deliveryMethod === "courier" ? 300 : 0;
  const urgencyCost = order.isUrgent ? 500 : 0;
  const total = subTotal + deliveryCost + urgencyCost;

  return {
    subTotal,
    deliveryCost,
    urgencyCost,
    total,
  };
}

function validateOrder(order: Order): string | null {
  if (order.name.trim() === "") {
    return "название не должно быть пустым";
  }
  if (!Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }
  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }
  return null;
}

function printOrder(order: Order): void {
  const error = validateOrder(order);
  if (error !== null) {
    console.log(`Ошибка в заказе "${order.name}": ${error}`);
    return;
  }
  const calc = calculateOrder(order);
  console.log(
    `${order.name} | подытог: ${calc.subTotal} | доставка: ${calc.deliveryCost} | срочность: ${calc.urgencyCost} | итого: ${calc.total}`,
  );
}

const orders: Order[] = [
  {
    name: "Набор стикеров",
    price: 250,
    quantity: 4,
    deliveryMethod: "pickup",
    isUrgent: false,
  },
  {
    name: "Футболка",
    price: 1200,
    quantity: 2,
    deliveryMethod: "courier",
    isUrgent: true,
  },
  {
    name: "Значок",
    price: 150,
    quantity: 0,
    deliveryMethod: "pickup",
    isUrgent: false,
  },
  {
    name: "Плакат",
    price: -100,
    quantity: 1,
    deliveryMethod: "courier",
    isUrgent: false,
  },
];

orders.forEach((o) => printOrder(o));
