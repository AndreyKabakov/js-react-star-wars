import {useEffect, useState} from "react";
import {baseUrl} from "../utils/constants.js";

const AboutMe = () => {
    const [hero, setHero] = useState();

    useEffect(() => {
        fetch(`${baseUrl}/v1/peoples/1`)
            .then(res => res.json())
            .then(data => setHero(data))
            .catch(() => setHero({error: true}));

        return () => {
            console.log('AboutMe unmounted');
        };
    }, []);

    if (hero && !hero.error) {
        return (
            <div className="row fs-5">
                <div className="col-6 text-secondary">Name:</div>
                <div className="col-6 fw-bold">{hero.name}</div>
                <div className="col-6 text-secondary">Gender:</div>
                <div className="col-6 fw-bold">{hero.gender}</div>

                <div className="col-6 text-secondary">Birth year:</div>
                <div className="col-6 fw-bold">{hero.birth_year}</div>

                <div className="col-6 text-secondary">Height:</div>
                <div className="col-6 fw-bold">{hero.height}</div>

                <div className="col-6 text-secondary">Mass:</div>
                <div className="col-6 fw-bold">{hero.mass}</div>

                <div className="col-6 text-secondary">Hair color:</div>
                <div className="col-6 fw-bold">{hero.hair_color}</div>

                <div className="col-6 text-secondary">Skin color:</div>
                <div className="col-6 fw-bold">{hero.skin_color}</div>

                <div className="col-6 text-secondary">Eye color:</div>
                <div className="col-6 fw-bold">{hero.eye_color}</div>
            </div>
        );
    } else if (hero?.error) {
        return <p>Error loading data</p>;
    } else {
        return (
            <p className="fs-2">
                <span className="spinner-border"></span>
                Loading
                <span className="spinner-grow">...</span>
            </p>
        );
    }
};

export default AboutMe;