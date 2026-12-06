'use strict';
document.addEventListener('DOMContentLoaded', () => {
	const legendsItems = document.querySelector('.legends__items'),
		legendsItem = legendsItems.querySelectorAll('.legends__item'),
		videoBg = document.querySelector('.video__bg'),
		video = document.querySelector('.video'),
		imgClose = document.querySelector('.img__close'),
		swipeArea = document.getElementById('swipeArea'),
		sidebar = document.getElementById('sidebar'),
		closeBtn = document.getElementById('closeBtn'),
		videoDisclaimer = document.querySelector('.video__disclaimer'),
		first = videoDisclaimer.querySelector('.first'),
		second = videoDisclaimer.querySelector('.second'),
		third = videoDisclaimer.querySelector('.third');

	let touchStartX = 0;
	let touchEndX = 0;
	const videoDb = ['video/hypo.mp4', 'video/garvey.mp4', 'video/geberden.mp4', 'video/riva.mp4', ''];
	const promoDB = ['promo/prod.jpg', 'promo/nol.jpg', 'promo/prod.jpg', 'promo/nol.jpg', ''];
	const firstDisclaimer = ['На підставі: Hippocrates. Epidemics I. У перекладі W. H. S. Jones:“As to diseases, make a habit of two things—to help, or at least to do no harm.”', 'На підстваві: Harvey W. Exercitatio Anatomica de Motu Cordis et Sanguinis in Animalibus. Frankfurt: William Fitzer; 1628.', 'На підставі: Heberden W. Some account of a disorder of the breast. Medical Transactions of the College of Physicians in London. 1772;2:59–67.', 'На підставі: Riva-Rocci S. Un nuovo sfigmomanometro. Gazzetta Medica di Torino. 1896;47:981–996; 1001–1017. ; Mancia G. Scipione Riva-Rocci. Clin Cardiol. 1997;20:503–504. doi:10.1002/clc.4960200520.;  Stergiou GS, Palatini P, Parati G, et al. 2021 European Society of Hypertension practice guidelines for office and out-of-office blood pressure measurement. J Hypertens. 2021;39(7):1293–1302', ''];
	const secondDisclaimer = ['Дисклеймер: Художня інтерпретація, натхненна принципами, викладеними в Гіппократовому корпусі. Текст не є дослівними словами Гіппократа. Відео створено ШІ. Для спеціалістів сфери охорони здоров’я. Copyright © 2026 ТОВ «Серв’є Україна». Усі права захищені.', 'Дисклеймер: Художня інтерпретація, створена на основі історичного внеску Вільяма Гарвея у експериментальне дослідження кровообігу. Текст не є прямою цитатою Вільяма Гарвея. Відео створено ШІ. Для спеціалістів сфери охорони здоров’я. Copyright © 2026 ТОВ «Серв’є Україна». Усі права захищені.', 'Дисклеймер: Художня інтерпретація, створена на основі клінічного опису angina pectoris Вільямом Геберденом. Текст не є прямою цитатою Вільяма Гебердена. Відео створено ШІ. Для спеціалістів сфери охорони здоров’я. Copyright © 2026 ТОВ «Серв’є Україна». Усі права захищені.', 'Дисклеймер: Художня інтерпретація, створена на основі історичного внеску Вільяма Гарвея у експериментальне дослідження кровообігу. Текст не є прямою цитатою Вільяма Гарвея. Відео створено ШІ. Для спеціалістів сфери охорони здоров’я. Copyright © 2026 ТОВ «Серв’є Україна». Усі права захищені.', ''];
	const thirdDisclaimer = ['Для отримання додаткової інформації відвідайте www.servier.ua. Імпортер: ТОВ «Серв’є Україна» 04070, м. Київ, вул. Набережно-Хрещатицька, 41 Тел.: (044) 490-34-41', 'Для отримання додаткової інформації відвідайте www.servier.ua. Імпортер: ТОВ «Серв’є Україна» 04070, м. Київ, вул. Набережно-Хрещатицька, 41 Тел.: (044) 490-34-41', 'Для отримання додаткової інформації відвідайте www.servier.ua. Імпортер: ТОВ «Серв’є Україна» 04070, м. Київ, вул. Набережно-Хрещатицька, 41 Тел.: (044) 490-34-41', 'Для отримання додаткової інформації відвідайте www.servier.ua. Імпортер: ТОВ «Серв’є Україна» 04070, м. Київ, вул. Набережно-Хрещатицька, 41 Тел.: (044) 490-34-41', ''];

	
	const minSwipeDistance = 50;

	legendsItem.forEach((item, i) => {
		console.log(item, i);
		item.addEventListener('click', () => {
			if (i == 4) {
				return;
			}
			console.log(item);
			video.src = videoDb[i];
			first.textContent = firstDisclaimer[i];
			second.textContent = secondDisclaimer[i];
			third.textContent = thirdDisclaimer[i];
			imgClose.src = promoDB[i];
			videoBg.classList.add('active');
			video.play();

			swipeArea.addEventListener('touchstart', (e) => {
				touchStartX = e.changedTouches[0].screenX;
			}, { passive: true });

			
			swipeArea.addEventListener('touchend', (e) => {
				touchEndX = e.changedTouches[0].screenX;
				handleSwipe();
			}, { passive: true });

			
			function handleSwipe() {
				
				if (touchStartX - touchEndX > minSwipeDistance) {
					video.pause();
					sidebar.classList.add('active'); 
				}
			}

			
			imgClose.addEventListener('click', () => {
				location.reload();
			});

		});
	});
})