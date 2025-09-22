import React from 'react'
import './About.css'
import logo from '../../assets/logo.png'
const About = () => {
  return (
    <div className="about" id='about'>
        <div className="about-left">
            <img src={logo} alt="" className='about-img'/>
        </div>
        <div className="about-right">
            <h2>Sur MobileExpress</h2>
            <p>MobileExpress est votre boutique de confiance pour la réparation rapide et professionnelle de smartphones, tablettes, ordinateurs et autres appareils électroniques.</p> <p> Nous proposons également une large gamme d’accessoires : écouteurs, câbles, chargeurs, coques, protections et bien plus encore.</p><p> Que ce soit pour donner une seconde vie à votre appareil ou pour améliorer votre expérience tech, notre équipe est là pour vous conseiller.</p>
            <p>téléphone: ** *** ***</p>
            <p>email: ********@gmail.com</p>
        </div>
    </div>
  )
}

export default About