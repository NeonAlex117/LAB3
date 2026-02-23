import { useEffect, useState, useRef } from 'react';
import './styles.css';

export const SimpleForm = () => {
    const [formState, setFormState] = useState({
        Matricula: '',
        Nombre: '',
        Apellidos: '',
        Edad: '',
        Universidad: '',
        Carrera: ''
    });

    const [submittedData, setSubmittedData] = useState(null);
    const matriculaInputRef = useRef();
    const { Matricula, Nombre, Apellidos, Edad, Universidad, Carrera } = formState;

    useEffect(() => {
         matriculaInputRef.current?.focus();
    }, []);

    const onInputChange = ({ target }) => {
        const { name, value } = target;
        setFormState({
            ...formState,
            [name]: value
        });
    };

    const onSubmit = (event) => {
        event.preventDefault();
        setSubmittedData({ ...formState });
    };

    return (
        <div className="signupSection">
            <div className="info">
                <h2>The Future of Education is Here</h2>
                <i className="icon ion-ios-ionic-outline" aria-hidden="true"></i>
                <p>Únete a nuestra comunidad educativa.</p>
                
                {submittedData && (
                    <div className="display-data">
                        <h3>Datos Registrados:</h3>
                        <p><strong>Matrícula:</strong> {submittedData.Matricula}</p>
                        <p><strong>Nombre:</strong> {submittedData.Nombre}</p>
                        <p><strong>Apellidos:</strong> {submittedData.Apellidos}</p>
                        <p><strong>Universidad:</strong> {submittedData.Universidad}</p>
                        <p><strong>Carrera:</strong> {submittedData.Carrera}</p>
                    </div>
                )}
            </div>

            <form onSubmit={onSubmit} className="signupForm" name="signupform">
                <h2>LOGIN</h2>
                <ul className="noBullet">
                    <li>
                        <input type="text" className="inputFields" name="Matricula" placeholder="Matrícula" value={Matricula} onChange={onInputChange} required />
                    </li>
                    <li>
                        <input type="text" className="inputFields" name="Nombre" placeholder="Nombre" value={Nombre} onChange={onInputChange} required />
                    </li>
                    <li>
                        <input type="text" className="inputFields" name="Apellidos" placeholder="Apellidos" value={Apellidos} onChange={onInputChange} required />
                    </li>
                    <li>
                        <input type="number" className="inputFields" name="Edad" placeholder="Edad" value={Edad} onChange={onInputChange} required />
                    </li>
                    <li>
                        <input type="text" className="inputFields" name="Universidad" placeholder="Universidad" value={Universidad} onChange={onInputChange} required />
                    </li>
                    <li>
                        <input type="text" className="inputFields" name="Carrera" placeholder="Carrera" value={Carrera} onChange={onInputChange} required />
                    </li>
                    <li id="center-btn">
                        <button type="submit" id="join-btn" className="join-btn">Login</button>
                    </li>
                </ul>
            </form>
        </div>
    );
};