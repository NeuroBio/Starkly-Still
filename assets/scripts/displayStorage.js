const bookmarks = d3.select('#bookmarks');
const settingsElement = d3.select('#settings');
let addedBookmark = false;
const settings = JSON.parse(localStorage.getItem('settings'), '');

Object.values(BookList).forEach((book) => {
	let bookmark = localStorage.getItem(book.id);
	if (!bookmark) {
		return;
	}
	bookmark = JSON.parse(bookmark);

	const bookTitle = book.title;
	const chapterTitle = book.chapters[bookmark.chapterId - 1].title || bookmark.chapterId;
	const pageId = +bookmark.pageId;
	const wpp = settings?.wpp || DEFAULT_WORDS_PER_PAGE
	const entry = bookmarks.append('li')
		.attr(`class`, 'link-entry')
	entry.append('a')
		.attr('class', 'link-button')
		.attr('href', `./${book.id}.html?${
			QueryParams.CHAPTER}=${bookmark.chapterId}&${
			QueryParams.PAGE}=${pageId}&${
			QueryParams.WORDS_PER_PAGE}=${wpp}`)
		.text(`${bookTitle} at chapter: ${chapterTitle}, page ${pageId}`);
	addedBookmark = true;
});

if (!addedBookmark) {
	clearBookmarks();
}

if (settings) {
	console.log(settings)
	settingsElement.append('li')
		.text(`Words Per Page: ${settings.wpp}`)
		.attr(`class`, 'empty-entry');
} else {
	clearSettings();
}

if (addedBookmark || settings) {
	d3.select('#clear-storage')
		.append('button')
		.text('Clear Storage')
		.on('click', () => clearStorage())
}

function clearStorage () {
	localStorage.clear();
	clearBookmarks();
	clearSettings();
	d3.select('#clear-storage').remove();
}

function clearBookmarks () {
	bookmarks.html('');
	bookmarks.append('li')
		.text('No bookmarks found.')
		.attr(`class`, 'empty-entry');
}

function clearSettings () {
	settingsElement.html('');
	settingsElement.append('li')
		.text('No settings found.')
		.attr(`class`, 'empty-entry');
}