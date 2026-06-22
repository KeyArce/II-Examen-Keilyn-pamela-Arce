function agregarEncargado() {
    const contenedor = document.getElementById("encargados");

    const div = document.createElement("div");

    div.innerHTML = `
        <hr>

        <input type="text" placeholder="Nombre completo">
        <input type="number" placeholder="Edad">

        <select>
            <option>Nacionalidad</option>
            <option>Costarricense</option>
            <option>Nicaragüense</option>
            <option>Panameño</option>
            <option>Colombiano</option>
            <option>Argentino</option>
        </select>

        <input type="tel" placeholder="Teléfono">

        <select>
            <option>Escolaridad</option>
            <option>Colegio incompleto</option>
            <option>Bachillerato en Educación Media</option>
            <option>Técnico en Educación Media</option>
            <option>Bachillerato en Universidad</option>
            <option>Licenciatura</option>
        </select>

        <input type="email" placeholder="Correo electrónico">
    `;

    contenedor.appendChild(div);
}

function mostrarDetalle() {
    const select = document.getElementById("repetido");
    const detalle = document.getElementById("detalle");

    if (select.value === "Si") {
        detalle.classList.remove("oculto");
    } else {
        detalle.classList.add("oculto");
    }
}