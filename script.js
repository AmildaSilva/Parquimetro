class Estacionamento {
    #credito;
    constructor() {
        this.#credito = 0;
        this.troco = 0;
        this.mensagem = document.getElementById('mensagem') || { textContent: '' };
    }

    inserirCredito(){
        const valorCredito= parseFloat(document.getElementById('inserirCredito').value);

        if (isNaN(valorCredito) || valorCredito < 1) {
            this.mensagem.textContent = 'Valor Insuficiente!';
            inputElement.value = '';
            return;
        }
        this.#credito += valorCredito;
        this.calcularTempoTroco();
        inputElement.value = ''; 
    }

    calcularTempoTroco() {

        let valorCredito = this.#credito;
        this.mensagem = document.getElementById('mensagem');
        const mensagem = this.mensagem;

        if (valorCredito < 1) {
            mensagem.textContent = 'Valor Insuficiente!';
        }

        else if (valorCredito >= 1 && valorCredito < 1.75) {
            const trocoAtual = valorCredito - 1;
            this.troco += trocoAtual;
            mensagem.textContent = 'Tempo de permanência: 30 minutos' + ' | Troco: R$ ' + trocoAtual.toFixed(2);
        }
        else if (valorCredito >= 1.75 && valorCredito < 3) {
            const trocoAtual = valorCredito - 1.75;
            this.troco += trocoAtual;
            mensagem.textContent = 'Tempo de permanência: 60 minutos' + ' | Troco: R$ ' + trocoAtual.toFixed(2);
            this.#credito = 0;
        }
        else if (valorCredito >= 3) {
            const trocoAtual = valorCredito - 3;
            this.troco += trocoAtual;
            mensagem.textContent = 'Tempo de permanência: 120 minutos' + ' | Troco: R$ ' + trocoAtual.toFixed(2);
            this.#credito = 0;
        }

    }
}
const estacionamento = new Estacionamento();




