import React from 'react'
import CustomButton from '../../custom/CustomButton'
import hero_img from "../../../assets/img/hero_img.png"
import { Link } from 'react-router-dom'
import { data } from '../../data/data'
export default function Cart() {
  return (
    <div>
      <main>
        <section className='cart_hero'>
          <div className="container">
            <div className="cart_block">
              <h1 className='cart_hero_title'>Корзина</h1>
              <div className='cart_hero_box'>
                <div className='cart_hero_box_e'>
                  <h1 className='cart_hero_title_1'>
                    Название
                  </h1>
                  <h1 className='cart_hero_title_1'>
                    Цена за шт.
                  </h1>
                  <h1 className='cart_hero_title_1'>
                    Кол-воКол-во
                  </h1>
                  <h1 className='cart_hero_title_1'>
                    Итог
                  </h1>
                </div>
                <div className='cart_box_01'>
                  <div className='cart_box'>
                    <CustomButton
                      className="hero_img_11111_111"
                      variant="first"
                      src={hero_img}
                      alt="1-rasm"
                    />
                    <div>
                      <h1 className='hero_cart_tite_text'>Elexus Semerkant <br />
                        1763 Coken Orta Beige</h1>
                      <p className='cart_title_text'>Код товара: BAL733 </p>
                      <button className='hero_btn_title'>
                        Частями по 13.333 Т / мес
                      </button>
                    </div>
                    <h1 className='hero_cart_elnur_legenda'>163.000 </h1>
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
