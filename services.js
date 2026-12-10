export const categories=`Qurilish va ta’mirlash|Ремонт и стройка|Renovation
Santexnika|Сантехника|Plumbing
Elektrik|Электрика|Electrical
Tozalash|Уборка|Cleaning
IT va dasturlash|IT и программирование|IT and programming
Veb-dizayn|Веб-дизайн|Web design
Grafik dizayn|Графический дизайн|Graphic design
Fotografiya|Фотография|Photography
Repetitorlik|Репетиторство|Tutoring
Avto ta’mirlash|Авторемонт|Car repair
Mebel va interyer|Мебель и интерьер|Furniture and interior
Yetkazib berish|Доставка|Delivery
Go‘zallik|Красота|Beauty
Tadbirlar|Мероприятия|Events
Yuridik maslahat|Юридические услуги|Legal consulting`.split('\n').map(s=>s.split('|'))
export const regions=`Toshkent shahri|Ташкент|Tashkent City
Toshkent viloyati|Ташкентская область|Tashkent Region
Andijon|Андижан|Andijan
Buxoro|Бухара|Bukhara
Farg‘ona|Фергана|Fergana
Jizzax|Джизак|Jizzakh
Qashqadaryo|Кашкадарья|Kashkadarya
Xorazm|Хорезм|Khorezm
Namangan|Наманган|Namangan
Navoiy|Навои|Navoi
Samarqand|Самарканд|Samarkand
Surxondaryo|Сурхандарья|Surkhandarya
Sirdaryo|Сырдарья|Syrdarya
Qoraqalpog‘iston|Каракалпакстан|Karakalpakstan`.split('\n').map(s=>s.split('|'))
const first=['Aziz','Jasur','Sardor','Bekzod','Otabek','Sherzod'],last=['Karimov','Rahimov','Tursunov','Aliyev','Yusupov']
export const services=Array.from({length:60},(_,i)=>({id:i,cat:i%15,region:(i*3+Math.floor(i/14))%14,
 name:`${first[i%6]} ${last[i%30%5]}`,price:(8+(i*7)%40)*10000,rating:(43+(i*3)%8)/10,views:(i*37)%500}))