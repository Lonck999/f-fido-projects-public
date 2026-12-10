// 手機過濾
export const phoneFilter = (phone: string) => {
  const filterPhone = `${phone.substring(0, 4)}-***-${phone.substring(phone.length - 3)}`
  return filterPhone
}

// 名字過濾
export const nameFilter = (name: string) => {
  const replaceName = name.replace(/\s+/g, '')
  let filterName
  switch (replaceName.length) {
    case 2: // 2個字
      filterName = `${replaceName.substring(0, 1)}〇`
      break
    case 3: // 3個字
      filterName = `${replaceName.substring(0, 1)}〇${replaceName.substring(replaceName.length - 1)}`
      break
    default: { // 名字大於等於4個字或是原住名
      // 判斷是否有分隔符
      const separator = replaceName.includes('・') ? '・' : replaceName.includes('·') ? '·' : null
      if (separator) { // 有分隔符代表是原住名
        // 將姓名按分隔符分隔成陣列，對每個部分進行遮蔽處理，然後再用分隔符重新拼接起來
        const arr = replaceName.split(separator)
        const masked = arr.map(s => s[0] + '〇'.repeat(s.length - 1)).join(separator)
        filterName = masked
      } else { // 4字名字
        const masked = '〇'.repeat(replaceName.length - 2)
        filterName = `${replaceName.substring(0, 2)}${masked}`
      }
      break
    }
  }
  return filterName
}

export const idFilter = (id: string) => {
  const filterId = `${id.substring(0, 3)}***${id.substring(id.length - 4)}`
  return filterId
}
