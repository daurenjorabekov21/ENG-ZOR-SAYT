import React from 'react'
import hero_img from "../../../assets/img/hero_img.png"
import CustomButton from '../../custom/CustomButton'
import { data } from '../../data/data'
import yurak from "../../../assets/img/yurak.png"
import { Link } from 'react-router-dom'
export default function Contact() {
    return (
        <div className='container'>
            <main>
                <section className='contact_hero'>
                    <div className="container">
                        <div className="contact_hero_block">
                            <h1 className='contact_hero_title'>
                                Elexus Semerkant 1763 Coken Orta Beige
                            </h1>
                            <div className='contact_hero_box_2'>
                                <div className='contact_hero_box'>
                                    <CustomButton
                                        className="hero_img_1111"
                                        variant="first"
                                        src={hero_img}
                                        alt="1-rasm"
                                    />
                                    <CustomButton
                                        className="hero_img_1111"
                                        variant="first"
                                        src={hero_img}
                                        alt="1-rasm"
                                    />
                                    <CustomButton
                                        className="hero_img_1111"
                                        variant="first"
                                        src={hero_img}
                                        alt="1-rasm"
                                    />
                                </div>
                                <div className='contact_hero_box_3'>
                                    <CustomButton
                                        className="hero_img_11111"
                                        variant="first"
                                        src={hero_img}
                                        alt="1-rasm"
                                    />
                                    <div className='contact_box_box_hero'>
                                        <div className='contact_hero_box_4'>
                                            <h1 className='contact_hero_title_10'>160.000</h1>
                                            <h1 className='contact_hero_title_10'>13.333</h1>
                                        </div>
                                        <h1 className='contct_hero__title_110'>Размер: 160x230 см</h1>
                                        <button className='hero_btn'>В корзину</button>
                                        <div className='contact_contact_hero'>
                                            <h1 className='contact_hero_title_10_1'>Возврат в течение 14 дней</h1>
                                            <h1 className='contact_hero_title_10_1'>Среднее время доставки 2.5 дня</h1>
                                            <button className='contact_hero_title_10_10'>Подробнее</button>
                                        </div>
                                        <p className='contact_contact_contact_hero'>Нужна помощь с выбором? Просто напишите нам
                                            в WhatsApp и мы обязательно вам поможем!</p>
                                        <button className='hero_btn'>В корзину</button>
                                    </div>
                                </div>
                            </div>
                            <div className='hero_hero_hero'>
                                <button className='hero_hero'>Характеристики</button>
                                <button className='hero_hero'>Купить в рассрочку</button>
                                <button className='hero_hero'>Отзывы</button>
                                <button className='hero_hero'>Написать отзыв</button>
                            </div>
                            <h1 className='hero_contact_title'>Вам может понравиться</h1>
                            {data.map((item) => (
                                <div className='hero_12020_111111'>
                                    <div className="about_box" key={item.id}>
                                        <div className="about_top">
                                            <button className="about_btn">Новинки</button>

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
                    </div>
                </section>
            </main>
        </div>
    )
}
