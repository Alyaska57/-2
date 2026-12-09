fetch("./data/program.json")
  .then(response => response.json())
  .then(({ program, people }) => {
    document.querySelector("#program-title").textContent = program.title;
    document.querySelector("#program-description").textContent = program.description;
    document.querySelector("#program-details").textContent = program.details;
    document.querySelector("#programUrl").href = program.programUrl;

    document.querySelector("#people-list").innerHTML = people
      .map(person => `
        <div class="col-md-4">
          <div class="card h-100">
            <div class="card-body">
                <img src="${person.photo}" class="card-img" alt="${person.alt}">
                <p class="card-subtitle text-secondary mt-1">${person.role}</p>
                <h6 class="card-title">${person.name}</h6>
                <p class="card-text">${person.note}</p>
                <a href="mailto:${person.email}" class="d-block mb-1">${person.email}</a>
                <a href="${person.siteUrl}" class="d-block mb-1" target="_blank">${person.siteLinkText}</a>
                ${person.siteUrl2 ? `<a href="${person.siteUrl2}" class="d-block mb-1" target="_blank">${person.siteLinkText2}</a>` : ''}
            </div>
          </div>
        </div>
      `)
      .join("");
  })

  .catch(error => console.error("Не удалось загрузить данные программы:", error));
