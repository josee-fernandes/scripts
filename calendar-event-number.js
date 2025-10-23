const sample1 = '<b>Reservado por</b>\nJosé Vitor dos Santos Fernandes\njose-vitor-7@hotmail.com\n13991144644'
const sample2 = '<b>Reservado por</b>\nJosé Vitor dos Santos Fernandes\njose-vitor-7@hotmail.com\n13991144644\n<br><b>Procedimento</b>\nMeu procedimento'

const getName = (description) => description.split('\n')[1]
const getNumber = (description) => description.split('\n')[3]

console.log(getName(sample1))
console.log(getNumber(sample2))