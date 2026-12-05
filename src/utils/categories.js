export const categoryNames = {
  audio: 'Аудио',
  input: 'Клавиатуры и мыши',
  accessories: 'Аксессуары'
};

export function getCategoryName(category) {
  return categoryNames[category] || category;
}
