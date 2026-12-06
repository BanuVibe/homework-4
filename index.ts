// Калькулятор заказов мастерской рекламной продукции

// Способ получения заказа: только самовывоз или курьер
type DeliveryMethod = "pickup" | "courier";

// Форма заказа
interface Order {
  name: string; // название товара
  price: number; // цена одной единицы, руб.
  quantity: number; // количество
  delivery: DeliveryMethod; // способ получения
  urgent: boolean; // срочность
}
