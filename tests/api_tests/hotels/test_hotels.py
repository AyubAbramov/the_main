from src.api.hotels import router
from src.schemas.hotels import HotelAdd


async def test_create_hotel(ac, db):
    # 1 что делает, это отправляем API запрос
    payload = {
        "title": "Test Hotel",
        "location": "Dubai"
    }

    response = await ac.post("/hotels", json=payload)

    # 2 что мы делаем, это проверяем успешным статус код
    assert response.status_code == 200

    # 3 проверяем, что отель реально появился в БД
    hotels = await db.hotels.get_all()
    found = [hotel for hotel in hotels if hotel.title == payload["title"]]

    assert len(found) == 1
    assert found[0].location == payload["location"]


async def test_get_hotel(ac, db):

    #получаем наши отели
    response = await ac.get("/hotels",)

    #проверяем успешный статус код
    assert response.status_code == 200

    #3 основной функционал
    hotels = await db.hotels.get_all()
    data = response.json()

    assert len(data) == len(hotels)
    assert data[0]["title"] == hotels[0].title
    assert data[0]["location"] == hotels[0].location