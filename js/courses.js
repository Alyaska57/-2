fetch("./data/courses.json")
  .then(response => response.json())
  .then(({ math1, math2 }) => {

    document.querySelector("#math1-list").innerHTML = math1
      .map(course => `
        <div class="col-md-4">
          <div class="card h-100 rounded-0 border bg-body">
            <img src="images/Math1.jpg" class="card-img" alt="Школьная математика">
            <div class="card-body">
                <h6 class="card-title fw-bold">${course.title}</h6>
                <p class="card-text">${course.description}</p>
                <p class="text-primary fw-bold mt-3">${course.price}</p>
                <a href="form.html" class="btn btn-primary w-100">Записаться на курс</a>
            </div>
          </div>
        </div>
      `)
      .join("");
    document.querySelector("#math2-list").innerHTML = math2
      .map(course => `
        <div class="col-md-4">
          <div class="card h-100 rounded-0 border bg-body">
            <img src="images/Math2.jpg" class="card-img" alt="Школьная математика">
            <div class="card-body">
                <h6 class="card-title fw-bold">${course.title}</h6>
                <p class="card-text">${course.description}</p>
                <p class="text-primary fw-bold mt-3">${course.price}</p>
                <a href="form.html" class="btn btn-primary w-100">Записаться на курс</a>
            </div>
          </div>
        </div>
      `)
      .join("");
  })

  .catch(error => console.error("Не удалось загрузить данные курсов:", error));
