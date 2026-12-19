import hero_2_img from "../../../assets/img/hero_2_img.png"
import hero_2_img_1 from "../../../assets/svg/hero_2_img_1.svg"
import hero_img from "../../../assets/img/hero_img.png"
import yurak from "../../../assets/img/yurak.png"
import { data } from '../../data/data'
import { Link } from 'react-router-dom'
import CustomButton from '../../custom/CustomButton'
export default function About() {
  return (
    <div>
      <section className="hero_2">
        <div className="container">
          <div className="hero_block_1">
            <div className="hero_2_box_box">
              <div className="hero_2_box_box_box">
                <div className="hero_box_11111">
                  <h1 className="hero_2_title">Фильтры</h1>
                  <p className="hero_2_text">Всего 55 товаров</p>
                  <h1 className="hero_2_text_1">
                    Цена, тенге
                  </h1>
                  <img className="hero_2_img_23" src={hero_2_img} alt="" />
                  <div>
                    <button className="hero_2_btn">
                      2500
                    </button>
                    <button className="hero_2_btn">
                      55000
                    </button>
                  </div>
                </div>
                <div className="hero_2_box_11111">
                  <h1 className="hero_2_title_1111">Страна</h1>
                  <img src={hero_2_img_1} alt="" />
                </div>
                <div className="hero_2_box_11111">
                  <h1 className="hero_2_title_1111">Размеры</h1>
                  <img src={hero_2_img_1} alt="" />
                </div>
                <div className="hero_2_box_11111">
                  <h1 className="hero_2_title_1111">Материал</h1>
                  <img src={hero_2_img_1} alt="" />
                </div>
                <div className="hero_2_box_11111">
                  <h1 className="hero_2_title_1111">Толщина</h1>
                  <img src={hero_2_img_1} alt="" />
                </div>
                <div className="hero_2_box_11111">
                  <h1 className="hero_2_title_1111">Тип</h1>
                  <img src={hero_2_img_1} alt="" />
                </div>
                <div className="hero_2_box_11111">
                  <h1 className="hero_2_title_1111">Форма</h1>
                  <img src={hero_2_img_1} alt="" />
                </div>
                <div className="hero_2_box_11111">
                  <h1 className="hero_2_title_1111">Стиль</h1>
                  <img src={hero_2_img_1} alt="" />
                </div>
                <div className="hero_2_box_11111">
                  <h1 className="hero_2_title_1111">Производитель</h1>
                  <img src={hero_2_img_1} alt="" />
                </div>
                <div className="hero_2_box_11111">
                  <h1 className="hero_2_title_1111">Новинки и скидки</h1>
                  <img src={hero_2_img_1} alt="" />
                </div>
              </div>
              <h1>

              </h1>
              {data.map((item) => (
                <div className='hero_12020'>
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
          </div>
        </div>
      </section>
    </div>
  )
}