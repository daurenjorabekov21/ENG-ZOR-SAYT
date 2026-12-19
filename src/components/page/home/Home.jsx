import React from 'react'
import CustomButton from '../../custom/CustomButton'
import hero_img from "../../../assets/img/hero_img.png"
import yurak from "../../../assets/img/yurak.png"
import Footer from '../footer/Footer'
import { data } from '../../data/data'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <section className='hero'>
        <div className="container">
          <div className="hero_block">
            <div>
              <h1 className='hero_title'>
                Новая коллекция <br />
                ковров Venetta
              </h1>
              <button className='hero_btn'>Смотреть все</button>
            </div>
            <CustomButton className="hero_img_3" variant="first" src={hero_img} alt="1-rasm" />
          </div>
        </div>
      </section>

      <section className="about">
        <div className="container">
          <h2 className="about_title">Новинки</h2>
          {data.map((item) => (
            <div className='hero_12020_1'>
              <div className="about_box_1" key={item.id}>
                <div className="about_top">
                  <button className="about_btn">Новинки</button>
                  <img className="about_heart" src={yurak} alt="sevimli" />
                </div>

                <Link to="/contact">
                  <CustomButton
                    className="hero_img_4"
                    variant="first"
                    src={hero_img}
                    alt={item.title}
                  />
                  <h3 className="about_title_2">{item.title}</h3>
                </Link>

                <p className="about_text">Размер: {item.size}</p>
                <p className="about_price">{item.price}</p>
              </div>
              <div className="about_box_1" key={item.id}>
                <div className="about_top">
                  <button className="about_btn">Новинки</button>
                  <img className="about_heart" src={yurak} alt="sevimli" />
                </div>

                <Link to="/contact">
                  <CustomButton
                    className="hero_img_4"
                    variant="first"
                    src={hero_img}
                    alt={item.title}
                  />
                  <h3 className="about_title_2">{item.title}</h3>
                </Link>

                <p className="about_text">Размер: {item.size}</p>
                <p className="about_price">{item.price}</p>
              </div>
              <div className="about_box" key={item.id}>
                <div className="about_top">
                  <button className="about_btn">Новинки</button>
                  <img className="about_heart" src={yurak} alt="sevimli" />
                </div>

                <Link to="/contact">
                  <CustomButton
                    className="hero_img_4"
                    variant="first"
                    src={hero_img}
                    alt={item.title}
                  />
                  <h3 className="about_title_2">{item.title}</h3>
                </Link>

                <p className="about_text">Размер: {item.size}</p>
                <p className="about_price">{item.price}</p>
              </div>


              <div className="about_box" key={item.id}>
                <div className="about_top">
                  <button className="about_btn">Новинки</button>
                  <img className="about_heart" src={yurak} alt="sevimli" />
                </div>

                <Link to="/contact">
                  <CustomButton
                    className="hero_img_4"
                    variant="first"
                    src={hero_img}
                    alt={item.title}
                  />
                  <h3 className="about_title_2">{item.title}</h3>
                </Link>

                <p className="about_text">Размер: {item.size}</p>
                <p className="about_price">{item.price}</p>
              </div>
            </div>

          ))}
        </div>
      </section >
    </div >
  )
}