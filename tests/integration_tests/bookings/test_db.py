from datetime import date

import pytest
from src.schemas.bookings import BookingsAdd, Bookings
from src.utils.db_manager import DBManager
from src.database import async_session_maker_null_pool
from src.schemas.users import UserAdd
from src.schemas.rooms import RoomAdd

@pytest.mark.asyncio
async def test_add_booking(db):
    # Создаем пользователя для бронирования
    user = await db.users.add(UserAdd(email="test_user@mail.com", password="1234", nickname="test_user", hashed_password="1234"))

    # Создаем комнату для бронирования
    room = await db.rooms.add(RoomAdd(title="Room 101", hotel_id=1, price=100, quantity=1))

    await db.commit()

    # Создаем бронь
    booking_data = BookingsAdd(
        user_id=user.id,
        room_id=room.id,
        data_from=date(year=2024, month=8, day=10),
        data_to=date(year=2024, month=8, day=20),
        price=100,
    )

    await db.bookings.add(booking_data)
    await db.commit()

    # Проверяем, что запись реально добавилась
    bookings = await db.bookings.get_all()
    assert any(b.user_id == user.id and b.room_id == room.id for b in bookings)




# #Проверка ручки на добавление отеля
# async def test_add_booking(db):

#     user_id = (await db.users.get_all())[0].id
#     room_id = (await db.rooms.get_all())[0].id
#     booking_data = BookingsAdd( 
#         user_id=user_id,
#         room_id=room_id,
#         data_from=date(year=2024, month=8, day=10),
#         data_to=date(year=2024, month=8, day=20),
#         price=100,
#     )   
#     await db.bookings.add(booking_data)
#     await db.commit()
