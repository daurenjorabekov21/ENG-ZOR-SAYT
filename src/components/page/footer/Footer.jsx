import React from 'react'

export default function Footer() {
    return (
        <div className='container'>
            <footer className='footer'>
                <div className="container">
                    <div className="footer_block">
                        <div className='footer_box_10'>
                            <h1 className='footer_title'>Каталог товаров</h1>
                            <p className='footer_text'>Ковры</p>
                            <p className='footer_text'>Коврики</p>
                            <p className='footer_text'>Дорожки</p>
                            <p className='footer_text'>Для ванной</p>
                            <p className='footer_text'>Особенные ковры</p>
                        </div>
                        <div className='footer_box'>
                            <h1 className='footer_title'>Личный кабинет</h1>
                            <p className='footer_text'>Личный кабинет</p>
                            <p className='footer_text'>Мои заказы</p>
                            <p className='footer_text'>Избранное</p>
                        </div>
                        <div className='footer_box'>
                            <h1 className='footer_title'>Центр поддержки</h1>
                            <p className='footer_text'>Контакты</p>
                            <p className='footer_text'>Доставка</p>
                            <p className='footer_text'>Возвраты</p>
                        </div>
                        <div className='footer_box'>
                            <h1 className='footer_title'>Помощь и контакты</h1>
                            <p className='footer_text'>+7 775 657 66 76</p>
                            <p className='footer_text'>info@kilem.kz</p>
                            <p className='footer_text'>Возвраты</p>
                        </div>
                        <div className='footer_box_1'>
                            <h1 className='footer_title'>Рассылка</h1>
                            <p className='footer_text'>Подпишитесь, чтобы всегда <br />
                                быть в курсе наших новый акций</p>
                                <form className='footer_form'>
                                    <input className='footer_input' type=""  placeholder='Ваш email'/>
                                     <button className='footer_btn'>SEND</button>
                                </form>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}
