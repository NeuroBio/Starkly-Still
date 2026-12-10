const wordsPerPage = getWordsPerPageValue();
const fontSize = getBaseFontSize();
let settingsToSave = getSettings();

const wordsPerPageFieldSet = d3.select('#words-per-page');
const fontSizeField = d3.select('#font-size');

Object.values(WordsPerPageOptions).forEach((option) => {
	const label = wordsPerPageFieldSet.append('label');
	const radio = label.append('input')
		.attr('type', 'radio')
  		.attr('name', 'words-per-page')
  		.attr('value', option)
  		.property('checked', option === wordsPerPage);
	radio.on('change', () => {
		updateSettings({ wpp: radio.node().value });
	});

	label.append('span')
  		.text(WordsPerPageLabels[option]);

});

fontSizeField.attr('value', fontSize)
	.on('change', () => {
		updateSettings({ fontSize: fontSizeField.node().value });
	});

function updateSettings (update) {
	settingsToSave = { ...settingsToSave, ...update };
	localStorage.setItem('settings', JSON.stringify(settingsToSave));

	// fontSizeField.attr('value', settingsToSave.fontSize);
	console.log('...')
	setFontSize(settingsToSave.fontSize);
}
