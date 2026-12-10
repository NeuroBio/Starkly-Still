const settings = JSON.parse(localStorage.getItem('settings'), '');
const root = d3.select('html');

const WordsPerPageOptions = Object.freeze({
	250: '250',
	500: '500',
	1000: '1000',
	ALL: 'All',
});
const WordsPerPageLabels = Object.freeze({
	[WordsPerPageOptions[250]]: '250',
	[WordsPerPageOptions[500]]: '500',
	[WordsPerPageOptions[1000]]: '1000',
	[WordsPerPageOptions.ALL]: 'Display Full Chapter',
});

setFontSize(getBaseFontSize());

function getBaseFontSize () {
	return 	settings?.fontSize || 11;
}

function getWordsPerPageValue () {
	return settings?.wpp || WordsPerPageOptions[250];
}

function getSettings () {
	return {
		wpp: getWordsPerPageValue(),
		fontSize: getBaseFontSize(),
	};
}

function setFontSize (size) {
	root.style('font-size', `${size}pt`)
}
