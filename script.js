document.addEventListener('DOMContentLoaded', () => {
  fetch('templates.json')
    .then(response => response.json())
    .then(data => {

      document.querySelector('small').textContent = `Обновлено: ${new Date(data.generatedAt).toLocaleString()}`;

      // Рендеринг левой колонки
      const templatesElem = document.querySelector('.templates');
      data.folders.forEach(folder => {
        templatesElem.innerHTML += `
          <div class="template">
           <iframe
              class="templateFrame"
              src="templates/${folder}/dist/index.html"
            ></iframe>
            <a
              href="templates/${folder}/dist/index.html"
              target="_blank"
            >
              ${folder}
            </a>
          </div >
        `;
      });
    })
    .catch(error => {
      console.error('Ошибка загрузки JSON:', error);
      document.getElementById('page-title').textContent = 'Ошибка загрузки данных!';
    });
});;