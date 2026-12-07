const settings = JSON.parse(localStorage.getItem('settings'), '');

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

function getWordsPerPageValue () {
	return settings?.wpp || WordsPerPageOptions[250];
}
