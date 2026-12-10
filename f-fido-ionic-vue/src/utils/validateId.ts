const validateId = (pid: string) => {
  if (!pid) return false

  const taiwanRegexp1 = /^[A-Za-z][1-2]{1}\d{8}$/ // 台灣身分證 第一碼須為英文,第二碼須為1或2,後8碼須為數字
  const taiwanRegexp2 = /^[A-Za-z][1-2]{1}\d{9}$/ // 台灣身分證 第一碼須為英文,第二碼須為1或2,後9碼須為數字
  const foreignRegexpNew = /^[A-Za-z]{1}[89]{1}\d{8}$/ // 第一碼須為英文,第二碼須為8 or 9,後8碼須為數字
  const foreignRegexp = /^\d{8}[A-Za-z]{2}$/ // 外國人前8碼數字,後兩碼英文
  const chineseRegexp = /^\d{10}$/ // 大陸人10碼為數字
  const FNSRegexp = /^[A-Za-z]{2}\d{8}$/ // FNS外國人前兩碼英文,後8碼數字

  // 依照字母的編號排列，存入陣列備用。
  const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'X', 'Y', 'W', 'Z', 'I', 'O']

  // 儲存各個乘數
  const multiply = [1, 9, 8, 7, 6, 5, 4, 3, 2, 1, 1]
  const nums = new Array(2)
  let firstChar = null
  let firstNum = null
  let total = 0

  if (pid.search(taiwanRegexp1) === -1) {
    return [
      taiwanRegexp2,
      foreignRegexp,
      foreignRegexpNew,
      chineseRegexp,
      FNSRegexp
    ].some(regexp => regexp.test(pid))
  } else {
    // 取出第一個字元和最後一個數字。
    firstChar = pid.charAt(0).toUpperCase()
    // 找出第一個字母對應的數字，並轉換成兩位數數字。
    for (let i = 0; i < 26; i++) {
      if (firstChar === letters[i]) {
        firstNum = i + 10
        nums[0] = Math.floor(firstNum / 10)
        nums[1] = firstNum - nums[0] * 10
        break
      }
    }
    // 執行加總計算
    for (let i = 1; i < 10; i++) {
      nums.push(parseInt(pid.charAt(i)))
    }
    for (let i = 0; i < multiply.length; i++) {
      total += nums[i] * multiply[i]
    }
    // 驗證
    if (total % 10 === 0) {
      return true
    }
    return false
  }
}

export { validateId }