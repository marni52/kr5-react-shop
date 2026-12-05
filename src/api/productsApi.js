// Пока товары лежат в public/products.json.
// Потом путь можно поменять на /api/products.
const PRODUCTS_URL = '/products.json';

async function requestJson(url, options = {}) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }

  return response.json();
}

export async function getProducts(options = {}) {
  return requestJson(PRODUCTS_URL, options);
}

// Отдельного запроса для одного товара нет, поэтому ищем в общем списке.
export async function getProductById(productId, options = {}) {
  const products = await getProducts(options);
  const numericProductId = Number(productId);

  return products.find((product) => product.id === numericProductId) || null;
}
