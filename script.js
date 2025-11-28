async function fetchData() {
    const container = document.getElementById('data-container');
    container.innerHTML = "<p>Cargando...</p>";

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();

        container.innerHTML = "";
        data.forEach(user => {
            const div = document.createElement('div');
            div.classList.add('item');
            div.innerHTML = `<strong>${user.name}</strong><br>Email: ${user.email}<br>Ciudad: ${user.address.city}`;
            container.appendChild(div);
        });
    } catch (error) {
        container.innerHTML = "<p>Error al cargar los datos.</p>";
        console.error(error);
    }
}