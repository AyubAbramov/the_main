from datetime import date
from src.schemas.bookings import BookingsAdd
from src.schemas.users import UserAdd

async def test_add_booking(db):
    # Добавляем тестового пользователя
    user = await db.users.add(UserAdd(email="test@mail.com", password="1234"))
    await db.commit()

    user_id = user.id

    # Добавляем комнату (если она нужна)
    room = (await db.rooms.get_all())[0]
    
    booking_data = BookingsAdd( 
        user_id=user_id,
        room_id=room.id,
        data_from=date(2024, 8, 10),
        data_to=date(2024, 8, 20),
        price=100,
    )   
    await db.bookings.add(booking_data)
    await db.commit()

    # Проверяем, что запись появилась
    bookings = await db.bookings.get_all()
    assert any(b.user_id == user_id for b in bookings)
