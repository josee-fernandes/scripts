const MAX_ITEMS_PER_PAGE = 4

const sampleItems0 = [
  'item 1',
  'item 2',
  'item 3',
  'item 4',
  'item 5',
  'item 6',
  'item 7',
]

const sampleItems1 = [
  'item 1',
  'item 2',
  'item 3',
  'item 4',
  'item 5',
  'item 6',
]

const sampleItems2 = [
  'item 1',
  'item 2',
  'item 3',
  'item 4',
  'item 5',
  'item 6',
  'item 7',
  'item 8',
]

const createPages = (items) => {
  const pages = []

  const itemsCopy = items.slice()

  const pagesCount = Math.ceil(itemsCopy.length / MAX_ITEMS_PER_PAGE)
  
  while (pages.length < pagesCount) {
    pages.push(itemsCopy.splice(0, MAX_ITEMS_PER_PAGE))
  }

  const lastPage = pages[pages.length - 1]

  if (lastPage.length < MAX_ITEMS_PER_PAGE) {
    const missingCount = MAX_ITEMS_PER_PAGE - lastPage.length

    const previousPage = pages[pages.length - 2]

    const fillingItems = previousPage.slice(previousPage.length - missingCount)

    pages[pages.length - 1] = fillingItems.concat(lastPage)
  }

  return pages
}

const carouselPages0 = createPages(sampleItems0)
const carouselPages1 = createPages(sampleItems1)
const carouselPages2 = createPages(sampleItems2)

console.log(carouselPages0)
console.log(carouselPages1)
console.log(carouselPages2)
