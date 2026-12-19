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
                <div>
            
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
