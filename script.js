const row = document.querySelector('.row');
const leftColumn = document.querySelector('.left-column');
const leftColumnTop = document.querySelector('.left-column-top');
const bookshelf = document.querySelector('.bookshelf');
const iconBookshelf = document.querySelector('.icon-bookshelf');
const bookshelfText = document.querySelector('.bookshelf-text');
const bookshelfTextIcon = document.querySelector('.bookshelf-text-icon');
const iconSSearch = document.querySelector('.icon-s-search');
const searchSText = document.querySelector('.search-s-text');
const libraryText = document.querySelector('.library-text');

const firstIcon = document.querySelector('.first-icon');
const secondIcon = document.querySelector('.second-icon');
const thirdIcon = document.querySelector('.third-icon');
const fourthIcon = document.querySelector('.fourth-icon');
const fifthIcon = document.querySelector('.fifth-icon');

const abTextIcon = document.querySelector('.ab-text-icon');
const crTextIcon = document.querySelector('.cr-text-icon');
const wtrTextIcon = document.querySelector('.wtr-text-icon');
const readTextIcon = document.querySelector('.read-text-icon');
const favoritesTextIcon = document.querySelector('.favorites-text-icon');

const iconBooks = document.querySelector('.icon-books');
const iconBook = document.querySelector('.icon-book');
const iconWtr = document.querySelector('.icon-wtr');
const iconRead = document.querySelector('.icon-read');
const iconFavorite = document.querySelector('.icon-favorite');

const abText = document.querySelector('.ab-text');
const crText = document.querySelector('.cr-text');
const wtrText = document.querySelector('.wtr-text');
const readText = document.querySelector('.read-text');
const favoritesText = document.querySelector('.favorites-text');

const abDigit = document.querySelector('.ab-digit');
const crDigit = document.querySelector('.cr-digit');
const wtrDigit = document.querySelector('.wtr-digit');
const readDigit = document.querySelector('.read-digit');
const favoritesDigit = document.querySelector('.favorites-digit');

const leftColumnBottom = document.querySelector('.left-column-bottom');
const readingGoalText = document.querySelector('.reading-goal-text');
const fiftyTwentyFour = document.querySelector('.fifty-twenty-four');
const fifty = document.querySelector('.fifty');
const twentyTwentySix = document.querySelector('.twenty-twenty-six');
const outerBox = document.querySelector('.outer-box');
const innerBox = document.querySelector('.inner-box');
const sixtyThree = document.querySelector('.sixty-three');

const rightColumn = document.querySelector('.right-column');
const searchBooks = document.querySelector('.search-books');
const topSearch = document.querySelector('.top-search');
const myProfile = document.querySelector('.my-profile');
const nameProfile = document.querySelector('.name-profile');
const iconBSearch = document.querySelector('.icon-b-search');
const searchBText = document.querySelector('.search-b-text');
const filter = document.querySelector('.filter');
const currentText = document.querySelector('.current-text');
const fiveBooksText = document.querySelector('.five-books-text');
const sort = document.querySelector('.sort');
const sortIcon = document.querySelector('.sort-icon');
const sortText = document.querySelector('.sort-text');
const booksContainer = document.querySelector('.books-container');
const noFilms = document.querySelector('.no-films')

row.style.display = 'flex';
row.style.minHeight = '100vh';
row.style.backgroundColor = '#f7f3ee';
row.style.color = '#2f2a25';
row.style.fontFamily = 'Arial, sans-serif';

leftColumn.style.width = '240px';
leftColumn.style.backgroundColor = '#f3eee8';
leftColumn.style.borderRight = '1px solid rgba(0,0,0,0.08)';
leftColumn.style.display = 'flex';
leftColumn.style.flexDirection = 'column';
leftColumn.style.justifyContent = 'space-between';
leftColumn.style.padding = '18px 14px';

leftColumnTop.style.display = 'flex';
leftColumnTop.style.flexDirection = 'column';
leftColumnTop.style.gap = '16px';

bookshelf.style.display = 'flex';
bookshelf.style.alignItems = 'center';
bookshelf.style.gap = '10px';
bookshelf.style.paddingLeft = '4px';
bookshelf.style.marginBottom = '6px';

