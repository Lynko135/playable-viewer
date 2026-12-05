export interface Playable {
  /** Уникальный идентификатор и позиция сортировки по умолчанию. */
  id: number
  /** Необязательная позиция сортировки. Чем больше число, тем выше карточка. */
  sortOrder?: number
  /** Отображаемое название. */
  name: string
  /** Путь к html-файлу (URL от корня сайта), напр. "/playables/tap-blast.html". */
  html: string
  /** Путь к иконке (URL от корня сайта), напр. "/playables/tap-blast.svg". */
  icon: string
}
