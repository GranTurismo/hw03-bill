//Restaurant - bill
const billRaw = "87";
const friends = 4;
const wallet = 25;

const isNumberOfFriendsEven = friends % 2 === 0;

if (isNumberOfFriendsEven)
    console.log("Number of friends are even: " + friends);
else
    console.log("Number of friends are odd");

console.log('\n');

const bill = Number(billRaw);
const leftover = bill % friends;
const pricePerPerson = (bill - leftover) / friends;

console.log(`Total bill is ${bill}\n`);
console.log(`Number of friends are ${friends}\n`);

console.log(`Wallet - ${wallet}\n`);

console.log("Payment Status:")

if (wallet > pricePerPerson) {
    console.log(`Approved! - Each paid ${pricePerPerson}. Totally paid ${pricePerPerson * friends},
         but someone has to pay additional ${leftover}\n`);
    wallet - pricePerPerson;
}
else
    console.log("Declined");

if (wallet > 20 && isNumberOfFriendsEven)
    console.log("Number of friends are even and they are rich as F***!!!\n");

//Number("ten") prints NaN, cuz "ten" is not Number, it's String
console.log(Number("ten"));