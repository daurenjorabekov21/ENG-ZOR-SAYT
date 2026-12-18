import React from 'react'
import hero_img from "../../../assets/img/hero_img.png"
import CustomButton from '../../custom/CustomButton'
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
                                    <div>
                                        <h1 className='contact_hero_title_12'>Размер: 160x230 см</h1>
                                        <div className='contact_hero_box_4'>
                                            <h1 className='contact_hero_title_2'>160.000</h1>
                                            <h1 className='contact_hero_title_10'>13.333</h1>

                                        </div>
                                    </div>


                                </div>

                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    )
}
