from src.schemas.hotels import HotelAdd
from src.utils.db_manager import DBManager
from src.database import async_session_maker_null_pool


#Проверка ручки на добавление отеля
async def test_add_hotel(db):
    hotel_data = HotelAdd(title="Hotel 10 stars", location="Дубай")
    new_hotel_data = await db.hotels.add(hotel_data)
    await db.commit()


# #Проверка ручки на добавление отеля
# async def test_add_hotel_2(db):
#     hotel_data = HotelAdd(title="Hotel 6 stars", location="Дубай")
#     new_hotel_data = await db.hotels.add(hotel_data)
#     await db.commit()
