const sourceJson = `{
  "event": {
    "title": "Ночь в музее",
    "date": "15 ноября, 18:30",
    "place": "Музей космонавтики, проспект Мира, 111",
    "description": "Вечерняя программа с выставкой и экскурсиями",
    "meeting": "Сбор: 18:30. Начало: 19:00."
  },
  "services": [
    { "id": "guide", "title": " Экскурсия с гидом ", "price": 500 },
    { "id": "audio", "title": "Аудиогид", "price": 350 },
    { "id": "catalog", "title": "Каталог выставки", "price": 250 }
  ]
}`;

let data = null;

// 1. Парсинг JSON
try {
    data = JSON.parse(sourceJson);
} catch (error) {
    document.querySelector('#data-error').hidden = false;
    document.querySelector('#service-form').style.display = 'none'; 
}

// 2. Функция сборки отчета
function buildReport(services, guideChecked, audioChecked, catalogChecked) {
    const selectedServices = services.filter(service => {
        if (service.id === 'guide') return guideChecked;
        if (service.id === 'audio') return audioChecked;
        if (service.id === 'catalog') return catalogChecked;
        return false;
    });

    const items = selectedServices.map(({ title, price }) => {
        return {
            title: title.trim(),
            price: price
        };
    });

    const total = items.reduce((sum, item) => sum + item.price, 0);
    
    return {
        count: items.length,
        total: total,
        items: items
    };
}

if (data) {
    const event = data.event;
    
    document.querySelector('#event-title').textContent = event.title;
    document.querySelector('#event-date').textContent = event.date;
    document.querySelector('#event-place').textContent = event.place;
    document.querySelector('#event-description').textContent = event.description;

    const btnProgram = document.querySelector('#show-program');
    const programBlock = document.querySelector('#program');
    
    btnProgram.addEventListener('click', () => {
        programBlock.hidden = false;
        programBlock.innerHTML = event.meeting;
    });

    const servicesList = document.querySelector('#services-list');
    data.services.forEach(service => {
        const label = document.createElement('label');
        label.className = 'service-item';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = service.id;
        
        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(` ${service.title.trim()} (${service.price} руб.)`));
        
        servicesList.appendChild(label);
    });

    const form = document.querySelector('#service-form');
    const choiceError = document.querySelector('#choice-error');
    const resultBlock = document.querySelector('#result');
    const reportText = document.querySelector('#report-text');
    const reportJson = document.querySelector('#report-json');

    form.addEventListener('submit', (eventObj) => {
        eventObj.preventDefault();

        const isGuide = document.querySelector('#guide').checked;
        const isAudio = document.querySelector('#audio').checked;
        const isCatalog = document.querySelector('#catalog').checked;

        const report = buildReport(data.services, isGuide, isAudio, isCatalog);

        if (report.count === 0) {

            choiceError.hidden = false;
            resultBlock.hidden = true;
        } else {

            choiceError.hidden = true;
            resultBlock.hidden = false;

            let textHtml = `Выбрано услуг: ${report.count}<br>`;
            textHtml += `Итого: ${report.total} руб.<br>`;
            
            report.items.forEach(item => {
                textHtml += `${item.title}<br>`;
            });
            
            reportText.innerHTML = textHtml;

            const jsonString = JSON.stringify(report);
            JSON.parse(jsonString); 
            
            reportJson.textContent = jsonString;
        }
    });
}