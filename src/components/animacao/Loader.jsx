    import React from "react";
    import "./Loader.css";

    const Loader = ({ carregando }) => {
    return (
        <div className="loader">
        <div className="bodybuilder">
            <div className="arm left"></div>
            <div className="head"></div>
            <div className="arm right"></div>
        </div>
        <p> {carregando}</p>
        </div>
    );
    };

    export default Loader;
