const wordsPerPage = getWordsPerPageValue();

const wordsPerPageFieldSet = d3.select('#words-per-page');
Object.values(WordsPerPageOptions).forEach((option) => {
	const label = wordsPerPageFieldSet.append('label');
	const radio = label.append('input')
		.attr('type', 'radio')
  		.attr('name', 'words-per-page')
  		.attr('value', option)
  		.property('checked', option === wordsPerPage);
	radio.on('change', () => {
		localStorage.setItem('settings', JSON.stringify({ wpp: radio.node().value }));
	});

	label.append('span')
  		.text(WordsPerPageLabels[option]);

});
