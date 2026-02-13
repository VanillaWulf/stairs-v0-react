export interface Product {
  id: string
  name: string
  price: number
  description: string
  type: "solid" | "glass"
  image: string
  images: string[]
  characteristics: Record<string, string>
}

export const products: Product[] = [
  {
    id: "1",
    name: "Дверь Классик",
    price: 18500,
    description:
      "Классическая межкомнатная дверь из массива сосны с филёнчатым дизайном. Идеально подходит для классических интерьеров. Покрытие - натуральный шпон ореха.",
    type: "solid",
    image: "/images/door-1.jpg",
    images: ["/images/door-1.jpg", "/images/door-3.jpg"],
    characteristics: {
      Материал: "Массив сосны",
      Покрытие: "Шпон ореха",
      "Высота, мм": "2000",
      "Ширина, мм": "800",
      "Толщина, мм": "40",
      Тип: "Глухая",
    },
  },
  {
    id: "2",
    name: "Дверь Модерн со стеклом",
    price: 24900,
    description:
      "Современная межкомнатная дверь с вставками из матового стекла. Сочетание дерева и стекла создаёт лёгкий, воздушный образ. Отлично пропускает свет.",
    type: "glass",
    image: "/images/door-2.jpg",
    images: ["/images/door-2.jpg", "/images/door-4.jpg"],
    characteristics: {
      Материал: "Массив ясеня",
      Покрытие: "Лак",
      "Высота, мм": "2000",
      "Ширина, мм": "800",
      "Толщина, мм": "40",
      Тип: "Со стеклом",
      Стекло: "Матовое закалённое",
    },
  },
  {
    id: "3",
    name: "Дверь Премиум глухая",
    price: 32000,
    description:
      "Премиальная глухая дверь из массива дуба тёмного оттенка. Богатый внешний вид, идеальна для кабинетов и спален. Усиленная конструкция.",
    type: "solid",
    image: "/images/door-3.jpg",
    images: ["/images/door-3.jpg", "/images/door-1.jpg"],
    characteristics: {
      Материал: "Массив дуба",
      Покрытие: "Морилка + лак",
      "Высота, мм": "2100",
      "Ширина, мм": "900",
      "Толщина, мм": "45",
      Тип: "Глухая",
    },
  },
  {
    id: "4",
    name: "Дверь Скандинавия",
    price: 27500,
    description:
      "Минималистичная дверь в скандинавском стиле с большой стеклянной вставкой. Светлое дерево и чистые линии для современного интерьера.",
    type: "glass",
    image: "/images/door-4.jpg",
    images: ["/images/door-4.jpg", "/images/door-2.jpg"],
    characteristics: {
      Материал: "Массив берёзы",
      Покрытие: "Масло",
      "Высота, мм": "2000",
      "Ширина, мм": "800",
      "Толщина, мм": "40",
      Тип: "Со стеклом",
      Стекло: "Прозрачное закалённое",
    },
  },
  {
    id: "5",
    name: "Дверь Элегант",
    price: 21000,
    description:
      "Элегантная глухая дверь с декоративными фрезерованными элементами. Универсальный дизайн подходит для любых помещений.",
    type: "solid",
    image: "/images/door-1.jpg",
    images: ["/images/door-1.jpg", "/images/door-3.jpg"],
    characteristics: {
      Материал: "Массив сосны",
      Покрытие: "Эмаль",
      "Высота, мм": "2000",
      "Ширина, мм": "700",
      "Толщина, мм": "40",
      Тип: "Глухая",
    },
  },
  {
    id: "6",
    name: "Дверь Витраж",
    price: 35000,
    description:
      "Роскошная дверь с декоративной стеклянной вставкой. Ручная работа, каждая дверь уникальна. Идеальна для гостиных и парадных входов.",
    type: "glass",
    image: "/images/door-2.jpg",
    images: ["/images/door-2.jpg", "/images/door-4.jpg"],
    characteristics: {
      Материал: "Массив дуба",
      Покрытие: "Лак + патина",
      "Высота, мм": "2100",
      "Ширина, мм": "900",
      "Толщина, мм": "45",
      Тип: "Со стеклом",
      Стекло: "Декоративное",
    },
  },
]

export interface FurnitureItem {
  id: string
  title: string
  description: string
  timeline: string
  image: string
}

export const furnitureItems: FurnitureItem[] = [
  {
    id: "kitchen",
    title: "Кухни на заказ",
    description:
      "Кухонные гарнитуры из массива дерева по индивидуальным размерам. Используем качественную фурнитуру и экологичные материалы.",
    timeline: "от 30 рабочих дней",
    image: "/images/furniture-1.jpg",
  },
  {
    id: "wardrobe",
    title: "Шкафы и гардеробные",
    description:
      "Встроенные и отдельностоящие шкафы, гардеробные системы. Максимально эффективное использование пространства.",
    timeline: "от 20 рабочих дней",
    image: "/images/furniture-2.jpg",
  },
  {
    id: "bathroom",
    title: "Мебель для ванной",
    description:
      "Влагостойкая мебель для ванной комнаты из специально обработанного массива. Тумбы, зеркала, полки.",
    timeline: "от 15 рабочих дней",
    image: "/images/furniture-3.jpg",
  },
]

export interface PortfolioItem {
  id: string
  title: string
  description: string
  images: string[]
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    title: "Лестница в частном доме, г. Екатеринбург",
    description:
      "L-образная лестница из массива дуба с белыми подступенниками и коваными ограждениями. Проект включал замер, проектирование и монтаж.",
    images: ["/images/work-1.jpg", "/images/hero.jpg"],
  },
  {
    id: "2",
    title: "Двери для загородного коттеджа",
    description:
      "Комплект из 12 межкомнатных дверей из массива ясеня со стеклянными вставками. Индивидуальный дизайн под интерьер заказчика.",
    images: ["/images/work-2.jpg", "/images/door-1.jpg"],
  },
  {
    id: "3",
    title: "Кухня из массива на заказ",
    description:
      "Кухонный гарнитур из массива берёзы с каменной столешницей. Встроенная техника, мягкое закрывание, LED-подсветка.",
    images: ["/images/furniture-1.jpg", "/images/furniture-2.jpg"],
  },
]
