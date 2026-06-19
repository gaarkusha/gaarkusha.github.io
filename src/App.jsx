import style from "./App.module.css";
import Carousel from "./Carousel";

function App() {
  return (
    <div className={style.appWrapper}>
      <div className={style.firstBlockWrapper}>

        <div className={style.text2}><p>Полина Андреевна, солнце и любовь всей моей жизни</p></div>
        <div className={style.blockTitle}>
          <h1>
            Приглашаю тебя провести со мной вечер и разделить еще один прекрасный момент
          </h1>
        </div>
      </div>
      <div className={style.secondBlockWrapper}>
        <div className={style.carouselWrapper}>
          <Carousel />
        </div>
        <div className={style.text1}>
          Хочу напомнить о моментах, которые остануться с нами навсегда
        </div>
      </div>
      <div className={style.treeBlockWrapper}>
        <div className={style.text3}>
          <p>
 Место встречи: Парк Дрозды
          Дата: 20.06.2026
          Время: 17:00
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