iconBookshelf.style.width = '34px';
iconBookshelf.style.height = '34px';
iconBookshelf.style.borderRadius = '7px';
iconBookshelf.style.backgroundColor = '#a86a2c';
iconBookshelf.style.position = 'relative';

iconBookshelf.innerHTML = '<div style="position:absolute;left:8px;top:9px;width:18px;height:14px;border:2px solid #fff;border-radius:2px;"></div>';

bookshelfText.style.fontFamily = 'Georgia, serif';
bookshelfText.style.fontSize = '22px';
bookshelfText.style.fontWeight = '700';
bookshelfText.style.color = '#2f2a25';

bookshelfTextIcon.style.display = 'flex';
bookshelfTextIcon.style.alignItems = 'center';
bookshelfTextIcon.style.gap = '10px';
bookshelfTextIcon.style.backgroundColor = '#fff';
bookshelfTextIcon.style.border = '1px solid rgba(0,0,0,0.06)';
bookshelfTextIcon.style.padding = '10px 12px';
bookshelfTextIcon.style.borderRadius = '10px';

iconSSearch.style.width = '18px';
iconSSearch.style.height = '18px';

searchSText.style.fontSize = '14px';
searchSText.style.color = '#8a847c';

libraryText.style.fontSize = '12px';
libraryText.style.fontWeight = '700';
libraryText.style.letterSpacing = '1px';
libraryText.style.color = '#8a847c';
libraryText.style.marginTop = '4px';

firstIcon.style.display = 'flex';
firstIcon.style.alignItems = 'center';
firstIcon.style.justifyContent = 'space-between';
firstIcon.style.padding = '7px 6px';
firstIcon.style.borderRadius = '10px';
firstIcon.style.backgroundColor = 'rgba(168, 106, 44, 0.12)';
firstIcon.style.color = '#a86a2c';

secondIcon.style.display = 'flex';
secondIcon.style.alignItems = 'center';
secondIcon.style.justifyContent = 'space-between';
secondIcon.style.padding = '7px 6px';
secondIcon.style.borderRadius = '10px';

thirdIcon.style.display = 'flex';
thirdIcon.style.alignItems = 'center';
thirdIcon.style.justifyContent = 'space-between';
thirdIcon.style.padding = '7px 6px';
thirdIcon.style.borderRadius = '10px';

fourthIcon.style.display = 'flex';
fourthIcon.style.alignItems = 'center';
fourthIcon.style.justifyContent = 'space-between';
fourthIcon.style.padding = '7px 6px';
fourthIcon.style.borderRadius = '10px';

fifthIcon.style.display = 'flex';
fifthIcon.style.alignItems = 'center';
fifthIcon.style.justifyContent = 'space-between';
fifthIcon.style.padding = '7px 6px';
fifthIcon.style.borderRadius = '10px';

abTextIcon.style.display = 'flex';
abTextIcon.style.alignItems = 'center';
abTextIcon.style.gap = '10px';

crTextIcon.style.display = 'flex';
crTextIcon.style.alignItems = 'center';
crTextIcon.style.gap = '10px';

wtrTextIcon.style.display = 'flex';
wtrTextIcon.style.alignItems = 'center';
wtrTextIcon.style.gap = '10px';

readTextIcon.style.display = 'flex';
readTextIcon.style.alignItems = 'center';
readTextIcon.style.gap = '10px';

favoritesTextIcon.style.display = 'flex';
favoritesTextIcon.style.alignItems = 'center';
favoritesTextIcon.style.gap = '10px';

iconBooks.style.width = '18px';
iconBooks.style.height = '18px';
iconBook.style.width = '18px';
iconBook.style.height = '18px';
iconWtr.style.width = '18px';
iconWtr.style.height = '18px';
iconRead.style.width = '18px';
iconRead.style.height = '18px';
iconFavorite.style.width = '18px';
iconFavorite.style.height = '18px';

abText.style.fontSize = '14px';
crText.style.fontSize = '14px';
wtrText.style.fontSize = '14px';
readText.style.fontSize = '14px';
favoritesText.style.fontSize = '14px';

abDigit.style.fontSize = '14px';
crDigit.style.fontSize = '14px';
wtrDigit.style.fontSize = '14px';
readDigit.style.fontSize = '14px';
favoritesDigit.style.fontSize = '14px';
abDigit.style.color = '#8a847c';
crDigit.style.color = '#8a847c';
wtrDigit.style.color = '#8a847c';
readDigit.style.color = '#8a847c';
favoritesDigit.style.color = '#8a847c';

