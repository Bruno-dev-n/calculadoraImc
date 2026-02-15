
import { useState, useEffect } from "react";
import Loader from '../animacao/Loader';
import style from "./calculadora.module.css";

const Calculadora = () => {
    const [peso, setPeso] = useState("");
    const [altura, setAltura] = useState("");
    const [resultado, setResultado] = useState(""); 
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        if (peso && altura) {
            setCarregando(true);
        const alturaEmMetros = altura / 100;
        const imcCalculado = peso / (alturaEmMetros * alturaEmMetros);

        let classificacao="";
        if (imcCalculado < 18.5) {
            classificacao=" Abaixo do peso";
        } else if (imcCalculado >= 18.5 && imcCalculado < 24.9) {
            classificacao=" Com o Peso normal";
        } else if (imcCalculado >= 25 && imcCalculado < 29.9) {
            classificacao=" Com Sobrepeso";
        } else {
            classificacao=" Com Obesidade";
        }
        
        const timer = setTimeout(() => {
            setResultado(`Seu  Índice de Massa Corporal é: ${imcCalculado.toFixed(2)} Você está ${classificacao}`);
            setCarregando(false);
        }, 4000);
        return () => clearTimeout(timer);
        } else {
        setResultado("");
        setCarregando(false);
        }
    }, [peso, altura]);
    return (
        <div className={style.container}>

        <header className={style.containerHeader}>

            <h1 className={style.containerTitle}>Calculadora de IMC</h1> 
            <p className={style.containerP}>Calcule seu Índice de Massa Corporal IMC <br></br> preencha os campos abaixo:⬇️↙</p>
        </header>

            <main className={style.containerMain}>

                <input className={style.containerInput}            type="number"
            placeholder="Peso (kg)" 
            value={peso}
            onChange={(e) => setPeso(e.target.value)
            }
            min="10"
            max="999"
        />
        <input className={style.containerInput}
            type="number"
            placeholder="Altura (cm)"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
            min="100"
            max="300"
        />
        {carregando ? <Loader className={style.mainloader} carregando="Calculando seu IMC..." /> : <p className={style.mainloader}>{resultado}</p>}

        </main>
        <footer className={style.containerfooter}>
            <p className={style.containerP}>Desenvolvido por <a href="https://github.com/Bruno-dev-n">Bruno Nobre</a></p>
            <p className={style.containerP}>
                Os dados de saúde e classificações de IMC utilizados neste site seguem as diretrizes da 
                <a href="https://www.who.int" target="_blank" rel="noopener noreferrer">
                    Organização Mundial da Saúde (OMS)
                </a>, 
                agência da ONU responsável por liderar o esforço global para a saúde pública.
            </p>
            </footer>
        </div>
    );
};
    export default Calculadora;