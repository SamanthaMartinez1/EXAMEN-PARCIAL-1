class ConversorTemperatura extends HTMLElement {

    constructor() {
        super();


        const shadow = this.attachShadow({ mode: "open" });


        shadow.innerHTML = `
            <link rel="stylesheet" href="../public/vendor/css/bootstrap.min.css">

            <div class="card p-3">

                <h5 class="mb-3">Conversor de Temperatura</h5>

                <div class="mb-3">
                    <input type="number" id="valor" class="form-control" placeholder="Ingrese un valor">
                </div>

                <div class="mb-3">
                    <select id="tipo" class="form-select">
                        <option value="C-F">Celsius a Fahrenheit</option>
                        <option value="F-C">Fahrenheit a Celsius</option>
                    </select>
                </div>

                <button id="btn" class="btn btn-primary w-100">Convertir</button>

                <div id="resultado" class="alert alert-info mt-3" style="display:none;"></div>

            </div>
        `;
    }

    connectedCallback() {
        const input = this.shadowRoot.querySelector("#valor");
        const select = this.shadowRoot.querySelector("#tipo");
        const btn = this.shadowRoot.querySelector("#btn");
        const resultado = this.shadowRoot.querySelector("#resultado");

 
        const formato = this.getAttribute("formato") || "C-F";
        select.value = formato;

        btn.addEventListener("click", () => {

            const valor = parseFloat(input.value);
            const tipo = select.value;

            if (isNaN(valor)) {
                resultado.style.display = "block";
                resultado.textContent = "Ingrese un número válido";
                return;
            }

            let conversion;

            if (tipo === "C-F") {
                conversion = (valor * 9 / 5) + 32;
                resultado.textContent = `${valor} °C equivalen a ${conversion.toFixed(2)} °F`;
            }

            if (tipo === "F-C") {
                conversion = (valor - 32) * 5 / 9;
                resultado.textContent = `${valor} °F equivalen a ${conversion.toFixed(2)} °C`;
            }

            resultado.style.display = "block";
        });
    }
}

customElements.define("conversor-temperatura", ConversorTemperatura);