leftColumnBottom.style.borderTop = '1px solid rgba(0,0,0,0.08)';
leftColumnBottom.style.paddingTop = '18px';
leftColumnBottom.style.display = 'flex';
leftColumnBottom.style.flexDirection = 'column';
leftColumnBottom.style.gap = '10px';

readingGoalText.style.fontSize = '12px';
readingGoalText.style.fontWeight = '700';
readingGoalText.style.letterSpacing = '1px';
readingGoalText.style.color = '#8a847c';

fiftyTwentyFour.style.display = 'flex';
fiftyTwentyFour.style.alignItems = 'center';
fiftyTwentyFour.style.justifyContent = 'space-between';

fifty.style.fontSize = '22px';
fifty.style.fontWeight = '700';
fifty.style.color = '#2f2a25';

twentyTwentySix.style.fontSize = '14px';
twentyTwentySix.style.color = '#8a847c';

outerBox.style.width = '100%';
outerBox.style.height = '6px';
outerBox.style.backgroundColor = '#e4ddd4';
outerBox.style.borderRadius = '999px';
outerBox.style.overflow = 'hidden';

innerBox.style.width = '63%';
innerBox.style.height = '100%';
innerBox.style.backgroundColor = '#a86a2c';
innerBox.style.borderRadius = '999px';

sixtyThree.style.fontSize = '12px';
sixtyThree.style.color = '#8a847c';

rightColumn.style.flex = '1';
rightColumn.style.padding = '16px 28px';
rightColumn.style.backgroundColor = '#fbf8f3';

searchBooks.style.display = 'flex';
searchBooks.style.alignItems = 'center';
searchBooks.style.justifyContent = 'space-between';

topSearch.style.width = '280px';
topSearch.style.backgroundColor = '#fff';
topSearch.style.border = '1px solid rgba(0,0,0,0.08)';
topSearch.style.borderRadius = '12px';
topSearch.style.padding = '10px 14px';
topSearch.style.display = 'flex';
topSearch.style.alignItems = 'center';
topSearch.style.gap = '10px';
topSearch.style.marginLeft = 'auto';

iconBSearch.style.width = '18px';
iconBSearch.style.height = '18px';

searchBText.style.fontSize = '14px';
searchBText.style.color = '#8a847c';

myProfile.style.width = '38px';
myProfile.style.height = '38px';
myProfile.style.borderRadius = '50%';
myProfile.style.backgroundColor = '#a86a2c';
myProfile.style.display = 'flex';
myProfile.style.alignItems = 'center';
myProfile.style.justifyContent = 'center';
myProfile.style.marginLeft = '12px';

nameProfile.style.color = '#fff';
nameProfile.style.fontSize = '14px';
nameProfile.style.fontWeight = '700';

filter.style.marginTop = '30px';
filter.style.display = 'flex';
filter.style.alignItems = 'center';
filter.style.justifyContent = 'space-between';

currentText.style.fontFamily = 'Georgia, serif';
currentText.style.fontSize = '30px';
currentText.style.fontWeight = '700';
currentText.style.color = '#2f2a25';

fiveBooksText.style.fontFamily = 'Arial, sans-serif';
fiveBooksText.style.fontSize = '14px';
fiveBooksText.style.color = '#8a847c';
fiveBooksText.style.fontWeight = '400';
fiveBooksText.style.marginLeft = '8px';

sort.style.display = 'flex';
sort.style.alignItems = 'center';
sort.style.gap = '8px';
sort.style.backgroundColor = '#fff';
sort.style.border = '1px solid rgba(0,0,0,0.08)';
sort.style.borderRadius = '10px';
sort.style.padding = '8px 12px';

sortIcon.style.width = '16px';
sortIcon.style.height = '16px';

sortText.style.fontSize = '14px';
sortText.style.color = '#6f6a64';

booksContainer.style.marginTop = '22px';
booksContainer.style.display = 'grid';
booksContainer.style.gridTemplateColumns = 'repeat(3, minmax(0, 1fr))';
booksContainer.style.gap = '20px';