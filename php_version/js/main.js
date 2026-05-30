document.addEventListener('click', function (e) {
	if (e.target.classList.contains('gallery-item')) {
		const src = e.target.getAttribute('src');
		document.querySelector('.modal-img').src = src;
		const myModal = new bootstrap.Modal(
			document.getElementById('gallery-modal')
		);
		myModal.show();
	}
});

const popup = document.querySelector('.popup');
const close = document.querySelector('.close');
window.onload = function () {
	setTimeout(function () {
		popup.style.display = 'block';
	}, 2000);
};
close.addEventListener('click', () => {
	popup.style.display = 'none';
});
