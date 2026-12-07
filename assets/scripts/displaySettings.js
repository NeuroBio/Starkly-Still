const settings = JSON.parse(localStorage.getItem('settings'), '');
const wordsPerPage = settings?.wpp || DEFAULT_WORDS_PER_PAGE.toString();

const wordsPerPageGroup = d3.selectAll('input[type="radio"][name="words-per-page"]');
wordsPerPageGroup.property('checked', (_, i, nodes) => nodes[i].value === wordsPerPage);
wordsPerPageGroup.on('change', (_, i, nodes) => {
	const selectedValue = nodes[i].value;
	localStorage.setItem('settings', JSON.stringify({ wpp: selectedValue }));
});